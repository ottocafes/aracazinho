/* ===== O mapa em relevo =====
   Desenha qualquer mapa de MAPAS na cena: aproxima, traça estradas e põe marcas. Quem escreve por cima é o palco do motor.
   K = ferramentas do motor (KIT); R = o mapa; red = movimento reduzido.
   Medidas do mapa em fração da imagem; a cena do mapa usa pixels da imagem. */
window.MAPA = function(K, R, red){
  "use strict";
  const { ctx, M, txt } = K, W = R.w, H = R.h, im = new Image(); im.src = R.img;
  const C = { k:0, ox:0, oy:0, vw:0, vh:0 }, F = "#0A2E1E";
  /* caixa: pedaço que tem de aparecer. linhas: { pts, cor, larg, t, tr }. marcas: { p, tipo, nome, sub, im, lado }. sobre(agora): desenho livre */
  const Q = { caixa:[0,0,1,1], linhas:[], marcas:[], sobre:null, longe:true };
  const P = p=>[p[0]*W, p[1]*H], tela = (x,y)=>[C.ox+x*C.k, C.oy+y*C.k];
  function alvo(vw,vh){
    const r = K.palLivre(), pe = vh>vw*1.1, mx = pe?(vw<600?52:90):90, mt = pe?70:64, mb = pe?46:50, c = Q.caixa, x0 = c[0]*W, x1 = c[2]*W, y0 = c[1]*H, y1 = c[3]*H, base = r.y1<vh-60 ? r.y1+14 : vh<=480 ? vh-44 : vh;
    let k = Math.min((r.x1-r.x0-mx*2)/(x1-x0||1), (r.y1-r.y0-mt-mb)/(y1-y0||1)); const piso = Math.max(vw/W, (base*.68)/H); k = k<piso ? Math.max(piso*(vh<=480 ? .55 : .78), k) : Math.min(k, 1.9); /* se as marcas não cabem, afasta um pouco: a beira do mapa é espelhada */
    const cx = (r.x0+r.x1)/2, cy = (r.y0+mt+r.y1-mb)/2; let ox = cx-(x0+x1)/2*k, oy = cy-(y0+y1)/2*k;
    ox = Math.min(0, Math.max((r.x1<vw-200 ? r.x1+6 : vw)-W*k, ox)); oy = Math.max(base-H*k, Math.min(vh*.34, oy)); return { k, ox, oy };
  }
  function frame(dt,agora,vw,vh,dpr){
    const muda = C.vw!==vw || C.vh!==vh || !C.k; C.vw = vw; C.vh = vh; const a = alvo(vw,vh);
    if(muda && Q.longe && !red){ C.k = Math.max(vw/W, vh/H); C.ox = (vw-W*C.k)/2; C.oy = 0; } else { const s = muda||red ? 1 : 1-Math.pow(.93,dt/16); C.k += (a.k-C.k)*s; C.ox += (a.ox-C.ox)*s; C.oy += (a.oy-C.oy)*s; } Q.longe = false;
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.fillStyle = M.ceu; ctx.fillRect(0,0,vw,vh); ctx.fillStyle = M["mata-escura"]; ctx.fillRect(0,C.oy+H*C.k-2,vw,vh); if(im.complete && im.naturalWidth) { ctx.drawImage(im, C.ox, C.oy, W*C.k, H*C.k); const fim = C.oy+H*C.k, dir = C.ox+W*C.k; if(dir<vw){ ctx.save(); ctx.translate(dir*2,0); ctx.scale(-1,1); ctx.beginPath(); ctx.rect(dir*2-vw,C.oy,vw-dir,H*C.k); ctx.clip(); ctx.drawImage(im, C.ox, C.oy, W*C.k, H*C.k); ctx.restore(); const nv = ctx.createLinearGradient(dir-150,0,dir+30,0); nv.addColorStop(0,'rgba(20,70,42,0)'); nv.addColorStop(1,'rgba(20,70,42,.97)'); ctx.fillStyle = nv; ctx.fillRect(dir-150,C.oy,vw-dir+150,H*C.k); } if(fim<vh){ /* fora do mapa: a mesma textura, espelhada e escura, só para não acabar num corte */ ctx.save(); ctx.translate(0,fim*2); ctx.scale(1,-1); ctx.beginPath(); ctx.rect(0,fim*2-vh,vw,vh-fim); ctx.clip(); ctx.drawImage(im, C.ox, C.oy, W*C.k, H*C.k); if(dir<vw){ ctx.save(); ctx.translate(dir*2,0); ctx.scale(-1,1); ctx.drawImage(im, C.ox, C.oy, W*C.k, H*C.k); ctx.restore(); } ctx.globalAlpha = .55; ctx.fillStyle = M["mata-escura"]; ctx.fillRect(0,0,vw,vh); ctx.restore(); } }
    const g = vw<600 ? .8 : vw>1600 ? 1.5 : 1;
    Q.linhas.forEach(l=>{ const t = l.t==null ? 1 : typeof l.t==="function" ? l.t(agora) : l.t; if(t<=0) return; const n = l.pts.length-1, m = t*n, q = []; for(let i=0;i<=Math.floor(m);i++) q.push(tela(...P(l.pts[i]))); if(m%1 && Math.floor(m)<n){ const A = P(l.pts[Math.floor(m)]), B = P(l.pts[Math.floor(m)+1]), f = m%1; q.push(tela(A[0]+(B[0]-A[0])*f, A[1]+(B[1]-A[1])*f)); }
      const risca = (cor,w,d)=>{ ctx.strokeStyle = cor; ctx.lineWidth = w; ctx.lineJoin = ctx.lineCap = "round"; ctx.setLineDash(d||[]); ctx.beginPath(); q.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p)); ctx.stroke(); ctx.setLineDash([]); }; const w = (l.larg||6)*g; risca(F,w+(l.larg===1?2:5)*g); risca(l.cor||M.ouro,w,l.tr?[2,w*2]:null); });
    if(Q.sobre) Q.sobre(agora, g);
    Q.marcas.forEach(m=>marca(m,g,vw,agora)); ctx.setTransform(1,0,0,1,0,0);
  }
  const bola = (x,y,r,c)=>{ ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fillStyle = F; ctx.fill(); ctx.beginPath(); ctx.arc(x,y,r-3,0,7); ctx.fillStyle = c; ctx.fill(); };
  function marca(m,g,vw,agora){ const r0 = K.palLivre();
    const v = typeof m.p==="function" ? m.p() : m.p, [x,y] = tela(...P(v)); let r = 9*g;
    if(m.tipo==="masc"){ r = 30*Math.max(1,g); bola(x,y,r,M.branco); if(m.im && m.im.complete && m.im.naturalWidth) ctx.drawImage(m.im, x-r*.86, y-r*.86, r*1.72, r*1.72); }
    else if(m.tipo==="num"){ bola(x,y,r=19*g,M.ouro); txt(String(m.num),x,y+1,21*g,F,"center",800); }
    else if(m.tipo==="luz"){ const s = red ? .5 : .5+.5*Math.sin(agora/420); ctx.globalAlpha = .55; ctx.beginPath(); ctx.arc(x,y,(20+s*7)*g,0,7); ctx.fillStyle = M.ouro; ctx.fill(); ctx.globalAlpha = 1; bola(x,y,r=14*g,M.ouro); }
    else if(m.tipo==="ponta") bola(x,y,r=13*g,M.ouro);
    else if(m.tipo==="sombra"){ bola(x,y,r=17*g,M.carvao); txt("?",x,y+1,20*g,M.branco,"center",800); }
    else if(m.tipo==="guardada"){ bola(x,y,r=17*g,M["folha-viva"]); ctx.strokeStyle = M.branco; ctx.lineWidth = 4*g; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x-7*g,y); ctx.lineTo(x-2*g,y+6*g); ctx.lineTo(x+8*g,y-6*g); ctx.stroke(); }
    else bola(x,y,r,M.branco);
    if(!m.nome) return; r = Math.max(r, m.folga||0); const f = Math.round((K.S&&K.S.txg?20:16)*Math.max(.95,g)), esc = m.tipo==="ponto"||m.tipo==="sombra"||m.tipo==="guardada", F1 = "800 "+f+"px 'Bricolage Grotesque',Arial"; ctx.font = F1; const w = Math.max(ctx.measureText(m.nome).width, m.sub ? ctx.measureText(m.sub).width*.9 : 0)+20, h = (m.sub?f*2.5:f*1.7), l0 = typeof m.lado==="function" ? m.lado() : m.lado, la = (l0==="d" && x+r+w+12>r0.x1) || (l0==="e" && x-r-w-12<r0.x0) ? "b" : l0||"b";
    let bx = la==="d" ? x+r+6 : la==="e" ? x-r-6-w : x-w/2, by = la==="b" ? y+r+5 : la==="c" ? y-r-5-h : y-h/2; bx = Math.max(6,Math.min(r0.x1-w-6,bx));
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(bx,by,w,h,9) : ctx.rect(bx,by,w,h); ctx.fillStyle = esc ? F : M.branco; ctx.fill(); if(!esc){ ctx.lineWidth = 3; ctx.strokeStyle = F; ctx.stroke(); }
    txt(m.nome, bx+w/2, by+(m.sub?h*.32:h/2)+1, f, esc?M.branco:"#17231C", "center", 800); if(m.sub) txt(m.sub, bx+w/2, by+h*.72, Math.round(f*.88), esc?M.ouro:"#1B7A3E", "center", 700);
  }
  /* caixa em volta de uma lista de pontos */
  const caixa = l=>l.reduce((c,p)=>[Math.min(c[0],p[0]),Math.min(c[1],p[1]),Math.max(c[2],p[0]),Math.max(c[3],p[1])],[1,1,0,0]);
  return { frame, Q, C, P, caixa, R, mundo:{ tela, k:()=>C.k, volta:(x,y)=>[(x-C.ox)/C.k,(y-C.oy)/C.k] } };
};
