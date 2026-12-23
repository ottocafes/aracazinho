/* ===== O mapa de abertura em peças =====
   Cada cidade é uma peça em relevo. As peças começam juntas e se separam; tocar em qualquer ponto da peça escolhe a cidade.
   K = ferramentas do motor (KIT); R = as peças da região; red = movimento reduzido.
   cidades: [{ id, nome, sub, im }], só as do pacote. juntas: começa com as peças encostadas. */
window.PECAS = function(K, R, red, cidades, juntas){
  "use strict";
  const { ctx, M, txt } = K, F = "#0A2E1E", nova = u=>{ const i = new Image(); i.src = u; return i; };
  const ps = R.pecas.filter(p=>cidades.some(c=>c.id===p.id)).map(p=>({ p, c:cidades.find(c=>c.id===p.id), base:nova(p.base.img), topo:nova(p.topo.img), alto:0 }));
  const Q = { s:juntas?0:1, de:0, t0:0, sobre:null }, C = { m:1, k:0, ox:0, oy:0, vw:0, vh:0 };
  const pe = ()=>C.vh>C.vw*1.1, des = q=>pe() ? [q.p.e[0], q.p.e[1]*C.m] : q.p.d, ok = i=>i.complete && i.naturalWidth;
  /* separa com um passinho a mais no fim, como peça que encaixa */
  const solta = t=>{ const u = t-1; return 1+2.2*u*u*u+1.2*u*u; };
  const abre = ()=>{ Q.t0 = performance.now(); Q.de = 1; if(red){ Q.s = 1; } };
  const escala = ()=>C.vw<600 ? .78 : C.vh<=480 ? .66 : C.vw>1600 ? 1.45 : C.vw>1200 && C.vh>640 ? 1.2 : 1;
  /* o quadro que tem de caber: as peças onde estão agora, mais o personagem em cima e o nome embaixo */
  function alvo(){
    /* em pé sobra altura: as peças se afastam até ocupar a tela */
    const r = K.palLivre(), g = escala(), H0 = r.y1-r.y0-26; let b; const mede = m=>{ C.m = m; b = [1e9,1e9,-1e9,-1e9]; ps.forEach(q=>{ const c = q.p.topo.cx, e = q.p.base.cx, d = des(q), x = d[0]*Q.s, y = d[1]*Q.s; b[0] = Math.min(b[0],c[0]+x); b[1] = Math.min(b[1],c[1]+y); b[2] = Math.max(b[2],c[0]+c[2]+x); b[3] = Math.max(b[3],e[1]+e[3]*.94+y); }); }; mede(1);
    if(pe() && Q.s>0){ const k0 = (r.x1-r.x0-8)/(b[2]-b[0]), sobra = H0/k0-(b[3]-b[1]), vao = Math.max(...ps.map(q=>q.p.e[1]))-Math.min(...ps.map(q=>q.p.e[1])); if(vao>0) mede(1+Math.max(0,Math.min(1,sobra/(vao*Q.s)))); }
    const mx = pe() ? 4 : 24, mt = pe() ? 16 : 14, W = r.x1-r.x0-mx*2, H = r.y1-r.y0-mt-10, k = Math.min(W/(b[2]-b[0]), H/(b[3]-b[1]), 1.7);
    return { k, ox:(r.x0+r.x1)/2-(b[0]+b[2])/2*k, oy:r.y0+mt+H/2-(b[1]+b[3])/2*k, g };
  }
  const lugar = q=>{ const d = des(q); return [C.ox+d[0]*Q.s*C.k, C.oy+d[1]*Q.s*C.k-q.alto]; };
  const pePos = q=>{ const l = lugar(q); return [l[0]+q.p.p[0]*C.k, l[1]+q.p.p[1]*C.k]; };
  function fundo(vw,vh,agora){
    const g = ctx.createRadialGradient(vw/2,vh*.42,0,vw/2,vh*.42,Math.hypot(vw,vh)*.56); g.addColorStop(0,"#226246"); g.addColorStop(1,F); ctx.fillStyle = g; ctx.fillRect(0,0,vw,vh);
    ctx.lineWidth = 2; const m = red ? 0 : (agora/9000)%1; for(let i=0;i<13;i++){ const f = i+m; ctx.globalAlpha = Math.max(0,.5-f*.036)*Math.min(1,f*2); ctx.strokeStyle = "#3A8560"; ctx.beginPath(); ctx.ellipse(vw/2,vh*.46,vw*(.24+f*.055),vh*(.2+f*.066),0,0,7); ctx.stroke(); } ctx.globalAlpha = 1;
  }
  function peca(q,qual){ const i = q[qual], c = q.p[qual].cx, l = lugar(q); if(ok(i)) ctx.drawImage(i, l[0]+c[0]*C.k, l[1]+c[1]*C.k, c[2]*C.k, c[3]*C.k); }
  function nome(q,g,a,agora,n){
    if(a<=0) return; const [x,y] = pePos(q), f = Math.round((K.S&&K.S.txg?21:18)*Math.max(.86,g)), pulo = red ? 1 : Math.min(1,a), al = 104*g, bal = red ? 0 : Math.sin(agora/700+n*2)*2.5*g;
    ctx.globalAlpha = Math.min(1,a*2); const im = q.c.im; if(im && ok(im)){ const w = al*im.naturalWidth/im.naturalHeight*pulo, h = al*pulo; ctx.drawImage(im, x-w/2, y-h+bal, w, h); }
    ctx.font = "800 "+f+"px 'Bricolage Grotesque',Arial"; const w = Math.max(ctx.measureText(q.c.nome).width, q.c.sub ? ctx.measureText(q.c.sub).width*.86 : 0)+26, h = q.c.sub ? f*2.5 : f*1.8, bx = Math.max(6,Math.min(C.vw-w-6,x-w/2)), by = y-4;
    const cx = (yy,cor,e)=>{ ctx.beginPath(); ctx.roundRect ? ctx.roundRect(bx-e,yy-e,w+e*2,h+e*2,12) : ctx.rect(bx-e,yy-e,w+e*2,h+e*2); ctx.fillStyle = cor; ctx.fill(); }; cx(by+4,F,3); cx(by,F,3); cx(by,q===Q.sobre ? M.ouro : M.branco,0);
    txt(q.c.nome, bx+w/2, by+(q.c.sub?h*.32:h/2)+1, f, "#17231C", "center", 800); if(q.c.sub) txt(q.c.sub, bx+w/2, by+h*.73, Math.round(f*.84), q===Q.sobre ? F : "#1B7A3E", "center", 700); ctx.globalAlpha = 1;
    q.cx = [Math.min(bx,x-al*.45), y-al, Math.max(bx+w,x+al*.45), by+h];
  }
  function frame(dt,agora,vw,vh,dpr){
    const muda = C.vw!==vw || C.vh!==vh || !C.k; C.vw = vw; C.vh = vh; if(Q.de && Q.s!==1 || Q.t0 && agora-Q.t0<1000){ const t = red ? 1 : Math.max(0,Math.min(1,(agora-Q.t0)/900)); Q.s = t>=1 ? 1 : solta(t); }
    const a = alvo(), v = muda||red ? 1 : 1-Math.pow(.9,dt/16); C.k += (a.k-C.k)*v; C.ox += (a.ox-C.ox)*v; C.oy += (a.oy-C.oy)*v;
    const foca = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.a : ""; ps.forEach(q=>{ const h = Q.s>=1 && (q===Q.sobre || foca==="cid-"+q.p.id) ? 12*a.g : 0; q.alto += (h-q.alto)*(red ? 1 : Math.min(1,dt/90)); });
    ctx.setTransform(dpr,0,0,dpr,0,0); fundo(vw,vh,agora);
    ctx.save(); ctx.globalAlpha = .4; ctx.filter = "none"; ctx.fillStyle = "#04170F"; ps.forEach(q=>{ const l = lugar(q); ctx.beginPath(); q.p.borda.forEach(([x,y],i)=>{ const X = l[0]+x*C.k, Y = l[1]+q.alto+(y+62)*C.k; i ? ctx.lineTo(X,Y) : ctx.moveTo(X,Y); }); ctx.closePath(); ctx.fill(); }); ctx.restore();
    /* encostadas: todas as paredes antes de todos os topos, para não sobrar parede no meio */
    if(Q.s<.12){ ps.forEach(q=>peca(q,"base")); ps.forEach(q=>peca(q,"topo")); } else ps.forEach(q=>{ peca(q,"base"); peca(q,"topo"); });
    const p = Q.s<1 && !Q.t0 ? 0 : Q.t0 ? (agora-Q.t0-650)/350 : 9; ps.forEach((q,n)=>nome(q,a.g,p-n*.25,agora,n)); ctx.setTransform(1,0,0,1,0,0);
  }
  /* qual peça está neste ponto da tela: o nome e o personagem valem antes do terreno */
  function em(x,y){ if(Q.s<1) return null; const n = ps.find(q=>q.cx && x>q.cx[0] && x<q.cx[2] && y>q.cx[1] && y<q.cx[3]); if(n) return n;
    return ps.slice().reverse().find(q=>{ const l = lugar(q), X = (x-l[0])/C.k, Y = (y-l[1])/C.k, b = q.p.borda; let d = false; for(let i=0,j=b.length-1;i<b.length;j=i++) if((b[i][1]>Y)!==(b[j][1]>Y) && X<(b[j][0]-b[i][0])*(Y-b[i][1])/(b[j][1]-b[i][1])+b[i][0]) d = !d; return d; }) || null; }
  const caixa = id=>{ const q = ps.find(q=>q.p.id===id), c = q.cx || [0,0,1,1]; return { x:(c[0]+c[2])/2, y:(c[1]+c[3])/2, w:c[2]-c[0], h:c[3]-c[1] }; };
  return { frame, abre, caixa, aberto:()=>Q.s>=1 && ps.every(q=>q.cx), mundo:{ tela:(x,y)=>[x,y], k:()=>1, volta:(x,y)=>[x,y], toque:(x,y)=>{ const q = em(x,y); return q ? q.p.id : ""; }, passa:(x,y)=>{ Q.sobre = em(x,y); return !!Q.sobre; } } };
};
