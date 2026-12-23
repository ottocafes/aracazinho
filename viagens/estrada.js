/* ===== A estrada entre as cidades =====
   Motor de qualquer viagem de viagens/: desenha o caminho, faz andar, para nas paradas e entrega o aluno na outra cidade.
   Os dados e os textos vêm do arquivo de cada viagem. O index.html chama ESTRADA(K, V, o) só quando há viagem aberta.
   K = ferramentas do motor (KIT); V = a viagem; o = { ida, guarda, lider, nomeLider, reduzido, mede, chegou, sair } */
window.ESTRADA = function(K, V, o){
  "use strict";
  const { ctx, M, tom, el, rect, pg, ln, txt, arvore, copa, capim, nuvem, eucaL, circ, drawPerson, esc, palco, palcoFecha } = K;
  const D = V.dados, U = 3600, KM = D.km, ida = o.ida!==false, dir = ida ? V.anda : -V.anda, para = V.pontas[ida?1:0], de = V.pontas[ida?0:1], red = o.reduzido, SX = "'Bricolage Grotesque',Arial";
  const mix = (a,b,t)=>a+(b-a)*t, lim = (v,a,b)=>Math.max(a,Math.min(b,v)), azar = n=>{ const x = Math.sin(n*127.1+11.7)*43758.5453; return x-Math.floor(x); };
  /* km do caminho (0 na ponta de partida da ida) <-> x na tela. y cresce para baixo */
  const X = km=>V.anda*km*U, kmDe = x=>V.anda*x/U, VY = 5.2;
  const alt = km=>{ const i = lim(km/.25, 0, D.alt.length-1), a = Math.floor(i), t = i-a, u = t*t*(3-2*t); return mix(D.alt[a], D.alt[Math.min(D.alt.length-1,a+1)], u); };
  const chao = x=>-(alt(kmDe(x))-D.altMin)*VY;
  /* horizonte real: 71 ângulos por ponto, guardados em texto */
  const H = {}; const linha = (c,i)=>{ const k = c+i; if(!H[k]){ const s = D[c][i]; H[k] = Array.from({length:71},(_,j)=>parseInt(s.substr(j*2,2),36)/20-10); } return H[k]; };
  const grau = (c,km,ang)=>{ const n = D[c].length-1, i = lim(km/.25,0,n), a = Math.floor(i), b = Math.min(n,a+1), t = i-a, j = lim(ang+35,0,69.99), q = Math.floor(j), f = j-q, A = linha(c,a), B = linha(c,b); return mix(mix(A[q],A[q+1],f), mix(B[q],B[q+1],f), t); };

  /* ---------- estado ---------- */
  const novo = ()=>({ km:ida ? 0 : KM, paradas:{}, feita:false, recomecos:0, meio:"bicicleta", mochila:[], usou:[], madrugada:false, efeito:null, fechou:false, desvio:null });
  const G = Object.assign({ cad:{}, meios:{}, rio:false, cartao:null }, novo(), o.guarda.le()||{}); const salva = ()=>o.guarda.grava(G);
  const E = { x:X(G.km), v:0, roda:0, seg:false, auto:false, tecla:false, fase:"anda", olhar:"hoje", antes:null, tr:1, cy:null, k:0, ox:0, gf:.8, cx:null, vw:0, vh:0, dpr:1, li:null, pecas:{}, t:0, cort:0, ult:G.km };
  const paradas = (V.paradas||[]).slice().sort((a,b)=>ida ? a.km-b.km : b.km-a.km), feita = p=>!!(G.paradas[p.id]&&G.paradas[p.id].guardou);
  const andado = km=>ida ? km : KM-km, FIM = o.chega ? KM : andado(V.divisa||KM)+.12, vale = p=>andado(p.km)<FIM && (!(V.paraEm||{})[G.meio] || V.paraEm[G.meio].includes(p.id)), prox = ()=>paradas.find(p=>vale(p) && !feita(p) && andado(p.km)>=andado(G.km)-.05);
  /* as estradas do pacote, o mapa em relevo e o que cada meio muda */
  const RM = (window.MAPAS||{})[V.mapa], MP = RM && window.MAPA ? window.MAPA(K, RM, red) : null, LINHA = MP && RM.linhas[V.id];
  const MEIO = { pe:{ n:"A pé", sub:"para em tudo", faz:"andar", vel:.95 }, bicicleta:{ n:"De bicicleta", sub:"sente a subida", faz:"pedalar", vel:1.15 }, carro:{ n:"De carona", sub:"vê pela janela", faz:"seguir", vel:2.5 } }, vel = ()=>(MEIO[G.meio]||MEIO.bicicleta).vel, tempo = m=>{ const t = V.meios[m]; return t<60 ? t+" min" : Math.floor(t/60)+"h"+String(t%60).padStart(2,"0"); };
  const eu = ()=>K.avaPessoa();

  /* ---------- quem anda ---------- */
  const osso = (x0,y0,x1,y1,a,b,s)=>{ const dx = x1-x0, dy = y1-y0, d = Math.min(a+b-.1,Math.hypot(dx,dy)), t = Math.atan2(dy,dx), c = Math.acos(lim((a*a+d*d-b*b)/(2*a*d),-1,1)); return [x0+Math.cos(t+s*c)*a, y0+Math.sin(t+s*c)*a]; };
  const roda = (x,y,r,g,raios)=>{ ctx.strokeStyle = M.carvao; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.stroke(); ctx.strokeStyle = M["cinza-claro"]; ctx.lineWidth = 1.4; for(let i=0;i<raios;i++){ const a = g+i*Math.PI/raios*2; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+Math.cos(a)*(r-2),y+Math.sin(a)*(r-2)); ctx.stroke(); } el(x,y,3.4,3.4,M.chumbo); };
  function cabeca(x,y,p,sem){
    const h = p.hairStyle; if(h==="longo"){ ctx.fillStyle = p.hair; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x-15,y-8,13,30,6) : ctx.rect(x-15,y-8,13,30); ctx.fill(); } if(h==="trancas") for(let i=0;i<4;i++) el(x-11-i*1.5,y+5+i*6,4,4,p.hair); if(h==="coque") el(x-15,y+1,6,6,p.hair); if(h==="crespo"||h==="cacheado"){ el(x-9,y+3,10,11,p.hair); el(x-3,y-3,14,13,p.hair); }
    el(x,y,14,14,p.skin); el(x-7,y+1,8,11,p.hair); el(x-2,y+3,3,3.6,p.skin); el(x+7,y+1,1.7,2.4,M.carvao); ctx.strokeStyle = M.carvao; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(x+6,y+5,4,.2,1.4); ctx.stroke();
    const tem = k=>p.acc===k || (p.accs||[]).includes(k); if(tem("oculos")){ ctx.strokeStyle = M.chumbo; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x+8,y+1,4.6,0,7); ctx.moveTo(x+3.4,y+1); ctx.lineTo(x-3,y); ctx.stroke(); } if(tem("aparelho")) el(x-3,y-1,3,5,M["roupa-azul"]);
    if(sem) return; ctx.fillStyle = M.ouro; ctx.beginPath(); ctx.ellipse(x-1,y-4,17,14,-.05,Math.PI,0); ctx.closePath(); ctx.fill(); rect(x-18,y-6,38,4,M.ouro); rect(x+16,y-6,6,3,tom(M.ouro,.8)); ln(tom(M.ouro,.78),2,x-10,y-9,x,y-15,x+10,y-9); ln(M.carvao,1.4,x+1,y-3,x+3,y+13);
  }
  /* virado para a direita, com o chão em y */
  function ciclista(x,y,rot,sent,quem){
    const p = quem||eu(), a = E.roda+(quem?1.3:0); ctx.save(); ctx.translate(x,y); ctx.scale(sent,1); ctx.rotate(rot*sent); el(0,1,46,5,"rgba(23,35,28,.24)");
    if(p.mob==="cadeira"){
      const m = [31+Math.cos(a)*7,-45+Math.sin(a)*7]; ln(M["madeira-escura"],5,-24,-58,-25,-78); rect(-24,-34,30,5,M.chumbo); ln(M.chumbo,4,-22,-34,-24,-60); ln(M.chumbo,4,6,-32,20,-14,28,-14); ln(M.verde||"#1B7A3E",4.5,44,-13,34,-44,20,-14); roda(44,-13,11,a*2,4);
      ln(p.pants,11,-12,-38,8,-38,16,-18); ln(M.carvao,7,14,-15,23,-15); ln(p.shirt,19,-13,-44,-9,-66); const c = osso(-9,-68,m[0],m[1],20,24,1); ln(tom(p.shirt,.85),7,-9,-68,c[0],c[1]); ln(p.skin,6,c[0],c[1],m[0],m[1]); el(m[0],m[1],3.6,3.6,M.carvao); cabeca(-5,-90,p); roda(-9,-21,21,a,5);
    } else {
      const vb = "#1B7A3E", pe = d=>[-3+Math.cos(a+d)*9,-24+Math.sin(a+d)*9], perna = (d,c)=>{ const q = pe(d), j = osso(-13,-60,q[0],q[1]-3,25,25,-1); ln(c,10,-13,-60,j[0],j[1]); ln(c,8,j[0],j[1],q[0],q[1]-4); ln(M.carvao,6,q[0]-4,q[1],q[0]+7,q[1]); };
      perna(Math.PI, tom(p.pants,.74)); roda(-31,-22,22,a*.8,6); roda(31,-22,22,a*.8,6);
      ln(vb,4.4,-31,-22,-3,-24,-14,-52,-31,-22); ln(vb,4.4,-13,-50,21,-54,-3,-24); ln(vb,4.4,20,-58,31,-22); ln(M.carvao,5,-22,-56,-6,-56); ln(M.carvao,4,20,-58,19,-68,27,-68); el(-3,-24,5,5,M.chumbo); perna(0,p.pants);
      ctx.save(); ctx.translate(-14,-83); ctx.rotate(.35); ctx.fillStyle = M.ouro; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-14,-12,17,28,6) : ctx.rect(-14,-12,17,28); ctx.fill(); rect(-14,2,17,3,tom(M.ouro,.78)); ctx.restore();
      ln(p.shirt,19,-12,-66,0,-88); const c = osso(1,-90,25,-68,17,17,1); ln(tom(p.shirt,.85),7.5,1,-90,c[0],c[1]); ln(p.skin,6,c[0],c[1],25,-68); el(25,-68,3.8,3.8,p.skin); cabeca(6,-112,p);
    }
    ctx.restore();
  }

  /* a pé, em grupo: uma pessoa adulta na frente, o aluno e quem faz romaria */
  function grupo(x,y,sent){
    const w = E.v>0 ? E.roda*46+1 : 0, q = (p,dx,dy,f)=>drawPerson(x+dx*sent, chao(x+dx*sent)+dy, Object.assign({},p,w?{walk:w+dx}:{},f), 2.1, 0), capa = G.efeito&&G.efeito.id==="capa"&&andado(G.km)<G.efeito.ate;
    q(PESSOAS.guia,104,62); q(PESSOAS.romeiro2,-112,64); cruz(x-146*sent,chao(x-146*sent)+30,86); q(eu(),0,78,Object.assign({ hop:true },capa?{ shirt:M.ouro }:{},(G.usou||[]).includes("chapeu")?{ acc:"chapeu", hat:M.palha }:{}));
  }
  /* de carona: pessoa adulta ao volante, aluno no banco de trás */
  function carro(x,y,rot,sent){
    const p = eu(), c = M["roupa-turquesa"], e = tom(c,.8); ctx.save(); ctx.translate(x,y); ctx.scale(sent,1); ctx.rotate(rot*sent); el(0,2,124,7,"rgba(23,35,28,.24)");
    const corpo = (cor,...q)=>{ ctx.fillStyle = cor; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(...q) : ctx.rect(...q.slice(0,4)); ctx.fill(); };
    pg(c,-92,-56,-68,-112,40,-112,78,-56); pg(M.ceu,-78,-58,-60,-104,-8,-104,-8,-58); pg(M.ceu,0,-58,0,-104,36,-104,66,-58);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-78,-58); ctx.lineTo(-60,-104); ctx.lineTo(36,-104); ctx.lineTo(66,-58); ctx.closePath(); ctx.clip(); rect(-48,-62,34,20,p.shirt); cabeca(-32,-78,p,true); rect(10,-66,30,20,M["folha-viva"]); cabeca(22,-84,PESSOAS.guia,true); ln(M.carvao,4,46,-60,40,-74); ctx.restore(); rect(-8,-106,8,50,c);
    corpo(c,-120,-60,240,42,14); corpo(e,-120,-34,240,16,8); ln(e,3,-4,-58,-4,-22); rect(-24,-50,12,4,e); rect(28,-50,12,4,e); el(114,-46,6,8,M.ouro); rect(-120,-52,6,12,M.telha); roda(-70,-20,20,E.roda*1.1,5); roda(72,-20,20,E.roda*1.1,5); ctx.restore();
  }
  const quemVai = (x,y,rot,sent)=>{ if(G.meio==="pe") return grupo(x,y,sent); if(G.meio==="carro") return carro(x,y+8,rot,sent); const x2 = x-128*sent; ciclista(x2, chao(x2)+66, rot, sent, PESSOAS.guia); ciclista(x,y,rot,sent); };

  /* ---------- peças das paradas: x,y no pé, no mundo ---------- */
  const placaM = (x,y,ls,w)=>{ rect(x-w*.38,y-104,6,104,M["cinza-claro"]); rect(x+w*.38-6,y-104,6,104,M["cinza-claro"]); rect(x-w/2-3,y-168,w+6,70,M.branco); rect(x-w/2,y-165,w,64,M.madeira); ls.forEach((t,i)=>txt(t,x,y-133+(i-(ls.length-1)/2)*24,20,M.branco)); };
  const cruz = (x,y,h)=>{ rect(x-3,y-h,6,h,M["madeira-escura"]); rect(x-h*.17,y-h*.8,h*.34,6,M["madeira-escura"]); };
  const PESSOAS = { romeiro1:{ skin:M["pele-4"], hair:M.carvao, hairStyle:"curto", shirt:M.cal, pants:M.jeans, acc:"chapeu" }, romeiro2:{ skin:M["pele-2"], hair:M.castanho, hairStyle:"longo", shirt:M["roupa-azul"], pants:M.grafite, acc:"bone", hat:M.telha }, vo:{ skin:M["pele-3"], hair:M["cinza-claro"], hairStyle:"coque", shirt:M["roupa-roxa"], pants:M.grafite, wheel:true, pack:false }, pai:{ skin:M["pele-3"], hair:M.carvao, hairStyle:"curto", shirt:M["roupa-laranja"], pants:M.jeans }, crianca:{ skin:M["pele-3"], hair:M.carvao, hairStyle:"cacheado", shirt:M.ouro, pants:M["roupa-turquesa"], kid:true, pack:false }, vo2:{ skin:M["pele-4"], hair:M["cinza-claro"], hairStyle:"curto", shirt:M["roupa-azul"], pants:M.grafite, acc:"chapeu", hat:M.palha, mob:"bengala" }, guia:{ skin:M["pele-5"], hair:M.carvao, hairStyle:"crespo", shirt:M["folha-viva"], pants:M.trilha, vest:M["mata-escura"], badge:M.ouro, pack:false } };
  const gente = (n,x,y,anda)=>drawPerson(x,y,Object.assign({},PESSOAS[n],anda?{walk:anda}:{}),2.1,0);
  const PECAS = {
    placa(x,y,c){ placaM(x,y,c.t,c.w||210); },
    romeiros(x,y,c,t){ const a = red?1:Math.min(1,t/2600), d = (1-a)*420, w = a<1 ? t*1 : 0; cruz(x-28+d,y-40,120); gente("romeiro1",x+d,y,w); gente("romeiro2",x+96+d,y+4,w); cruz(x+128+d,y-46,74); },
    familia(x,y,c,t){ gente("vo",x,y); gente("pai",x-64,y-2); gente("crianca",x+62,y+5); },
    /* o que cada ajuda põe na cena */
    sombra(x,y,c,t){ const k = red?1:Math.min(1,t/420); ctx.save(); ctx.translate(x,y); ctx.scale(k,k); arvore(-40,-6,190); rect(20,-62,34,62,M["cinza-claro"]); rect(37,-62,17,62,M.cinza); rect(14,-70,46,9,M.concreto); ln(M["cinza-claro"],4,30,-70,30,-84,42,-84); el(42,-76,2.4,5,M.ceu); el(37,-66,14,3,M.ceu); ctx.restore(); },
    banco(x,y,c,t){ const k = red?1:Math.min(1,t/420); ctx.save(); ctx.translate(x,y); ctx.scale(k,k); for(const q of [-66,60]) rect(q,-118,6,118,M["madeira-escura"]); pg(M.telha,-86,-112,0,-150,86,-112); pg(tom(M.telha,.8),0,-150,86,-112,74,-112,0,-140); rect(-52,-34,104,8,M.madeira); rect(-52,-60,104,7,M.madeira); rect(-46,-28,6,28,M["madeira-escura"]); rect(40,-28,6,28,M["madeira-escura"]); ctx.restore(); },
    guia(x,y,c,t){ const k = red?1:Math.min(1,t/420); ctx.save(); ctx.translate(x,y); ctx.scale(k,k); rect(26,-96,6,96,M["madeira-escura"]); rect(90,-96,6,96,M["madeira-escura"]); rect(16,-124,90,58,M.madeira); rect(21,-119,80,48,M.cal); ln(M["folha-viva"],4,28,-80,46,-104,66,-90,94,-108); el(46,-104,5,5,M.ouro); el(94,-108,5,5,M.telha); ctx.restore(); if(k>=1) gente("guia",x-8,y); },
    banheiro(x,y,c,t){ const k = red?1:Math.min(1,t/420); ctx.save(); ctx.translate(x,y); ctx.scale(k,k); rect(-52,-104,104,104,M.cal); pg(M.telha,-62,-104,0,-132,62,-104); rect(-40,-78,34,78,M["roupa-azul"]); rect(8,-78,34,78,M["roupa-azul"]); rect(-12,-44,3,8,M.branco); rect(36,-44,3,8,M.branco); txt("Banheiro",0,-91,15,"#17231C","center",800); ctx.restore(); },
    lixeira(x,y,c,t){ const k = red?1:Math.min(1,t/420); ctx.save(); ctx.translate(x,y); ctx.scale(k,k); [[-24,M["folha-viva"]],[20,M["roupa-azul"]]].forEach(q=>{ rect(q[0]-16,-52,34,52,q[1]); rect(q[0]-20,-60,42,9,tom(q[1],.8)); rect(q[0]-8,-38,18,18,M.branco); }); ctx.restore(); },
    recuo(x,y,c,t){ const k = red?1:Math.min(1,t/420); ctx.save(); ctx.translate(x,y); ctx.scale(k,k); pg(M["terra-clara"]||M.trilha,-120,0,-96,-26,96,-26,120,0); for(const q of [-104,-52,0,52,104]){ rect(q-3,-30,6,30,M.branco); rect(q-3,-24,6,7,M.telha); } rect(-34,-96,68,40,M["roupa-azul"]); rect(-3,-56,6,56,M["cinza-claro"]); txt("Pare aqui",0,-76,14,M.branco,"center",800); ctx.restore(); },
    multidao(x,y,c,t){ for(let i=0;i<11;i++){ const n = i%3===0?"romeiro2":"romeiro1", dx = (i-5)*62+azar(i)*22, dy = (i%2)*26-10, w = red||t>3200?0:t+i*90; if(i%4===1) cruz(x+dx+16,y+dy-40,104); gente(n,x+dx,y+dy,w); } },
    pedras(x,y,c,t){ gente("romeiro2",x-40,y); gente("crianca",x+40,y+4); [[-8,-46],[4,-50],[12,-44]].forEach(q=>el(x+q[0],y+q[1],7,5,M["cinza-claro"])); },
    bonde(x,y,c,t){ rect(x-3,y-150,6,150,M["madeira-escura"]); rect(x-92,y-186,190,62,M.madeira); txt("Auto-bonde",x+3,y-167,20,M.branco,"center",800); txt("Barueri a Pirapora",x+3,y-142,16,M.branco,"center",700); gente("romeiro1",x-70,y+8); gente("romeiro2",x+70,y+8); rect(x+94,y-22,34,26,M.madeira); rect(x+105,y-28,12,6,M["madeira-escura"]); },
    subindo(x,y,c,t){ const a = red?1:Math.min(1,t/2600), d = (1-a)*300, w = a<1?t:0; gente("vo2",x+d,y,w); gente("romeiro1",x+78+d,y+4,w); gente("crianca",x-66+d,y+6,w); cruz(x+112+d,y-40,96); },
    trecho(x,y,c){ const f = 21, ls = [c.e,c.d], X0 = x; ln(M.branco,4,X0,y-30,X0,y-236); ls.forEach((t,i)=>{ ctx.font = "800 "+f+"px "+SX; const w = ctx.measureText(t).width+30, cx = X0+(i?1:-1)*(w/2+14), cy = y-222; ctx.fillStyle = M.branco; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(cx-w/2,cy-20,w,40,20) : ctx.rect(cx-w/2,cy-20,w,40); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = "#0A2E1E"; ctx.stroke(); txt(t,cx,cy+1,f,"#17231C","center",800); }); },
    ano(x,y,c){ txt(c.t,x,y-284,60,M.branco,"center",800); }
  };
  Object.assign(PECAS, V.pecas ? V.pecas({ K, PECAS, gente, cruz, placaM, chao, PESSOAS, red, mix, lim }) : {});

  /* ---------- a paisagem ---------- */
  const perto = km=>(V.agua||[]).reduce((m,a)=>Math.max(m, lim(Math.min(km-a[0],a[1]-km)/.3+.5,0,1)),0);
  function serra(c,cor,km,by,esc1,x0,x1){ ctx.fillStyle = cor; ctx.beginPath(); ctx.moveTo(x0,by+4); for(let x=x0;x<=x1+22;x+=22) ctx.lineTo(x, by-Math.max(2,(grau(c,km,(x-E.cx)/22)+1.2)*35)); ctx.lineTo(x1+22,by+4); ctx.closePath(); ctx.fill(); }
  function paisagem(olhar,agora){
    const vw = E.vw, k = E.k, x0 = E.cx-E.ox/k-10, x1 = E.cx+(vw-E.ox)/k+10, km = lim(kmDe(E.cx),0,KM), cy = E.cy, alto = cy-E.gf*E.vh/k-20, passado = olhar==="historia" || !!(E.p && E.p.olhares[olhar] && E.p.olhares[olhar].sepia), ag = perto(km), hy = cy-mix(150,196,ag);
    rect(x0,alto,x1-x0,hy-alto+10,M.ceu);
    for(let i=Math.floor((x0-E.cx*.93)/520);i<=(x1-E.cx*.93)/520;i++) nuvem(i*520+E.cx*.93+azar(i)*200, hy-250-azar(i+9)*160, 1+azar(i+3)*.5);
    serra("longe","#A9C7B4",km,hy,1,x0,x1); serra("meio",tom(M["grama-clara"],.92),km,hy,1,x0,x1); serra("perto",M["folha-viva"],km,hy,1,x0,x1);
    /* mata na serra de perto: anda devagar */
    const par = E.cx*.72; for(let i=Math.floor((x0-par)/54);i<=(x1-par)/54+1;i++){ const x = i*54+par+azar(i)*30, h = Math.max(0,(grau("perto",km,(x-E.cx)/22)+1.2)*35), y = hy-h*azar(i+50)*.8; if(h>24) copa(x,y,9+azar(i+7)*7,i%3?M.mata:M.pinho,M["folha-viva"]); }
    rect(x0,hy-12,x1-x0,16,M["mata-escura"]); for(let i=Math.floor((x0-par)/34);i<=(x1-par)/34+1;i++) copa(i*34+par,hy-15-azar(i+2)*7,16+azar(i)*8,i%3?M.mata:M["mata-escura"],M["folha-viva"]);
    /* água sempre ao fundo: larga onde a estrada corre junto dela */
    const am = cy+10; rect(x0,hy,x1-x0,am-hy+420,M["roupa-azul"]); rect(x0,hy,x1-x0,am-hy+420,"rgba(60,63,66,.28)"); for(let i=Math.floor((x0-par)/34);i<=(x1-par)/34+1;i++) el(i*34+par,hy+8,13,10+azar(i)*8,"rgba(47,110,44,.4)");
    const pr = E.cx*.45, cor = red?0:(agora/90)%150; for(let i=Math.floor((x0-pr)/75);i<=(x1-pr)/75+1;i++){ const y = hy+24+azar(i)*Math.max(10,(am-hy-34)); rect(i*75+pr+Math.sin(cor/24+i)*6,y,34+azar(i+1)*40,1.8,i%2?"rgba(255,255,255,.32)":"rgba(10,46,30,.22)"); }
    if(ag>.4 && !passado) for(let i=Math.floor((x0-pr)/300);i<=(x1-pr)/300+1;i++) if(azar(i+20)>.45){ const x = i*300+pr, y = hy+52; for(let j=0;j<7;j++) el(x+(azar(i*9+j)-.5)*150,y+(azar(i*7+j)-.5)*26,26,5,j%2?M.grama:M["folha-viva"]); }
    /* barranco: esconde mais água onde o rio está longe */
    const marg = x=>{ const p = perto(kmDe(x)); return V.seco && p<1 ? Math.min(mix(hy+3,chao(x)-30,p*p), chao(x)-30)-10*p*Math.sin(x/260) : chao(x)-mix(66,30,p)-10*Math.sin(x/260); }; ctx.fillStyle = M.grama; ctx.beginPath(); ctx.moveTo(x0,E.cy+900); for(let x=x0;x<=x1+30;x+=30) ctx.lineTo(x,marg(x)); ctx.lineTo(x1+30,E.cy+900); ctx.closePath(); ctx.fill();
    const livre = x=>!paradas.some(p=>Math.abs(x-X(p.km))<(p.vao||330));
    for(let i=Math.floor(x0/92);i<=x1/92+1;i++){ const x = i*92+azar(i)*60, q = perto(kmDe(x)); if(!livre(x) || azar(i+31)<.25+q*.5) continue; const y = chao(x)-22-azar(i+4)*22, h = 130+azar(i+5)*120, d = alt(kmDe(x)); (d>760 && i%3) ? eucaL(x,y,h*1.35) : arvore(x,y,h); }
    for(let x=Math.floor(x0/18)*18,i=x/18;x<x1;x+=18,i++) capim(x,x+17,chao(x+9)-1,15,i%4?[M["folha-viva"],M.grama]:[M.trilha,M["folha-viva"]],8);
    /* defesa listrada onde a água está perto */
    if(!passado && !V.semDefesa) for(let i=Math.floor(x0/46);i<=x1/46+1;i++){ const x = i*46, q = perto(kmDe(x)); if(q<.6) continue; const y = chao(x), y2 = chao(x+46); pg(i%2?M.ouro:M.carvao,x,y-30,x+46.5,y2-30,x+46.5,y2-17,x,y-17); if(i%3===0) rect(x,y-17,6,17,M.chumbo); }
    estrada(x0,x1,passado);
  }
  function faixa(x0,x1,a,b,c){ ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x0,chao(x0)+a); for(let x=x0;x<=x1+24;x+=24) ctx.lineTo(x,chao(x)+a); for(let x=x1+24;x>=x0;x-=24) ctx.lineTo(x,chao(x)+b); ctx.closePath(); ctx.fill(); }
  function estrada(x0,x1){ const terra = km=>V.piso==="terra" || (V.terra||[]).some(a=>km>=a[0]&&km<=a[1]), T = terra(kmDe(E.cx));
    faixa(x0,x1,0,150,T?M.trilha:M.cinza); if(T){ for(let i=Math.floor(x0/64);i<=x1/64+1;i++){ const x = i*64+azar(i)*40; el(x,chao(x)+20+azar(i+3)*110,10+azar(i)*12,3,tom(M.trilha,.86)); } faixa(x0,x1,0,5,tom(M.trilha,.8)); }
    else { for(let i=Math.floor(x0/60);i<=x1/60+1;i++){ const x = i*60; pg(i%2?M.branco:M["cinza-claro"],x,chao(x)-1,x+60.5,chao(x+60)-1,x+60.5,chao(x+60)+8,x,chao(x)+8); } faixa(x0,x1,112,117,M.ouro); faixa(x0,x1,123,128,M.ouro); }
    faixa(x0,x1,150,1400,M["folha-viva"]); for(let i=Math.floor(x0/18);i<x1/18;i++) capim(i*18,i*18+17,chao(i*18+9)+158,17,[M.mata,M["folha-viva"],M.grama],8);
    for(let i=Math.floor(x0/210);i<=x1/210+1;i++){ const x = i*210+azar(i)*120; copa(x,chao(x)+230+azar(i+8)*120,26+azar(i+2)*22,M.mata,M["folha-viva"]); }
  }
  function pecas(p,olhar,agora){
    const x = X(p.km), y = chao(x), g = G.paradas[p.id]||{}, C = Object.assign({},p.cena); let l = (p.cena||[]).concat(olhar!=="hoje" && p.olhares[olhar] ? p.olhares[olhar].cena||[] : []);
    if(olhar==="historia") l = l.filter(q=>!q.hoje); 
    l.slice().sort((a,b)=>(a.y||0)-(b.y||0)).forEach(q=>{ const kk = p.id+olhar+q.p+q.x; if(!E.pecas[kk]) E.pecas[kk] = agora; const px = x+(q.x||0)*(q.fixo?1:dir); PECAS[q.p](px, chao(px)+(q.y==null?-4:q.y), q, agora-E.pecas[kk], g); });
  }
  function cena(olhar,agora){
    paisagem(olhar,agora); const w = E.vw/E.k; paradas.forEach(p=>{ if(Math.abs(X(p.km)-E.cx)<w+600) pecas(p, p===E.p ? olhar : "hoje", agora); });
    if(!E.p) (V.passa||[]).forEach(q=>{ const x = X(q.km); if(Math.abs(x-E.cx)<w+300) PECAS[q.p](x,chao(x)+(q.y||0),q,1e5); });
    const y = chao(E.x)+74, rot = Math.atan2(chao(E.x+40)-chao(E.x-40),80); if(E.it) E.it.desenha(E.it.x, agora); if(G.madrugada) procissao(agora); quemVai(E.x,y,rot,dir); tempoFeio(agora);
    if(olhar==="historia" || (E.p && E.p.olhares[olhar] && E.p.olhares[olhar].sepia)){ ctx.save(); ctx.globalCompositeOperation = "color"; ctx.fillStyle = M.palha; ctx.fillRect(E.cx-9999,E.cy-9999,19998,19998); ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = "rgba(243,238,228,.18)"; ctx.fillRect(E.cx-9999,E.cy-9999,19998,19998); ctx.restore(); }
  }
  /* o tempo do caminho: madrugada com lanternas, chuva passageira e neblina na serra */
  const horaMin = ()=>{ const s = (G.madrugada ? V.madrugada||"05:00" : V.saida||"07:00").split(":"); return +s[0]*60+ +s[1]+Math.round(andado(G.km)/KM*(V.meios[G.meio]||65)); };
  const escuro = ()=>G.madrugada ? lim((380-horaMin())/70,0,1) : 0, luzes = [];
  function procissao(agora){ luzes.length = 0; if(escuro()<=0) return; const lamp = (x,y,r)=>{ luzes.push([x,y,r]); rect(x-5,y-7,10,14,M.ouro); rect(x-7,y-10,14,4,M.carvao); rect(x-7,y+6,14,4,M.carvao); };
    for(let i=0;i<9;i++){ const x = E.x+dir*(330+i*120+azar(i)*40), y = chao(x)+40+(i%3)*14; gente(i%2?"romeiro1":"romeiro2",x,y,E.v>0||!red?agora+i*80:0); if(i%3===1) cruz(x+18,y-40,96); lamp(x-24*dir,y-46,62); } lamp(E.x+30*dir,chao(E.x)+34,96); lamp(E.x+128*dir,chao(E.x)+18,80); }
  function tempoFeio(agora){ const x0 = E.cx-E.ox/E.k-20, x1 = E.cx+(E.vw-E.ox)/E.k+20, y0 = E.cy-E.gf*E.vh/E.k-20, y1 = E.cy+(1-E.gf)*E.vh/E.k+20, n = escuro();
    if(n>0){ const N = E.noite = E.noite||document.createElement("canvas"), g = N.getContext("2d"), cv = ctx.canvas; if(N.width!==cv.width || N.height!==cv.height){ N.width = cv.width; N.height = cv.height; } const veu = (a,m)=>{ g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation = "source-over"; g.clearRect(0,0,N.width,N.height); g.fillStyle = M.carvao; g.fillRect(0,0,N.width,N.height); g.globalCompositeOperation = "destination-out"; g.setTransform(ctx.getTransform()); g.beginPath(); luzes.forEach(l=>{ g.moveTo(l[0]+l[2]*m,l[1]); g.arc(l[0],l[1],l[2]*m,0,7); }); g.fill(); ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.globalAlpha = a*n; ctx.drawImage(N,0,0); ctx.restore(); }; veu(.42,1.5); veu(.42,.92); for(let i=0;i<46;i++){ const x = x0+azar(i)*(x1-x0), y = y0+azar(i+60)*(y1-y0)*.3; ctx.globalAlpha = n*(.5+azar(i+9)*.5); el(x,y,1.8,1.8,M.branco); } ctx.globalAlpha = 1; }
    const f = G.efeito; if(!f || andado(G.km)>f.ate || E.p) return; const q = lim((f.ate-andado(G.km))/.25,0,1);
    if(f.id==="capa"){ ctx.globalAlpha = .22*q; rect(x0,y0,x1-x0,y1-y0,M.grafite); ctx.globalAlpha = .75*q; const p = red?0:(agora/2.2)%90; for(let i=0;i<120;i++){ const x = x0+azar(i)*(x1-x0), y = y0+((azar(i+40)*(y1-y0)+p*(5+i%3))%(y1-y0)); ln(M.branco,1.6,x,y,x-5,y+20); } ctx.globalAlpha = 1; }
    if(f.id==="lanterna"){ for(let j=0;j<3;j++){ const y = chao(E.cx)-30-j*105, d = red?0:Math.sin(agora/2600+j)*60; ctx.globalAlpha = .4*q; ctx.fillStyle = M.branco; ctx.beginPath(); const p = 260, a0 = Math.floor(x0/p)-2, a1 = x1/p+2; ctx.moveTo(a0*p,y+26); for(let i=a0;i<=a1;i++) ctx.quadraticCurveTo(i*p+p/2+d,y-70-azar(i+j*50)*34,(i+1)*p,y-6+azar(i*3+j)*10); ctx.lineTo((Math.floor(a1)+1)*p,y+40); for(let i=Math.floor(a1);i>=a0;i--) ctx.quadraticCurveTo(i*p+p/2+d,y+54+azar(i+j*20)*20,i*p,y+36); ctx.fill(); } ctx.globalAlpha = .5*q; pg(M.ouro,E.x+30*dir,chao(E.x)+6,E.x+430*dir,chao(E.x)-64,E.x+430*dir,chao(E.x)+84,E.x+30*dir,chao(E.x)+16); ctx.globalAlpha = 1; }
  }
  /* quem guia voa junto; some quando o aluno anda depressa */
  function lider(agora,dt){
    if(E.fase==="mochila") return;
    const f = E.falando, bx = f && f.x!=null ? f.x : E.x+dir*150, by = f ? chao(E.x)-(f.y||215) : chao(E.x)-250, alvo = E.lsai ? [E.x+dir*1500, chao(E.x)-1100] : [bx,by]; if(!E.li) E.li = [E.x-dir*500, by-200]; const v = red ? 1 : Math.min(1,dt/(E.lsai?900:260)); E.li[0] += (alvo[0]-E.li[0])*v; E.li[1] += (alvo[1]-E.li[1])*v;
    if(E.lsai && !red && Math.abs(E.li[0]-E.x)>1300) return; if(E.lsai && red) return; o.lider(ctx, E.li[0], E.li[1]+(red?0:Math.sin(agora/300)*6), f?f.e||"alegre":"alegre", dir, agora);
  }
  /* cortina de mata que passa na frente: esconde a troca de cena */
  function cortina(p,vw,vh,dpr){ if(p<=0||p>=2) return; ctx.save(); ctx.setTransform(dpr,0,0,dpr,0,0); const r = Math.max(70,vh*.13), W = vw+r*4, x0 = dir<0 ? -W-r*2+p*(W+r*2) : vw+r*2-p*(W+r*2); rect(x0+r*.6,0,W-r*1.2,vh,M["mata-escura"]); const nx = Math.ceil(W/(r*.95)), ny = Math.ceil(vh/(r*.8)); for(let i=0;i<=nx;i++) for(let j=-1;j<=ny;j++) copa(x0+i*r*.95+(j%2)*r*.4,j*r*.8+azar(i*13+j)*r*.3,r*(.62+azar(i*7+j)*.22),(i+j)%3?M.mata:M["mata-escura"],M["folha-viva"]); ctx.restore(); }

  /* ---------- câmera e quadro ---------- */
  const P_ = { tela:(x,y)=>[E.ox+(x-E.cx)*E.k, E.gf*E.vh+(y-E.cy)*E.k], k:()=>E.k, topo:()=>{ const p = via.querySelector('.via-p'); return p && !via.hidden ? p.offsetTop+p.offsetHeight+10 : 8; } };
  function camera(vw,vh,dt){
    const pe = vh>vw*1.1, base = { k:Math.max(.46,Math.min(1.3,Math.max(Math.min(vw/980,vh/640),pe?Math.min(vw/500,vh/980):0))), ox:vw/2-dir*(K.PALCO.on?0:vw*(pe?.2:.14)), gf:pe?.64:vh<=480?.66:.74 }, a = K.camAlvo(base), muda = E.vw!==vw||E.vh!==vh||!E.k, s = muda||red ? 1 : .09, f = K.PALCO.on && K.PALCO.foco;
    E.vw = vw; E.vh = vh; E.k += (a.k-E.k)*s; E.ox = muda ? a.ox : mix(E.ox,a.ox,s); E.gf = mix(muda?a.gf:E.gf,a.gf,s); const cx = f ? (f.x0+f.x1)/2 : E.x, cy = chao(f ? (f.x0+f.x1)/2 : E.x);
    E.cx = E.cx==null||red ? cx : mix(E.cx,cx,f?.09:1-Math.pow(.86,dt/16)); E.cy = E.cy==null||red ? cy : mix(E.cy,cy,.12); if(!f && !red && Math.abs(E.cx-E.x)<1.5) E.cx = E.x;
  }
  function frame(dt,agora,vw,vh,dpr){
    E.dpr = dpr; E.t = agora; if(E.mp){ MP.frame(dt,agora,vw,vh,dpr); E.vw = vw; E.vh = vh; K.palPos(); return; } anda(dt); camera(vw,vh,dt); const tr = ()=>ctx.setTransform(dpr*E.k,0,0,dpr*E.k,(E.ox-E.cx*E.k)*dpr,(E.gf*vh-E.cy*E.k)*dpr); tr();
    if(E.tr<1){ E.tr = red ? 1 : Math.min(1,E.tr+dt/700); }
    if(E.tr<1){ cena(E.antes,agora); const p = E.p, c = P_.tela(p?X(p.km):E.x, (p?chao(X(p.km)):chao(E.x))-130), R = Math.hypot(vw,vh)*(E.tr*E.tr*(3-2*E.tr)); ctx.save(); ctx.setTransform(dpr,0,0,dpr,0,0); ctx.beginPath(); ctx.arc(c[0],c[1],R,0,7); ctx.clip(); tr(); cena(E.olhar,agora); ctx.restore(); ctx.save(); ctx.setTransform(dpr,0,0,dpr,0,0); ctx.beginPath(); ctx.arc(c[0],c[1],R,0,7); ctx.lineWidth = 5; ctx.strokeStyle = M.ouro; ctx.stroke(); ctx.restore(); tr(); }
    else cena(E.olhar,agora);
    lider(agora,dt); const f = andado(kmDe(E.x))-(KM-.09); if(f>0 && o.chega) cortina(Math.min(1,f/.085),vw,vh,dpr); ctx.setTransform(1,0,0,1,0,0); K.palPos();
  }

  /* ---------- andar ---------- */
  const inclina = ()=>{ const k = kmDe(E.x), d = ida?.06:-.06; return (alt(lim(k+d,0,KM))-alt(lim(k-d,0,KM)))/120; };
  function anda(dt){
    const g = inclina(), ped = E.fase==="anda" && (E.seg||E.auto||E.tecla), pp = prox(), falta = pp ? (X(pp.km)-E.x)*dir : 1e6, alvo = ped ? .4*vel()*lim(1-g*(G.meio==="carro"?3:7),.62,1.5)*lim(falta/900,vel()>2?.35:.8,1) : 0; E.v += (alvo-E.v)*Math.min(1,dt/(ped?320:380)); if(!ped && E.v<.006) E.v = 0; if(!E.v || E.fase!=="anda") return;
    E.x += dir*E.v*dt*(E.vel||1); E.roda += E.v*dt/22; G.km = lim(kmDe(E.x),0,KM); const p = prox();
    if(p && (X(p.km)-E.x)*dir<(p.freia||150)){ E.auto = E.seg = E.tecla = false; E.v = 0; para_(p); return; }
    if(Math.abs(G.km-E.ult)>.3){ E.ult = G.km; salva(); }
    if(DV && !G.desvio && andado(G.km)>=andado(DV.km) && andado(G.km)<andado(DV.km)+.4 && o.desvio && o.desvio(DV)){ E.auto = E.seg = E.tecla = false; E.v = 0; bifurca(); return; }
    const it = fila()[(G.usou||[]).length]; if(it && andado(G.km)>=it.em && andado(G.km)<it.em+1){ E.auto = E.seg = E.tecla = false; E.v = 0; usa(it.id); return; }
    if(MP && !G.fechou && andado(G.km)>=FIM-.42 && !prox()){ E.auto = E.seg = E.tecla = false; E.v = 0; caderno(); return; }
    if(andado(G.km)>=FIM-.005) fim(); else hud();
  }
  function fim(){ if(E.fase==="fim") return; E.fase = "fim"; E.auto = E.seg = E.tecla = false; G.feita = true; G.meios[G.meio] = true; if(o.chega) G.km = ida?KM:0; salva(); o.mede("fim"); via.hidden = true; o.chegou(E); }

  /* ---------- parada e três olhares ---------- */
  const IC = { historia:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5v5h5M4.6 10a8 8 0 1 1-.4 4M12 8v4.5l3 2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>', cultura:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="2.8" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="16.5" cy="16" r="2.8" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>', turismo:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21c-4-5-7-8-7-11.5A7 7 0 0 1 19 9.500C19 13 16 16 12 21z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><circle cx="12" cy="9.500" r="2.500" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>' }, NOME = { historia:"História", cultura:"Cultura", turismo:"Turismo" };
  const est = p=>G.paradas[p.id] = G.paradas[p.id]||{ vistos:[] };
  function para_(p){
    E.fase = "para"; E.p = p; E.olhar = "hoje"; est(p); salva(); hud(); const f = p.foco||[-300,260]; E.foco = { x0:X(p.km)+Math.min(f[0]*dir,f[1]*dir), x1:X(p.km)+Math.max(f[0]*dir,f[1]*dir), alto:p.alto||325, pe:92 };
    E.falando = { e:"pensativo", x:X(p.km)+dir*40, y:p.voo||250 }; fala(p.pergunta, ()=>{ E.falando = null; E.lsai = true; olhares(p); }, p.bt||"Olhar");
  }
  const fala = (t,ao,bt)=>palco(zera({ foco:E.foco, baloes:[{ quem:o.nomeLider, t, x:()=>E.li?E.li[0]:E.x, y:()=>(E.li?E.li[1]:0)-62, w:110, alto:120, bt:bt||"Vamos", ao }], toca:ao }));
  const zera = c=>Object.assign({ baloes:[], alvos:[], faixa:"", foco:null, evita:()=>[[E.x-46,chao(E.x)-60,E.x+46,chao(E.x)+76]], pronto:null, livre:false, sr:"", toca:null, mundo:P_, semFoco:false }, c);
  function troca(q){ if(q===E.olhar) return; E.antes = E.olhar; E.olhar = q; E.tr = 0; Object.keys(E.pecas).forEach(k=>delete E.pecas[k]); }
  function olhares(p){
    const g = est(p), at = E.olhar==="hoje" ? null : E.olhar, L = at && p.olhares[at];
    const bts = ["historia","cultura","turismo"].map(k=>'<button type="button" class="pal-o" data-o="'+k+'" aria-pressed="'+(k===at)+'">'+IC[k]+NOME[k]+'</button>').join("");
    const meio = !at ? '<p class="pal-t">'+esc(p.convite||"O mesmo lugar, três olhares. Toque em um.")+'</p>' : '<p class="pal-t">'+esc(L.fala)+'</p>';
    palco(zera({ foco:E.foco, faixa:meio+'<div class="pal-ops pal-tri">'+bts+'</div>'+(at?'<div class="pal-ops"><button type="button" class="pal-o vai" data-g="1">Guardar este olhar</button></div>':''), semFoco:!!at, sr:(at?NOME[at]+". ":"")+(at?L.fala:""), baloes:at && L.quem ? [Object.assign({ w:70, alto:110 }, L.quem, { x:X(p.km)+L.quem.x*dir, y:chao(X(p.km))-L.quem.y })] : [],
      pronto:f=>{ f.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{ const k = b.dataset.o; if(!g.vistos.includes(k)) g.vistos.push(k); o.mede("olhar", p.id+":"+k+(g.vistos.length>1?" (depois do primeiro)":"")); K.SFX.vira(); salva(); troca(k); olhares(p); foca('[data-o="'+k+'"]'); });
        const s = f.querySelector("[data-g]"); if(s) s.onclick = ()=>guarda(p,at); } }));
  }
  const foca = q=>{ const b = document.querySelector("#palF "+q); if(b) b.focus({ preventScroll:true }); };
  function guarda(p,k){ const g = est(p); g.guardou = k; G.cad[p.id] = k; salva(); o.mede("guardou", p.id+":"+k); K.SFX.carimbo(); palcoFecha(); troca("hoje"); via.querySelector("#viaCad").classList.add("cheio"); diz("Guardado no caderno: "+NOME[k]+"."); setTimeout(()=>{ E.p = null; E.lsai = false; E.li = null; E.fase = "anda"; hud(); via.querySelector("#viaPed").focus({ preventScroll:true }); }, red?50:750); }

  /* ---------- alto da tela e pedal ---------- */
  const FALAS = (!ida && V.falasVolta) || V.falas || {}, via = document.getElementById("via"), diz = t=>document.getElementById("cenaSr").textContent = t, G0 = D.alt.map((a,i)=>[i*.25/KM, (a-D.altMin)/(D.altMax-D.altMin)]), esq = dir<0;
  const px = f=>esq ? 100-f*100 : f*100, PERFIL = G0.map(p=>[px(ida?p[0]:1-p[0]), 30-p[1]*18]);
  const caminho = ate=>{ const l = PERFIL.filter((_,i)=>{ const f = i*.25/KM; return ida ? f<=ate : 1-f<=ate; }); return l.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(""); };
  function montaHud(){
    via.innerHTML = '<div class="via-p"><div class="via-n"><b>'+esc(esq?para.nome:de.nome)+'</b><span id="viaKm"></span><b>'+esc(esq?de.nome:para.nome)+'</b></div><svg viewBox="0 -2 100 36" preserveAspectRatio="none" aria-hidden="true"><path class="via-a" d="'+caminho(2)+'L'+PERFIL[PERFIL.length-1][0].toFixed(1)+' 34L'+PERFIL[0][0].toFixed(1)+' 34z"/><path class="via-r" d="'+caminho(2)+'"/><path class="via-f" id="viaF"/></svg>'+paradas.map(p=>'<i class="via-d" data-p="'+p.id+'"></i>').join("")+'<i class="via-e" id="viaE"></i></div>'
      +'<div class="via-l"><span class="via-t" id="viaH"></span><span class="via-t" id="viaA"></span><span class="via-t" id="viaCad"></span><button type="button" class="via-t" id="viaX">Sair</button></div>'
      +'<button type="button" class="via-ped" id="viaPed" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(esq?"M15 4L6 12l9 8z":"M9 4l9 8-9 8z")+'" fill="currentColor"/></svg><span></span></button><p class="via-dica" id="viaDica">Um toque curto segue sozinho</p>';
    via.querySelector("#viaX").onclick = ()=>{ salva(); o.sair(); };
    const b = via.querySelector("#viaPed"); let t0 = 0, ini = false;
    b.addEventListener("pointerdown", e=>{ e.preventDefault(); t0 = performance.now(); ini = E.auto; E.auto = false; E.seg = true; try{ b.setPointerCapture(e.pointerId); }catch(x){} pinta(); });
    const solta = ()=>{ if(!E.seg) return; E.seg = false; if(performance.now()-t0<260) E.auto = !ini; pinta(); }; b.addEventListener("pointerup", solta); b.addEventListener("pointercancel", ()=>{ E.seg = false; pinta(); });
    b.addEventListener("click", e=>{ if(e.detail===0){ E.auto = !E.auto; pinta(); } }); b.addEventListener("contextmenu", e=>e.preventDefault());
  }
  function pinta(){ const b = via.querySelector("#viaPed"), a = E.auto||E.seg||E.tecla; if(!b) return; b.setAttribute("aria-pressed", String(!!E.auto)); b.classList.toggle("on", !!a); b.lastElementChild.textContent = E.auto ? "Toque para parar" : "Segure para "+(MEIO[G.meio]||MEIO.bicicleta).faz; }
  function hud(){
    const km = G.km, f = andado(km)/KM, q = id=>via.querySelector(id), t = horaMin(); const n = v=>v.toFixed(1).replace(".",",").replace(",0","");
    const i = lim(f*(PERFIL.length-1),0,PERFIL.length-1), a = Math.floor(i), P0 = ida?PERFIL[a]:PERFIL[PERFIL.length-1-a]; q("#viaKm").textContent = n(andado(km))+" km de "+n(KM)+" km"; q("#viaF").setAttribute("d",caminho(f)); q("#viaE").style.cssText = "left:calc(14px + (100% - 28px)*"+px(f)/100+");bottom:"+(8+(32-(30-(alt(km)-D.altMin)/(D.altMax-D.altMin)*18)-2+2)/36*42)+"px";
    q("#viaH").textContent = Math.floor(t/60)+"h"+String(t%60).padStart(2,"0"); q("#viaA").innerHTML = Math.round(alt(km))+" m <small>de altitude</small>"; const c = Object.keys(G.cad).length; q("#viaCad").textContent = "Caderno "+c; via.querySelectorAll(".via-d").forEach(d=>{ const p = paradas.find(z=>z.id===d.dataset.p), h = (alt(p.km)-D.altMin)/(D.altMax-D.altMin); d.style.cssText = "left:calc(14px + (100% - 28px)*"+px(andado(p.km)/KM)/100+");bottom:"+(8+(2+h*18+2)/36*42)+"px"; d.classList.toggle("ok",feita(p)); });
    via.classList.toggle("parado", E.fase!=="anda"); pinta();
  }
  const tecla = (e,v)=>{ if(e.target && e.target.id==="viaPed" && /^(Enter| )$/.test(e.key)) return; if(/^(ArrowLeft|ArrowRight|a|d|A|D)$/.test(e.key) && E.fase==="anda" && !via.hidden){ e.preventDefault(); E.tecla = v; if(v) E.auto = false; pinta(); } };
  const kd = e=>tecla(e,true), ku = e=>tecla(e,false); addEventListener("keydown",kd); addEventListener("keyup",ku);
  const cv = document.getElementById("map"), pd = ()=>{ if(E.fase==="anda" && !via.hidden){ E.auto = false; E.seg = true; pinta(); } }, pu = ()=>{ if(E.seg){ E.seg = false; pinta(); } }; cv.addEventListener("pointerdown",pd); addEventListener("pointerup",pu); addEventListener("blur",()=>{ E.seg = E.tecla = false; pinta(); });
  /* ---------- começo: o mapa, o jeito de ir e a mochila ---------- */
  const IT = {
    agua:["Água",'<path d="M9 3h6v3l2 3v11a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 20V9l2-3zM7 13h10"/>'], chapeu:["Chapéu",'<path d="M2.5 16c5 3.5 14 3.5 19 0M6.5 15.5C7 7 9 6 12 6s5 1 5.5 9.5"/>'], lanche:["Lanche",'<path d="M12 8c-6-3-8 2-7 6s4 7 7 5.5c3 1.5 6-1.5 7-5.5s-1-9-7-6zM12 8c0-3 1.5-4.5 4-5"/>'],
    capa:["Capa de chuva",'<path d="M12 3c-3 0-4 2-4 4L4 19h16L16 7c0-2-1-4-4-4zM12 10v9M8 7h8"/>'], saco:["Saco de lixo",'<path d="M9 3l3 3 3-3M12 6c-6 3-8 8-7 13 0 1.5 1 2 2 2h10c1 0 2-.5 2-2 1-5-1-10-7-13z"/>'], lanterna:["Lanterna",'<path d="M3 10h9l5-4v12l-5-4H3zM20 8l1.5-1M20 12h2M20 16l1.5 1"/>'] };
  const icone = k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+IT[k][1]+'</g></svg>';
  const veMapa = (caixa,linhas,marcas,sobre)=>{ E.mp = true; Object.assign(MP.Q,{ caixa, linhas, marcas, sobre:sobre||null }); via.classList.add("mapa"); }, saiMapa = ()=>{ E.mp = false; via.classList.remove("mapa"); };
  const marcaPonta = (p,l)=>({ p:RM.lugares[p.mapa].p, tipo:"ponta", nome:p.nome, lado:p.lado||l }), pontas = ()=>{ const a = V.pontas.map(p=>RM.lugares[p.mapa].p[0]); return V.pontas.map((p,i)=>marcaPonta(p, a[i]===Math.min(...a) ? "b" : "d")); };
  const noKm = km=>{ const l = LINHA.kms, i = lim(km/.25,0,l.length-1), a = Math.floor(i), b = Math.min(l.length-1,a+1); return [mix(l[a][0],l[b][0],i-a), mix(l[a][1],l[b][1],i-a)]; };
  const folga = (c,f)=>[c[0]-f,c[1]-f,c[2]+f,c[3]+f], tela_ = c=>palco(zera(Object.assign({ evita:null, mundo:MP.mundo, limpo:true },c)));
  function escolheMeio(){
    E.fase = "mapa"; hud(); const t0 = performance.now(), traco = red ? 1 : n=>lim((n-t0-500)/2200,0,1), pts = ida ? LINHA.pts : LINHA.pts.slice().reverse(); MP.Q.longe = true;
    veMapa(folga(MP.caixa(LINHA.pts),.02), [{ pts, cor:M.ouro, larg:7, t:traco }], pontas());
    const bt = m=>'<button type="button" class="pal-o via-m" data-m="'+m+'"><b>'+MEIO[m].n+'</b><span>'+tempo(m)+', '+MEIO[m].sub+'</span></button>';
    tela_({ faixa:'<p class="pal-t">Como você vai de '+esc(de.nome)+' a '+esc(para.nome)+'?</p><div class="pal-ops via-ms">'+["pe","bicicleta","carro"].filter(m=>V.meios[m]).map(bt).join("")+(V.barco && RM.rio?'<button type="button" class="pal-o via-m" data-m="barco"><b>De barco?</b><span>Siga o rio e descubra</span></button>':'')+'</div><p class="pal-n via-cr">'+esc(RM.curto||RM.credito)+'</p>',
      pronto:f=>{ f.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{ K.SFX.act(); const m = b.dataset.m; o.mede("meio",m); if(m==="barco") return seguirRio(); G.meio = m; salva(); mochila(); }); } });
  }
  /* o rio, com o dedo, até a barragem */
  function seguirRio(){
    const R = ida ? RM.rio : RM.rio, n = R.length-1; let i = 0, fim_ = false; const cur = ()=>MP.P(R[Math.min(n,Math.floor(i))]);
    veMapa(folga(MP.caixa(R),.03), [{ pts:R, cor:M.ceu, larg:4 }, { pts:R, cor:M["roupa-azul"], larg:9, t:()=>Math.max(.001,i/n) }], [{ p:RM.lugares.barragem.p, tipo:"ponto", nome:"Barragem", lado:"b" }, marcaPonta(V.pontas[0].mapa==="centro"?V.pontas[0]:V.pontas[1],"e")],
      (agora,g)=>{ const p = MP.mundo.tela(...cur()), s = 1.25*g; ctx.save(); ctx.translate(p[0],p[1]+(red?0:Math.sin(agora/300)*2)); ctx.scale(s,s); pg("#0A2E1E",-25,-3,25,-3,16,14,-16,14); pg(M.madeira,-20,0,20,0,13,11,-13,11); rect(-1.5,-28,3,28,M["madeira-escura"]); pg(M.branco,3,-27,3,-6,19,-6); ctx.restore(); });
    const passa = q=>{ i = lim(q,i,n); if(i>=n-.5 && !fim_){ fim_ = true; G.rio = true; salva(); K.SFX.act(); o.mede("rio"); acaba(); } };
    const acaba = ()=>tela_({ faixa:'<p class="pal-t">Por aqui não passa. A barragem fecha o rio.</p><p class="pal-n">'+esc(V.barco.fim)+'</p><div class="pal-ops"><button type="button" class="pal-o vai" id="rioV" data-focus>Escolher outro jeito</button></div>', pronto:f=>f.querySelector("#rioV").onclick=()=>escolheMeio() });
    tela_({ semFoco:false, alvos:[{ id:"barco", x:()=>cur()[0], y:()=>cur()[1]-4, w:1, h:1, rot:"Barco. Arraste pelo rio ou toque para avançar", cls:"vz", ao:()=>passa(i+n/6), arrasta:{ move:(x,y)=>{ let b = i, d = 90; for(let k=Math.floor(i);k<=Math.min(n,Math.floor(i)+12);k++){ const q = MP.P(R[k]), e = Math.hypot(q[0]-x,q[1]-y); if(e<d){ d = e; b = k; } } passa(b); }, solta:()=>{} } }],
      faixa:'<p class="pal-t">Leve o barco pelo Tietê, com o dedo.</p><div class="pal-ops"><button type="button" class="pal-o" id="rioA">Avançar um pouco</button><button type="button" class="pal-o" id="rioS">Voltar</button></div>', pronto:f=>{ f.querySelector("#rioA").onclick = ()=>passa(i+n/6); f.querySelector("#rioS").onclick = ()=>escolheMeio(); } });
  }
  function mochila(){
    saiMapa(); E.fase = "mochila"; hud(); E.x = X(G.km); E.cx = null; E.falando = null; E.lsai = false; const L = G.mochila = []; const ped = ()=>{
      palco(zera({ foco:{ x0:E.x-250, x1:E.x+250, alto:230, pe:100 }, limpo:true, semFoco:L.length>0, faixa:'<p class="pal-t">Leve três coisas na mochila. <span class="via-q">'+L.length+' de 3</span></p><div class="pal-ops pal-tri via-moc">'+Object.keys(IT).map(k=>'<button type="button" class="pal-o" data-k="'+k+'" aria-pressed="'+L.includes(k)+'"'+(L.length>2&&!L.includes(k)?" disabled":"")+'>'+icone(k)+IT[k][0]+'</button>').join("")+'</div>'+(L.length>2?'<div class="pal-ops"><button type="button" class="pal-o vai" id="mocV">Pôr nas costas</button></div>':''),
        pronto:f=>{ f.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{ const k = b.dataset.k, i = L.indexOf(k); if(i>=0) L.splice(i,1); else if(L.length<3) L.push(k); K.SFX.item(); ped(); foca('[data-k="'+k+'"]'); }); const v = f.querySelector("#mocV"); if(v) v.onclick = ()=>{ G.madrugada = G.meio==="pe" && L.includes("lanterna"); salva(); K.SFX.carimbo(); parte(); }; } })); }; ped();
  }
  function parte(){
    E.fase = "conversa"; hud(); E.li = null; E.falando = { e:"alegre", y:235 }; const F = FALAS, vai = ()=>{ palcoFecha(); E.falando = null; E.fase = "anda"; hud(); via.querySelector("#viaPed").focus({ preventScroll:true }); };
    if(G.madrugada) o.mede("madrugada"); palco(zera({ foco:{ x0:E.x-260, x1:E.x+260, alto:320, pe:92 }, baloes:[{ quem:o.nomeLider, t:G.madrugada ? "São 5 da manhã. Olhe quantas lanternas já estão na estrada!" : (F.meio&&F.meio[G.meio])||F[ida?"sai":"volta"]||V.nome, x:()=>E.li?E.li[0]:E.x, y:()=>(E.li?E.li[1]:0)-62, w:110, alto:120, bt:"Vamos", ao:vai }], toca:vai }));
  }
  /* ---------- a mochila abre uma cena no caminho ---------- */
  const fila = ()=>{ const l = (G.mochila||[]).filter(k=>!(k==="lanterna"&&G.madrugada)), q = (V.pausas||[]).map(andado).sort((a,b)=>a-b); return (G.meio==="carro" ? l.slice(0,1) : l).map((id,i)=>({ id, em:q[i] })).filter(z=>z.em!=null && z.em<FIM-1); };
  const dizLider = (t,bt,ao,mais)=>palco(zera(Object.assign({ foco:E.foco, baloes:[{ quem:o.nomeLider, t, x:()=>E.li?E.li[0]:E.x, y:()=>(E.li?E.li[1]:0)-62, w:110, alto:120, bt, ao }], toca:ao||null },mais||{})));
  function usa(id){
    E.fase = "item"; hud(); E.li = null; E.lsai = false; E.falando = { e:"curioso", y:240, x:E.x-dir*70 }; E.foco = { x0:Math.min(E.x-dir*170,E.x+dir*430), x1:Math.max(E.x-dir*170,E.x+dir*430), alto:330, pe:100 }; const x = E.x+dir*265; let feito = 0; E.it = null;
    const segue = ()=>{ G.usou.push(id); salva(); palcoFecha(); E.it = null; E.falando = null; E.fase = "anda"; hud(); via.querySelector("#viaPed").focus({ preventScroll:true }); }, dura = km=>{ G.efeito = { id, ate:andado(G.km)+km }; };
    if(id==="capa"){ dura(1.6); return dizLider("Olhe a chuva! Que bom que você trouxe a capa.","Vestir a capa",segue); }
    if(id==="lanterna"){ dura(1.6); return dizLider("Neblina! Com a lanterna acesa, todo mundo vê o grupo.","Acender",segue); }
    if(id==="chapeu"){ E.it = { x, desenha:q=>{ el(q-dir*40,chao(q)-330,46,46,M.ouro); gente("vo2",q,chao(q)+46); } }; return dizLider("O sol apertou. Chapéu na cabeça na hora de parar!","Pôr o chapéu",segue); }
    if(id==="agua"){ E.it = { x, desenha:q=>{ gente("romeiro1",q,chao(q)+46); gente("romeiro2",q+dir*78,chao(q)+50); if(feito) for(const d of [16,94]){ rect(q+dir*d-6,chao(q)-10,12,22,M.ceu); rect(q+dir*d-4,chao(q)-15,8,6,M["roupa-azul"]); } } };
      return dizLider("Estas pessoas vêm de longe e a água delas acabou.",null,null,{ alvos:[{ id:"ag", x:x+dir*39, y:chao(x)-6, w:150, h:130, rot:"Dividir a água", lb:"Dividir a água", ao:()=>{ feito = 1; K.SFX.item(); dizLider("Obrigado! Agora dá para seguir juntos.","Seguir",segue,{ baloes:[{ t:"Obrigado! Agora dá para seguir juntos.", x:x+dir*39, y:chao(x)-78, w:150, alto:110, bt:"Seguir", ao:segue }] }); } }] }); }
    if(id==="lanche"){ E.it = { x, desenha:q=>{ const y = chao(q)+52; pg(M.telha,q-90,y,q-62,y-26,q+90,y-26,q+116,y); for(let i=0;i<6;i++) pg(M.branco,q-70+i*30,y-6,q-62+i*30,y-14,q-50+i*30,y-14,q-56+i*30,y-6); [[-30,M.ouro],[6,M.ouro],[40,M.telha]].slice(0,feito?3:1).forEach(z=>el(q+z[0],y-26,11,10,z[1])); gente("crianca",q-40,y-34); gente("vo2",q+66,y-32); } };
      return dizLider("Hora do lanche. Cabe mais gente nesta toalha?",null,null,{ alvos:[{ id:"la", x, y:chao(x)+18, w:200, h:110, rot:"Dividir o lanche", lb:"Dividir o lanche", ao:()=>{ feito = 1; K.SFX.item(); dizLider("Lanche dividido vira conversa. E o papel volta na mochila.","Seguir",segue); } }] }); }
    /* saco de lixo: recolher o que ficou na beira */
    const lixo = [205,300,395].map((d,i)=>({ i, x:E.x+dir*d, ok:false })); E.it = { x, desenha:()=>lixo.forEach(z=>{ if(z.ok) return; const y = chao(z.x)+58; if(z.i===0){ rect(z.x-9,y-30,18,28,M.ceu); rect(z.x-5,y-38,10,9,M["roupa-azul"]); } else if(z.i===1){ pg(M.branco,z.x-20,y-4,z.x-14,y-26,z.x+18,y-24,z.x+22,y-3); ln(M["cinza-claro"],2,z.x-10,y-18,z.x+12,y-10); } else { rect(z.x-13,y-24,26,20,M.telha); rect(z.x-13,y-18,26,6,M.branco); } }) };
    const pede = ()=>{ const f = lixo.filter(z=>!z.ok).length; if(!f) return dizLider("Agora quem vem atrás acha a estrada limpa.","Seguir",segue); dizLider(f===3?"Alguém deixou lixo na beira. Vamos recolher?":"Falta"+(f>1?"m "+f:" 1")+".",null,null,{ semFoco:f<3, alvos:lixo.map(z=>({ id:"lx"+z.i, x:z.x, y:chao(z.x)+42, w:62, h:62, rot:["Garrafa","Papel","Lata"][z.i], feito:z.ok, ao:()=>{ z.ok = true; K.SFX.item(); pede(); } })) }); }; pede();
  }
  /* a estrada se divide: conhecer outro lugar e voltar, ou seguir. As duas respostas servem */
  const DV = V.desvio;
  function bifurca(){
    E.fase = "item"; hud(); E.li = null; E.lsai = false; E.falando = { e:"curioso", y:240, x:E.x-dir*70 }; const x = E.x+dir*350; E.it = { x, desenha:q=>PECAS.placa(q,chao(q)-6,{ t:DV.placa, w:190 }) }; E.foco = { x0:Math.min(E.x-dir*210,E.x+dir*380), x1:Math.max(E.x-dir*210,E.x+dir*470), alto:420, pe:100 };
    dizLider(ida ? DV.fala : DV.falaVolta||DV.fala,null,null,{ faixa:'<div class="pal-ops pal-duo"><button type="button" class="pal-o" data-d="1" data-focus>'+esc(DV.sim)+'</button><button type="button" class="pal-o" data-d="0">'+esc(DV.nao)+'</button></div>', pronto:f=>f.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{ K.SFX.act(); const foi = b.dataset.d==="1"; G.desvio = foi ? "foi" : "nao"; o.mede("desvio",G.desvio); if(foi){ G.volta = true; salva(); return o.vaiDesvio(DV); } salva(); palcoFecha(); E.it = null; E.falando = null; E.fase = "anda"; hud(); via.querySelector("#viaPed").focus({ preventScroll:true }); }) });
  }
  /* ---------- quase lá: o que ficou no caderno e o cartão para quem vem ---------- */
  function caderno(){
    E.fase = "mapa"; hud(); const carro = G.meio==="carro", minhas = paradas.filter(p=>andado(p.km)<FIM), n = minhas.filter(feita).length, falta = minhas.filter(p=>!feita(p)); via.classList.remove("parado");
    veMapa(folga(MP.caixa(LINHA.pts),.02), [{ pts:LINHA.pts, cor:M.ouro, larg:7 }], pontas().filter(m=>!minhas.some(p=>Math.hypot(noKm(p.km)[0]-m.p[0],noKm(p.km)[1]-m.p[1])<.025)).map(m=>m.lado==="b" && !V.seco ? Object.assign(m,{ lado:"c" }) : m).concat(minhas.map((p,i)=>feita(p) ? { p:noKm(p.km), tipo:"guardada", nome:p.nome, sub:NOME[G.paradas[p.id].guardou], lado:p.lado||(i%2?"c":"d") } : { p:noKm(p.km), tipo:"sombra", nome:"Passou pela janela", lado:p.lado||"c" })));
    const fica = (G.mochila||[]).length-(G.usou||[]).length-(G.madrugada?1:0);
    tela_({ faixa:'<p class="pal-t">'+(carro ? "Você chegou em "+tempo("carro")+". O que dá para conhecer sem parar?" : "Seu caderno guardou "+(n===1?"1 olhar":n+" olhares")+" desta viagem.")+'</p>'+(carro&&fica>0?'<p class="pal-n">'+(fica===1?"Uma coisa nem saiu":"Duas coisas nem saíram")+' da mochila.</p>':'')+'<div class="pal-ops">'+(carro&&falta.length?'<button type="button" class="pal-o" data-r="pe">Voltar e ir a pé</button><button type="button" class="pal-o" data-r="bicicleta">Voltar e ir de bicicleta</button>':'')+'<button type="button" class="pal-o vai" id="cadC" data-focus>Fazer o cartão</button></div>',
      pronto:f=>{ f.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{ o.mede("voltou", b.dataset.r); G.meios.carro = true; zera_(); G.meio = b.dataset.r; salva(); mochila(); }); f.querySelector("#cadC").onclick = ()=>cartao({}); } });
  }
  const CUIDA = ["Vá em grupo, com pessoa adulta.","Leve água e chapéu.","Traga seu lixo de volta."], CHAMA = ["Venha sem pressa.","Venha a pé e veja tudo de perto.","Venha de bicicleta e sinta a subida."];
  const frente = c=>'<div class="via-cart"><b>Para quem vem</b><p>'+[c.lugar&&"Conheça "+c.lugar+".",c.cuidado,c.convite].map(t=>t?'<span>'+esc(t)+'</span>':'<span class="vz"></span>').join("")+'</p></div>';
  function cartao(c){
    const lug = paradas.filter(p=>G.cad[p.id]).map(p=>p.lugar||p.nome).concat("o caminho todo"), P = !c.lugar ? ["Um lugar",lug,"lugar"] : !c.cuidado ? ["Um cuidado",CUIDA,"cuidado"] : !c.convite ? ["Um convite",CHAMA,"convite"] : null;
    tela_({ semFoco:false, faixa:frente(c)+(P ? '<p class="pal-t">'+P[0]+':</p><div class="pal-ops">'+P[1].map((t,i)=>'<button type="button" class="pal-o" data-c="'+i+'"'+(i?"":" data-focus")+'>'+esc(t[0].toUpperCase()+t.slice(1))+'</button>').join("")+'</div>' : '<div class="pal-ops"><button type="button" class="pal-o" id="ctT">Trocar</button><button type="button" class="pal-o vai" id="ctG" data-focus>Guardar e chegar</button></div>'),
      pronto:f=>{ f.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{ K.SFX.item(); cartao(Object.assign({},c,{ [P[2]]:P[1][+b.dataset.c] })); }); const t = f.querySelector("#ctT"), g = f.querySelector("#ctG"); if(t) t.onclick = ()=>cartao({}); if(g) g.onclick = ()=>{ G.cartao = c; G.fechou = true; salva(); o.mede("cartao"); K.SFX.carimbo(); saiMapa(); palcoFecha(); E.cx = null; E.fase = "anda"; E.auto = true; hud(); via.querySelector("#viaPed").focus({ preventScroll:true }); }; } });
  }
  const zera_ = ()=>{ const r = (G.recomecos||0)+1, fica = { cad:G.cad, meios:G.meios, rio:G.rio, cartao:G.cartao }; Object.keys(G).forEach(k=>delete G[k]); Object.assign(G,novo(),fica,{ recomecos:r }); E.x = X(G.km); E.cx = null; E.li = null; E.p = null; E.olhar = "hoje"; salva(); o.mede("recomecou"); };
  function comeca(){
    via.hidden = false; montaHud(); E.fase = "conversa"; hud(); const meio = !G.feita && andado(G.km)>.05 && andado(G.km)<FIM-.05, vai = ()=>{ palcoFecha(); E.falando = null; E.fase = "anda"; hud(); via.querySelector("#viaPed").focus({ preventScroll:true }); };
    const inicio = ()=>{ if(MP) escolheMeio(); else parte(); }; if(!meio){ if(G.feita || andado(G.km)>=FIM-.05) zera_(); return inicio(); }
    if(G.volta){ delete G.volta; salva(); return vai(); }
    E.foco = null; E.falando = { e:"alegre", y:215 };
    palco(zera({ baloes:[{ quem:o.nomeLider, t:FALAS.deNovo||V.nome, x:()=>E.li?E.li[0]:E.x, y:()=>(E.li?E.li[1]:0)-62, w:110, alto:120 }], faixa:'<div class="pal-l"><p class="pal-t">'+esc(V.nome)+'</p><div class="pal-ops" style="margin:0"><button type="button" class="pal-o vai" data-v="1" data-focus>Continuar do km '+andado(G.km).toFixed(1).replace(".",",")+'</button><button type="button" class="pal-o" data-z="1">Começar de novo</button></div></div>', pronto:f=>{ f.querySelector("[data-v]").onclick = vai; f.querySelector("[data-z]").onclick = ()=>{ zera_(); inicio(); }; } }));
  }
  function encerra(){ removeEventListener("keydown",kd); removeEventListener("keyup",ku); cv.removeEventListener("pointerdown",pd); removeEventListener("pointerup",pu); via.hidden = true; via.innerHTML = ""; }
  return { frame, comeca, cortina, encerra, E, G, dir, para, tela:P_ };
};
