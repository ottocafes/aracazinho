/* ===== O guia das cidades: o final da região =====
   Com duas cidades terminadas, o aluno escolhe um fio, põe as paradas no mapa, vê se cabe num dia, diz quem recebe e que cuidado ter. Sai uma página para projetar e imprimir.
   K = ferramentas do motor (KIT); G = os dados (GUIAS); R = o mapa em relevo; A = o que o motor empresta:
   { mapa(), cidades:[id], nome(id), visto(parada), le(), grava(dado), apelido(), turma(), hoje(), painel(html), fecha(), projeta(telas, volta), imprime(html, classe), masc(px), selo(px), sair() }
   Guarda: { nova:{ passo, fio, paradas, recebe, cuidado }, pronto:{ o mesmo, data } }. O guia pronto só muda quando o novo termina. */
window.GUIA_REGIAO = function(K, G, R, A){
  "use strict";
  const { esc, palcoNovo, palcoFecha, palAceita, SFX, M } = K, T = A.mapa(), DIA = [8*60, 17*60], HORA = 60;
  const D = Object.assign({ nova:null, pronto:null }, A.le()), P = G.paradas, NC = A.cidades;
  const pode = Object.keys(P).filter(id=>NC.includes(P[id].c) && A.visto(P[id])), fios = G.fios.filter(f=>new Set(pode.filter(id=>f.f[id]).map(id=>P[id].c)).size>1);
  const limpa = g=>{ if(!g) return null; const q = Object.assign({ passo:"fio", fio:null, paradas:[], recebe:{}, cuidado:null }, g); q.paradas = (Array.isArray(q.paradas)?q.paradas:[]).filter(id=>P[id]); if(!G.fios.some(f=>f.id===q.fio)) q.fio = null; return q; };
  D.pronto = limpa(D.pronto); if(D.pronto && (!D.pronto.fio || D.pronto.paradas.length<2)) D.pronto = null; let g = limpa(D.nova); const guarda = ()=>{ D.nova = g; A.grava(D); };
  const TETO = Math.min(5, NC.length*2), fio = q=>G.fios.find(f=>f.id===(q||g).fio), diz = (id,q)=>(fio(q)&&fio(q).f[id]) || P[id].f, cids = q=>[...new Set((q||g).paradas.map(id=>P[id].c))];
  const ix = id=>G.ids.indexOf(id), minu = (a,b)=>G.min[ix(a)][ix(b)], km = (a,b)=>G.km[ix(a)][ix(b)];
  const relogio = m=>Math.floor(m/60)+"h"+(m%60 ? String(m%60).padStart(2,"0") : "");
  /* cada trecho gasta o tempo real; cada parada, uma hora do nosso faz de conta */
  const dia = l=>{ let t = DIA[0]; const h = l.map((id,i)=>{ if(i) t += minu(l[i-1],id); const c = t; t += HORA; return c; }); return { h, fim:t, cabe:t<=DIA[1] }; };
  const via = (a,b)=>{ const v = G.vias[a+"-"+b], u = v || G.vias[b+"-"+a] || [], o = []; for(let i=0;i<u.length;i+=2) o.push([u[i]/R.w,u[i+1]/R.h]); return v ? o : o.reverse(); };
  const lug = id=>R.lugares[id].p, caixa = (l,f)=>{ const c = T.caixa(l); return [c[0]-f,c[1]-f,c[2]+f,c[3]+f]; };
  /* lugares vizinhos: a marca se afasta até caber o dedo, e um risco liga ao ponto certo. Refaz só quando o tamanho do mapa muda */
  let SOLTO = { ch:"", p:{} }; const espalha = ids=>{ const k = Math.round((T.C.k||1)*50)/50, ch = ids.join()+k; if(SOLTO.ch===ch) return SOLTO.p; const m = ids.map(id=>T.P(lug(id))), min = 64/k; for(let n=0;n<60;n++) for(let i=0;i<m.length;i++) for(let j=0;j<i;j++){ const dx = m[i][0]-m[j][0]||1, dy = m[i][1]-m[j][1], d = Math.hypot(dx,dy); if(d>=min) continue; const e = (min-d)/2/d; m[i][0] += dx*e; m[i][1] += dy*e; m[j][0] -= dx*e; m[j][1] -= dy*e; } const p = {}; ids.forEach((id,i)=>p[id] = [m[i][0]/R.w,m[i][1]/R.h]); SOLTO = { ch, p }; return p; };
  /* desenha no mapa: a rota até aqui, as paradas escolhidas com número e as que combinam com o fio, acesas */
  let desde = 0; function pinta(op){
    const f = g.fio && fio(), l = g.paradas; T.Q.linhas = l.slice(1).map((id,i)=>({ pts:via(l[i],id), larg:6, t:i===l.length-2 && op.traca ? a=>K.reduced?1:Math.min(1,(a-desde)/900) : 1 })).concat(op.linhas||[], (op.solta||[]).map(id=>({ get pts(){ return [lug(id),espalha(op.solta)[id]]; }, larg:1, cor:M.branco })));
    T.Q.marcas = (op.ids||[]).map(id=>{ const n = l.indexOf(id); return { p:op.solta && op.solta.includes(id) ? ()=>espalha(op.solta)[id] : lug(id), tipo:n>=0?"num":f&&f.f[id]?"luz":"ponto", num:n+1, nome:op.mudo || op.so && !op.so.includes(id) ? "" : P[id].s||P[id].n, lado:P[id].lado, folga:op.folga }; }).concat(op.marcas||[]);
    if(op.caixa) T.Q.caixa = op.caixa;
  }
  const tela = (faixa, pronto, mais)=>palcoNovo(Object.assign({ mundo:T.mundo, limpo:true, faixa, pronto }, mais||{}));
  const liga = (f,q,ao)=>f.querySelectorAll("["+q+"]").forEach(b=>b.onclick=()=>ao(b.getAttribute(q), b)), foca = q=>{ const e = document.querySelector("#palF "+q); if(e) e.focus({ preventScroll:true }); };
  const vai = p=>{ g.passo = p; guarda(); passo(); }, passo = ()=>({ fio:umFio, paradas:()=>paradas(), dia:umDia, recebe:recebe, cuidado:umCuidado }[g.passo]||umFio)();

  function umFio(){
    pinta({ ids:pode, mudo:!g.fio, caixa:caixa(pode.map(lug),.05) }); if(g.fio) T.Q.marcas.forEach(m=>{ if(m.tipo==="ponto") m.nome = ""; });
    tela('<p class="pal-t">'+(g.fio ? esc(fio().q)+' <span class="pal-n">Os lugares acesos combinam.</span>' : 'O que as cidades contam juntas? Escolha um fio.')+'</p><div class="pal-ops vis-c gr-f">'+fios.map(f=>'<button type="button" class="pal-o'+(f.id===g.fio?' on':'')+'" data-f="'+f.id+'" aria-pressed="'+(f.id===g.fio)+'">'+esc(f.n)+'</button>').join("")+'</div><div class="pal-ops"><button type="button" class="pal-o" data-x="0">Sair</button>'+(g.fio?'<button type="button" class="pal-o vai" data-x="1">Escolher os lugares</button>':'')+'</div>',
      f=>{ liga(f,"data-f",v=>{ g.fio = v; guarda(); SFX.item(); umFio(); foca('[data-f="'+v+'"]'); }); liga(f,"data-x",v=>palAceita(()=>v==="1" ? vai("paradas") : A.sair(),"x"+v)); }, { semFoco:!!g.fio });
  }

  /* as paradas da cidade que está aberta no mapa. Lugar de uma cidade que fica perto da outra aparece no mapa da outra */
  function paradas(cid, aviso, de){
    if(!cid){ cid = NC.find(c=>!g.paradas.some(id=>P[id].c===c)) || NC[0]; } const ids = pode.filter(id=>(P[id].vizinha && NC.includes(P[id].vizinha) ? P[id].vizinha : P[id].c)===cid), ok = cids().length>1, falta = pode.find(id=>P[id].c===cid && P[id].vizinha && !ids.includes(id) && !g.paradas.includes(id));
    desde = performance.now(); pinta({ ids:ids.concat(g.paradas.filter(id=>!ids.includes(id))), caixa:caixa(ids.length?ids.map(lug):[R.lugares[R.cidades[cid]].p],.035), traca:de==="mais", so:estreita()?[]:ids, solta:ids, folga:31 });
    const t = aviso || (falta ? "Um lugar de "+A.nome(cid)+" não está neste pedaço do mapa. Procure nas outras cidades." : g.paradas.length ? "" : "Toque nos lugares que entram no guia.");
    tela('<div class="pal-tri">'+NC.map(c=>'<button type="button" class="pal-o'+(c===cid?' on':'')+'" data-c="'+c+'" aria-pressed="'+(c===cid)+'">'+esc(A.curto(c))+'</button>').join("")+'</div>'+(estreita()?botoes(ids):'')+(t?'<p class="pal-t" aria-live="polite">'+esc(t)+'</p>':'')+'<p class="pal-n">'+g.paradas.length+' de '+TETO+' lugares. Um ou dois por cidade.</p><div class="pal-ops"><button type="button" class="pal-o" data-x="fio">Trocar o fio</button>'+(ok?'<button type="button" class="pal-o vai" data-x="dia">Cabe num dia?</button>':'')+'</div>',
      f=>{ liga(f,"data-p",v=>poe(v,cid)); liga(f,"data-c",v=>{ paradas(v); foca('[data-c="'+v+'"]'); }); liga(f,"data-x",v=>palAceita(()=>vai(v),v)); },
      { semFoco:!!de, alvos:estreita()?[]:ids.map(id=>{ const n = g.paradas.indexOf(id), q = i=>()=>T.P(espalha(ids)[id])[i]; return { id:"gr-"+id, x:q(0), y:q(1), w:1, h:1, cls:"vz redondo", rot:P[id].n+", "+A.nome(P[id].c)+(n>=0?". Parada "+(n+1)+". Tirar do guia":". Pôr no guia"), ao:()=>poe(id,cid) }; }) });
  }
  /* no celular os nomes não cabem no mapa: vão para botões, e o mapa mostra onde fica */
  const estreita = ()=>window.innerWidth<600 || window.innerHeight<=480;
  const botoes = ids=>'<div class="gr-b2">'+ids.map(id=>{ const n = g.paradas.indexOf(id); return '<button type="button" class="pal-o'+(n>=0?' on':fio().f[id]?' luz':'')+'" data-p="'+id+'" data-a="gr-'+id+'" aria-pressed="'+(n>=0)+'">'+(n>=0?(n+1)+". ":"")+esc(P[id].s||P[id].n)+'</button>'; }).join("")+'</div>';
  function poe(id, cid){
    const n = g.paradas.indexOf(id), volta = (t,d)=>{ guarda(); paradas(cid,t,d); const b = document.getElementById("gr-"+id) || document.querySelector('#palco [data-a="gr-'+id+'"]'); if(b) b.focus({ preventScroll:true }); };
    if(n>=0){ g.paradas.splice(n,1); return volta(P[id].n+" saiu do guia.","menos"); }
    if(g.paradas.filter(x=>P[x].c===P[id].c).length>1) return volta("Já são dois lugares de "+A.nome(P[id].c)+". Tire um para trocar.","nada");
    if(g.paradas.length>=TETO) return volta("O guia já tem "+TETO+" lugares. Tire um para trocar.","nada");
    g.paradas.push(id); SFX.item(); const fim = ()=>volta(diz(id)+(P[id].av?" "+P[id].av:""),"mais");
    if(P[id].acha && !g.achou && NC.includes(P[id].vizinha)){ g.achou = 1; guarda(); pinta({ ids:[id].concat(P[id].liga), caixa:caixa([id].concat(P[id].liga).map(lug),.04), linhas:P[id].liga.map((b,i)=>({ pts:via(id,b), larg:6, tr:!!i })) });
      T.Q.marcas.forEach((m,i)=>{ if(i===2) m.lado = "b"; if(i) m.sub = Math.round(km(id,P[id].liga[i-1]))+" km"; });
      return tela('<p class="pal-t">'+esc(P[id].acha)+'</p><div class="pal-ops"><button type="button" class="pal-o vai" data-x="1">Continuar</button></div>', f=>liga(f,"data-x",()=>palAceita(fim,"acha"))); }
    fim();
  }

  function umDia(){
    const l = g.paradas, d = dia(l), ok = cids().length>1, sobra = DIA[1]-d.fim; pinta({ ids:l, so:estreita()?[]:l, caixa:caixa(l.map(lug),.04) });
    tela('<p class="pal-t" aria-live="polite">'+(!ok ? "O guia precisa de duas cidades." : d.cabe ? "Cabe! O dia acaba às "+relogio(d.fim)+"."+(sobra>=90 && l.length<TETO ? " Sobra tempo: mais um lugar?" : "") : "Não cabe: passa das "+relogio(DIA[1])+". Tire um lugar ou troque a ordem.")+'</p>'
      +'<ol class="gr-l">'+l.map((id,i)=>'<li><b class="gr-h">'+relogio(d.h[i])+'</b><span>'+(i+1)+". "+esc(P[id].s||P[id].n)+'<small>'+(i?"cerca de "+minu(l[i-1],id)+" min":"começo do dia")+'</small></span><button type="button" class="pal-o" data-s="'+i+'"'+(i?'':' disabled')+' aria-label="'+esc(P[id].n)+': ir antes">↑</button><button type="button" class="pal-o" data-t="'+i+'" aria-label="Tirar '+esc(P[id].n)+'">×</button></li>').join("")+'</ol>'
      +'<p class="pal-n">Uma hora em cada lugar, no nosso faz de conta.</p><div class="pal-ops"><button type="button" class="pal-o" data-x="paradas">Mudar os lugares</button>'+(ok && d.cabe?'<button type="button" class="pal-o vai" data-x="recebe">Está bom assim</button>':'')+'</div>',
      f=>{ liga(f,"data-s",v=>{ const i = +v; l.splice(i-1,0,l.splice(i,1)[0]); guarda(); SFX.item(); umDia(); foca(i>1?'[data-s="'+(i-1)+'"]':'[data-s="1"]'); }); liga(f,"data-t",v=>{ l.splice(+v,1); guarda(); if(!l.length) return vai("paradas"); umDia(); foca("[data-x]"); }); liga(f,"data-x",v=>palAceita(()=>vai(v),v)); }, { semFoco:true });
  }

  function recebe(){
    const c = cids().find(c=>!g.recebe[c]); if(!c) return vai("cuidado"); const l = g.paradas.filter(id=>P[id].c===c); pinta({ ids:g.paradas, so:l, caixa:caixa(l.map(lug),.05) });
    tela('<p class="pal-t">Quem vai receber a visita em '+esc(A.nome(c))+'?</p><div class="pal-ops vis-c">'+G.recebe.map(r=>'<button type="button" class="pal-o" data-r="'+r[0]+'">'+esc(r[1])+'</button>').join("")+'</div>', f=>liga(f,"data-r",v=>palAceita(()=>{ g.recebe[c] = v; guarda(); SFX.item(); recebe(); },c+v)));
  }
  function umCuidado(){
    pinta({ ids:g.paradas, so:estreita()?[]:g.paradas, caixa:caixa(g.paradas.map(lug),.05) });
    tela('<p class="pal-t">Que cuidado vai escrito no guia?</p><div class="pal-ops vis-c">'+G.cuidados.map((r,i)=>'<button type="button" class="pal-o" data-r="'+i+'">'+esc(r)+'</button>').join("")+'</div>', f=>liga(f,"data-r",v=>palAceita(()=>{ g.cuidado = +v; delete g.passo; D.pronto = Object.assign({}, g, { data:A.hoje() }); g = null; guarda(); SFX.carimbo(); pronto(); },"c"+v)));
  }

  /* o mapa do guia, em desenho que imprime: a imagem do relevo, a estrada e as paradas com número */
  function mapaSVG(q, so, larga){
    const l = q.paradas, c = caixa((so==null ? l : [l[so]]).map(lug), so==null ? .07 : .11), pr = larga || (so==null ? 1.9 : 1.35); let x = c[0]*R.w, y = c[1]*R.h, w = (c[2]-c[0])*R.w, h = (c[3]-c[1])*R.h;
    if(w/h<pr){ x -= (h*pr-w)/2; w = h*pr; } else { y -= (w/pr-h)/2; h = w/pr; } w = Math.min(w,R.w); h = Math.min(h,R.h); x = Math.max(0,Math.min(R.w-w,x)); y = Math.max(0,Math.min(R.h-h,y)); const u = w/100;
    const pts = l.slice(1).map((id,i)=>via(l[i],id).map(p=>Math.round(p[0]*R.w)+","+Math.round(p[1]*R.h)).join(" ")), F = "#0A2E1E", ps = l.map(id=>{ const p = lug(id); return [p[0]*R.w,p[1]*R.h]; }), r = u*2.5;
    /* paradas coladas: a marca se afasta e um risco liga ao ponto certo */
    const mk = ps.map(p=>p.slice()); for(let n=0;n<40;n++) for(let i=0;i<mk.length;i++) for(let j=0;j<i;j++){ let dx = mk[i][0]-mk[j][0], dy = mk[i][1]-mk[j][1], d = Math.hypot(dx,dy); if(d>=r*2.2) continue; if(d<.1){ dx = 1; dy = 0; d = 1; } const e = (r*2.2-d)/2/d; mk[i][0] += dx*e; mk[i][1] += dy*e; mk[j][0] -= dx*e; mk[j][1] -= dy*e; }
    return '<svg viewBox="'+[x,y,w,h].map(v=>v.toFixed(1)).join(" ")+'" role="img" aria-label="Mapa em relevo com '+l.length+' paradas"><image href="'+R.img+'" width="'+R.w+'" height="'+R.h+'"/>'+[[F,1.5],[M.ouro,.8]].map(s=>pts.map(p=>'<polyline points="'+p+'" fill="none" stroke="'+s[0]+'" stroke-width="'+u*s[1]+'" stroke-linejoin="round" stroke-linecap="round"/>').join("")).join("")
      +mk.map((p,i)=>'<path d="M'+ps[i].map(v=>v.toFixed(1)).join(" ")+' L'+p.map(v=>v.toFixed(1)).join(" ")+'" stroke="'+F+'" stroke-width="'+u*.5+'"/><circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+r+'" fill="'+(so==null||so===i?M.ouro:M.branco)+'" stroke="'+F+'" stroke-width="'+u*.5+'"/><text x="'+p[0].toFixed(1)+'" y="'+(p[1]+r*.42).toFixed(1)+'" text-anchor="middle" font-family="Bricolage Grotesque,Arial" font-weight="800" font-size="'+r*1.25+'" fill="'+F+'">'+(i+1)+'</text>').join("")+'</svg>';
  }
  const rec = (q,c)=>(G.recebe.find(r=>r[0]===q.recebe[c])||["",""])[1], lista = l=>l.length<2 ? l.join("") : l.slice(0,-1).join(", ")+" e "+l[l.length-1], quem = ()=>esc(A.apelido())+(A.turma()?", turma "+esc(A.turma()):"");
  const trecho = (l,i)=>"cerca de "+minu(l[i-1],l[i])+" min de carro, "+Math.round(km(l[i-1],l[i]))+" km";
  function folha(q){
    const l = q.paradas, d = dia(l), f = fio(q);
    return '<div class="cert guia-r"><div><p class="cert-k">Guia das cidades · '+esc(G.nome)+'</p><h1>'+esc(f.n)+'</h1><p class="gr-c">'+esc(f.convite)+' '+esc(lista(cids(q).map(A.nome)))+'.</p></div><div class="gr-m">'+mapaSVG(q,null,2.6)+'</div>'
      +'<ol class="gr-p">'+l.map((id,i)=>'<li><b class="gr-n">'+(i+1)+'</b><b class="gr-h">'+relogio(d.h[i])+'</b><div><b>'+esc(P[id].n)+'</b>, '+esc(A.nome(P[id].c))+(i?'<small>'+trecho(l,i)+'</small>':'')+'<p>'+esc(diz(id,q))+(P[id].av?' <b>'+esc(P[id].av)+'</b>':'')+'</p></div></li>').join("")+'</ol>'
      +'<div class="gr-b"><p><b>Quem recebe:</b> '+cids(q).map(c=>esc(rec(q,c).toLowerCase())+', em '+esc(A.nome(c))).join("; ")+'.</p><p><b>Um cuidado:</b> '+esc(G.cuidados[q.cuidado]||"")+'.</p></div>'
      +'<div class="cert-pe"><span>Feito por '+quem()+'</span><span>'+esc(q.data||"")+'</span></div><p class="cert-rod">O dia acaba às '+relogio(d.fim)+'. Uma hora em cada lugar, no nosso faz de conta. '+esc(G.credito)+' '+esc(R.credito)+'. Antes de ir, confirme os horários com cada lugar e vá com pessoa adulta.</p></div>';
  }
  const cert = q=>'<div class="cert"><div class="cert-top">'+A.selo(150)+'<div><p class="cert-k">'+esc(G.nome)+'</p><h1>Certificado de Guia Mirim da Região</h1></div></div><p class="cert-txt">Este certificado registra que</p><p class="cert-nome">'+esc(A.apelido())+'</p><p class="cert-txt">da turma <b>'+esc(A.turma())+'</b>, montou um guia que liga '+esc(lista(cids(q).map(A.nome)))+' pelo fio <b>'+esc(fio(q).n)+'</b>:</p><ol class="cert-rota">'+q.paradas.map(id=>'<li><b>'+esc(P[id].n)+'</b> · '+esc(A.nome(P[id].c))+'</li>').join("")+'</ol><p class="cert-txt">O guia cabe num dia, diz quem recebe a visita e que cuidado ter.</p><div class="cert-pe"><span>'+esc(q.data||"")+'</span><span>Professor(a): ______________________</span></div><p class="cert-rod">Este certificado é do jogo. Para trabalhar como guia de turismo, é preciso ter curso técnico e Cadastur. Jogo educativo do CircuitoBR. O jogo não pede nome completo e guarda os dados só neste aparelho.</p></div>';
  /* no projetor: capa com o mapa, uma tela por parada e a pergunta da turma */
  function telas(q){
    const l = q.paradas, d = dia(l), f = fio(q); return [['Abertura','<div class="gr-capa"><div><p class="apr-k">Guia das cidades</p><h1>'+esc(f.n)+'</h1><p class="apr-q">'+esc(f.convite)+'</p><p class="apr-q">Guia: '+quem()+'</p></div><div class="gr-m">'+mapaSVG(q)+'</div></div>']]
      .concat(l.map((id,i)=>["Parada "+(i+1)+" de "+l.length,'<div class="gr-capa"><div><p class="apr-k">'+relogio(d.h[i])+' · '+esc(A.nome(P[id].c))+(i?' · '+trecho(l,i):'')+'</p><h1>'+esc(P[id].n)+'</h1><p class="apr-abre">'+esc(diz(id,q))+'</p><p class="apr-q" style="margin-top:14px">'+(P[id].av?esc(P[id].av):"Quem recebe: "+esc(rec(q,P[id].c).toLowerCase())+".")+'</p></div><div class="gr-m">'+mapaSVG(q,i)+'</div></div>']))
      .concat([["Encerramento",'<div class="apr-capa">'+A.selo(150)+'<div><p class="apr-k">Um cuidado: '+esc((G.cuidados[q.cuidado]||"").toLowerCase())+'</p><h1>Perguntas da turma</h1><p class="apr-q">Que lugar apareceu em todos os guias? Qual ficou de fora?</p></div></div>']]);
  }
  function pronto(){
    const q = D.pronto; palcoFecha(); pintaFundo(q); const f = A.painel('<div class="cab">'+A.masc(64)+'<div><h2 tabindex="-1">Seu guia está pronto!</h2></div></div><div class="row" style="justify-content:flex-start"><button class="btn" data-g="proj" data-focus>Apresentar</button><button class="btn sec" data-g="imp">Imprimir o guia</button><button class="btn sec" data-g="cert">Certificado</button></div><div class="cert-prev" role="document" aria-label="Guia das cidades, prévia da folha A4">'+folha(q)+'</div><div class="row"><button class="btn sec" data-g="muda">Mudar este guia</button><button class="btn sec" data-g="novo">Fazer com outro fio</button><button class="btn" data-g="sai">Fechar</button></div>');
    liga(f,"data-g",v=>{ if(v==="imp") return A.imprime(folha(q),"pa-cert pa-a4"); if(v==="proj"){ A.fecha(); return A.projeta(telas(q), pronto); } if(v==="cert") return diploma(); A.fecha(); if(v==="sai") return A.sair(); g = limpa(v==="muda" ? { fio:q.fio, paradas:q.paradas.slice(), recebe:{}, passo:"paradas", achou:q.achou } : { achou:q.achou }); guarda(); passo(); });
  }
  function diploma(){ const q = D.pronto, f = A.painel('<div class="row" style="margin-top:0"><button class="btn sec" data-g="0">Voltar</button><button class="btn" data-g="1" data-focus>Imprimir</button></div><div class="cert-prev" role="document" aria-label="Certificado, prévia da folha A4">'+cert(q)+'</div>'); liga(f,"data-g",v=>{ if(v==="1") A.imprime(cert(q),"pa-cert pa-a4"); else pronto(); }); }
  function pintaFundo(q){ const v = g; g = q; pinta({ ids:q.paradas, mudo:true, caixa:caixa(q.paradas.map(lug),.05) }); g = v; }
  if(g){ if(g.passo!=="fio" && (!g.fio || g.passo!=="paradas" && cids().length<2)) g.passo = g.fio ? "paradas" : "fio"; passo(); } else if(D.pronto) pronto(); else { g = limpa({}); passo(); }
  return { D };
};
