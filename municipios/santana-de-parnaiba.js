/* ===== Pacote de Santana de Parnaíba =====
   O Taperá, as 12 cores da cidade, o kit de construção, a base, o Largo da Matriz com a missão "De quem era esta casa?"
   a Rua do Meio com a missão "De que é feita esta parede?", o mirante do Morro do Major com a missão "Onde ficava a pousada?" e a barragem, vista de fora, com a missão "Para onde foi a cachoeira?".
   A Praça 14 de Novembro, com a missão "Quem chega, quem recebe", e um trecho da Rua de Baixo, com o Cine Teatro.
   No fim, a rota "O que você mostraria a quem chega?", as perguntas de antes e depois, o certificado e a ficha do professor.
   Abre com ?cidade=santana-de-parnaiba. */
window.MUNICIPIOS = window.MUNICIPIOS || {};
window.MUNICIPIOS["santana-de-parnaiba"] = function(jogo){
"use strict";
const { M, L, ctx, grid, rng, tom, rect, el, pg, ln, txt, circ, arvore, copa, palmeira, hillBand, nuvens, capim, SFX } = jogo;

/* ===== 12 cores da cidade: com as 45 do motor, fecham as 57 com nome. Nenhuma outra entra na cena.
   Luz e sombra saem da própria cor: .97, .8 e .7 ===== */
Object.assign(M, {
  "fachada-amarela":"#E0B04C", "fachada-ocre":"#C9853A", "fachada-creme":"#EAD9A8", "fachada-rosa":"#D98F7A", "fachada-salmao":"#EFA07A", "fachada-verde":"#8DBB68", "fachada-azul":"#4E9BD0",
  "esquadria-verde":"#2F6B4F", "esquadria-azul":"#2E6DA4", "rio":"#4F7FA6", "serra":"#8FB59A", "fuligem":"#4A3F3C"
});
const luz = c=>tom(M[c],.97), sombra = c=>tom(M[c],.8), escuro = c=>tom(M[c],.7);

const NOME = "Santana de Parnaíba", TITULO = "Taperá em Santana de Parnaíba", CHAVE = "tapera-santana-de-parnaiba-v1", INICIO = "largo";
const CHAMADA = "A vila antiga, o rio e a cachoeira que sumiu.";
const ABERTURA = [["alegre","Oi! Eu sou o Taperá. Meus avós pousavam nas pedras da cachoeira que deu nome a Parnaíba."]];

/* ===== Taperá: folha de modelo =====
   Um desenho só. mascote() faz o balão, sem filete; cena() faz a mesma figura com o filete branco, obrigatório no mundo:
   sem ele o dorso some no telhado. Caixa 120x120, como a do Araçazinho. ===== */
const TINTA = "#0A2E1E", BOCHECHA = "#B93A15", ALVO = "#FFFFFF", DORSO = M.fuligem;
const PERSONAGEM = { nome:"Taperá", folha:"Um desenho só para balão e cena. Dorso, asas e cauda em fuligem, garganta e barriga brancas, contorno em mata-funda. Na cena, um filete branco em volta de tudo.",
  expr:{ neutro:"Fala comum", alegre:"Acerto, carimbo, missão concluída", curioso:"Novidade", pensativo:"Pergunta e “o que ele não diz”", surpreso:"Segredo", preocupado:"Cuidado com o lugar", dormindo:"Jogo parado" },
  poses:{ voando:"Quando o aluno anda", pousado:"Quando o aluno para", "asa aberta":"Tutorial e dicas", "olhando de lado":"Perto de um escondido, sem fala" },
  voa:{ altura:150, folga:170, espera:250, sono:12000, batida:95, quadros:4, escala:.7, caixa:[-70,-20,260,160,60,124] },
  cena:(e, pose, quadro)=>desenho(e, pose, quadro, 'viewBox="-70 -20 260 160" width="520" height="320"', true),
  folhaCena };

const traco = (d,c,w)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
function olhos(dx, dy, grande){
  const rx = grande?7.5:6.3, ry = grande?8.5:7.2, r = grande?2.8:3.4;
  return [48,72].map(x=>'<ellipse cx="'+x+'" cy="47" rx="'+rx+'" ry="'+ry+'" fill="'+ALVO+'" stroke="'+TINTA+'" stroke-width="1.4"/><circle cx="'+(x+dx)+'" cy="'+(47+dy)+'" r="'+r+'" fill="'+TINTA+'"/><circle cx="'+(x+dx+1.1)+'" cy="'+(47+dy-1.2)+'" r="1.1" fill="'+ALVO+'"/>').join("");
}
/* bico fechado, ou aberto com a altura da boca */
function bico(boca){ return boca ? '<path d="M54 60.5 Q60 '+boca+' 66 60.5 L60 '+(boca===72?67:boca===82?72:74)+' Z" fill="'+BOCHECHA+'" stroke="'+TINTA+'" stroke-width="1.6" stroke-linejoin="round"/><path d="M51 57.5 Q60 51 69 57.5 L60 60.5 Z" fill="'+TINTA+'"/>' : '<path d="M52 58 Q60 52 68 58 L60 64 Z" fill="'+TINTA+'"/>'; }
function rosto(e, lado){
  const s = d=>traco(d,ALVO,2.6);
  if(lado && e!=="dormindo" && e!=="alegre") return olhos(2.7,.4)+bico();
  switch(e){
    case "alegre": return traco("M42 48 Q48 40 54 48",ALVO,3)+traco("M66 48 Q72 40 78 48",ALVO,3)+bico(82);
    case "curioso": return olhos(2.4,-1.5)+s("M42 36 L53 36")+s("M66 33 Q72 28 79 33")+bico();
    case "pensativo": return olhos(-2,-2.8)+s("M42 36 Q48 34 54 37")+s("M66 36 Q72 33 78 36")+bico();
    case "surpreso": return olhos(0,0,true)+s("M41 32 Q48 27 54 32")+s("M66 32 Q72 27 79 32")+bico(86);
    case "preocupado": return olhos(0,2)+s("M42 38 L54 33")+s("M66 33 L78 38")+bico(72)+'<path d="M91 30 Q96 39 91 43 Q86 39 91 30Z" fill="'+ALVO+'" stroke="'+TINTA+'" stroke-width="1.4"/>';
    case "dormindo": return traco("M42 47 Q48 52 54 47",ALVO,2.8)+traco("M66 47 Q72 52 78 47",ALVO,2.8)+bico();
    default: return olhos(.8,1)+bico();
  }
}
const CAUDA = "M54 90 L44 124 L60 108 L76 124 L66 90Z", CORPO = "M60 18 C86 18 95 36 93 54 C91 76 74 98 60 100 C46 98 29 76 27 54 C25 36 34 18 60 18Z", PEITO = "M60 56 C76 54 87 58 87 64 C84 80 70 94 60 97 C50 94 36 80 33 64 C33 58 44 54 60 56Z";
const ASA_E = "M29 58 C18 72 24 98 50 120 C46 102 42 84 40 66Z", ASA_D = "M91 58 C102 72 96 98 70 120 C74 102 78 84 80 66Z", ABERTA_D = "M84 56 C104 46 122 36 136 20 C130 46 112 68 82 74Z";
const VOO_E = "M34 58 C10 50 -16 32 -34 2 C-26 40 2 72 40 80Z", VOO_D = "M86 58 C110 50 136 32 154 2 C146 40 118 72 80 80Z";
function desenho(e, pose, quadro, caixa, filete){
  e = PERSONAGEM.expr[e] ? e : "neutro";
  const voa = pose==="voando", g = voa ? [0,28,58,28][quadro||0] : 0;
  const asas = voa ? [[VOO_E,g?' transform="rotate('+(-g)+' 38 68)"':''],[VOO_D,g?' transform="rotate('+g+' 82 68)"':'']] : [[ASA_E,''],[pose==="asa aberta"?ABERTA_D:ASA_D,'']];
  const f = ([d,t])=>'<path d="'+d+'"'+t+' fill="'+DORSO+'" stroke="'+TINTA+'" stroke-width="3" stroke-linejoin="round"/>';
  const borda = ([d,t])=>'<path d="'+d+'"'+t+' fill="'+ALVO+'" stroke="'+ALVO+'" stroke-width="9" stroke-linejoin="round"/>';
  return '<svg xmlns="http://www.w3.org/2000/svg" '+caixa+' data-expr="'+e+'" aria-hidden="true">'
    + (filete ? [[CAUDA,''],[CORPO,'']].concat(asas).map(borda).join("") : '')
    + f([CAUDA,'']) + (voa ? asas.map(f).join("") : '') + f([CORPO,''])
    + '<path d="'+PEITO+'" fill="'+ALVO+'"/><ellipse cx="40" cy="63" rx="5" ry="3" fill="'+BOCHECHA+'" opacity=".55"/><ellipse cx="80" cy="63" rx="5" ry="3" fill="'+BOCHECHA+'" opacity=".55"/>'
    + (voa ? '' : asas.map(f).join("")) + rosto(e, pose==="olhando de lado") + '</svg>';
}
function mascote(e, pose, px){ return desenho(e, pose, 0, (pose==="voando" ? 'viewBox="-40 -14 200 200"' : pose==="asa aberta" ? 'viewBox="8 2 134 134"' : 'viewBox="0 10 120 120"')+(px?' width="'+px+'" height="'+px+'"':''), false); }
/* na folha de modelo: as quatro poses, com o filete, sobre telhado, céu, parede e mata */
function folhaCena(cv, img){
  const g = cv.getContext("2d"), W = cv.width/4, poses = ["pousado","voando","asa aberta","olhando de lado"], [x,y,w,h] = PERSONAGEM.voa.caixa;
  ["telha","ceu","cal","mata"].forEach((c,i)=>{ g.fillStyle = M[c]; g.fillRect(i*W,0,W+1,cv.height);
    const im = img("neutro", poses[i], 0), pinta = ()=>g.drawImage(im, i*W+W/2+(x-60)*.6, 12+(y+2)*.6, w*.6, h*.6);
    if(im.complete && im.naturalWidth) pinta(); else im.onload = pinta; });
}

/* ===== kit de construção: casa se monta com peças =====
   cob: "beiral", "reta" ou "curva" · vaos: porta "p" ou janela "j", com arco "reto", "baixo" ou "pleno" e folha "cega", "veneziana", "vidro" ou "trelica"
   base: "lisa" ou "pedra" · extras: respiro, cunhal, friso, sacada, trepadeira. x é a esquerda, b o chão. ===== */
function vao(x, b, w, h, arco, c){
  const f = arco==="pleno" ? w/2 : arco==="baixo" ? w*.18 : 0; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x,b); ctx.lineTo(x,b-h+f);
  if(arco==="pleno") ctx.arc(x+w/2,b-h+f,w/2,Math.PI,0); else if(f) ctx.quadraticCurveTo(x+w/2,b-h-f,x+w,b-h+f); else ctx.lineTo(x+w,b-h);
  ctx.lineTo(x+w,b); ctx.closePath(); ctx.fill();
}
function abertura(x, b, v){
  const { w, h, arco="reto", folha="cega", cor="madeira", mold="branco", t } = v, y = b-(v.y||0), topo = arco==="pleno" ? w/2 : arco==="baixo" ? w*.18 : 0;
  vao(x-6, t==="p"?y:y+6, w+12, h+(t==="p"?6:12), arco, M[mold]); vao(x, y, w, h, arco, M[cor]);
  const y0 = y-h+topo, hh = h-topo, m = w/2;
  if(folha==="vidro"){
    const n = Math.max(2, Math.round(hh/24)), c = [M.ceu, M["cinza-claro"]], pe = t==="p" ? hh*.4 : 4, a = (hh-pe-2)/n;
    for(let i=0;i<2;i++) for(let j=0;j<n;j++) rect(x+4+i*(m-1), y0+2+j*a, m-6, a-4, c[i]);
    if(topo && arco==="pleno"){ vao(x+4, y0-2, w-8, m-5, "pleno", M["cinza-claro"]); rect(x+m-1.5, y0-m, 3, m, M[cor]); }
  } else if(folha==="veneziana"){ for(let q=0;q<Math.floor(hh/8);q++) rect(x+4, y0+3+q*8, w-8, 3, escuro(cor)); rect(x+m-1, y0, 2, hh, escuro(cor)); }
  else if(folha==="trelica"){
    ctx.save(); ctx.beginPath(); ctx.rect(x+3,y0+3,w-6,hh-6); ctx.clip(); rect(x,y0,w,hh,escuro(cor));
    for(let q=-hh;q<w+hh;q+=8){ ln(M[cor],2.4,x+q,y0,x+q+hh,y0+hh); ln(M[cor],2.4,x+q,y0+hh,x+q+hh,y0); } ctx.restore();
  } else { rect(x+m-1, y0, 2, hh, escuro(cor)); for(let i=0;i<2;i++) for(let j=0;j<2;j++) rect(x+5+i*m, y0+6+j*hh*.5, m-10, hh*.5-12, sombra(cor)); }
  if(t==="p") rect(x-8, b-5, w+16, 5, M.concreto); else { rect(x-10, y+5, w+20, 5, M[mold]); rect(x-10, y+10, w+20, 2, sombra(mold)); }
  if(v.sacada){ rect(x-16, y+2, w+32, 6, escuro(v.sacada)); rect(x-14, y-38, w+28, 5, M[v.sacada]); for(let q=x-13;q<x+w+12;q+=9) rect(q, y-34, 3, 36, M[v.sacada]); }
}
/* telhado de telha: água da frente com fiadas, cumeeira clara e a sombra do beiral na parede */
function telhado(x, b, w, h, e, d, cor){
  cor = cor||"telha"; e = e==null?12:e; d = d||[14,14]; pg(M[cor], x-e,b, x+d[0],b-h, x+w-d[1],b-h, x+w+e,b);
  const n = Math.round(w/16); for(let i=1;i<n;i++){ const t=i/n; ln(sombra(cor),2, x-e+(w+2*e)*t,b-2, x+d[0]+(w-d[0]-d[1])*t,b-h+3); }
  rect(x+d[0]-2, b-h-3, w-d[0]-d[1]+4, 6, luz(cor)); rect(x-e, b-4, w+2*e, 7, escuro(cor));
}
function casa(x, b, o){
  const { W, H, cor } = o, mold = o.mold||"branco";
  rect(x, b-H, W, H, M[cor]); rect(x+W*.62, b-H, W*.38, H, luz(cor));
  if(o.base){ const [tipo,c,h] = o.base; rect(x, b-h, W, h, c===cor ? sombra(c) : M[c]); rect(x, b-h, W, 3, escuro(c)); if(tipo==="pedra") for(let q=0;q<W/17-1;q++) el(x+10+q*17, b-h*.3-((q*13)%3)*h*.18, 7, 4.5, q%2?luz(c):sombra(c)); }
  if(o.cunhal) for(let q=0;q*18<H-6;q++) for(const xx of [x, x+W-(q%2?9:14)]) rect(xx, b-H+q*18, q%2?9:14, 15, M[mold]);
  if(o.friso) for(const y of o.friso) { rect(x, b-y, W, 7, M[mold]); rect(x, b-y+7, W, 2, sombra(cor)); }
  if(o.respiro) for(const q of o.respiro){ rect(x+q-4, b-26, 34, 18, M[mold]); rect(x+q, b-22, 26, 10, M.grafite); }
  for(const v of o.vaos||[]) abertura(x+v.x, b, v);
  if(o.cob==="beiral"){ rect(x, b-H, W, 12, sombra(cor)); telhado(x, b-H, W, o.ht||48, 12, o.aguas); }
  else { const h = o.ht||30;
    if(o.cob==="curva"){ ctx.fillStyle=M[mold]; ctx.beginPath(); ctx.moveTo(x-4,b-H); ctx.lineTo(x-4,b-H-h*.5); ctx.quadraticCurveTo(x+W*.3,b-H-h*.5,x+W*.36,b-H-h); ctx.quadraticCurveTo(x+W*.5,b-H-h*1.7,x+W*.64,b-H-h); ctx.quadraticCurveTo(x+W*.7,b-H-h*.5,x+W+4,b-H-h*.5); ctx.lineTo(x+W+4,b-H); ctx.fill(); rect(x+4,b-H-h*.4,W-8,h*.4,M[cor]); }
    else { rect(x, b-H-h, W, h, M[cor]); rect(x+W*.62, b-H-h, W*.38, h, luz(cor)); rect(x-5, b-H-h-7, W+10, 8, M[mold]); }
    rect(x-5, b-H-3, W+10, 8, M[mold]); rect(x, b-H+5, W, 3, sombra(cor)); }
  if(o.trepadeira) for(let q=0;q<9;q++) copa(x+o.trepadeira+((q*37)%50), b-20-q*15, 15, q%2?M.mata:M["folha-viva"]);
}

/* ===== construções com desenho próprio que aparecem no Largo ===== */
/* Matriz de Santa Ana: três frontões recortados, torre à direita, amarela com frisos brancos */
function matriz(x, b){
  const A = M["fachada-amarela"], B = M.branco, S = sombra("fachada-amarela"), X = x+330;
  const frontao = (x0,w,h,y)=>{ const p = (e,c)=>{ ctx.fillStyle=c; ctx.beginPath(); ctx.moveTo(x0+e,y); ctx.lineTo(x0+e,y-h*.28+e); ctx.bezierCurveTo(x0+w*.2,y-h*.28+e, x0+w*.12,y-h*.72+e, x0+w*.3,y-h*.74+e); ctx.bezierCurveTo(x0+w*.36,y-h*1.06+e, x0+w*.64,y-h*1.06+e, x0+w*.7,y-h*.74+e); ctx.bezierCurveTo(x0+w*.88,y-h*.72+e, x0+w*.8,y-h*.28+e, x0+w-e,y-h*.28+e); ctx.lineTo(x0+w-e,y); ctx.closePath(); ctx.fill(); }; p(0,B); p(9,A); };
  const cruz = (cx,y,h)=>{ rect(cx-1.5,y-h,3,h,M.grafite); rect(cx-h*.24,y-h*.72,h*.48,3,M.grafite); };
  const vj = (cx,y,w,h)=>{ vao(cx-w/2-7,y+7,w+14,h+14,"baixo",B); vao(cx-w/2,y,w,h,"baixo",M.grafite); rect(cx-1.5,y-h*.94,3,h*.92,M["cinza-claro"]); for(let q=1;q<4;q++) rect(cx-w/2,y-h*q/4,w,2,M.chumbo); rect(cx-w/2-11,y+6,w+22,6,B); };
  /* corpo */
  frontao(x, 104, 76, b-238); frontao(x+104, 226, 116, b-238); cruz(x+217, b-354, 30);
  circ(x+217,b-292,15,B); circ(x+217,b-292,9,M.grafite);
  rect(x,b-240,330,240,A); rect(x+204,b-240,126,240,luz("fachada-amarela"));
  /* torre */
  rect(X,b-330,96,330,A); rect(X+58,b-330,38,330,S); circ(X+48,b-290,22,B); circ(X+48,b-290,17,M.cal); ln(M.grafite,3,X+48,b-302,X+48,b-290,X+57,b-286);
  rect(X-7,b-338,110,10,B); rect(X+10,b-406,76,70,A); rect(X+56,b-406,30,70,S);
  for(const q of [22,58]){ vao(X+q-3,b-342,24,54,"pleno",B); vao(X+q,b-342,18,50,"pleno",M.grafite); }
  rect(X+2,b-412,92,8,B); pg(M["cinza-claro"], X+6,b-412, X+48,b-476, X+48,b-412); pg(M.cinza, X+48,b-412, X+48,b-476, X+90,b-412); cruz(X+48,b-474,20);
  for(let q=0;q<11;q++) rect(X-3+q*10,b-352,2,16,M.grafite); rect(X-5,b-353,106,3,M.grafite);
  /* frisos e pilastras */
  for(const y of [244,132]){ rect(x-6,b-y,438,11,B); rect(x-6,b-y+11,438,3,S); }
  for(const q of [0,92,116,318,412]){ rect(x+q,b-240,14,240,B); rect(x+q+10,b-240,4,240,sombra("branco")); }
  rect(X,b-330,10,90,B); rect(X+86,b-330,10,90,B); rect(x-6,b-14,438,14,B);
  /* vãos */
  vj(x+54,b-158,26,54); vj(x+158,b-158,26,54); vj(x+217,b-158,26,54); vj(x+276,b-158,26,54); vj(X+48,b-158,26,54);
  vj(x+54,b-46,26,50); vj(X+48,b-46,26,50);
  vao(x+182,b,70,122,"baixo",B); vao(x+191,b,52,112,"baixo",escuro("madeira-escura")); rect(x+191,b-92,24,92,M["madeira-escura"]); rect(x+196,b-84,14,32,M.madeira); rect(x+196,b-44,14,34,M.madeira);
  for(let k=0;k<3;k++) rect(x+166-k*8,b-4+k*6,102+k*16,7,k%2?luz("concreto"):M.concreto);
}
/* Casa do Anhanguera: taipa térrea, branca, poucos vãos de madeira escura, telhado caindo para os lados e rampa com corrimão */
function anhanguera(x, b){
  const W=360, H=166; rect(x,b-H,W,H,M.cal); rect(x+W*.62,b-H,W*.38,H,luz("cal")); rect(x,b-H,W,16,sombra("cal")); rect(x,b-12,W,12,M.rocha);
  const q = (xx,y,w,h)=>{ rect(xx-7,b-y-h-7,w+14,h+(y?14:7),M["madeira-escura"]); rect(xx,b-y-h,w,h,M.tronco); };
  q(x+30,64,46,50); for(let k=1;k<5;k++) rect(x+30+k*9.2,b-114,2.5,50,M["madeira-escura"]); q(x+210,70,34,46); for(let k=1;k<4;k++) rect(x+210+k*8.5,b-116,2.5,46,M["madeira-escura"]);
  q(x+116,0,50,122); rect(x+140,b-122,2,122,M["madeira-escura"]); q(x+290,0,48,118); rect(x+313,b-118,2,118,M["madeira-escura"]);
  pg(M.cinza, x+52,b, x+104,b-13, x+182,b-13, x+210,b); ln(M["cinza-claro"],4, x+58,b-44, x+104,b-56, x+182,b-56); for(const [xx,h] of [[58,44],[104,56],[144,56],[182,56]]) ln(M["cinza-claro"],3, x+xx,b-h, x+xx,b-2);
  telhado(x,b-H,W,82,18,[88,16]); for(let k=0;k<20;k++) rect(x+4+k*18,b-H+3,5,7,M["madeira-escura"]);
}
/* Casarão: dois pavimentos, quatro vãos; portas embaixo, sacadas em cima */
function casarao(x, b){
  const W=400, H=300; rect(x,b-H,W,H,M.cal); rect(x+W*.62,b-H,W*.38,H,luz("cal")); rect(x,b-H,W,18,sombra("cal")); rect(x,b-14,W,14,M.concreto);
  for(const a of [32,130,220,318]){
    abertura(x+a,b,{t:"p",w:50,h:130,arco:"baixo",cor:"esquadria-verde",mold:"esquadria-verde"});
    abertura(x+a,b,{t:"j",y:168,w:50,h:96,arco:"baixo",cor:"esquadria-verde",mold:"esquadria-verde",sacada:"esquadria-verde"}); }
  for(const a of [101,289]){ rect(x+a,b-96,15,24,M.chumbo); }
  telhado(x,b-H,W,70,14,[12,46]);
}
/* antiga Câmara: térrea, quatro janelas em arco pleno, porta no centro, platibanda com medalhões */
function camara(x, b){
  const W=340, c="fachada-amarela", v="esquadria-verde"; rect(x,b-262,W,262,M[c]); rect(x+W*.62,b-262,W*.38,262,luz(c)); rect(x,b-54,W,54,sombra(c));
  for(let k=0;k<20;k++) el(x+12+k*17,b-9-(k*13)%26,7,4.5,k%2?M[c]:escuro(c));
  rect(x-5,b-266,W+10,9,M.branco); rect(x-6,b-218,W+12,10,M.branco); rect(x,b-208,W,3,sombra(c)); rect(x,b-60,W,7,M.branco);
  for(const k of [70,170,270]){ circ(x+k,b-237,10,M.branco); circ(x+k,b-237,5,M[c]); }
  for(const a of [20,84,214,278]){ abertura(x+a,b,{t:"j",y:84,w:42,h:104,arco:"pleno",folha:"vidro",cor:v}); rect(x+a+2,b-36,38,18,M.branco); rect(x+a+7,b-32,28,10,M.grafite); }
  abertura(x+146,b,{t:"p",w:48,h:188,arco:"pleno",cor:v});
}
/* coreto visto de longe, no alto da passagem para a praça */
function coretoLonge(x, b){
  rect(x-34,b-16,68,16,M.cal); rect(x-34,b-16,68,3,M.branco); for(const q of [-30,-11,9,28]) rect(x+q,b-62,3,46,M["esquadria-azul"]); rect(x-32,b-31,64,3,M["esquadria-azul"]);
  pg(M["fachada-amarela"], x-42,b-60, x,b-90, x,b-60); pg(sombra("fachada-amarela"), x,b-60, x,b-90, x+42,b-60); rect(x-1,b-100,2,10,M.grafite);
}

/* ===== rua e jardim ===== */
let V0 = -1e5, V1 = 1e5; /* faixa do mundo que está na tela: o resto não é desenhado */
const visto = (a,b)=>b>V0 && a<V1;
function janela(){ const q = ctx.getTransform(); V0 = -q.e/q.a-60; V1 = (ctx.canvas.width-q.e)/q.a+60; }
/* paralelepípedo da rua, com calçada e meio-fio na frente das casas */
function rua(){
  const x0 = V0, w = V1-V0; rect(x0,0,w,46,M.concreto); for(let x=Math.floor(x0/64)*64;x<V1;x+=64) rect(x,3,2,40,sombra("concreto"));
  rect(x0,44,w,9,M.cal); rect(x0,53,w,5,escuro("concreto")); rect(x0,58,w,900,M.cinza);
  for(let y=62,k=0;y<560;k++){ const h = 11+k*.8, p = 38+k*1.5; for(let x=Math.floor(x0/p)*p-(k%2)*p/2, i=Math.floor(x0/p);x<V1;x+=p,i++) rect(x,y,p-4,h-4,(i*7+k*3)%5===0?M["cinza-claro"]:(i+k)%3?luz("cinza-claro"):sombra("cinza-claro")); y+=h; }
}
/* rua que se afasta entre duas fileiras de casas */
function ruaFundo(x, w, c1, c2){
  const m = x+w/2, f = 82; rect(x-4,-150,w+8,150,M.mata); for(let k=0;k<5;k++) copa(x+14+k*w/4.6,-150-(k%2)*14,30,k%2?M.mata:M["mata-escura"],M["folha-viva"]);
  pg(M.concreto, x-4,0, m-20,-f, m+20,-f, x+w+4,0);
  for(let k=1;k<9;k++){ const t = 1-Math.pow(1-k/9,1.7), y = -f*t, hw = (w/2)*(1-t)+18*t; rect(m-hw,y,hw*2,3.2*(1-t)+1,k%2?M.cinza:M["cinza-claro"]); }
  const lado = (s,c)=>{ const X = q=>m+s*q, a = w/2+4, h = 26; let q0 = a; for(let i=0;i<3;i++){ const t0=i/3, t1=(i+1)/3, u=z=>1-Math.pow(1-z,1.5), q1 = a+(h-a)*u(t1), k0=u(t0), k1=u(t1), y0=-f*k0, y1=-f*k1, h0=150*(1-k0)+34*k0, h1=150*(1-k1)+34*k1, cc=c[i];
      pg(s<0?M[cc]:luz(cc), X(q0),y0, X(q0),y0-h0, X(q1),y1-h1, X(q1),y1); pg(s<0?M.telha:sombra("telha"), X(q0-3),y0-h0+4, X(q0+8),y0-h0-h0*.16, X(q1+4),y1-h1-h1*.16, X(q1-3),y1-h1+4);
      for(const z of [.25,.65]){ const L2=(p,r)=>p+(r-p)*z, r=.16, L3=(p,o)=>p+(o-p)*(z+r); pg(M[i%2?"esquadria-azul":"esquadria-verde"], X(L2(q0,q1)),L2(y0-h0*.32,y1-h1*.32), X(L2(q0,q1)),L2(y0-h0*.7,y1-h1*.7), X(L3(q0,q1)),L3(y0-h0*.7,y1-h1*.7), X(L3(q0,q1)),L3(y0-h0*.32,y1-h1*.32)); }
      q0 = q1; } };
  lado(-1,c1); lado(1,c2);
}
function lampiao(x, b, h){ rect(x-4,b-h,8,h,M.grafite); rect(x-9,b-24,18,24,M.grafite); pg(M["fachada-creme"], x-11,b-h, x-16,b-h-34, x+16,b-h-34, x+11,b-h); rect(x-1,b-h-34,2,34,M.grafite); pg(M.grafite, x-21,b-h-34, x,b-h-52, x+21,b-h-34); }
function sebe(x0, x1, b, h){ rect(x0,b-h*.7,x1-x0,h*.7,M["mata-escura"]); for(let x=x0+10;x<x1-4;x+=26){ el(x,b-h*.7,17,h*.48,M.mata); el(x-4,b-h*.88,10,h*.26,M["folha-viva"]); } }
function flores(x0, x1, b, cs){ for(let x=x0,i=0;x<x1;x+=9,i++) el(x,b-((i*37)%15),4.5,3.6,M[cs[i%cs.length]]); }
/* placa turística: marrom com letra branca, em dois pés */
function placa(x, b, t1, t2){
  ctx.font = "800 19px 'Bricolage Grotesque',Arial"; const w = Math.max(ctx.measureText(t1).width, t2 ? ctx.measureText(t2).width*.8 : 0)+28, y = b-104-54;
  rect(x-w*.3,b-104,6,104,M.cinza); rect(x+w*.3-6,b-104,6,104,M.cinza); rect(x-w/2-3,y-3,w+6,60,M.branco); rect(x-w/2,y,w,54,M.castanho);
  txt(t1,x,y+(t2?19:28),19,M.branco,"center",800); if(t2) txt(t2,x,y+39,15,M.branco,"center",600);
}
/* busto de Suzana Dias no jardim da Matriz: desenho próprio do jogo, no plano, sem copiar a escultura que existe lá */
function pedestal(x, b){
  pg(M.concreto, x-24,b, x-32,b-78, x+32,b-78, x+24,b); pg(sombra("concreto"), x+8,b, x+10,b-78, x+32,b-78, x+24,b); rect(x-36,b-86,72,9,M.cal);
  rect(x-25,b-66,50,34,M.palha); txt("Suzana",x,b-56,12,M.fuligem,"center",800); txt("Dias",x,b-42,12,M.fuligem,"center",800);
  const y = b-86, c = "fuligem";
  pg(luz(c), x-27,y, x-25,y-13, x-10,y-22, x+10,y-22, x+25,y-13, x+27,y); pg(sombra(c), x+4,y, x+6,y-22, x+10,y-22, x+25,y-13, x+27,y);
  pg(sombra(c), x-17,y-18, x-19,y-44, x-11,y-60, x,y-64, x+11,y-60, x+19,y-44, x+17,y-18, x+8,y-12, x-8,y-12);
  rect(x-5,y-32,10,14,luz(c)); pg(M.grafite, x-9,y-13, x,y-4, x+9,y-13, x+6,y-20, x-6,y-20); el(x,y-41,11,14,M.chumbo); ctx.fillStyle=M.grafite; ctx.beginPath(); ctx.ellipse(x,y-41,11,14,0,-Math.PI/2,Math.PI/2); ctx.quadraticCurveTo(x+7,y-41,x,y-55); ctx.fill();
  ln(M.fuligem,1.8,x-6.5,y-43,x-3,y-43); ln(M.fuligem,1.8,x+2,y-43,x+5.5,y-43); ln(M.fuligem,1.6,x-3,y-34,x+2,y-34); ln(M.grafite,1.4,x-.5,y-42,x-1,y-38);
  pg(luz(c), x-12,y-46, x-9,y-57, x,y-61, x+1,y-55, x-6,y-52);
}

/* consórcio e região turística: limites da malha municipal do IBGE; o logo é o do CIOESTE */
const REGIAO = [{"id":"rb","t":"Roteiro dos Bandeirantes","s":"Região turística de 9 municípios","f":"Composição: página da IGR Roteiro dos Bandeirantes na plataforma CircuitoBR, consultada em 21/12/2026. Selo: desenho do jogo, inspirado no logo da região.","vw":376,"vh":313,"m":[{"c":"3502754","n":"Araçariguama","d":"M249.4 212.3 L248.9 214.1 L249.6 214.8 L250.3 214.5 L250.9 214.8 L252.1 216.7 L252.8 216.7 L253.6 217.7 L253 218.9 L252.3 218.8 L252.1 219.3 L252.5 219.8 L251 220.8 L250.5 222.4 L249.3 223.1 L249.2 223.4 L250.1 224.3 L249.7 224.9 L249.1 225 L248.6 226.1 L248.7 226.7 L249.3 226.5 L249 227.5 L249.1 229.4 L250.6 230.1 L251.2 229.8 L251.6 230.1 L252.5 232 L253.6 231.7 L254.3 232.8 L254.4 234.1 L255.2 235.3 L255.7 238.8 L256.7 239.9 L257.4 240 L258.3 241 L259.8 239.5 L260.5 239.8 L262.3 239.1 L263.2 239.5 L266.5 239.2 L268.1 239.6 L268.9 237.2 L269.7 236.8 L270.4 237.3 L273 236.9 L273.4 237.5 L274.1 237.3 L274.5 237.8 L274 239.3 L274.4 239.7 L277.4 240.5 L278.7 241.8 L279.5 241.7 L279.9 242.4 L279.7 243 L280.4 243.2 L280.6 243.8 L280.2 245.2 L280.3 246 L281.1 246.5 L281.8 248.5 L282.5 249.2 L282.1 249.5 L282.1 251.3 L282.6 252.3 L287.1 252.4 L299.7 248.8 L297.6 248.3 L296.5 245.8 L294.8 244.1 L293.3 240.6 L292.7 240.2 L292 240.2 L291.7 239.5 L293.2 237.8 L291.9 235.9 L293.4 233.8 L293.9 232.5 L294 231 L293 230 L293.2 229 L293.8 228.6 L293.7 227.7 L294.2 227.1 L293.6 226.3 L294.2 225.6 L292.1 225.4 L290.9 224.8 L289.7 223.6 L288.6 223.6 L287.7 224.2 L286.9 223.6 L286.3 222.4 L285.4 222.1 L284.8 221.5 L285.6 220.1 L285.6 219.3 L285.2 217.8 L284.3 216.8 L283.7 217 L283.4 214.9 L283.5 214.1 L284.3 213.8 L284.5 212.7 L284.8 212.5 L284.6 211.9 L284 211.7 L284.9 210.6 L284.1 209.9 L284.1 209.3 L284.9 208.9 L284.9 208.1 L285.3 207.6 L285.1 206.8 L284.4 206.3 L284.4 205.6 L283.5 205.3 L283.5 204.2 L283 203.2 L283.4 202.2 L284.8 201 L284.9 200.2 L285.3 199.9 L286.2 200.2 L287.3 199.9 L287.8 198.9 L287.2 197.1 L286 196.9 L285.3 196 L284.5 196.1 L284.2 195.4 L284.4 194.5 L283.9 193.2 L284 191.9 L282.9 189.7 L282.3 189.3 L281.9 189.4 L280.8 190.7 L278.8 191 L278 191.6 L277 191.5 L275.2 190.6 L274.5 190.9 L274.9 191.7 L272.6 192.2 L271.3 191.7 L269.4 191.8 L267.2 190 L265.7 190.9 L265.5 193.7 L264.2 195.5 L264.8 196.6 L264.4 196.9 L262 196.3 L261.1 196.7 L261 197.1 L261.7 198.2 L262.5 202.9 L263.7 203.3 L265 202.7 L266.3 202.7 L267 201.6 L268.8 200.6 L269.3 200.8 L269.5 203 L268.6 204.1 L268.6 204.9 L269.4 205 L269.7 205.6 L269 206.8 L268.9 208.3 L267.8 209.1 L266 209 L265.4 208.5 L265.1 207.7 L264.3 207.3 L263.6 207.6 L263.4 208.8 L262.6 209.7 L261.1 208.6 L258.2 209.2 L255.3 209.3 L254.9 208.8 L254.9 207.7 L256 204.8 L256.1 202.8 L255.8 201.4 L256.8 201.3 L256.8 199.3 L256.3 198.6 L255.3 198.7 L252.8 200.9 L251.5 201.1 L251.1 200.5 L250.8 201.1 L250 201 L249.3 202 L249.4 202.8 L248.6 203.9 L249.1 204.4 L248 205.3 L249.1 206.8 L248.7 208.7 L249.9 208.6 L250.5 209.7 L248.8 210.6 L248.7 211 L249.8 211.8 Z","x":272.6,"y":221.1},{"c":"3508405","n":"Cabreúva","d":"M312.3 179.9 L311.6 178.2 L309.3 177.7 L308.5 176 L309.2 174 L310 173.4 L308.5 172.5 L308 171.5 L308.4 171.1 L307.7 170.2 L309.5 169 L309.4 168.7 L310 167.9 L309.7 166.8 L309.8 165.5 L310.9 164.2 L310.8 163.4 L309.3 161.1 L310.4 159.8 L310.4 158.6 L307.9 157.5 L308.5 154.6 L306.5 154.2 L304.7 155 L301.8 154.3 L301.1 154.4 L298.7 156.1 L298 156.1 L296.8 157.4 L295.7 157.6 L294 157.1 L293 155.8 L292.8 154.1 L291.8 150.6 L288.6 149.6 L288 145.5 L286.9 144.9 L284.6 146 L283.3 146.3 L282.8 146 L282.2 146.3 L282.3 147 L281.7 147.5 L281.2 148.8 L280.4 148.3 L279.8 146.6 L278.3 145.8 L276.5 146.1 L275 145.4 L273.9 145.6 L270.9 144.6 L266.9 145.8 L265.9 145 L264.4 140.9 L263.3 140.1 L261 140.5 L260.2 140.3 L259.1 141.4 L257.3 141.1 L256.6 142.1 L255.4 142.7 L255.2 143.9 L254.9 144.6 L253.9 145.1 L253.6 146.8 L252.7 148.3 L251.5 149.5 L249.5 150.4 L248.3 152.1 L247.3 151.8 L246.7 152.7 L240 153.5 L236.1 153.3 L235.2 152.6 L234.1 150 L233.3 149.8 L232.9 150.2 L231.5 149.7 L231 149.1 L230.8 158.3 L231.1 159.7 L231.6 160.3 L231.6 160.8 L232.8 163.2 L232.6 164 L233 164.2 L234.5 167.1 L235.3 167.6 L236.7 167.2 L238.8 167.3 L239.3 168.8 L239.1 170.6 L239.8 171.7 L240.8 172 L241.4 172.6 L241.3 173.9 L241 174.2 L239.9 174.1 L239.6 174.7 L241 176.4 L241.4 177.4 L241.2 177.8 L240.4 178.7 L237.3 179.3 L237 179.8 L238.4 183.1 L237.9 184.1 L240.2 186.1 L242.6 186.2 L243.1 186.7 L248.1 188.5 L248.4 190 L249.3 190.4 L250 192.1 L249.5 196 L250.9 197.8 L251.8 198.3 L251.1 200.5 L251.5 201.1 L252.8 200.9 L255.3 198.7 L256.3 198.6 L256.8 199.3 L256.8 201.3 L255.8 201.4 L256.1 202.8 L256 204.8 L254.9 207.7 L254.9 208.8 L255.3 209.3 L258.2 209.2 L261.1 208.6 L262.6 209.7 L263.4 208.8 L263.6 207.6 L264.3 207.3 L265.1 207.7 L265.4 208.5 L266 209 L267.8 209.1 L268.9 208.3 L269 206.8 L269.7 205.6 L269.4 205 L268.6 204.9 L268.6 204.1 L269.5 203 L269.3 200.8 L268.8 200.6 L267 201.6 L266.3 202.7 L265 202.7 L263.7 203.3 L262.5 202.9 L261.7 198.2 L261 197.1 L261.1 196.7 L262 196.3 L264.4 196.9 L264.8 196.6 L264.2 195.5 L265.5 193.7 L265.7 190.9 L267.2 190 L269.4 191.8 L271.3 191.7 L272.6 192.2 L274.9 191.7 L274.5 190.9 L275.2 190.6 L277 191.5 L278 191.6 L278.8 191 L280.8 190.7 L281.9 189.4 L282.3 189.3 L282.9 189.7 L286.3 188 L286.8 187.4 L289.2 187.2 L290.5 186.6 L291.4 187 L292.3 186.1 L292.2 185.6 L292.6 185.1 L294.8 184.5 L295.1 184 L296.2 184.2 L297 183.8 L297.8 184.2 L297.9 182.5 L299.5 181.5 L300.8 182.7 L301.1 182.2 L301.8 182.8 L302.3 182.2 L303.7 182.5 L305.6 181 L306.2 180.8 L307.1 181 L308.4 179.7 L309 179.7 L310.8 178.8 L311.3 179.8 L312 180.4 Z","x":269.8,"y":170.2},{"c":"3523909","n":"Itu","d":"M251.1 200.5 L251.8 198.3 L250.9 197.8 L249.5 196 L250 192.1 L249.3 190.4 L248.4 190 L248.1 188.5 L243.1 186.7 L242.6 186.2 L240.2 186.1 L237.9 184.1 L238.4 183.1 L237 179.8 L237.3 179.3 L240.4 178.7 L241.2 177.8 L241.4 177.4 L241 176.4 L239.6 174.7 L239.9 174.1 L241 174.2 L241.3 173.9 L241.4 172.6 L240.8 172 L239.8 171.7 L239.1 170.6 L239.3 168.8 L238.8 167.3 L236.7 167.2 L235.3 167.6 L234.5 167.1 L233 164.2 L232.6 164 L232.8 163.2 L231.6 160.8 L231.6 160.3 L231.1 159.7 L230.8 158.3 L231 149.1 L231.5 149.7 L232.9 150.2 L233.3 149.8 L234.1 150 L235.2 152.6 L236.1 153.3 L240 153.5 L246.7 152.7 L247.3 151.8 L248.3 152.1 L249.5 150.4 L251.5 149.5 L252.7 148.3 L253.6 146.8 L253.9 145.1 L254.9 144.6 L255.2 143.9 L255.4 142.7 L256.6 142.1 L257.3 141.1 L256.8 140.1 L255.1 139.1 L253.2 137 L253.2 134.4 L252.6 133 L251.9 132.7 L251.1 133.1 L249 133 L245.1 131.9 L243.6 132.2 L239.2 130.6 L234.7 130 L230.7 128.5 L229.2 126.5 L226.9 128 L226.2 127.3 L225.1 128 L223.6 128 L218 135.5 L215.1 136.6 L214.5 138.3 L213.5 138.1 L212.5 140.2 L212.6 142.7 L212.1 143.1 L209.9 143 L209.1 143.3 L208.2 142.9 L207.6 143.2 L207.2 145.3 L206.7 145.7 L206 145.1 L204.2 145.3 L203 144.3 L202.3 145 L201.9 145 L201.4 144.4 L201 144.9 L199.7 144.6 L198.8 143.8 L193.6 144.1 L192.1 142 L190.2 140.8 L190.2 140.5 L189.2 140.5 L188.3 141.1 L185.7 143.9 L184.9 144.4 L183.7 144.6 L181.7 141.5 L178.1 138.4 L177.1 136.4 L177.5 132.4 L177.3 131.3 L176.5 130.6 L175.4 130.9 L173.8 130.8 L171.3 129 L170.6 126.9 L170.5 124.3 L167.7 121.9 L165.9 118.6 L163 117.6 L162.8 117.2 L164 116.8 L164.1 116.1 L163.4 114.9 L161.3 114.2 L160.2 114.5 L158.6 116.7 L158 117 L156.8 116.8 L153.7 117.8 L151.5 118.8 L151.2 119.5 L151.6 121 L151.4 121.9 L149.3 126.4 L149.5 127.1 L150.6 128 L151 129.3 L150.4 129.5 L149.5 129 L148.4 127.4 L147.6 127.3 L144.5 128.2 L143.9 128.7 L143.9 129.5 L144.2 129.6 L145.1 131 L146.9 132.4 L146.8 132.9 L144.9 132.7 L144.5 133.2 L145.9 134.2 L147 134.3 L147.7 135.9 L147.6 136.8 L147.9 137.5 L149.1 138.2 L149.8 140 L148.7 140.5 L146.9 144.7 L145.7 146.1 L145.8 147.1 L147.1 148.1 L147.5 149.7 L148.3 149.9 L148.4 150.6 L149.5 152.3 L150.2 154.5 L152.4 156.2 L152.1 157.7 L152.5 158.7 L152.4 159.6 L153.2 161.6 L152.7 162.1 L152.7 162.5 L154.3 164.4 L154.3 165.4 L156.3 168.6 L154.1 173.1 L151.2 175.3 L148.8 176.3 L149 177.2 L150.4 178.9 L150.4 180.1 L150.9 181.4 L151.2 184.3 L150.7 185.2 L150.7 186.3 L151.5 188.6 L151 190.3 L151.3 191.7 L153 193 L153.4 193 L155 190.8 L155.7 190.6 L156.9 192.1 L157.8 194.6 L158.5 198.7 L160.9 200.8 L163 205.3 L164.3 204 L167.5 204 L168.9 203.2 L170.4 203.4 L171.5 204.4 L173 204.6 L174.9 204.2 L174.3 205.6 L169.6 207.9 L168.7 208.8 L168.5 210 L170.3 213.3 L171.4 214.2 L172.2 215.4 L173.4 215.4 L174 215.9 L174.3 217.6 L174.8 218.7 L176 219.6 L177.6 220.3 L178.5 221.9 L179.5 222.2 L180.8 221.9 L181.1 221.6 L181.9 221.7 L183 222.4 L183.5 223.2 L183.8 222 L184.8 221.4 L186.7 221.7 L187.2 221.6 L187.4 220.8 L186.6 219.9 L190.7 216.7 L192.2 214.6 L193.3 214.5 L194.5 216.6 L194.7 218 L195.6 218.8 L196.7 218.9 L198.2 220.1 L200 220.1 L201.2 219.5 L202 218.4 L205.2 216.2 L207.1 217.3 L207.7 217.2 L208.9 216.2 L209.1 215.6 L209.5 215.5 L210.7 216.1 L211.7 215.9 L213 214.9 L215.2 216 L218.3 214.8 L225.2 214.6 L226.7 215.2 L226.9 215.8 L227.9 216.2 L229.1 216.1 L229.4 215.7 L229.2 215 L230.2 215.2 L230.8 214.8 L231.1 215.3 L231.8 215.4 L232.3 214.7 L234.5 215.1 L236.7 214.9 L238.2 215.4 L240.7 214.4 L242.6 214.7 L243.1 214.3 L243.3 213.3 L247 213.3 L249.4 212.3 L249.8 211.8 L248.7 211 L248.8 210.6 L250.5 209.7 L249.9 208.6 L248.7 208.7 L249.1 206.8 L248 205.3 L249.1 204.4 L248.6 203.9 L249.4 202.8 L249.3 202 L250 201 L250.8 201.1 Z","x":198.2,"y":172.4},{"c":"3539103","n":"Pirapora do Bom Jesus","d":"M284.8 221.5 L286.5 221.6 L289 221 L289.7 220.3 L294.4 220.4 L295.6 219.9 L298.6 219.7 L299.3 219.2 L301.2 219.8 L301.5 220.8 L303.3 220.4 L306.7 218 L308.2 217.7 L308.8 215.8 L309.5 215.2 L310 212.6 L310.6 212 L313.6 211.9 L314 212.2 L315.1 211.4 L315.4 210 L317.5 208.6 L317.3 208.1 L316.3 207.5 L315 207.7 L313.8 207.4 L313.5 207 L314.7 206.7 L315.6 205.1 L316.5 204.6 L318.2 204.4 L318.5 204.7 L319.1 203.6 L320.2 203.7 L320.5 202.2 L321.5 202.3 L322.2 203.1 L322.9 203.1 L321.8 199.9 L322.7 199.7 L323.4 198.9 L325.7 199.1 L328.4 197.5 L329.3 196.2 L329.7 196 L330.5 196.4 L331.1 196 L331.3 195.5 L332.2 195.1 L332 192.1 L331.1 191.4 L329.8 191 L329 190 L327 191.2 L325.1 191.4 L323.4 191.2 L322.9 191.7 L322.6 193.2 L321.1 194.4 L320.7 193.8 L320.9 193 L319.9 192.2 L318.7 189.5 L319.5 188 L319.7 178.1 L319.3 178.7 L318.5 177.8 L318 178 L317.8 178.4 L317.3 178.4 L317.1 179.2 L316 179.7 L315.4 178.9 L312.3 179.9 L312 180.4 L311.3 179.8 L310.8 178.8 L309 179.7 L308.4 179.7 L307.1 181 L306.2 180.8 L305.6 181 L303.7 182.5 L302.3 182.2 L301.8 182.8 L301.1 182.2 L300.8 182.7 L299.5 181.5 L297.9 182.5 L297.8 184.2 L297 183.8 L296.2 184.2 L295.1 184 L294.8 184.5 L292.6 185.1 L292.2 185.6 L292.3 186.1 L291.4 187 L290.5 186.6 L289.2 187.2 L286.8 187.4 L286.3 188 L282.9 189.7 L284 191.9 L283.9 193.2 L284.4 194.5 L284.2 195.4 L284.5 196.1 L285.3 196 L286 196.9 L287.2 197.1 L287.8 198.9 L287.3 199.9 L286.2 200.2 L285.3 199.9 L284.9 200.2 L284.8 201 L283.4 202.2 L283 203.2 L283.5 204.2 L283.5 205.3 L284.4 205.6 L284.4 206.3 L285.1 206.8 L285.3 207.6 L284.9 208.1 L284.9 208.9 L284.1 209.3 L284.1 209.9 L284.9 210.6 L284 211.7 L284.6 211.9 L284.8 212.5 L284.5 212.7 L284.3 213.8 L283.5 214.1 L283.4 214.9 L283.7 217 L284.3 216.8 L285.2 217.8 L285.6 219.3 L285.6 220.1 Z","x":303.2,"y":199.6},{"c":"3540606","n":"Porto Feliz","d":"M151.3 191.7 L151 190.3 L151.5 188.6 L150.7 186.3 L150.7 185.2 L151.2 184.3 L150.9 181.4 L150.4 180.1 L150.4 178.9 L149 177.2 L148.8 176.3 L151.2 175.3 L154.1 173.1 L156.3 168.6 L154.3 165.4 L154.3 164.4 L152.7 162.5 L152.7 162.1 L153.2 161.6 L152.4 159.6 L152.5 158.7 L152.1 157.7 L152.4 156.2 L150.2 154.5 L149.5 152.3 L148.4 150.6 L148.3 149.9 L147.5 149.7 L147.1 148.1 L145.8 147.1 L145.7 146.1 L146.9 144.7 L148.7 140.5 L149.8 140 L149.1 138.2 L147.9 137.5 L147.6 136.8 L147.7 135.9 L147 134.3 L145.9 134.2 L144.5 133.2 L144.9 132.7 L146.8 132.9 L146.9 132.4 L145.1 131 L144.2 129.6 L143.9 129.5 L143.9 128.7 L144.5 128.2 L147.6 127.3 L148.4 127.4 L149.5 129 L150.4 129.5 L151 129.3 L150.6 128 L149.5 127.1 L149.3 126.4 L151.4 121.9 L151.6 121 L151.2 119.5 L150.1 117.4 L149.4 114.6 L149.6 112 L150.5 110.3 L150.6 108.6 L152.7 106.1 L152.2 104.2 L152.3 103.2 L153.6 101.3 L153.5 100.7 L150.5 98.3 L149.7 96.6 L148.5 95.3 L147.8 93.7 L146.8 94.9 L145.8 95.6 L143.1 95.6 L141 96 L139 95.6 L134.8 97 L133.7 100 L134.9 103.5 L134.7 104 L133.3 102.4 L131.3 102.1 L129.5 102.8 L129 101.3 L127.8 99.8 L126.5 96.1 L125.1 94.1 L122.1 91.1 L120.3 90.8 L119.6 90.1 L118.7 90 L115.6 91.2 L112.6 91.3 L112.3 93.5 L111.5 93.8 L110.4 93.6 L109 93.8 L107.9 92.7 L105.3 92.3 L103.7 92.7 L100.4 89.7 L99.2 91 L99.5 92.1 L98.9 92.8 L97.2 92.6 L96.7 93.2 L94 94.7 L92.3 94.2 L92.1 94.5 L91.2 94 L89.3 94 L88.5 93.1 L86.5 93.1 L86.2 92.7 L84.5 93 L83 94.4 L82.8 95.7 L82 95.6 L82.3 96.9 L81.5 97 L81.5 97.7 L80.7 98.7 L79.9 99.2 L78.9 98.5 L78.7 97.2 L77.7 96.7 L77.6 97.9 L76.9 99.7 L77.4 102.8 L79 105 L79 107.7 L78.6 108.6 L79.5 109.4 L80.6 109.2 L83.2 107.6 L85.2 105.4 L87.4 104.9 L88.6 105.2 L88.9 105.5 L88.4 106.9 L88.8 107.8 L90.7 109.8 L92.4 110.9 L93.3 112.6 L93.1 113.2 L92.2 113.6 L91.2 113.4 L89.5 112.2 L86.6 113.1 L84.6 111.7 L84.2 111.8 L82.7 114 L81.8 116.9 L82 118 L82.7 118.9 L82.7 119.5 L82.2 120.1 L82.3 120.8 L81.6 121.2 L81.4 121.7 L81.9 124.5 L77.2 128.3 L76.3 128.5 L77.4 129.5 L77.7 132.2 L78.2 132.5 L78.4 131.7 L79.4 131.6 L81.8 134.5 L83 145.7 L82.2 150.5 L82.7 153 L82.3 154.6 L82.7 156.9 L83.1 157.7 L85.5 159.1 L87 159.4 L85.3 163 L84.5 163.6 L84.3 164.4 L85.7 166.7 L84.4 169.1 L84.5 170.5 L86.8 172.8 L88.3 175.3 L88.5 175.9 L87.6 176.9 L87.4 178 L88.2 179 L92.2 183.1 L95.1 184.4 L96.2 185.9 L96.8 190.1 L95.9 191.3 L95.1 193.3 L95.2 194 L97.5 194.4 L97.8 194.9 L96.5 195.9 L96.4 196.9 L97.5 197.6 L98 198.9 L96.5 199.9 L96.4 200.7 L99 200.8 L99.8 201.3 L100.7 201.2 L102.1 202.3 L104.7 200.3 L105.8 200 L107.3 200.7 L111.6 198.8 L112.9 196 L114 195.3 L118.4 194.6 L121 192.5 L123.5 192.7 L125.5 191.9 L127.8 193.3 L130.3 193.7 L131.4 193.5 L132.6 191.7 L132.7 190.3 L134.5 189.2 L135.9 190 L141.1 189.6 L143.5 191.2 L144.1 191.3 L144.6 190.4 L145.6 190.5 L148.7 191.5 L149.6 192.2 Z","x":116.7,"y":143.1},{"c":"3545209","n":"Salto","d":"M161.3 114.2 L163.4 114.9 L164.1 116.1 L164 116.8 L162.8 117.2 L163 117.6 L165.9 118.6 L167.7 121.9 L170.5 124.3 L170.6 126.9 L171.3 129 L173.8 130.8 L175.4 130.9 L176.5 130.6 L177.3 131.3 L177.5 132.4 L177.1 136.4 L178.1 138.4 L181.7 141.5 L183.7 144.6 L184.9 144.4 L185.7 143.9 L188.3 141.1 L189.2 140.5 L190.2 140.5 L190.2 140.8 L192.1 142 L193.6 144.1 L198.8 143.8 L199.7 144.6 L201 144.9 L201.4 144.4 L201.9 145 L202.3 145 L203 144.3 L204.2 145.3 L206 145.1 L206.7 145.7 L207.2 145.3 L207.6 143.2 L208.2 142.9 L209.1 143.3 L209.9 143 L212.1 143.1 L212.6 142.7 L212.5 140.2 L213.5 138.1 L214.5 138.3 L215.1 136.6 L218 135.5 L223.6 128 L225.1 128 L226.2 127.3 L226.9 128 L229.2 126.5 L229.4 126.2 L223.5 124.8 L222.7 125.5 L221.8 125.4 L219.1 124.2 L218.1 124.5 L216.4 124.1 L215.8 124.8 L214.7 124.8 L214 125.3 L211.9 124.9 L210.7 123.5 L210.7 122.8 L209.7 122.5 L209.6 121.1 L208.9 120.7 L208.7 120.1 L208.2 120.2 L207.6 119.7 L207.4 116.9 L208.4 114.9 L207.9 112.6 L206.7 111.1 L203.7 110.6 L202.7 111 L201.9 112.6 L201.3 113.1 L198.7 113.8 L197.3 115.3 L196.4 115.3 L195.5 114.7 L194.5 113 L194.4 111.6 L193.1 108.4 L192.1 107 L190.8 106.3 L191.2 105.5 L190.9 104.7 L191.8 103.6 L191.6 102.5 L192.5 98.2 L185.4 102.6 L185.1 102.1 L184.3 102 L183.7 100.2 L182.7 98.7 L179.9 97.4 L179 97.5 L178.2 99.6 L177.5 100 L175.8 99.9 L175.2 100.2 L175.1 104 L174.5 105.8 L173.7 106.9 L171.1 109.1 L167.3 110.3 L166.6 111.8 L165.8 111.6 L166.2 112.7 L165.3 113.3 L165.2 112.8 L164 113.1 L163.4 114.1 L162.1 113.4 Z","x":191.8,"y":124},{"c":"3547304","n":"Santana de Parnaíba","d":"M322.9 203.1 L322.2 203.1 L321.5 202.3 L320.5 202.2 L320.2 203.7 L319.1 203.6 L318.5 204.7 L318.2 204.4 L316.5 204.6 L315.6 205.1 L314.7 206.7 L313.5 207 L313.8 207.4 L315 207.7 L316.3 207.5 L317.3 208.1 L317.5 208.6 L315.4 210 L315.1 211.4 L314 212.2 L313.6 211.9 L310.6 212 L310 212.6 L309.5 215.2 L308.8 215.8 L308.2 217.7 L306.7 218 L303.3 220.4 L301.5 220.8 L301.2 219.8 L299.3 219.2 L298.6 219.7 L295.6 219.9 L294.4 220.4 L289.7 220.3 L289 221 L286.5 221.6 L284.8 221.5 L285.4 222.1 L286.3 222.4 L286.9 223.6 L287.7 224.2 L288.6 223.6 L289.7 223.6 L290.9 224.8 L292.1 225.4 L294.2 225.6 L293.6 226.3 L294.2 227.1 L293.7 227.7 L293.8 228.6 L293.2 229 L293 230 L294 231 L293.9 232.5 L293.4 233.8 L291.9 235.9 L293.2 237.8 L291.7 239.5 L292 240.2 L292.7 240.2 L293.3 240.6 L294.8 244.1 L296.5 245.8 L297.6 248.3 L299.7 248.8 L301.9 249.2 L302.5 247.9 L303 247.5 L305 248 L306.6 247 L307.3 247.2 L308.5 246.6 L309.8 246.7 L310.4 245.6 L310.1 245 L310.8 243.7 L312.9 242.8 L313.5 242.1 L313.2 241.5 L313.5 240.8 L314.1 240.8 L314.3 239.9 L316.5 240.4 L317.4 240.9 L317.5 241.4 L318.4 240.8 L320.2 241.5 L321.5 241.1 L322.4 241.7 L324.1 241.9 L326.1 241.2 L327.8 241.7 L328 242.3 L328.6 242.8 L331.4 242.5 L332.9 242.9 L333.4 242.7 L334.4 240.8 L334.2 240.4 L335.5 240 L337 240.1 L337.1 236.5 L338.2 235.8 L339.8 235.5 L340.3 235 L340.4 237.9 L340.9 238.5 L343.7 237.5 L345.3 238.9 L346 238.9 L346.5 239.6 L349.7 240 L351 238.8 L351.9 239.6 L352.8 239.3 L354.1 239.7 L354.5 239.4 L355.1 239.6 L355.7 240.2 L356.8 239.6 L358.6 239.4 L359.9 238.9 L360.2 239.1 L360.8 238.7 L361.3 239.4 L362.8 240 L362.9 240.6 L363.8 240.2 L364.4 240.6 L365.2 240.2 L365.7 239.3 L365.9 236.9 L366.3 236.3 L367.2 235.9 L368 234.4 L367.8 233.5 L366.2 231.8 L366 229.2 L365.1 227.7 L364.8 224.1 L364 223.5 L364.1 222 L363.7 221.3 L362.8 220.8 L362.2 219.3 L361.2 219 L360.6 218.3 L359.9 216.5 L357.8 217.2 L357.4 219.3 L357 219.5 L356.2 219 L355.5 217.8 L354.7 217.8 L354.1 217.2 L353.3 216 L349.5 216.2 L348.3 215.2 L347.3 215.1 L346.1 215.4 L345.2 214.2 L343.8 213.6 L344.3 213.2 L344.3 212.4 L343.7 212.2 L343.9 211 L344.5 209.9 L343.6 209.1 L343.4 208.3 L342.7 208.4 L342.3 207.6 L341.5 207.5 L340.5 206.7 L340.1 206.9 L339.4 206.3 L338.3 206.1 L337.8 206.5 L338 207 L337.7 207.7 L336.3 207.3 L334.8 207.9 L332.6 207.8 L332.4 207.3 L331.1 206.8 L331 206.3 L330.1 206 L329.7 206.3 L328.7 205 L327.9 205 L327.8 204.5 L328.5 204 L328.1 202.9 L326.4 204.2 L324.6 203.7 L323.1 203.9 Z","x":327.1,"y":226.8},{"c":"3550605","n":"São Roque","d":"M299.7 248.8 L287.1 252.4 L282.6 252.3 L282.1 251.3 L282.1 249.5 L282.5 249.2 L281.8 248.5 L281.1 246.5 L280.3 246 L280.2 245.2 L280.6 243.8 L280.4 243.2 L279.7 243 L279.9 242.4 L279.5 241.7 L278.7 241.8 L277.4 240.5 L274.4 239.7 L274 239.3 L274.5 237.8 L274.1 237.3 L273.4 237.5 L273 236.9 L270.4 237.3 L269.7 236.8 L268.9 237.2 L268.1 239.6 L266.5 239.2 L263.2 239.5 L262.3 239.1 L260.5 239.8 L259.8 239.5 L258.3 241 L257.4 240 L256.7 239.9 L255.7 238.8 L255.2 235.3 L254.4 234.1 L254.3 232.8 L253.6 231.7 L252.5 232 L251.6 230.1 L251.2 229.8 L250.6 230.1 L249.1 229.4 L249 227.5 L249.3 226.5 L248.7 226.7 L248.6 226.1 L249.1 225 L249.7 224.9 L250.1 224.3 L249.2 223.4 L249.3 223.1 L250.5 222.4 L251 220.8 L252.5 219.8 L252.1 219.3 L252.3 218.8 L253 218.9 L253.6 217.7 L252.8 216.7 L252.1 216.7 L250.9 214.8 L250.3 214.5 L249.6 214.8 L248.9 214.1 L249.4 212.3 L247 213.3 L243.3 213.3 L243.1 214.3 L242.6 214.7 L240.7 214.4 L238.2 215.4 L236.7 214.9 L234.5 215.1 L232.3 214.7 L232.5 217.2 L231.9 218.4 L232.3 218.9 L231.6 221.2 L232.8 223.7 L234.6 224.5 L235.6 224.5 L236.1 225 L236.8 228.2 L236.6 228.8 L235.9 229.2 L236.3 231 L235.8 232.9 L232.3 239.4 L232.9 240 L233.7 243.1 L233.2 244 L233.4 245.4 L234.8 246.8 L236.9 246.8 L238.5 247.5 L239.5 250.3 L239.8 253 L240.3 253.5 L241 253.5 L240 255.2 L240.1 255.5 L240.8 255.7 L241.7 258.7 L242.5 259.5 L242.4 261.5 L240.8 263.5 L239.7 263.7 L238.4 264.7 L238.2 266.3 L238.6 267.2 L238.6 269 L238 270.6 L236.9 271.8 L237.1 273.1 L236.2 274.1 L236.1 274.5 L236.8 275.3 L236 277.5 L234.6 278.5 L233.1 281.6 L233.3 282.3 L232.9 283.3 L233.6 285.2 L232.3 285.6 L231.7 286.3 L231 286.3 L230.5 285.8 L229.4 286.6 L227.3 286.8 L225.8 288.7 L224.7 289.4 L226 290.7 L226 291.6 L229.8 291.8 L230.7 292.9 L231.5 293.3 L231.9 295 L231.6 295.9 L232.1 296.1 L235.2 300.1 L235.9 299.8 L240.4 300.2 L241 300.1 L241 299.3 L242.5 299.3 L243.4 298.8 L244.9 299.9 L249.3 299.4 L251 300.6 L252.3 300.4 L253.4 300.7 L255.3 303 L256 302.2 L257 302.2 L257.5 301.8 L258 302.6 L258.8 302.5 L259.7 303.2 L259.7 304.1 L260.9 303.5 L261.4 302.4 L262.8 300.9 L263.4 300.7 L265.2 301.4 L265.3 303.4 L267 304 L269 304 L269.4 304.7 L270.2 304.9 L270.5 304.6 L271.3 304.7 L272.2 304 L271.9 303.5 L272.6 301.8 L273.7 302.1 L275.9 301.4 L276.8 300.3 L276.9 299.7 L277.3 299.5 L277.2 298.8 L277.6 298 L277 295.5 L277.8 294.4 L278.2 291.5 L278.8 291 L279.4 290.9 L280.3 291.6 L281.2 291 L281.4 289.7 L283.1 289 L283.5 288.4 L283.6 287.1 L285.2 284.8 L284.9 284 L285.8 283.2 L287 280.1 L286.6 278.8 L286.8 277.8 L289.4 276.6 L289.3 275.3 L287.6 273.5 L287.6 272 L288.6 272.2 L289.7 271.7 L290.7 271.9 L291.3 270.7 L292.7 270.4 L292.9 270 L292.5 269.4 L295.9 266.7 L295.1 265.5 L293.8 265.4 L293.2 261.9 L293.5 259.9 L294.8 259.9 L296.1 258.9 L299.1 258.4 L300.9 257.4 L301.1 256.6 L300.6 256.3 L300.8 255.8 L299.5 255.3 L299 254.5 L299.4 253.2 L299.2 251.9 L300.2 250.3 L300.2 249.3 Z","x":259.5,"y":264.9},{"c":"3554508","n":"Tietê","d":"M77.2 128.3 L81.9 124.5 L81.4 121.7 L81.6 121.2 L82.3 120.8 L82.2 120.1 L82.7 119.5 L82.7 118.9 L82 118 L81.8 116.9 L82.7 114 L84.2 111.8 L84.6 111.7 L86.6 113.1 L89.5 112.2 L91.2 113.4 L92.2 113.6 L93.1 113.2 L93.3 112.6 L92.4 110.9 L90.7 109.8 L88.8 107.8 L88.4 106.9 L88.9 105.5 L88.6 105.2 L87.4 104.9 L85.2 105.4 L83.2 107.6 L80.6 109.2 L79.5 109.4 L78.6 108.6 L79 107.7 L79 105 L77.4 102.8 L76.9 99.7 L77.6 97.9 L77.7 96.7 L78.7 97.2 L78.9 98.5 L79.9 99.2 L80.7 98.7 L81.5 97.7 L81.5 97 L82.3 96.9 L82 95.6 L82.8 95.7 L83 94.4 L84.5 93 L84.8 91.4 L86.3 89.4 L86 88.4 L90.1 84.8 L90 84.2 L89.5 83.5 L88.4 83.3 L86.5 82 L82.9 81.3 L78.6 84 L78.2 83.9 L78.3 81.1 L77.3 78.6 L77.4 77.2 L76.5 76.1 L76.4 74.3 L77.3 73.2 L77.3 71.7 L75.1 71.3 L73.8 71.5 L71.6 70.5 L70.4 71.4 L69.2 71.6 L68.6 68.8 L66.5 67 L66.5 66.5 L66 65.9 L66.5 64.6 L65.5 62.3 L66.2 60.3 L66 58.3 L66.9 57.6 L67 55.7 L66.4 55.3 L66.4 54 L63.9 52.9 L63.7 52.4 L65.1 51.4 L64.6 49.5 L64.3 48.8 L63.3 48.5 L62.9 47.8 L62.5 44.7 L61.9 44.2 L61.5 44.2 L60.4 43 L60.8 41.5 L60.2 39.2 L57.8 36.7 L57 35.2 L55.5 33.4 L54.4 30.8 L53.2 29.2 L52.9 28.2 L52.9 25.6 L52 24 L49.8 23.2 L48.4 21.5 L47.4 21.5 L47.5 22.1 L44.5 24.4 L44.8 25.8 L44.5 26.3 L44.3 28.7 L44.5 29.5 L36.3 29.4 L35.7 29 L34.7 27.2 L32.7 25.7 L31.5 25.5 L31.3 24.6 L31.5 23.2 L32.2 22.5 L31 20.6 L30.2 18.4 L14.9 8 L14.2 8.3 L14.7 9.7 L14.4 10.1 L15.2 11.4 L14.5 11.6 L14.6 13.2 L13.9 13.5 L14.3 15.8 L15.2 16.7 L14.6 17.6 L14.9 18.5 L14.7 18.7 L13.8 18.4 L13.1 18.8 L12.3 20.3 L12.2 21.8 L12.7 23 L13.4 23 L13.6 23.4 L12.9 24.7 L12.9 25.6 L11.8 25.5 L11.4 25 L9.2 26.4 L10.3 27.8 L10.5 28.7 L9.6 29.6 L9.4 30.5 L10.2 32.9 L9.9 33.6 L9.2 33.3 L8.8 32.3 L8 33 L8.6 35 L8.5 36 L10 37.5 L10.6 39.6 L11.6 40.9 L11.3 46.4 L11.6 46.9 L13.5 48 L15.3 48.4 L17.7 47.4 L18.2 46.8 L19 46.8 L21 47.7 L23.3 46.4 L25.3 46.5 L27 45.7 L29.3 47.4 L29.8 48.9 L29.4 49.8 L27.6 51.6 L25 55.6 L23.6 56.6 L23.8 58.4 L24.4 58.5 L28.1 56.3 L30 56.1 L30.7 55.7 L31.4 54.6 L32.4 54.2 L34.3 54.4 L35.5 55 L35.6 55.9 L32.6 57.8 L29.4 60.5 L28.4 61 L23.7 60.6 L21.8 60.9 L20.3 61.6 L20 62.2 L21.5 64.4 L21.9 66.2 L23 67.5 L24.1 67.6 L26.7 66.6 L28.7 66.4 L30.9 68.9 L30.7 69.6 L29.9 70 L27.7 69.9 L22.7 70.6 L20.3 71.9 L19.9 72.7 L19.9 73.3 L21.2 74.5 L24 75.7 L25.2 77.3 L26.1 77.9 L27.4 80.3 L30.9 84.3 L32.7 87.5 L34.9 90.1 L35.3 95.1 L36.2 96.7 L35.1 98.3 L35.5 98.6 L35.2 99.8 L35.5 100.1 L34.6 101.4 L34.3 102.6 L35 103.4 L35.1 104.5 L36.4 106.5 L37.8 108.3 L38.5 108.2 L40.1 106.2 L41 107 L41.6 108.8 L46.5 108.3 L47.5 108.8 L47.8 113.2 L47.4 114.4 L47.8 115.5 L48.5 116.3 L49.5 116.4 L52.6 118.8 L55.6 119.9 L56.8 121.2 L56.8 123.3 L57.5 125.2 L57.1 126.9 L58 129.6 L57.8 130.3 L57.2 130.3 L56.4 131.4 L54 130.9 L54.2 131.6 L53.8 132.4 L52.6 133.3 L52.2 134.9 L51.1 135.4 L51 137.6 L54.5 138.5 L55.6 139 L55.9 140.3 L56.4 140.2 L57.7 139.1 L59.6 139 L61.9 137.1 L63 136.8 L66.3 133.2 L66.8 132.1 L67.8 131.9 L69.6 130.6 L70.8 130.1 L71.6 129 L74 129.6 L76.3 128 Z","x":49.8,"y":73.9}],"art":"o"},{"id":"cioeste","t":"CIOESTE","s":"Consórcio de 14 municípios","f":"Composição: página do CIOESTE na plataforma CircuitoBR, consultada em 11/10/2026.","vw":376,"vh":509,"m":[{"c":"3502754","n":"Araçariguama","d":"M164.5 153.5 L164.6 154.3 L163.7 156.2 L164.7 157.2 L165.8 156.7 L166.7 157.1 L167.1 158.2 L168.5 160 L169.5 160.1 L170.6 160.9 L170.7 161.4 L170 162.1 L169.7 163.3 L168.7 163.1 L168.4 163.9 L169.1 164.6 L166.8 166.1 L166 167.7 L166 168.5 L164.3 169.5 L164.2 170 L165.5 171.3 L164.8 172.2 L164.1 172.4 L163.3 173.9 L163.4 174.8 L164.3 174.6 L163.8 176.1 L164.1 176.6 L163.9 178.8 L164.6 178.8 L165 179.5 L166.2 179.9 L167.1 179.5 L167.7 179.9 L169.1 182.6 L170.6 182.3 L171.7 183.9 L171.9 185.7 L173 187.6 L173.7 192.8 L175.2 194.4 L176.3 194.6 L177.7 196.1 L179.9 193.8 L180.9 194.2 L182.2 193.5 L183.6 193.3 L185 193.8 L189.7 193.3 L191.3 193.5 L192.2 194 L193.4 190.4 L194.6 189.8 L195.6 190.5 L198 190.5 L198.7 190 L199.5 190 L200 190.9 L201.1 190.6 L201.7 191.2 L201 193.5 L201.5 194.1 L202.4 194.1 L203.6 194.9 L204.7 194.9 L204.8 195.3 L205.9 195.3 L206.5 195.7 L206.6 196.3 L207.8 197.2 L209 197 L209.7 198.2 L209.4 199 L210.4 199.3 L210.8 200.1 L210.6 201.5 L210.1 202.2 L210.3 203.5 L211.4 204.2 L212.5 207.1 L213.5 208.2 L213 208.6 L213.1 210.6 L212.9 211.2 L213.6 212.8 L220.3 212.9 L239 207.6 L238.3 207.7 L236 206.9 L234.8 205.1 L234.3 203.2 L231.8 200.6 L231.2 198.5 L230.5 197.9 L229.5 195.4 L228.6 194.8 L227.6 194.9 L227.1 193.8 L227.8 192.7 L229.3 191.2 L229.2 190.6 L227.5 188.4 L227.6 187.8 L229.7 185.4 L230.4 183.4 L230.6 181.2 L229.2 179.7 L229.3 178.2 L230.3 177.7 L230.2 176.3 L230.9 175.4 L230 174.3 L230.9 173.3 L228.3 172.7 L227.7 172.9 L226.6 172.1 L225.9 172 L224.2 170.2 L222.6 170.3 L221.9 170.9 L221.2 171.1 L220 170.2 L219.2 168.4 L217.8 168 L216.9 167.2 L217.6 166.5 L218.2 165 L218.1 163.9 L217.5 161.7 L216.3 160.2 L215.3 160.5 L214.9 157.4 L215 156.2 L216.3 155.7 L216.4 154.1 L216.9 153.8 L216.6 152.9 L215.7 152.6 L216 152 L216.7 151.9 L217.1 151 L215.9 149.9 L216 149 L217 148.5 L217.4 147.8 L217 147.2 L217.7 146.5 L217.4 145.3 L216.4 144.6 L216.4 143.5 L215.1 143.1 L215 141.4 L214.2 140 L214.8 138.5 L216.9 136.8 L217 135.5 L217.7 135 L219 135.6 L220.6 135 L221.4 133.6 L220.5 131 L218.7 130.6 L217.6 129.3 L216.5 129.5 L216 128.4 L216.3 127 L215.6 125.2 L215.7 123.2 L214.1 120 L213.2 119.3 L212.6 119.5 L211 121.5 L208.1 121.9 L206.9 122.7 L205.3 122.7 L202.7 121.3 L201.7 121.7 L202.3 122.9 L200 123.7 L198.8 123.8 L196.9 122.9 L194.2 123.1 L190.8 120.5 L188.7 121.8 L188.4 122.5 L188.8 123.7 L188.4 125.9 L187.2 127 L186.4 128.5 L186.5 129.1 L187.3 130.2 L186.7 130.7 L184.6 129.9 L183.1 129.7 L181.8 130.3 L181.7 131 L182.7 132.5 L183 136.2 L183.9 139.5 L185 139.6 L185.6 140.1 L187.6 139.3 L189.4 139.2 L190.5 137.7 L193.2 136.2 L194 136.4 L193.8 137.9 L194.3 139.7 L192.9 141.4 L192.9 142.5 L194.1 142.7 L194.5 143.5 L193.5 145.4 L193.3 147.6 L191.8 148.8 L189.1 148.6 L188.1 147.8 L187.8 146.7 L187.1 146.1 L186.5 146.1 L185.5 146.5 L185.3 148.2 L184 149.6 L181.7 148 L179.1 148.2 L177.5 148.9 L175.5 148.6 L173.2 149 L172.5 148.3 L172.5 146.6 L173.2 144.3 L174.2 142.4 L174.1 140.1 L174.4 139.4 L173.9 137.4 L175.4 137.1 L175.4 134.2 L174.7 133.2 L173.2 133.4 L169.5 136.6 L168.4 137 L167.6 136.8 L167 136 L166.5 136.8 L165.3 136.7 L164.3 138.2 L164.4 139.4 L163.2 141 L163.9 141.8 L162.4 143.1 L164 145.4 L163.4 148.1 L165.2 148.1 L166 149.7 L165.7 150.1 L164.8 150 L163.5 150.9 L163.4 151.6 L165 152.7 Z","x":198.8,"y":166.5},{"c":"3505708","n":"Barueri","d":"M340.1 186.9 L339.1 188.5 L337.7 189.1 L337.1 190 L336.9 193.5 L336.2 194.9 L334.9 195.4 L334 194.8 L332.7 195.5 L332.5 194.5 L331.8 193.9 L330.3 193.6 L329.6 192.6 L328.8 193.2 L328.3 192.9 L326.3 193.7 L323.7 193.9 L322.7 194.9 L322.1 194.9 L321.2 194 L320.2 193.7 L319.7 194.2 L317.8 193.5 L316.5 193.9 L315.1 192.8 L314.4 193.8 L313.1 194.5 L308.4 194 L307.7 193 L306.6 192.9 L306 192 L305.2 191.8 L305.1 191.2 L304.2 190.8 L300.1 192.4 L299.4 191.4 L299.3 190.3 L299.6 188.7 L299.3 187.1 L298.5 187.9 L296 188.4 L295.6 189 L294.5 189.3 L294.3 194.6 L292 194.6 L290.2 195.2 L290.4 195.8 L289 198.6 L288.2 198.9 L286 198.3 L281.9 198.7 L281 198 L280.7 197.1 L278.2 196.3 L275.2 197.3 L273.5 196.8 L272.6 197 L272.1 196.3 L271.3 196.2 L269.4 196.7 L267.8 195.9 L266.7 195.7 L265.5 196.7 L265.2 195.8 L263.9 195.1 L263.3 195.3 L260.7 194.5 L260.3 195.8 L259.5 195.8 L259.1 196.7 L259.5 197.7 L258.6 198.7 L255.4 200.1 L254.4 201.9 L254.9 202.9 L256.4 203.6 L258 205.5 L259.2 205.6 L259.9 206.3 L261.2 206.7 L261.3 206.4 L262.8 206.2 L263.6 206.7 L264.8 206.4 L265.4 207.8 L266.5 207.9 L271.4 210.9 L273 211.1 L275.3 211.9 L276 211.8 L276.4 211 L277.7 211.6 L279.3 210.7 L280.5 210.7 L281 214.2 L281.6 215.1 L283 215.9 L284 215.9 L284.7 215 L285.6 215.1 L286.8 214.7 L287.6 216.2 L288.5 217.2 L290 217.8 L290.5 217.4 L291.5 218.3 L292.7 221.5 L292.5 222.8 L291.2 225.5 L291.6 226.2 L293.1 227.6 L293.6 229.3 L293.1 230.8 L293.3 232 L295.5 233.8 L298.1 233.3 L299.7 231.6 L300.7 231.1 L301.9 232.1 L302.7 232.2 L304.1 231.2 L305.7 231 L306.2 230.3 L308.9 229 L308.2 229 L308.3 226.4 L307.9 226.3 L308.3 224.8 L308.8 224.7 L308.3 223.3 L308.8 222.5 L307.9 220.9 L309.2 220 L309 218.5 L308 218 L308 216.7 L308.5 216.1 L309.1 216.5 L309.8 215.5 L310.8 215 L312.2 213.1 L317.3 212.5 L319 211.5 L320.4 209.7 L322.2 209.9 L323.6 210.7 L323.7 211.6 L325.8 213.4 L328.2 214.2 L328.8 215.5 L330 216.1 L331.4 215.4 L332 213.2 L333.6 211.5 L335.2 210.6 L336 209.3 L336.1 207.3 L334.2 204.7 L334 203.5 L334.3 202.5 L335.9 200.5 L336.9 199.7 L338.2 195.7 L339.6 195 L340.2 195 L340.5 194.4 L339.5 192.7 L339.8 191.5 L341.1 190.3 L340.5 188.7 L340.7 187.4 Z","x":300.3,"y":206.6},{"c":"3509205","n":"Cajamar","d":"M273.5 139.9 L273.8 141.1 L276 140.7 L276.9 141.2 L278.6 141.4 L279.7 141 L281.1 139.5 L281.8 141.2 L280.7 141.9 L280.9 142.7 L282 142.7 L283.4 144.6 L284.1 144.1 L285.5 144.6 L285.5 145.4 L286.3 145.9 L287.5 146.1 L287.8 146.8 L289.8 146.6 L291.1 147 L293.2 146.1 L295.4 146.7 L295.3 146.2 L295.8 145.6 L295.6 144.8 L296.2 144.3 L297.9 144.7 L298.9 145.5 L299.5 145.2 L301 146.3 L302.2 146.6 L302.8 147.7 L303.8 147.5 L304.1 148.8 L305.4 149.9 L304.8 150.5 L304.5 151.6 L304.2 153.3 L305.1 153.6 L305.1 154.8 L304.4 155.5 L306.4 156.3 L307.8 158 L309.6 157.6 L311.1 157.8 L312.8 159.2 L318.4 159 L318.8 159.9 L319.3 160 L319.7 160.8 L320.6 161.6 L321.7 161.6 L322.8 163.5 L323.9 164.2 L324.6 163.8 L325.1 160.8 L328.3 159.7 L328.8 158.6 L329.9 158.3 L330.2 157.1 L328.9 153.9 L327.6 153.2 L326.8 152 L327.7 151.1 L327.9 150.5 L327.2 149.5 L328.5 147.6 L328.1 107.9 L328 105.4 L327.2 104.2 L327.6 102.2 L327 101.8 L327.7 100.2 L328.7 99.6 L329.2 98.3 L328.7 97.6 L327.4 97.2 L325.5 95.9 L323.3 96.2 L321.8 94.8 L322 94.2 L321.6 93.5 L319.2 91.6 L318.2 85.8 L320.6 83.4 L319.7 82.8 L318.5 81.1 L317.4 80.1 L316.3 80.4 L316.1 81.5 L315 82.2 L314.1 82 L313.6 81.5 L309.1 80.2 L308.4 79.6 L308.1 78.4 L307.6 78.2 L306.9 78.8 L306 78.5 L305.3 77.8 L304.5 78.8 L304.4 79.9 L303.8 80.5 L302.7 80.2 L301 81.1 L300 83.6 L300.5 84.8 L299.8 85.3 L298 84.2 L295.7 85.2 L295.7 86 L295.1 86.8 L295.2 88.2 L293.8 89.4 L293.4 90.4 L290.8 91.3 L289.9 92.8 L289.1 93.2 L288.1 93.2 L287.6 93.8 L287.5 94.6 L284.2 95.4 L283.7 95 L281.7 95.5 L280.4 95 L279.5 95.5 L279.1 96.3 L278.6 96.3 L277.5 95 L276.6 94.9 L274.6 96.5 L272.4 97 L271.3 98.7 L271 100 L270.3 100 L269.7 100.6 L268.7 102.7 L268.4 117.5 L267.2 119.7 L267.5 121.2 L269 123.8 L270.4 124.9 L270.1 126.1 L270.8 127 L272.3 125.5 L273 125.2 L273.4 123 L274.1 122.2 L275.8 122.1 L276.7 122.6 L279.4 122.2 L282.4 120.4 L283.3 121 L283.7 121.9 L285.6 122.5 L286.9 123.5 L287.2 124.5 L286.8 125.6 L287.1 126.1 L287.2 128 L285.9 128.5 L285.6 129.4 L284.7 130 L283.5 129.3 L282.9 129.6 L282.5 130.8 L281.6 131.5 L280.8 131.7 L279.8 132.7 L277.6 133.9 L274.1 133.6 L273.2 134.7 L271.9 135.1 L272.4 137.4 L273.3 138.7 Z","x":303,"y":119.5},{"c":"3510609","n":"Carapicuíba","d":"M300.9 240.6 L300.5 241.2 L301 242.9 L302.5 243.2 L303.6 245 L304.7 244.7 L305.3 245.1 L305.2 246.7 L306.1 246.8 L306.7 247.7 L308.1 247.7 L309.7 249 L310.7 249.2 L311.2 249.9 L312.9 250.5 L313.8 249.9 L315 249.9 L315.6 250.6 L316.8 250.2 L317.6 250.5 L318 249.9 L317.7 248.1 L318 247.4 L320.1 247.6 L322.4 247.1 L324 248.4 L324.6 249.5 L326.6 250.1 L327.5 251.2 L329.8 251.2 L331.4 250.1 L331.1 249.4 L332.3 247 L333 243 L331.9 242.2 L331 240.9 L331.2 238.9 L329.7 237 L330 234.2 L329.1 231.4 L329.7 230.1 L329.4 229.3 L329.8 228.3 L331.2 227.3 L331.4 225.9 L331.4 220.9 L331.9 219.7 L331.9 217.8 L331.3 216.9 L331.4 215.4 L330 216.1 L328.8 215.5 L328.2 214.2 L325.8 213.4 L323.7 211.6 L323.6 210.7 L322.2 209.9 L320.4 209.7 L319 211.5 L317.3 212.5 L312.2 213.1 L310.8 215 L309.8 215.5 L309.1 216.5 L308.5 216.1 L308 216.7 L308 218 L309 218.5 L309.2 220 L307.9 220.9 L308.8 222.5 L308.3 223.3 L308.8 224.7 L308.3 224.8 L307.9 226.3 L308.3 226.4 L308.2 229 L308.9 229 L308.4 229.9 L308.8 232.1 L307.4 234.6 L306 234.2 L305.7 234.9 L304.4 234.3 L302.8 234.4 L302.7 236.9 L303.6 238.1 L303.3 238.5 L301.3 238.2 Z","x":318.6,"y":232},{"c":"3513009","n":"Cotia","d":"M336.4 265.5 L334.9 263 L333.8 263 L331.9 261.9 L331.1 260.4 L331.3 259.7 L333.5 256.6 L333.6 254.2 L331.8 253.4 L332 251.9 L331.4 250.1 L329.8 251.2 L327.5 251.2 L326.6 250.1 L324.6 249.5 L324 248.4 L322.4 247.1 L320.1 247.6 L318 247.4 L317.7 248.1 L318 249.9 L317.6 250.5 L316.8 250.2 L315.6 250.6 L315 249.9 L313.8 249.9 L312.9 250.5 L311.2 249.9 L310.7 249.2 L309.7 249 L308.1 247.7 L306.7 247.7 L306.1 246.8 L305.2 246.7 L305.3 245.1 L304.7 244.7 L303.6 245 L302.5 243.2 L301 242.9 L300.5 241.2 L300.9 240.6 L298.6 241.5 L296.7 242.8 L295.5 243 L293.9 242 L293 241.9 L291.2 242.4 L287.1 242.5 L284.7 241.9 L283.7 241.1 L282.7 239.4 L279.8 240.1 L278.7 240.7 L277.1 239.9 L275.3 240.2 L273.3 239.6 L273.2 240.8 L270.8 242.7 L267.7 243.8 L267.3 245.4 L267.5 246.3 L264.1 249.4 L263.1 252.5 L262 252.7 L258.9 255 L258.4 256.7 L258.5 258.6 L257.9 260 L256.4 261.7 L254.6 261 L251.7 261.3 L250.4 262.4 L249.8 262.4 L248.3 261.3 L246.1 261.6 L245.5 261.8 L244.8 262.9 L245 263.5 L243.1 265.2 L241.6 265.4 L241.3 265.9 L242.5 267.1 L242.7 269.1 L242 270.3 L242.6 272.8 L242.4 274.4 L243 275.9 L242.5 276.5 L243 279.2 L242.2 279.9 L241.8 283.1 L240.5 286.1 L240.9 287.5 L243.9 291.1 L243.3 292.1 L243.5 293.4 L242.3 293.8 L242.1 295.1 L242.6 297.3 L240.5 298.1 L239.6 300.1 L238.7 300.1 L238.3 299 L238.4 295.3 L237 295.3 L236.3 294.9 L234.2 295.6 L230.2 292 L229.2 292 L228.6 292.7 L227.4 292.4 L226.8 291.2 L226.1 291 L224.6 285.8 L223.1 284.8 L221.3 285.4 L218.9 285 L217.9 284.3 L217.5 283.1 L213.8 281 L213.5 278.9 L213 278.2 L210 277.5 L209.2 277.7 L208.9 277 L207.4 276.4 L205.8 276.3 L205.3 276.9 L206.2 280.5 L205.6 281.7 L205.8 282.8 L205.2 283 L205.1 283.9 L203.7 285.6 L201.9 286.4 L200.5 286.6 L198.9 286.1 L197.8 288.6 L198.3 289.5 L196.9 290.5 L195.7 290.3 L195.3 290.8 L194.1 290.5 L194.2 291 L193.1 293.2 L193.9 294.6 L193.1 295.4 L193.8 296.7 L193.6 297.2 L192.4 298.3 L193.9 300.5 L196.2 301.6 L196.7 302.1 L196.7 302.8 L195.9 303.5 L196.7 304.8 L196.9 306 L199.5 306.1 L200.2 305.8 L201 306.4 L202.4 306.7 L203.5 306.4 L204.1 307.1 L203.7 310.8 L204.4 312.4 L204.3 313.8 L205.2 316.6 L205.4 318.6 L204.5 319.2 L204 322.1 L205.1 322.5 L205.1 323.1 L206.4 324.2 L206.3 325.2 L207.2 326.7 L207.2 327.6 L209.1 328.5 L208.8 329 L209.8 330.6 L209.9 332.7 L210.8 333.9 L210.5 334.6 L211.9 336.9 L213.5 337.8 L215.2 337.8 L215.9 336.9 L218.6 337.1 L219.1 338.2 L219 339.6 L219.6 340.2 L219.6 341.6 L219.3 342 L219.3 343 L218.5 344.1 L217.7 344.4 L218.2 345.6 L217.5 346.6 L217.6 347.3 L218.5 348.6 L218.4 349.7 L219.2 349.6 L219.5 348.9 L220.1 349.3 L221.5 349.4 L221 350.9 L221.5 351.9 L220.6 352.7 L219.4 353.3 L219.6 354.2 L219.2 355.3 L219.7 355.4 L219.9 356.3 L222.6 357.4 L223.4 358.4 L223.3 359.1 L224.3 359.4 L224.5 360 L224.2 362.1 L225.1 363.7 L225.5 365.4 L226.6 366.5 L226.4 367.1 L228.2 368 L228.7 368.9 L229.6 369.3 L231.3 368.7 L232 369 L232.9 370 L233.6 372.1 L234.5 372.9 L235.3 373 L236.1 374.5 L237.1 374.3 L238.2 375.2 L239 374.7 L239.8 375.6 L242.2 374.1 L242.4 373.4 L243.4 372.3 L245 372.3 L246.3 370.9 L246.4 368.9 L246.8 367.9 L245.5 366.1 L245.7 364.6 L248.8 361.8 L250.9 361.6 L251.1 360.8 L253 359.4 L253.7 359.4 L255.3 362.1 L254.1 364 L254.2 364.6 L257.3 366.9 L258 369.2 L259.3 369.2 L259.8 368.8 L262 369.5 L263 368.6 L263.5 366.5 L264.3 365.9 L266.4 366.2 L267.5 365.6 L268 364.8 L267.6 363.2 L268.2 361.1 L268.8 360.4 L269.2 359 L269.9 358.9 L270.4 358.4 L270.7 357.5 L269.8 354.3 L270.9 353.7 L272.4 351.6 L273.2 349.9 L272.4 349.3 L272.1 347.8 L272.8 346.7 L272.8 346 L274 345.6 L274.1 345.2 L272.6 343.5 L272.5 341.8 L271.7 340.3 L271 339.7 L270.8 338.9 L271.1 337.5 L272.5 335.3 L273.8 334.3 L274.9 334.1 L276.2 335 L276.5 334.7 L276.6 332.4 L277.3 331.8 L279.2 331.6 L280.4 331.2 L283.4 328.2 L286.5 323.6 L287.6 318.7 L287.4 318.2 L288.3 316.6 L287.9 315 L288.3 314.5 L288.4 313.2 L289.2 310.9 L289.8 310.3 L289.2 309.8 L289.5 306.9 L290.7 305.8 L290.5 305 L290 305 L289.7 304.2 L290.9 302.9 L291 301.9 L291.9 300.6 L292.6 300.7 L293.7 299.1 L294.9 298.7 L293.8 298.4 L292.5 298.9 L291.9 299.7 L289.3 299.3 L287.6 299.6 L286.7 297 L284.7 296.9 L282.5 296.1 L281.6 295.4 L280.9 295.6 L280.3 294.5 L279.2 294.2 L278.9 292.5 L279.6 291.1 L280.6 290.1 L280.3 288.6 L281.5 286.8 L283.4 285.4 L284 283.8 L283.6 282.7 L284.8 278.9 L284.3 277.8 L287.3 277.5 L288.1 276.2 L290.7 276.5 L291.5 275.5 L294.8 274.2 L295.7 272.8 L295.9 271.6 L298.9 271.2 L300 272.4 L302.1 272.5 L303.2 272.9 L304.3 273.9 L305.1 271.8 L306.8 269.9 L310.2 267.3 L311.1 267.5 L311.4 268 L312.3 271.5 L315.1 271.4 L316.3 272.2 L316.6 273.1 L319.3 274.6 L319.8 275.8 L321.3 275.3 L322.8 273.8 L325 273.2 L328.7 271.1 L330.7 267.9 L332.3 267.4 L332.9 266.7 L335.1 266 L335.7 265.5 Z","x":257,"y":302.9},{"c":"3519709","n":"Ibiúna","d":"M194.1 290.5 L193.4 289.4 L190.5 289.5 L188 288.5 L188.2 287.1 L187.8 285.6 L186.4 284.8 L185.3 284.6 L184.4 284.8 L182.3 287.1 L181.5 288.7 L179.8 289.6 L179.7 288.2 L178.5 287.3 L177.3 287.3 L176.5 286.2 L175.7 286.8 L174.2 286.8 L173.2 287.9 L172.8 287.2 L172 286.9 L171 285 L170.4 284.6 L168.7 284.2 L166.8 284.4 L164.3 282.6 L162.5 282.6 L162 283.1 L160.9 283.3 L160.2 283 L157.7 283.3 L156.4 282.6 L156.2 281.8 L155.5 281.7 L154.2 282.5 L152 282.5 L152 283.6 L151.2 283.9 L148.3 283.4 L147.4 283.7 L146.9 283.3 L144.4 283.1 L143.4 283.6 L142.7 282.4 L141.5 281.4 L138.8 277.7 L138.1 277.4 L138.5 276.2 L137.9 273.6 L136.6 273 L136.2 271.9 L135.3 271.3 L131.5 271.1 L130.5 270.8 L129.7 271 L129.7 269.8 L121.4 270.7 L119.9 269.9 L117.1 269.7 L113.6 270.1 L106.3 271.8 L103.8 271.4 L101.7 269.5 L100.8 269.1 L98.5 269.2 L96.3 268.8 L95.8 268 L97 266.5 L97 265.5 L96.5 262.3 L96 261 L94.3 259.2 L93.6 258.7 L92.2 258.7 L82.1 262.4 L80.5 264.3 L81 266.4 L80.8 268 L77.5 271.1 L74.6 272.9 L71.8 273.6 L69.8 273.1 L68.6 273.7 L67 273.9 L66.4 273.5 L66.3 272 L65.7 270.7 L64.6 269.7 L62.7 269 L62.1 268.3 L61.9 267.1 L61.1 266.9 L56.8 269.7 L53.3 270.9 L50.5 272.4 L49.2 273.7 L48.6 276.2 L46.9 278.6 L45.8 279.3 L44.9 279.5 L44.7 281.5 L45 282.5 L46.1 284.7 L48.4 286.9 L49.1 289 L50.7 291.6 L50.9 294.8 L49.7 297.4 L55.4 317.8 L56.4 319.6 L59.5 323.8 L63.7 324.2 L66 323.6 L67.1 326.4 L67.1 327.5 L68.1 329.3 L69.3 329.9 L69.9 331 L69.3 332.9 L69.5 334.1 L70 334.9 L71.1 335.2 L73.7 334.4 L75 335.4 L76.6 337.8 L77.2 340.8 L78.9 342.8 L80.3 343.2 L81.7 344.8 L81.5 345.9 L81.9 347.8 L81.3 349.3 L79 351.9 L78.3 352.2 L78 353.2 L79.1 353.3 L79.5 353.9 L79.1 355.3 L78.3 356.6 L78.3 358.1 L77.5 360.4 L79.4 360.5 L79.7 361.6 L78.8 362.1 L78.3 364.6 L78.5 365.2 L79.6 366.2 L77.9 367.1 L76.7 366.7 L74.8 367.4 L73 367.3 L71.4 368.5 L71.4 369.2 L71.9 369.8 L73.7 371 L74.7 373.3 L75.6 374.3 L77.9 375.6 L79.8 377.9 L81.2 377.8 L82 376.9 L84.8 376 L87.3 376.1 L89.2 377.1 L89.7 376.3 L90.3 376.2 L91.5 378.3 L92.7 379.5 L93.4 381 L93.4 383.2 L94.1 383.8 L95.5 382.9 L96.2 382.9 L98.1 383.4 L99.3 384.2 L100.1 385.5 L101 384.7 L103.4 385 L104.3 385.9 L106.5 387.1 L107 389.3 L106.1 389 L105.4 389.2 L103.5 390.9 L101.8 393.8 L100.8 394.4 L97.7 394.6 L96.1 395.2 L93 394.7 L92 394.2 L90.7 395.3 L89.4 395.2 L84.9 397 L84.3 397.5 L84.3 401.8 L83.4 403 L81.8 404.2 L80.7 404.5 L79 403.9 L77.7 404.5 L76.6 403.7 L76.1 404 L75.9 405.9 L74.7 407.3 L73.1 408.2 L70.9 407.3 L70.2 406.6 L69.5 406.8 L69.2 407.4 L67.3 408.2 L66.1 408.2 L64 409 L63.4 409.7 L60.9 410.9 L58 413.1 L56.5 414.8 L55.6 415.1 L54.5 414.5 L53.7 414.7 L53.3 415.6 L52.4 415.9 L51.4 417.7 L51.4 418.9 L50.5 418.5 L49.7 418.6 L49.3 420.3 L48.2 420.4 L46.3 421.8 L44.9 422.2 L44.6 422.9 L43.3 423.4 L42.9 424.3 L43 425.6 L43.6 425.9 L42.2 427.9 L41.5 428.3 L41.2 429.6 L41.9 430.7 L41.7 432 L40.9 432.5 L40.6 433.1 L42.2 434.1 L43.9 436.2 L44.7 436.2 L46.7 438.2 L46.5 438.9 L45.2 438.8 L44.6 439.7 L45.3 440.5 L45.2 441.9 L42.5 446.4 L43.3 447.9 L43.2 448.7 L41.9 450.3 L41.7 451.3 L40.3 452.7 L40.1 454 L40.7 455.4 L41.6 460.8 L41.3 462.1 L40.7 463.1 L39.1 463.9 L37.9 464 L37.3 464.6 L36.2 467.9 L36.3 469.2 L37.2 471 L37.2 472.8 L35.4 476.6 L34.4 477.3 L34.4 477.7 L35.5 478.2 L35.6 479.1 L36.8 480.2 L36.8 480.9 L37.4 481.5 L36.3 482.2 L35.6 484.1 L36 484.5 L37.3 484.8 L39.8 486.3 L40.6 485.9 L41.6 486 L42.1 485.5 L42.9 485.7 L43.1 485.2 L44.4 485.9 L44.5 486.4 L43.7 487.1 L44.1 489.4 L43.7 490.4 L42.6 490.4 L42.9 492.2 L44.9 492.2 L44.6 491.1 L45.6 491.3 L46.3 490.9 L47.7 490.8 L47.8 492.3 L46.8 492.8 L47.2 494.3 L49 496.7 L49.9 496.8 L51.9 498.2 L51.7 499.3 L55.7 497 L58.3 494.8 L59.5 494.4 L60.9 494.5 L61.6 494 L62.3 494.1 L62.7 494.7 L62.2 495.6 L62.9 496.9 L63.8 497.3 L64.6 496.9 L64.8 495.4 L65.9 495.4 L66.3 496.3 L68.4 497.1 L70.9 496.1 L71.9 496.6 L72.5 495.6 L72.8 494 L74.1 492.4 L75.8 492 L77.3 492.3 L79 493.5 L81.7 492.9 L83.3 493.1 L85.2 491.5 L85.8 491.5 L86.6 490.9 L87.7 490.6 L88.5 491.1 L88.3 493 L87.5 493.9 L87.6 494.9 L89.4 495.5 L91.6 493.6 L92.2 493.4 L93 494.2 L92.4 495.4 L94.8 496.9 L95.7 496.7 L95.9 495.9 L96.9 495.5 L98.3 495.9 L101.1 494.7 L101 493.5 L100.5 493 L99.1 492.4 L98.9 491.1 L99.5 490.2 L100.3 490 L103.5 490.3 L104.5 490.9 L104.9 491.7 L104.7 492.6 L103.7 494 L103.4 497.3 L102.8 498.8 L103 499.6 L103.9 500.4 L104.6 500.6 L105.3 500.1 L105.8 499.1 L106.8 498.7 L108 499.8 L109.6 499.3 L111.9 496.4 L113 496.2 L114.7 496.9 L116.2 495.1 L116.3 494.1 L116.9 494 L118.3 495.1 L119.6 495.5 L120.7 495.4 L122.2 494.6 L122.8 493.9 L121.7 493.4 L121.7 493 L125.1 490.7 L125.2 489.7 L125.9 488.5 L127.5 487.7 L128.5 488.7 L129.1 488.8 L132.4 487.3 L132.2 486 L133.9 484.9 L135 482.6 L136.2 482 L137.6 482.4 L138.3 481.5 L137.6 480.8 L137.6 479.9 L136.4 477.8 L135.3 476.9 L135.9 475.8 L134.9 472.7 L133.9 473.2 L133.9 472.1 L132.9 471.2 L131.8 471.5 L132.5 470 L132 469.3 L131.5 469.5 L130.8 470.6 L129.7 470.4 L129.3 469.6 L129.6 468.7 L129.2 467.6 L128.1 466.8 L129.6 464.7 L130.8 463.9 L131.8 463.6 L134.7 463.3 L135.5 460.5 L134.2 460.6 L133.7 460.3 L133.4 458.2 L132.6 458.5 L132 458.1 L131.6 456.8 L131.8 454 L132.4 453.4 L132.4 452.2 L133.3 452.3 L134 453.2 L135.4 454.1 L138.2 452.7 L137.9 449.8 L136.9 449.4 L136.7 448.9 L136.5 446.6 L137 446.2 L137.8 446.6 L138.7 447.9 L139.5 448 L140.6 447.2 L141.5 447.9 L142.7 451 L143.7 451.3 L143.8 450.5 L143.3 449.7 L143.5 449 L145.1 448.3 L147.6 449.9 L152.1 449.7 L152.6 450.6 L153.2 450.5 L154.1 448.5 L154.3 445.1 L155.4 443.7 L155.2 442.5 L155.5 442.1 L156.7 442 L158.6 440.2 L159.3 438.5 L160.4 437.5 L161.7 437.4 L162.4 436.7 L162.2 435.2 L163.5 433.7 L164.3 433.4 L164.7 432.2 L163.8 432.2 L162.8 431.2 L161.7 431.3 L162.2 430.4 L164.1 430.2 L166.3 427.1 L166.2 425.5 L165.4 424.7 L164.4 424.7 L164.5 424 L165.1 423.8 L165 422.5 L166.4 421.9 L167.1 420.4 L166.4 420 L166.7 419.1 L167.8 418.1 L169 418.3 L170.2 417 L170.6 416 L170.2 415.7 L169.4 416.2 L168.6 415.5 L167.4 415.4 L168.4 412.4 L168.9 411.8 L168.7 410.7 L169.2 409.9 L168.9 409.2 L169.3 408 L171.6 407.6 L171.4 406.4 L172.3 406 L172.5 405.1 L172 404.2 L172.8 403.1 L173.7 402.9 L175 401.9 L174.8 400.9 L175.6 398.2 L175.2 397.8 L175.4 396.9 L176.7 396.4 L177.2 397 L177.2 397.9 L177.8 398.2 L178.6 397.5 L179.1 397.7 L179.8 399.4 L180.4 399.7 L180.7 401.1 L182.9 401.3 L183.4 400.4 L184.6 400.6 L186.7 399.6 L187.5 400.3 L188.5 400.5 L189.2 400 L190.2 400.3 L195.3 398.1 L196 398.4 L197.8 398.2 L198.7 397.4 L201.4 398.4 L202.3 398 L201.8 396 L202.4 395.2 L203.1 395.7 L203.5 396.6 L204.4 396.9 L205.4 398 L206.1 398.2 L207 397.3 L207.7 398.6 L208.9 398.7 L210.6 398.3 L211.2 397.3 L213.2 396.2 L213.7 395 L214.4 394.2 L215.4 393.9 L216.9 394.2 L218.1 395.1 L217.8 396.4 L219 397.4 L219.5 398.4 L220.7 398.9 L220.8 399.6 L221.5 399.8 L222.2 399.4 L222.4 398.4 L224.4 396.7 L224.6 394.8 L225.2 394.1 L226.2 393.7 L226.9 394.3 L227.7 394.1 L228.1 393.5 L228.8 393.6 L228.6 392.4 L228.8 391.1 L229.9 391 L229.1 389.7 L229.6 387.8 L228.4 386.3 L227.3 385.8 L228.2 385.1 L227.4 383.6 L228.6 381.8 L229.1 381.7 L230 382.2 L231.1 382 L232.5 382.5 L235.8 380.8 L237.1 381.1 L238.2 380.4 L239.4 380.2 L240.3 379.1 L243.5 378.4 L244 376.2 L244.8 375.4 L243.7 373.9 L242.2 374.1 L239.8 375.6 L239 374.7 L238.2 375.2 L237.1 374.3 L236.1 374.5 L235.3 373 L234.5 372.9 L233.6 372.1 L232.9 370 L232 369 L231.3 368.7 L229.6 369.3 L228.7 368.9 L228.2 368 L226.4 367.1 L226.6 366.5 L225.5 365.4 L225.1 363.7 L224.2 362.1 L224.5 360 L224.3 359.4 L223.3 359.1 L223.4 358.4 L222.6 357.4 L219.9 356.3 L219.7 355.4 L219.2 355.3 L219.6 354.2 L219.4 353.3 L220.6 352.7 L221.5 351.9 L221 350.9 L221.5 349.4 L220.1 349.3 L219.5 348.9 L219.2 349.6 L218.4 349.7 L218.5 348.6 L217.6 347.3 L217.5 346.6 L218.2 345.6 L217.7 344.4 L218.5 344.1 L219.3 343 L219.3 342 L219.6 341.6 L219.6 340.2 L219 339.6 L219.1 338.2 L218.6 337.1 L215.9 336.9 L215.2 337.8 L213.5 337.8 L211.9 336.9 L210.5 334.6 L210.8 333.9 L209.9 332.7 L209.8 330.6 L208.8 329 L209.1 328.5 L207.2 327.6 L207.2 326.7 L206.3 325.2 L206.4 324.2 L205.1 323.1 L205.1 322.5 L204 322.1 L204.5 319.2 L205.4 318.6 L205.2 316.6 L204.3 313.8 L204.4 312.4 L203.7 310.8 L204.1 307.1 L203.5 306.4 L202.4 306.7 L201 306.4 L200.2 305.8 L199.5 306.1 L196.9 306 L196.7 304.8 L195.9 303.5 L196.7 302.8 L196.7 302.1 L196.2 301.6 L193.9 300.5 L192.4 298.3 L193.6 297.2 L193.8 296.7 L193.1 295.4 L193.9 294.6 L193.1 293.2 L194.2 291 Z","x":124.5,"y":375},{"c":"3522505","n":"Itapevi","d":"M282.7 239.4 L284.3 236.8 L284.2 235.6 L284.6 234.8 L284.5 234 L283.6 232.9 L283 233.4 L282.3 232.8 L281.2 231 L280.3 230.6 L279.6 229.7 L279.3 228 L279.7 226.6 L280.3 226.4 L280.3 225.5 L279.5 223.3 L278.5 222.6 L277.9 221.4 L278 220.3 L278.6 219.8 L276.7 216.7 L273.9 217.3 L273.4 217 L272.7 215.1 L272.7 214 L273.4 213.7 L273 211.1 L271.4 210.9 L266.5 207.9 L265.4 207.8 L264.8 206.4 L263.6 206.7 L262.8 206.2 L261.3 206.4 L261.2 206.7 L259.9 206.3 L259.2 205.6 L258 205.5 L256.4 203.6 L254.9 202.9 L254 204.4 L252.1 204.3 L251.1 204.5 L250.3 205.2 L249.2 205 L246.9 206.4 L244 205.7 L243.1 206.3 L243.1 207 L242.2 208.2 L240.7 207.6 L239 207.6 L239.7 208.4 L239.8 209.8 L239 211.6 L238.3 212.3 L238.5 214.1 L238 216.1 L238.7 216.6 L238.8 217.2 L239.9 217.4 L240.6 217.9 L240.3 218.8 L241.1 219.1 L240.8 220.3 L238.1 221.8 L233.6 222.6 L231.8 224 L229.9 224.1 L229.4 227 L230.3 232.2 L232.2 232.4 L233 233.1 L233.3 234.1 L233 234.8 L228.4 238.1 L229 239.1 L228.7 239.7 L226.6 240.1 L225.7 241.8 L224.2 241.5 L223.4 241.6 L222.6 242.2 L221 242.1 L221.1 244.2 L223.6 246.8 L223.7 248.8 L223.2 249.3 L221.8 249.7 L224.7 250.1 L225.5 252.2 L225.9 252.4 L226.9 251.9 L228.6 249.5 L231.3 249 L232 248 L232.5 247.8 L234.3 249 L235.1 248.8 L235.8 249.3 L238.1 248.7 L238.2 249.5 L236.3 253 L236.6 254.1 L236.3 254.8 L236.8 255.5 L236.9 256.3 L237.7 257 L240.5 257.3 L240.4 258.1 L242 260.1 L241.6 261.1 L241.9 261.8 L244.3 261.9 L245.1 261.1 L246.1 261.6 L248.3 261.3 L249.8 262.4 L250.4 262.4 L251.7 261.3 L254.6 261 L256.4 261.7 L257.9 260 L258.5 258.6 L258.4 256.7 L258.9 255 L262 252.7 L263.1 252.5 L264.1 249.4 L267.5 246.3 L267.3 245.4 L267.7 243.8 L270.8 242.7 L273.2 240.8 L273.3 239.6 L275.3 240.2 L277.1 239.9 L278.7 240.7 L279.8 240.1 Z","x":253.3,"y":232.5},{"c":"3523909","n":"Itu","d":"M167 136 L168 132.8 L166.7 132 L164.6 129.3 L164.9 128.6 L165.3 123.5 L164.3 121 L163 120.4 L162.5 119.1 L162.5 118.1 L162.1 117.7 L159.4 117.1 L156 115.7 L155.1 115.5 L154.3 114.7 L150.8 114.7 L149.6 114 L148.7 112.4 L147.5 111.7 L148.1 110.2 L146.1 105.3 L146.5 104.6 L151.1 103.6 L152.2 102.3 L152.6 101.7 L152 100.2 L149.9 97.7 L150.3 96.8 L152 97 L152.5 96.6 L152.6 94.7 L151.7 93.7 L150.2 93.3 L149.2 91.6 L149.1 90.8 L149.5 89 L149.2 87.6 L148.7 86.8 L145.6 86.6 L143.5 87.2 L142.4 86.5 L140.2 82.2 L139.5 81.9 L139.9 80.8 L138 77.2 L138.1 76.3 L137.4 75.5 L136.9 73.4 L137.1 59.8 L137.9 60.8 L140 61.4 L140.6 60.8 L141.8 61.1 L143.4 64.9 L144.7 66.1 L147.2 66.4 L150.5 66.3 L153.2 65.7 L154.5 66 L158.2 65.1 L160.5 65.2 L160.6 64.4 L161.4 63.8 L162.8 64.2 L164.6 61.8 L167.6 60.4 L169.3 58.5 L169.9 57.1 L170.6 56.4 L171.1 53.9 L172.5 53.1 L173 52.1 L173.3 50.3 L175.1 49.4 L176.1 47.9 L175.4 46.4 L174.2 45.4 L172.8 45 L170 41.8 L169.7 41 L170 38 L169.2 35.9 L168.2 35.4 L167 36 L163.8 36 L161.6 35.6 L158.1 34.3 L156.9 34.3 L155.8 34.8 L154.2 34.5 L149.3 32.4 L142.7 31.5 L136.7 29.3 L135.4 27.9 L134.6 26.3 L133.4 26.8 L133.2 27.4 L131.1 28.5 L130 27.5 L128.5 28.5 L126.2 28.5 L117.9 39.7 L117.3 40.2 L113.7 41.3 L113.2 41.8 L113.3 43 L112.7 43.8 L111.7 43.4 L111.3 43.5 L109.7 46.6 L109.8 50.3 L109.2 50.9 L105.9 50.7 L104.8 51.2 L103.3 50.6 L102.4 51.1 L101.9 54.1 L101.2 54.7 L100.7 54 L100.1 53.8 L98.2 54.3 L97.4 54.1 L96.6 53 L95.6 52.7 L94.6 53.7 L94 53.7 L93.3 52.8 L92.8 53.6 L90.8 53 L89.5 52 L89.1 52.3 L81.7 52.4 L81.3 51.5 L79.5 49.3 L76.6 47.5 L76.6 47 L75.2 47 L73.8 47.9 L71.5 50 L70 52 L68.8 52.8 L67 53.1 L66.3 51.5 L64 48.6 L58.8 44 L57.3 40.9 L57.9 35.1 L57.6 33.3 L56.4 32.4 L54.7 32.8 L52.4 32.6 L48.7 30 L47.7 26.9 L47.9 24.9 L47.5 23.1 L44.2 20.7 L43.3 19.5 L41.4 15.6 L40.6 14.6 L39.6 13.9 L37.3 13.6 L36.3 13.1 L36.1 12.5 L37.8 11.9 L38.1 10.8 L36.9 9.1 L33.8 8 L32.2 8.5 L30.6 10.3 L29.8 11.7 L28.9 12.1 L27.2 11.9 L25.9 12.2 L24.6 13 L22.6 13.4 L19.3 14.9 L18.8 15.9 L19.4 18.1 L19.2 19.5 L18.2 21.8 L16.9 23.7 L16 26.2 L16.4 27.2 L18 28.6 L18.5 29.4 L18.5 30.4 L17.7 30.7 L16.3 30 L14.7 27.7 L13.6 27.4 L8.9 28.8 L8.1 29.5 L8 30.8 L8.5 30.9 L9.8 32.9 L12.5 35 L12.3 35.8 L9.5 35.5 L9 36.2 L11 37.7 L12.6 37.8 L13.7 40.2 L13.5 41.5 L14 42.6 L15.1 43.5 L15.7 43.6 L16.3 44.7 L16.1 45.3 L16.7 46.2 L15.1 47 L12.5 53.3 L10.8 55.4 L10.9 56.8 L12.8 58.3 L12.8 59.6 L13.4 60.6 L14.6 61 L14.7 62 L15.5 62.8 L16.4 64.5 L17.3 67.8 L18.8 68.9 L19.1 69.5 L19.8 69.3 L20.6 70.3 L20.2 72.5 L20.8 74.1 L20.7 75.4 L21.9 78.4 L21.1 79 L21.1 79.7 L23.5 82.5 L23.5 83.9 L24.6 86.4 L26.4 88.7 L26.3 89.6 L24.7 91.5 L23.2 95.4 L22.4 95.8 L21.6 96.8 L19.8 97.6 L18.9 98.7 L16.3 99.4 L15.3 100.1 L15.6 101.4 L17.7 104 L17.7 105.7 L18.4 107.7 L18.4 109.5 L18.9 112 L18.1 113.3 L18.1 115 L19 116.9 L19.2 118.4 L18.5 120.9 L18.6 122.3 L19 123 L20.2 123.6 L21.5 124.9 L22.1 124.9 L22.9 124.3 L24.5 121.7 L25.5 121.4 L27.2 123.5 L27.4 124.8 L28.7 127.2 L28.8 129.5 L29.3 130.9 L29.2 132.1 L29.7 133.4 L33.2 136.5 L33.6 137.8 L34.3 138.6 L34.6 140.3 L36.3 143.1 L38.2 141.2 L41.3 141.4 L42 140.9 L43 141.2 L45.1 140 L47.3 140.2 L48.9 141.8 L51.2 142.1 L54 141.5 L53.7 143 L53.1 143.6 L49.3 145.1 L46.1 146.9 L44.8 148.2 L44.5 149 L44.6 150 L47.1 155 L48.9 156.3 L50 158.2 L51.7 158.1 L52.7 158.8 L53 161.4 L53.6 161.8 L53.9 162.9 L55.6 164.4 L58 165.4 L59.4 167.8 L60.8 168.1 L62.8 167.8 L63.2 167.3 L64.3 167.5 L66 168.5 L66.7 169.6 L67.1 167.8 L68.6 166.9 L71.5 167.5 L72.3 167.2 L72.5 166.1 L71.3 164.8 L77.4 160 L78.7 157.8 L79.7 157 L81.3 156.8 L83.1 159.9 L83.4 162 L84.6 163.1 L86.4 163.3 L87.7 164.7 L88.5 165 L91.2 165 L92.9 164.1 L94.1 162.6 L95.7 161.8 L97.8 159.8 L98.9 159.3 L99.5 159.3 L101.7 160.9 L102.6 160.7 L104.5 159.2 L104.7 158.4 L105.3 158.2 L107.1 159.1 L108.6 158.9 L110.5 157.4 L113.7 158.9 L116.4 157.7 L118.3 157.2 L128.5 156.9 L130.8 157.8 L131.1 158.7 L132.5 159.3 L134.4 159.2 L134.8 158.6 L134.6 157.5 L135.6 157.4 L136 157.8 L136.9 157.2 L137.4 157.9 L138.4 158 L139.1 157.1 L140 157.5 L142.4 157.7 L145.6 157.4 L147.9 158.2 L149.7 157.1 L151.5 156.7 L154.4 157 L155.1 156.5 L155.5 155 L158.4 154.8 L159.4 155.1 L160.9 155 L164.5 153.5 L165 152.7 L163.4 151.6 L163.5 150.9 L164.8 150 L165.7 150.1 L166 149.7 L165.2 148.1 L163.4 148.1 L164 145.4 L162.4 143.1 L163.9 141.8 L163.2 141 L164.4 139.4 L164.3 138.2 L165.3 136.7 L166.5 136.8 Z","x":88.4,"y":94.4},{"c":"3525003","n":"Jandira","d":"M273 211.1 L273.4 213.7 L272.7 214 L272.7 215.1 L273.4 217 L273.9 217.3 L276.7 216.7 L278.6 219.8 L278 220.3 L277.9 221.4 L278.5 222.6 L279.5 223.3 L280.3 225.5 L280.3 226.4 L279.7 226.6 L279.3 228 L279.6 229.7 L280.3 230.6 L281.2 231 L282.3 232.8 L283 233.4 L283.6 232.9 L284.5 234 L284.6 234.8 L284.2 235.6 L284.3 236.8 L282.7 239.4 L283.7 241.1 L284.7 241.9 L287.1 242.5 L291.2 242.4 L293 241.9 L293.9 242 L295.5 243 L296.7 242.8 L298.6 241.5 L300.9 240.6 L301.3 238.2 L303.3 238.5 L303.6 238.1 L302.7 236.9 L302.8 234.4 L304.4 234.3 L305.7 234.9 L306 234.2 L307.4 234.6 L308.8 232.1 L308.4 229.9 L308.9 229 L306.2 230.3 L305.7 231 L304.1 231.2 L302.7 232.2 L301.9 232.1 L300.7 231.1 L299.7 231.6 L298.1 233.3 L295.5 233.8 L293.3 232 L293.1 230.8 L293.6 229.3 L293.1 227.6 L291.6 226.2 L291.2 225.5 L292.5 222.8 L292.7 221.5 L291.5 218.3 L290.5 217.4 L290 217.8 L288.5 217.2 L287.6 216.2 L286.8 214.7 L285.6 215.1 L284.7 215 L284 215.9 L283 215.9 L281.6 215.1 L281 214.2 L280.5 210.7 L279.3 210.7 L277.7 211.6 L276.4 211 L276 211.8 L275.3 211.9 Z","x":288.6,"y":228.6},{"c":"3534401","n":"Osasco","d":"M336.4 265.5 L336.4 262.7 L335.7 261.9 L336.2 260.9 L335.8 260.3 L335.8 259.4 L337.8 253.9 L337.5 253.1 L336.6 252.2 L337.1 251.2 L341 250.7 L341.5 251.1 L342.2 250.5 L342.9 250.4 L343.2 249.7 L344.3 249.1 L345 247.7 L346.5 247.6 L347.7 245.9 L349.9 246 L350.2 245.1 L351.6 243.9 L354.4 243.4 L355.1 240.5 L355.8 240.4 L356.6 239.3 L357.4 239.2 L357.7 239.7 L358.5 239.6 L360 235.9 L361.1 234.8 L361.6 233.1 L361.2 232 L361.9 231.4 L361 229.9 L361.4 225.7 L360.9 223.9 L361.3 222.2 L361 220.6 L362.7 218.7 L363.1 217.6 L364 217.9 L366.4 217.9 L367.2 217.1 L368 215.2 L366 215.4 L364.8 214.8 L364.9 213.5 L362.4 212.6 L362.3 211.1 L361.4 210.7 L361.1 209.8 L360.3 209.5 L360.3 208.8 L359.2 207.3 L360.5 204.6 L361.3 203.6 L362.5 203.5 L362.6 202.5 L363.6 201.5 L363.3 200.8 L358 198.7 L357.2 196.2 L356.1 194.5 L355.8 192.2 L356.1 190.5 L355.7 189.3 L353.4 187.7 L353 185.9 L353.5 183.5 L354.6 182.7 L355.8 180.1 L355 180.3 L352.7 183.6 L351.5 183.9 L350.5 183.8 L349.9 183.2 L349.1 184.3 L348 184.5 L347.2 184.2 L344.6 181.8 L342.5 182.6 L341.9 186.6 L340.7 187.4 L340.5 188.7 L341.1 190.3 L339.8 191.5 L339.5 192.7 L340.5 194.4 L340.2 195 L339.6 195 L338.2 195.7 L336.9 199.7 L335.9 200.5 L334.3 202.5 L334 203.5 L334.2 204.7 L336.1 207.3 L336 209.3 L335.2 210.6 L333.6 211.5 L332 213.2 L331.4 215.4 L331.3 216.9 L331.9 217.8 L331.9 219.7 L331.4 220.9 L331.4 225.9 L331.2 227.3 L329.8 228.3 L329.4 229.3 L329.7 230.1 L329.1 231.4 L330 234.2 L329.7 237 L331.2 238.9 L331 240.9 L331.9 242.2 L333 243 L332.3 247 L331.1 249.4 L331.4 250.1 L332 251.9 L331.8 253.4 L333.6 254.2 L333.5 256.6 L331.3 259.7 L331.1 260.4 L331.9 261.9 L333.8 263 L334.9 263 Z","x":346,"y":220},{"c":"3539103","n":"Pirapora do Bom Jesus","d":"M216.9 167.2 L219.4 167.3 L223.2 166.4 L224.2 165.3 L231.2 165.6 L233 164.7 L237.4 164.4 L238.5 163.7 L239.2 163.8 L240.1 164.6 L241.2 164.6 L241.6 166 L244.3 165.6 L247.5 163.6 L249.3 162 L251.6 161.4 L252.6 158.7 L253.5 157.8 L254.3 154 L255.2 153.1 L257.9 153.2 L259.6 152.8 L260.2 153.3 L261.8 152.1 L262.2 150.1 L262.9 149.5 L264.9 148.6 L265.4 148 L265.1 147.3 L263.6 146.4 L261.7 146.6 L259.9 146.3 L259.5 145.6 L260.3 145.1 L261.2 145.2 L262.5 142.8 L264 142 L265.3 142.2 L266.4 141.8 L267 142.2 L267.8 140.6 L269.4 140.8 L269.9 139.9 L269.5 139.2 L269.9 138.5 L271.3 138.6 L272.4 139.8 L273.5 139.9 L273.3 138.7 L272.4 137.4 L271.9 135.1 L273.2 134.7 L274.1 133.6 L277.6 133.9 L279.8 132.7 L280.8 131.7 L281.6 131.5 L282.5 130.8 L282.9 129.6 L283.5 129.3 L284.7 130 L285.6 129.4 L285.9 128.5 L287.2 128 L287.1 126.1 L286.8 125.6 L287.2 124.5 L286.9 123.5 L285.6 122.5 L283.7 121.9 L283.3 121 L282.4 120.4 L279.4 122.2 L276.7 122.6 L275.8 122.1 L274.1 122.2 L273.4 123 L273 125.2 L272.3 125.5 L270.8 127 L270.1 126.1 L270.4 124.9 L269 123.8 L267.5 121.2 L267.2 119.7 L268.4 117.5 L268.7 102.7 L268.1 103.6 L266.9 102.3 L266.2 102.6 L265.8 103.2 L265.1 103.2 L264.9 104.4 L263.8 104.5 L263.1 105.2 L262.3 104 L260.9 104.7 L257.7 105.5 L257.2 106.1 L256.2 105.3 L255.5 103.8 L252.9 105.2 L251.9 105.2 L251.6 105.7 L250.2 106.6 L250.1 107.2 L249.2 107.2 L248.7 106.8 L247.8 107.1 L244.9 109.4 L242.9 108.9 L242.2 109.7 L241.1 108.9 L240.7 109.5 L238.8 107.9 L236.9 108.7 L236.4 109.3 L236.6 110 L236.2 110.8 L236.2 111.9 L235.7 111.9 L235 111.2 L234.4 111.2 L233.9 111.9 L232.2 111.6 L231.8 112.3 L230.8 112.3 L228.4 113.2 L227.9 113.8 L228.1 114.7 L226.7 116.1 L225.4 115.3 L223.4 116.3 L220 116.6 L219.2 117.5 L217.6 117.9 L215 119.8 L214.1 120 L215.7 123.2 L215.6 125.2 L216.3 127 L216 128.4 L216.5 129.5 L217.6 129.3 L218.7 130.6 L220.5 131 L221.4 133.6 L220.6 135 L219 135.6 L217.7 135 L217 135.5 L216.9 136.8 L214.8 138.5 L214.2 140 L215 141.4 L215.1 143.1 L216.4 143.5 L216.4 144.6 L217.4 145.3 L217.7 146.5 L217 147.2 L217.4 147.8 L217 148.5 L216 149 L215.9 149.9 L217.1 151 L216.7 151.9 L216 152 L215.7 152.6 L216.6 152.9 L216.9 153.8 L216.4 154.1 L216.3 155.7 L215 156.2 L214.9 157.4 L215.3 160.5 L216.3 160.2 L217.5 161.7 L218.1 163.9 L218.2 165 L217.6 166.5 Z","x":244.3,"y":134.7},{"c":"3547304","n":"Santana de Parnaíba","d":"M328.3 159.7 L325.1 160.8 L324.6 163.8 L323.9 164.2 L322.8 163.5 L321.7 161.6 L320.6 161.6 L319.7 160.8 L319.3 160 L318.8 159.9 L318.4 159 L312.8 159.2 L311.1 157.8 L309.6 157.6 L307.8 158 L306.4 156.3 L304.4 155.5 L305.1 154.8 L305.1 153.6 L304.2 153.3 L304.5 151.6 L304.8 150.5 L305.4 149.9 L304.1 148.8 L303.8 147.5 L302.8 147.7 L302.2 146.6 L301 146.3 L299.5 145.2 L298.9 145.5 L297.9 144.7 L296.2 144.3 L295.6 144.8 L295.8 145.6 L295.3 146.2 L295.4 146.7 L293.2 146.1 L291.1 147 L289.8 146.6 L287.8 146.8 L287.5 146.1 L286.3 145.9 L285.5 145.4 L285.5 144.6 L284.1 144.1 L283.4 144.6 L282 142.7 L280.9 142.7 L280.7 141.9 L281.8 141.2 L281.1 139.5 L279.7 141 L278.6 141.4 L276.9 141.2 L276 140.7 L273.8 141.1 L273.5 139.9 L272.4 139.8 L271.3 138.6 L269.9 138.5 L269.5 139.2 L269.9 139.9 L269.4 140.8 L267.8 140.6 L267 142.2 L266.4 141.8 L265.3 142.2 L264 142 L262.5 142.8 L261.2 145.2 L260.3 145.1 L259.5 145.6 L259.9 146.3 L261.7 146.6 L263.6 146.4 L265.1 147.3 L265.4 148 L264.9 148.6 L262.9 149.5 L262.2 150.1 L261.8 152.1 L260.2 153.3 L259.6 152.8 L257.9 153.2 L255.2 153.1 L254.3 154 L253.5 157.8 L252.6 158.7 L251.6 161.4 L249.3 162 L247.5 163.6 L244.3 165.6 L241.6 166 L241.2 164.6 L240.1 164.6 L239.2 163.8 L238.5 163.7 L237.4 164.4 L233 164.7 L231.2 165.6 L224.2 165.3 L223.2 166.4 L219.4 167.3 L216.9 167.2 L217.8 168 L219.2 168.4 L220 170.2 L221.2 171.1 L221.9 170.9 L222.6 170.3 L224.2 170.2 L225.9 172 L226.6 172.1 L227.7 172.9 L228.3 172.7 L230.9 173.3 L230 174.3 L230.9 175.4 L230.2 176.3 L230.3 177.7 L229.3 178.2 L229.2 179.7 L230.6 181.2 L230.4 183.4 L229.7 185.4 L227.6 187.8 L227.5 188.4 L229.2 190.6 L229.3 191.2 L227.8 192.7 L227.1 193.8 L227.6 194.9 L228.6 194.8 L229.5 195.4 L230.5 197.9 L231.2 198.5 L231.8 200.6 L234.3 203.2 L234.8 205.1 L236 206.9 L238.3 207.7 L239 207.6 L240.7 207.6 L242.2 208.2 L243.1 207 L243.1 206.3 L244 205.7 L246.9 206.4 L249.2 205 L250.3 205.2 L251.1 204.5 L252.1 204.3 L254 204.4 L254.9 202.9 L254.4 201.9 L255.4 200.1 L258.6 198.7 L259.5 197.7 L259.1 196.7 L259.5 195.8 L260.3 195.8 L260.7 194.5 L263.3 195.3 L263.9 195.1 L265.2 195.8 L265.5 196.7 L266.7 195.7 L267.8 195.9 L269.4 196.7 L271.3 196.2 L272.1 196.3 L272.6 197 L273.5 196.8 L275.2 197.3 L278.2 196.3 L280.7 197.1 L281 198 L281.9 198.7 L286 198.3 L288.2 198.9 L289 198.6 L290.4 195.8 L290.2 195.2 L292 194.6 L294.3 194.6 L294.5 189.3 L295.6 189 L296 188.4 L298.5 187.9 L299.3 187.1 L299.6 188.7 L299.3 190.3 L299.4 191.4 L300.1 192.4 L304.2 190.8 L305.1 191.2 L305.2 191.8 L306 192 L306.6 192.9 L307.7 193 L308.4 194 L313.1 194.5 L314.4 193.8 L315.1 192.8 L316.5 193.9 L317.8 193.5 L319.7 194.2 L320.2 193.7 L321.2 194 L322.1 194.9 L322.7 194.9 L323.7 193.9 L326.3 193.7 L328.3 192.9 L328.8 193.2 L329.6 192.6 L330.3 193.6 L331.8 193.9 L332.5 194.5 L332.7 195.5 L334 194.8 L334.9 195.4 L336.2 194.9 L336.9 193.5 L337.1 190 L337.7 189.1 L339.1 188.5 L340.1 186.9 L340.3 186.3 L339.9 185 L337.6 182.4 L337.4 178.6 L336 176.3 L335.5 171 L334.4 170 L334.5 167.9 L333.8 166.8 L332.5 166 L331.7 163.8 L330.2 163.4 L329.3 162.3 Z","x":279.7,"y":175},{"c":"3550605","n":"São Roque","d":"M129.7 269.8 L129.7 271 L130.5 270.8 L131.5 271.1 L135.3 271.3 L136.2 271.9 L136.6 273 L137.9 273.6 L138.5 276.2 L138.1 277.4 L138.8 277.7 L141.5 281.4 L142.7 282.4 L143.4 283.6 L144.4 283.1 L146.9 283.3 L147.4 283.7 L148.3 283.4 L151.2 283.9 L152 283.6 L152 282.5 L154.2 282.5 L155.5 281.7 L156.2 281.8 L156.4 282.6 L157.7 283.3 L160.2 283 L160.9 283.3 L162 283.1 L162.5 282.6 L164.3 282.6 L166.8 284.4 L168.7 284.2 L170.4 284.6 L171 285 L172 286.9 L172.8 287.2 L173.2 287.9 L174.2 286.8 L175.7 286.8 L176.5 286.2 L177.3 287.3 L178.5 287.3 L179.7 288.2 L179.8 289.6 L181.5 288.7 L182.3 287.1 L184.4 284.8 L185.3 284.6 L186.4 284.8 L187.8 285.6 L188.2 287.1 L188 288.5 L190.5 289.5 L193.4 289.4 L194.1 290.5 L195.3 290.8 L195.7 290.3 L196.9 290.5 L198.3 289.5 L197.8 288.6 L198.9 286.1 L200.5 286.6 L201.9 286.4 L203.7 285.6 L205.1 283.9 L205.2 283 L205.8 282.8 L205.6 281.7 L206.2 280.5 L205.3 276.9 L205.8 276.3 L206.5 275.2 L207.2 270.9 L208 270.1 L209 270.1 L210.3 271 L211.6 270.2 L212 269.3 L211.8 268.2 L213.1 267.4 L214.3 267.2 L215 266.3 L215.2 264.4 L217.5 261 L217 259.8 L218.3 258.6 L220.2 254.1 L219.6 252.1 L219.9 250.6 L221.8 249.7 L223.2 249.3 L223.7 248.8 L223.6 246.8 L221.1 244.2 L221 242.1 L222.6 242.2 L223.4 241.6 L224.2 241.5 L225.7 241.8 L226.6 240.1 L228.7 239.7 L229 239.1 L228.4 238.1 L233 234.8 L233.3 234.1 L233 233.1 L232.2 232.4 L230.3 232.2 L229.4 227 L229.9 224.1 L231.8 224 L233.6 222.6 L238.1 221.8 L240.8 220.3 L241.1 219.1 L240.3 218.8 L240.6 217.9 L239.9 217.4 L238.8 217.2 L238.7 216.6 L238 216.1 L238.5 214.1 L238.3 212.3 L239 211.6 L239.8 209.8 L239.7 208.4 L239 207.6 L220.3 212.9 L213.6 212.8 L212.9 211.2 L213.1 210.6 L213 208.6 L213.5 208.2 L212.5 207.1 L211.4 204.2 L210.3 203.5 L210.1 202.2 L210.6 201.5 L210.8 200.1 L210.4 199.3 L209.4 199 L209.7 198.2 L209 197 L207.8 197.2 L206.6 196.3 L206.5 195.7 L205.9 195.3 L204.8 195.3 L204.7 194.9 L203.6 194.9 L202.4 194.1 L201.5 194.1 L201 193.5 L201.7 191.2 L201.1 190.6 L200 190.9 L199.5 190 L198.7 190 L198 190.5 L195.6 190.5 L194.6 189.8 L193.4 190.4 L192.2 194 L191.3 193.5 L189.7 193.3 L185 193.8 L183.6 193.3 L182.2 193.5 L180.9 194.2 L179.9 193.8 L177.7 196.1 L176.3 194.6 L175.2 194.4 L173.7 192.8 L173 187.6 L171.9 185.7 L171.7 183.9 L170.6 182.3 L169.1 182.6 L167.7 179.9 L167.1 179.5 L166.2 179.9 L165 179.5 L164.6 178.8 L163.9 178.8 L164.1 176.6 L163.8 176.1 L164.3 174.6 L163.4 174.8 L163.3 173.9 L164.1 172.4 L164.8 172.2 L165.5 171.3 L164.2 170 L164.3 169.5 L166 168.5 L166 167.7 L166.8 166.1 L169.1 164.6 L168.4 163.9 L168.7 163.1 L169.7 163.3 L170 162.1 L170.7 161.4 L170.6 160.9 L169.5 160.1 L168.5 160 L167.1 158.2 L166.7 157.1 L165.8 156.7 L164.7 157.2 L163.7 156.2 L164.6 154.3 L164.5 153.5 L160.9 155 L159.4 155.1 L158.4 154.8 L155.5 155 L155.1 156.5 L154.4 157 L151.5 156.7 L149.7 157.1 L147.9 158.2 L145.6 157.4 L142.4 157.7 L140 157.5 L139.1 157.1 L138.9 159.4 L139.4 160.7 L138.5 162.5 L139 163.3 L138.2 165.3 L138.1 166.6 L139.9 170.4 L140.6 170.4 L142.5 171.6 L144 171.6 L144.8 172.3 L145.7 177.1 L145.4 178 L144.4 178.6 L145 181.2 L144.2 184 L141.4 190 L139.1 193.7 L140 194.5 L141.2 199.1 L140.5 200.5 L140.7 202.6 L142.8 204.6 L146 204.7 L148.2 205.7 L148.5 207.1 L149.3 208.1 L149.8 209.8 L150.3 212.2 L150.2 213.8 L151 214.6 L151.9 214.6 L150.5 217 L150.7 217.6 L151.7 217.9 L153.1 222.2 L154.3 223.5 L154.1 226.4 L153.5 227.5 L151.7 229.4 L150.1 229.7 L148.8 230.4 L148.1 231.2 L147.9 233.6 L148.5 234.8 L148.1 236.2 L148.4 237.6 L147.6 239.9 L146 241.7 L146.2 243.6 L144.9 245.1 L144.8 245.7 L145.7 246.9 L145.3 247.4 L144.6 250.1 L142.5 251.6 L140.3 256.3 L140.5 257.3 L140 258.8 L141.1 261.6 L139.1 262.2 L138.3 263.1 L137.1 263.1 L136.4 262.5 L135.8 262.6 L134.7 263.7 L131.7 263.9 L129.5 266.8 L127.8 267.7 Z","x":179.5,"y":231.4},{"c":"3556453","n":"Vargem Grande Paulista","d":"M205.8 276.3 L207.4 276.4 L208.9 277 L209.2 277.7 L210 277.5 L213 278.2 L213.5 278.9 L213.8 281 L217.5 283.1 L217.9 284.3 L218.9 285 L221.3 285.4 L223.1 284.8 L224.6 285.8 L226.1 291 L226.8 291.2 L227.4 292.4 L228.6 292.7 L229.2 292 L230.2 292 L234.2 295.6 L236.3 294.9 L237 295.3 L238.4 295.3 L238.3 299 L238.7 300.1 L239.6 300.1 L240.5 298.1 L242.6 297.3 L242.1 295.1 L242.3 293.8 L243.5 293.4 L243.3 292.1 L243.9 291.1 L240.9 287.5 L240.5 286.1 L241.8 283.1 L242.2 279.9 L243 279.2 L242.5 276.5 L243 275.9 L242.4 274.4 L242.6 272.8 L242 270.3 L242.7 269.1 L242.5 267.1 L241.3 265.9 L241.6 265.4 L243.1 265.2 L245 263.5 L244.8 262.9 L245.5 261.8 L246.1 261.6 L245.1 261.1 L244.3 261.9 L241.9 261.8 L241.6 261.1 L242 260.1 L240.4 258.1 L240.5 257.3 L237.7 257 L236.9 256.3 L236.8 255.5 L236.3 254.8 L236.6 254.1 L236.3 253 L238.2 249.5 L238.1 248.7 L235.8 249.3 L235.1 248.8 L234.3 249 L232.5 247.8 L232 248 L231.3 249 L228.6 249.5 L226.9 251.9 L225.9 252.4 L225.5 252.2 L224.7 250.1 L221.8 249.7 L219.9 250.6 L219.6 252.1 L220.2 254.1 L218.3 258.6 L217 259.8 L217.5 261 L215.2 264.4 L215 266.3 L214.3 267.2 L213.1 267.4 L211.8 268.2 L212 269.3 L211.6 270.2 L210.3 271 L209 270.1 L208 270.1 L207.2 270.9 L206.5 275.2 Z","x":228.8,"y":272.2}],"art":"o"}];
const IMG = {"cioeste":"data:image/webp;base64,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"};

/* ===== a base =====
   A sala e a arquivista são inventadas. A porta fica na casa do CEMIC, no Largo. ===== */
const ARQUIVISTA = { skin:M["pele-4"], hairStyle:"coque", hair:M.carvao, shirt:M["roupa-turquesa"], acc:"oculos", pack:false };
const BASE = { start:1130, hot:[{x:300,base:"board",lb:"Quadro"},{x:710,base:"desk",lb:"Caixa"},{x:905,step:1},{x:1035,base:"shelf",lb:"Estante"},{x:1250,vai:"largo",vx:2900,lb:"Sair"}] };
/* pela janela: a serra, os telhados e a torre da Matriz */
function janelaBaseL(){
  rect(512,-358,156,136,M.branco); rect(660,-358,8,136,sombra("branco")); rect(522,-348,136,112,M.ceu);
  ctx.save(); ctx.beginPath(); ctx.rect(522,-348,136,112); ctx.clip();
  pg(M.serra, 522,-286, 560,-306, 606,-292, 658,-312, 658,-236, 522,-236); pg(M.mata, 522,-268, 580,-280, 658,-262, 658,-236, 522,-236);
  rect(600,-318,20,82,M["fachada-amarela"]); rect(612,-318,8,82,sombra("fachada-amarela")); pg(M["cinza-claro"], 598,-318, 610,-336, 610,-318); pg(M.cinza, 610,-318, 610,-336, 622,-318); rect(606,-310,7,14,M.grafite); rect(550,-274,50,38,M["fachada-amarela"]);
  rect(520,-256,46,22,M.cal); pg(M.telha, 516,-254, 526,-266, 560,-266, 570,-254); rect(622,-252,40,20,M["fachada-azul"]); pg(sombra("telha"), 618,-250, 626,-262, 662,-262, 662,-250);
  ctx.restore(); rect(587,-348,6,112,M.branco); rect(522,-294,136,5,M.branco); rect(506,-222,168,8,M.branco); rect(506,-214,168,3,sombra("cal"));
}
/* na parede: o nome da sala e as duas formas de Santana se juntar aos vizinhos. Tocar abre o mapa.
   O do Roteiro dos Bandeirantes é desenho do jogo, parecido com o da região, sem a figura do bandeirante. O da Prefeitura espera autorização. */
const BRASIL = "M59 94 L69 98 L71 110 L80 110 L80 115 L84 120 L81 128 L82 140 L93 141 L95 150 L101 150 L99 157 L103 159 L104 165 L93 172 L84 182 L89 182 L92 186 L94 185 L107 194 L110 192 L106 200 L112 192 L116 181 L120 182 L112 192 L129 174 L131 168 L130 160 L134 155 L151 145 L164 145 L169 139 L179 118 L180 95 L198 74 L201 68 L200 60 L197 53 L189 52 L175 42 L157 39 L153 41 L153 40 L151 42 L152 39 L147 34 L137 30 L131 31 L131 28 L122 25 L123 18 L120 16 L115 4 L108 16 L93 14 L92 17 L87 16 L77 21 L73 18 L72 13 L74 7 L71 4 L72 1 L68 0 L67 4 L58 6 L56 8 L47 5 L51 14 L54 15 L44 23 L35 21 L34 15 L30 18 L21 18 L21 21 L25 24 L20 24 L20 28 L23 32 L21 49 L17 48 L6 53 L4 60 L0 66 L5 73 L4 75 L8 76 L9 78 L18 75 L17 83 L27 84 L44 76 L46 88 Z";
let SELO_RB = null;
function seloRB(){
  const cv = document.createElement("canvas"); cv.width = 480; cv.height = 400; const c = cv.getContext("2d"); c.scale(2,2);
  c.save(); c.translate(20,2); c.scale(.98,.98); const p = new Path2D(BRASIL); const g = c.createLinearGradient(0,0,200,200); g.addColorStop(0,M["fachada-creme"]); g.addColorStop(.55,M["fachada-amarela"]); g.addColorStop(1,M["fachada-ocre"]); c.fillStyle = g; c.fill(p); c.restore();
  c.fillStyle = M.fuligem; c.textAlign = "center"; c.textBaseline = "alphabetic"; c.lineJoin = "round"; c.strokeStyle = M.branco; c.lineWidth = 5;
  for(const [t,f,y] of [["Roteiro dos","italic 400 48px 'Instrument Serif',Georgia,serif",70],["Bandeirantes","800 condensed 50px 'Bricolage Grotesque',Arial",112]]){ c.font = f; c.strokeText(t,120,y,234); c.fillText(t,120,y,234); }
  SELO_RB = cv; IMG.rb = cv.toDataURL();
}
seloRB(); if(document.fonts && document.fonts.load) Promise.all([document.fonts.load("italic 400 48px 'Instrument Serif'"), document.fonts.load("800 50px 'Bricolage Grotesque'")]).then(seloRB, ()=>{});
const IM = {}; for(const k of ["cioeste"]){ IM[k] = new Image(); IM[k].src = IMG[k]; }
function logosBaseL(){
  txt("Base de pesquisa",592,-420,20,M["esquadria-verde"],"center",800); txt("Sala inventada para o jogo",592,-394,14,M.grafite,"center",600);
  rect(686,-438,2,60,M["cinza-claro"]); rect(804,-438,2,60,M["cinza-claro"]);
  const im = IM.cioeste; if(im.complete && im.naturalWidth>0){ const h = 100*im.naturalHeight/im.naturalWidth; ctx.drawImage(im,695,-408-h/2,100,h); }
  if(SELO_RB){ ctx.drawImage(SELO_RB,825,-442,86,72); }
}
function logoL(wx, wy){ return wy<=-448 || wy>=-368 ? null : wx>=688 && wx<=802 ? "cioeste" : wx>=806 && wx<=932 ? "rb" : null; }
function openLogo(k){ SFX.act(); jogo.openRegiao(k==="cioeste" ? 1 : 0, null); }
/* em cima da mesa: a caixa de arquivo, fechada até a arquivista entregar a pista, e as pastas ao lado */
function mesaL(){
  const aberta = conheceu(), daVez = emCurso(), daPena = daVez==="mirante", b = -136;
  for(const [y,w,c] of [[0,74,"fachada-ocre"],[1,68,"palha"],[2,72,"fachada-verde"],[3,64,"fachada-creme"]]){ rect(590,b-11-y*11,w,11,M[c]); rect(590,b-3-y*11,w,3,sombra(c)); rect(598,b-9-y*11,20,5,M.branco); }
  if(aberta){
    for(const [x,h,c] of [[766,30,"palha"],[776,24,"fachada-creme"]]) rect(x,b-62-h,8,h+10,M[c]); }
  rect(668,b-66,128,66,M.areia); rect(762,b-66,34,66,sombra("areia"));
  if(aberta) rect(668,b-66,128,5,escuro("areia")); else { rect(662,b-80,140,18,M.palha); rect(762,b-80,40,18,sombra("palha")); rect(662,b-64,140,3,escuro("areia")); }
  rect(690,b-44,54,26,M.branco); rect(697,b-37,40,3,M["madeira-escura"]); rect(697,b-29,28,3,M["madeira-escura"]);
  /* o papel com a chave desenhada, a pena ou a lâmpada, na frente da caixa */
  if(aberta){ ctx.save(); ctx.translate(792,b); ctx.rotate(.06); rect(-20,-66,46,66,sombra("cal")); rect(-23,-68,46,68,M.branco); if(daPena){ el(0,-38,8,24,M.fuligem,.25); el(-2,-40,2.5,18,M.grafite,.25); ln(M.fuligem,2.5,-5,-18,-9,-6); } else if(daVez==="parede"){ pg(M.trilha, -13,-22, -11,-42, -1,-50, 11,-46, 16,-30, 13,-20); pg(sombra("trilha"), 2,-36, 11,-46, 16,-30, 13,-20, 3,-21); } else if(daVez==="praca"){ el(0,-32,19,6,M.palha); pg(M.palha, -10,-33, -8,-49, 0,-52, 8,-49, 10,-33); rect(-10,-38,20,4,M["madeira-escura"]); } else if(daVez==="barragem"){ circ(0,-44,14,M["fachada-amarela"]); circ(-4,-49,5,M.creme); rect(-7,-32,14,8,M.cinza); rect(-7,-24,14,4,M.chumbo); rect(-7,-19,14,4,M.cinza); rect(-4,-14,8,4,M.chumbo); } else { ctx.strokeStyle=M["madeira-escura"]; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(0,-52,8,0,Math.PI*2); ctx.stroke(); rect(-2,-44,4,34,M["madeira-escura"]); rect(2,-20,9,4,M["madeira-escura"]); rect(2,-13,11,4,M["madeira-escura"]); } ctx.restore(); }
}

/* ===== desenhos da missão: SVG no traço das figurinhas; passado em sépia, sem pessoa nenhuma ===== */
const R = (x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>', D = (d,c)=>'<path d="'+d+'" fill="'+c+'"/>', E = (x,y,rx,ry,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'"/>', T = (d,c,w)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
/* chave antiga, deitada, numa caixa de 100x40 */
const chave = (c,s)=>'<circle cx="19" cy="20" r="13" fill="none" stroke="'+c+'" stroke-width="7"/><path d="M8 27 A13 13 0 0 0 30 27" fill="none" stroke="'+s+'" stroke-width="7"/>'+R(32,16,58,7,c)+R(32,20,58,3,s)+R(36,13,5,13,c)+R(74,20,6,14,c)+R(84,20,6,17,c);
const SEP = { ceu:M.creme, serra:M.areia, chao:M.palha, tr:M.tronco, esc:M["madeira-escura"], cal:M.cal, telha:M.madeira };
const ARTES = {
  casa1860:()=>R(0,0,200,118,SEP.ceu)+D("M0 60 Q50 34 104 50 T200 40 V96 H0z",SEP.serra)+R(0,92,200,26,SEP.chao)+D("M0 104 H200 V118 H0z",tom(SEP.chao,.9))
    +R(26,54,134,42,SEP.cal)+R(108,54,52,42,tom(SEP.cal,.9))+R(26,54,134,5,tom(SEP.cal,.8))+D("M16 56 L52 24 H152 L170 56z",SEP.telha)+[0,1,2,3,4,5,6,7].map(k=>T("M"+(54+k*13)+" 26 L"+(24+k*19.5)+" 55",tom(SEP.telha,.82),1.4)).join("")+R(50,22,104,3.5,tom(SEP.telha,1.08))+R(16,55,154,3,tom(SEP.telha,.7))
    +R(38,66,15,14,SEP.esc)+R(40,68,11,10,SEP.tr)+R(68,62,20,34,SEP.esc)+R(70,64,16,32,SEP.tr)+R(77.5,64,1.5,32,SEP.esc)+R(102,66,13,13,SEP.esc)+R(104,68,9,9,SEP.tr)+R(130,62,19,34,SEP.esc)+R(132,64,15,32,SEP.tr)+R(26,93,134,3,tom(M.rocha,1))
    +'<g transform="translate(112 74) rotate(-7)">'+R(2,3,74,40,"rgba(74,63,60,.3)")+R(0,0,74,40,M.branco)+[8,14,20,26].map((y,k)=>R(8,y,[54,58,50,30][k],1.8,SEP.tr)).join("")+E(60,31,6,6,M.telha)+E(59,30,3.4,3.4,tom(M.telha,.8))+'</g>',
  ata1888:()=>R(0,0,200,118,SEP.serra)+R(0,0,200,70,SEP.ceu)+[0,1,2,3,4].map(k=>R(12+k*38,8,30,46,tom(SEP.ceu,.95))).join("")+R(0,66,200,52,M.madeira)+R(0,66,200,4,tom(M.madeira,1.08))+R(0,92,200,2,tom(M.madeira,.84))
    +D("M30 100 L42 40 Q74 30 100 44 Q126 30 158 40 L170 100 Q134 90 100 102 Q66 90 30 100z",SEP.esc)+D("M36 95 L46 40 Q76 32 100 45 V97 Q68 86 36 95z",M.branco)+D("M164 95 L154 40 Q124 32 100 45 V97 Q132 86 164 95z",sombra("branco"))
    +[0,1,2,3,4,5].map(k=>T("M"+(51-k*1.4)+" "+(50+k*7)+" Q74 "+(43+k*7.4)+" 93 "+(54+k*7),SEP.tr,1.5)+(k<4?T("M107 "+(54+k*7)+" Q126 "+(43+k*7.4)+" "+(149+k*1.4)+" "+(50+k*7),SEP.tr,1.5):"")).join("")+T("M112 84 q6 -7 9 0 t9 -1 q5 -6 9 -1",SEP.esc,1.8)
    +R(172,74,18,18,M.grafite)+R(170,71,22,5,M.chumbo)+D("M178 74 Q176 40 192 16 Q196 44 184 74z",M.cal)+T("M181 74 Q184 44 191 20",SEP.tr,1.2)
};
/* Tempo 1: sépia, com o rio como única cor */
const RIO = M.rio, RIO2 = tom(M.rio,1.18), taperinha = (x,y,k,c)=>T("M"+(x-9*k)+" "+(y-3*k)+" Q"+(x-4*k)+" "+(y-5*k)+" "+x+" "+y+" Q"+(x+4*k)+" "+(y-5*k)+" "+(x+9*k)+" "+(y-3*k),c||SEP.esc,2.2*k);
const pedra = (x,y,rx,ry)=>E(x,y,rx,ry,tom(SEP.tr,.95))+E(x-rx*.18,y-ry*.28,rx*.72,ry*.6,SEP.telha)+E(x-rx*.3,y-ry*.5,rx*.36,ry*.24,SEP.serra);
Object.assign(ARTES, {
  mirante:()=>R(0,0,200,118,M.ceu)+D("M0 52 Q46 30 96 44 T200 36 V118 H0z",M.serra)+D("M70 62 Q130 36 200 50 V118 H70z",M.mata)+D("M22 56 H52 L74 118 H0 V96z",RIO)+R(18,48,38,9,M.concreto)+[24,33,42].map(x=>R(x,51,5,8,M.branco)).join("")
    +[[92,70,"fachada-rosa"],[110,70,"cal"],[128,70,"fachada-azul"],[100,88,"fachada-creme"],[120,88,"fachada-salmao"],[142,88,"cal"]].map(([x,y,c])=>R(x,y,17,10,M[c])+D("M"+(x-2)+" "+y+" L"+(x+3)+" "+(y-6)+" H"+(x+14)+" L"+(x+19)+" "+y+"z",M.telha)).join("")
    +D("M0 112 Q90 94 200 98 V118 H0z",M["folha-viva"])+R(166,44,6,58,M.cal)+R(154,56,30,6,M.cal)+R(169,44,3,58,sombra("cal"))+R(158,100,22,6,M.concreto),
  suzana1628:()=>R(0,0,200,118,SEP.ceu)+D("M0 60 Q50 36 104 50 T200 42 V96 H0z",SEP.serra)+D("M0 84 Q60 74 200 82 V118 H0z",SEP.chao)+D("M0 100 Q40 92 78 102 T200 98 V112 Q120 106 78 114 T0 112z",RIO)
    +R(46,52,56,36,SEP.cal)+R(84,52,18,36,tom(SEP.cal,.88))+D("M38 54 L74 26 L110 54z",SEP.telha)+R(73,12,2.4,15,SEP.esc)+R(69,16,10.4,2.4,SEP.esc)+R(66,64,16,24,SEP.esc)+R(68,66,12,22,SEP.tr)+E(74,45,4.5,4.5,SEP.esc)
    +'<g transform="translate(120 44) rotate(5)">'+R(2,3,58,48,"rgba(74,63,60,.3)")+R(0,0,58,48,M.branco)+[8,14,20,26,32].map((y,k)=>R(7,y,[42,44,38,43,22][k],1.8,SEP.tr)).join("")+T("M32 40 q5 -6 8 0 t9 -2",SEP.esc,1.6)+'</g>',
  nome:()=>R(0,0,200,118,SEP.ceu)+D("M0 40 Q60 22 118 34 T200 28 V70 H0z",SEP.serra)+D("M0 46 Q100 36 200 44 V118 H0z",RIO)+[[14,62,40],[90,56,46],[146,74,40],[30,92,52],[104,106,60]].map(([x,y,w])=>T("M"+x+" "+y+" q"+w/4+" -4 "+w/2+" 0 t"+w/2+" 0",RIO2,2)).join("")
    +[[52,68,24,8],[128,62,20,7],[164,92,26,9],[84,94,28,9]].map(([x,y,a,b])=>E(x,y+3,a,b,SEP.tr)+E(x,y,a*.94,b*.8,SEP.chao)+E(x-a*.3,y-b*1.1,a*.42,b*1.3,SEP.telha)+E(x+a*.25,y-b,a*.36,b,tom(SEP.telha,.82))).join("")+pedra(16,80,10,6)+pedra(108,80,8,5)+pedra(190,66,9,6)+pedra(36,110,14,8),
  taperas1884:()=>R(0,0,200,118,SEP.ceu)+D("M0 44 Q60 20 120 34 T200 26 V80 H0z",SEP.serra)+D("M58 46 H150 L172 118 H34z",RIO)+[[66,50,8],[84,50,6],[104,50,9],[126,50,7],[142,52,5]].map(([x,y,w])=>R(x,y,w,26,M.branco)).join("")+[[52,84,50],[108,92,46],[70,106,60]].map(([x,y,w])=>T("M"+x+" "+y+" q"+w/4+" -5 "+w/2+" 0 t"+w/2+" 0",M.branco,2.6)).join("")
    +pedra(28,82,32,20)+pedra(178,86,30,22)+pedra(96,78,16,9)+pedra(54,58,13,8)+pedra(156,58,14,9)+pedra(8,108,24,14)+[[18,60],[30,61],[42,64],[168,63],[180,62],[96,67]].map(([x,y])=>E(x,y,3,4,SEP.esc)+D("M"+x+" "+(y+1)+" l7 5 l-7 -1z",SEP.esc)+E(x-.8,y+1.4,1.5,2,M.branco)).join("")
    +[[36,24,.9],[58,16,.7],[78,26,.8],[104,12,.9],[124,22,.7],[148,14,.8],[170,22,.9]].map(([x,y,k])=>taperinha(x,y,k)).join("")
});
/* Tempo 4: metade em sépia, metade em cor */
const metade = (a,b)=>'<svg x="0" y="0" width="100" height="118" viewBox="0 0 100 118">'+a+'</svg><svg x="100" y="0" width="100" height="118" viewBox="100 0 100 118">'+b+'</svg>'+R(98.8,0,2.4,118,M.branco);
const lampada = (x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+E(0,-34,26,27,M["fachada-amarela"])+R(-11,-14,22,10,M["fachada-amarela"])+E(-8,-42,8,9,M.creme)+T("M-8 -12 L-9 -32 L-3 -26 L0 -34 L3 -26 L9 -32 L8 -12",M["madeira-escura"],2.2)+R(-12,-5,24,7,M.cinza)+R(-12,2,24,4,M.chumbo)+R(-12,7,24,7,M.cinza)+R(-12,14,24,4,M.chumbo)+R(-7,18,14,5,M.grafite)+'</g>';
const barragemArte = R(0,0,200,118,M.ceu)+D("M0 40 Q60 18 120 30 T200 24 V80 H0z",M.serra)+D("M0 50 Q90 34 200 44 V118 H0z",M.mata)+R(0,46,200,34,M.concreto)+R(0,43,200,5,M["cinza-claro"])+[8,44,80,116,152,188].map(x=>R(x+10,49,24,8,M.chumbo)+R(x+10,57,24,24,M.branco)+R(x,40,9,42,M.cal)+R(x+6,40,3,42,sombra("cal"))).join("")+D("M0 80 H200 V118 H0z",M.rio)+[12,48,84,120,156].map(x=>E(x+10,81,13,3,M.branco)+T("M"+x+" 98 q8 -4 16 0 t16 0",luz("ceu"),2)).join("");
Object.assign(ARTES, {
  barragem:()=>barragemArte+lampada(158,72,1.05),
  visita1884:()=>metade(ARTES.taperas1884()+[10,17,24].map(q=>T("M"+(52-q)+" "+(100-q*.4)+" q-"+q*.4+" -"+q*.5+" 0 -"+q,M.branco,2.4)+T("M"+(52+q)+" "+(100-q*.4)+" q"+q*.4+" -"+q*.5+" 0 -"+q,M.branco,2.4)).join(""), barragemArte),
  lembranca1925:()=>metade(R(0,0,100,118,SEP.ceu)+D("M0 42 Q40 26 100 38 V70 H0z",SEP.serra)+D("M0 56 Q50 50 100 56 V118 H0z",M.rio)+pedra(20,74,26,14)+pedra(84,64,16,9)+pedra(78,108,24,12)+T("M22 66 L74 18",SEP.esc,3)+T("M74 18 Q82 50 68 84",SEP.esc,1.4)+D("M46 92 q12 -10 24 0 q-12 10 -24 0z M44 92 l-9 -6 v12z",SEP.cal)+E(63,90.5,1.6,1.6,SEP.esc)+T("M12 100 q8 -4 16 0 t16 0",M.branco,2),
    R(100,0,100,118,M["fachada-azul"])+R(100,92,100,26,M.madeira)+R(100,92,100,4,luz("madeira"))+R(112,60,50,34,M.trilha)+R(116,58,46,32,M.branco)+[65,71,77,83].map((y,k)=>R(121,y,[34,36,30,20][k],2,M.cinza)).join("")+lampada(178,66,.72))
});
/* Tempo 2: sépia; a terra é a única cor */
const TERRA = M.trilha, TERRA2 = tom(M.trilha,.8), papel2 = (x,y,g,n)=>'<g transform="translate('+x+' '+y+') rotate('+g+')">'+R(2,3,70,54,"rgba(74,63,60,.3)")+R(0,0,70,54,M.branco)+Array.from({length:n},(_,k)=>R(8,8+k*6.5,[54,50,55,46,52,28][k],1.8,SEP.tr)).join("")+E(57,44,5.5,5.5,SEP.telha)+'</g>';
const casinha = (x,y,w,h,c,j)=>R(x,y-h,w,h,c)+D("M"+(x-4)+" "+(y-h)+" L"+(x+5)+" "+(y-h-11)+" H"+(x+w-5)+" L"+(x+w+4)+" "+(y-h)+"z",SEP.telha)+R(x+w*.12,y-h*.62,w*.24,h*.62,SEP.esc)+R(x+w*.56,y-h*.66,w*.28,h*.34,j||SEP.esc);
const taipaSVG = (x,y,w,h,n)=>R(x,y-h,w,h,TERRA)+R(x+w*.8,y-h,w*.2,h,TERRA2)+Array.from({length:n},(_,k)=>R(x,y-h+k*h/n,w,1.6,TERRA2)).join("")+Array.from({length:n*4},(_,k)=>E(x+6+(k*37)%(w-14),y-h+5+(k*23)%(h-9),1.7,1.1,M.cal)).join("");
Object.assign(ARTES, {
  parede:()=>R(0,0,200,118,SEP.ceu)+D("M0 52 Q60 30 118 42 T200 34 V96 H0z",SEP.serra)+R(0,92,200,26,SEP.chao)+taipaSVG(52,96,96,60,5)+R(40,58,120,7,SEP.telha)+R(40,74,120,7,SEP.telha)+R(40,58,7,42,SEP.esc)+R(153,58,7,42,SEP.esc)+E(174,98,18,9,TERRA)+E(170,95,10,5,tom(TERRA,1.08)),
  vila1625:()=>R(0,0,200,118,SEP.ceu)+D("M0 56 Q50 32 104 46 T200 38 V94 H0z",SEP.serra)+R(0,88,200,30,SEP.chao)+R(20,52,38,40,SEP.cal)+D("M14 54 L39 32 L64 54z",SEP.telha)+R(38,18,2.4,16,SEP.esc)+R(34,22,10.4,2.4,SEP.esc)+R(33,70,12,22,SEP.esc)+casinha(72,92,30,20,SEP.cal)+casinha(8,108,30,16,tom(SEP.cal,.94))+casinha(56,110,34,17,SEP.cal)+papel2(116,34,5,6),
  placa1676:()=>R(0,0,200,118,tom(SEP.cal,.94))+R(0,96,200,22,SEP.chao)+R(0,94,200,3,SEP.serra)+R(36,18,132,66,"rgba(74,63,60,.3)")+R(32,14,132,66,SEP.esc)+R(37,19,122,56,SEP.ceu)+R(50,28,96,4,SEP.tr)+[0,1,2,3].map(k=>T("M50 "+(42+k*8)+" H146",SEP.serra,2.4).replace('fill="none"','fill="none" stroke-dasharray="7 6"')).join("")+[[40,22],[156,22],[40,72],[156,72]].map(([x,y])=>E(x,y,1.8,1.8,SEP.esc)).join("")+[[20,108],[48,112],[82,107],[116,112],[150,107],[180,112]].map(([x,y])=>E(x,y,5,2.6,TERRA)+E(x+5,y-3,1.4,1.2,TERRA)+E(x+7,y-1,1.2,1,TERRA)).join(""),
  mosteiro1643:()=>R(0,0,200,118,SEP.ceu)+[0,1,2,3].map(k=>R(10+k*48,0,40,72,tom(SEP.ceu,.96))).join("")+R(0,74,200,44,SEP.telha)+R(0,74,200,4,tom(SEP.telha,1.1))
    +D("M84 92 Q80 64 90 44 Q92 30 100 28 Q108 30 110 44 Q120 64 116 92z",TERRA)+D("M104 30 Q109 34 110 44 Q120 64 116 92 H102 Q110 60 104 30z",TERRA2)+E(100,33,6.5,8,tom(TERRA,1.14))+D("M91 34 Q92 20 100 20 Q108 20 109 34 Q106 26 100 26 Q94 26 91 34z",TERRA2)+T("M93 56 Q100 64 107 56 M92 72 Q98 82 96 90",TERRA2,1.8)+R(76,90,48,9,SEP.esc)
    +D("M28 96 L32 78 L46 72 L60 78 L62 96z",TERRA)+D("M46 72 L60 78 L62 96 L48 96z",TERRA2)+R(140,92,36,4,SEP.tr)+D("M176 90 l12 4 l-12 4z",SEP.cal)+R(138,102,30,3,SEP.tr)+E(171,103.5,5,2.6,SEP.cal),
  matriz1882:()=>R(0,0,200,118,SEP.ceu)+D("M0 60 Q50 38 104 50 T200 42 V96 H0z",SEP.serra)+R(0,96,200,22,SEP.chao)+taipaSVG(8,98,48,40,4)+D("M4 60 L32 40 L60 60z",SEP.telha)+R(26,76,12,22,SEP.esc)
    +R(84,48,64,50,SEP.cal)+D("M82 50 Q90 48 92 38 Q104 40 108 28 Q116 20 124 28 Q128 40 140 38 Q142 48 150 50z",SEP.cal)+R(82,48,68,3,SEP.serra)+R(148,26,24,72,tom(SEP.cal,.94))+D("M146 28 L160 8 L174 28z",SEP.telha)+R(159,1,2,9,SEP.esc)+R(156.5,3.5,7,2,SEP.esc)+E(160,40,6,6,SEP.tr)+[92,111,130].map(x=>R(x,58,9,14,SEP.tr)).join("")+R(109,78,14,20,SEP.esc)+R(155,54,9,13,SEP.tr)+R(155,78,9,13,SEP.tr)+T("M64 66 H76 M72 62 l5 4 l-5 4",SEP.esc,2.2),
  centro1982:()=>R(0,0,200,118,SEP.ceu)+D("M0 50 Q60 26 118 38 T200 30 V90 H0z",SEP.serra)+R(0,92,200,26,SEP.chao)+casinha(12,96,44,34,SEP.cal)+casinha(62,96,36,28,SEP.serra)+casinha(104,96,44,38,tom(SEP.cal,.94))+casinha(154,96,36,30,SEP.serra)+D("M100 40 L124 48 V66 Q122 84 100 94 Q78 84 76 66 V48z",SEP.esc)+D("M100 45 L119 51.5 V66 Q117 80 100 88.500 Q83 80 81 66 V51.500z",SEP.ceu)+T("M89 67 l8 8 l15 -17",SEP.esc,5)
});
/* Tempo 5: sépia, com o minério e a estrada em cor. O samba é de hoje, então vem todo em cor. Nenhum automóvel é desenhado */
const chapeuSVG = (x,y,k,c,f)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+E(0,0,22,6,c)+D("M-12 0 L-10 -15 Q0 -21 10 -15 L12 0z",c)+R(-12,-5,24,4.5,f)+'</g>';
const oculosSVG = (x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+D("M-17 -4 Q-17 -22 0 -22 Q17 -22 17 -4z",SEP.telha)+R(-19,-6,40,5,SEP.esc)+E(-8,-12,7,6,SEP.esc)+E(8,-12,7,6,SEP.esc)+E(-8,-12,4.6,3.8,SEP.cal)+E(8,-12,4.6,3.8,SEP.cal)+'</g>';
const pedraSVG = (x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+D("M-18 0 L-14 -13 L-2 -19 L13 -14 L18 0z",SEP.tr)+D("M-2 -19 L13 -14 L18 0 H4z",SEP.esc)+E(-7,-7,3,2.2,M.ouro)+E(2,-12,2.4,1.8,M.ouro)+E(9,-5,2.6,2,M.ouro)+'</g>';
Object.assign(ARTES, {
  rota:()=>R(0,0,200,118,M["fachada-creme"])+D("M0 78 Q50 58 100 72 T200 62 V118 H0z",M["folha-viva"])+T("M20 104 Q58 74 96 92 T180 66",M.trilha,7)+[[34,92,"fachada-rosa"],[98,91,"fachada-azul"],[168,71,"fachada-ocre"]].map(([x,y,c])=>D("M"+x+" "+y+" C"+(x-20)+" "+(y-24)+" "+(x-14)+" "+(y-44)+" "+x+" "+(y-44)+" C"+(x+14)+" "+(y-44)+" "+(x+20)+" "+(y-24)+" "+x+" "+y+"z",M[c])+E(x,y-28,6.500,6.500,M.branco)).join(""),
  praca:()=>R(0,0,200,118,SEP.ceu)+D("M0 56 Q50 30 108 44 T200 36 V96 H0z",SEP.serra)+R(0,92,200,26,SEP.chao)+casinha(8,96,40,28,SEP.cal)+casinha(150,96,42,30,SEP.cal)+R(74,80,52,16,SEP.cal)+[78,92,106,119].map(x=>R(x,44,3,37,SEP.esc)).join("")+R(76,66,48,3,SEP.esc)+D("M66 46 L100 22 L134 46z",M.palha)+R(99,12,2,11,SEP.esc)+chapeuSVG(48,110,.8,M.palha,SEP.esc),
  bonifacio1820:()=>R(0,0,200,118,SEP.ceu)+D("M0 50 Q46 24 110 40 T200 30 V82 H0z",SEP.serra)+casinha(118,64,26,16,SEP.cal)+casinha(150,62,30,19,SEP.cal)+casinha(92,64,20,13,tom(SEP.cal,.94))+R(0,72,200,46,SEP.chao)+D("M0 76 H200 V104 Q100 96 0 106z",tom(SEP.ceu,.92))+T("M12 88 h22 M60 95 h18 M150 90 h26",SEP.cal,2)
    +[36,66,96,126,156].map(x=>R(x,74,4,26,SEP.esc)).join("")+R(22,70,152,7,SEP.telha)+R(22,58,152,2.6,SEP.telha)+[24,54,84,114,144,170].map(x=>R(x,58,2.6,13,SEP.telha)).join("")+pedraSVG(44,114,1.1)+'<g transform="translate(92 110) rotate(-32)">'+R(-22,-2,44,4.4,SEP.telha)+D("M14 -11 H23 V11 H14z",SEP.esc)+'</g>',
  touristes1925:()=>R(0,0,200,118,SEP.ceu)+D("M0 54 Q60 28 116 42 T200 34 V80 H0z",SEP.serra)+R(0,66,200,52,SEP.chao)+D("M86 66 H104 L170 118 H30z",M.trilha)+T("M91 68 Q80 92 54 118 M99 68 Q112 92 146 118",tom(M.trilha,.78),4)+E(128,60,13,7,tom(SEP.ceu,1.03))+E(142,55,10,6,tom(SEP.ceu,1.03))+R(18,44,4,30,SEP.esc)+R(6,40,34,14,SEP.cal)+T("M12 47 h20 M28 43 l5 4 l-5 4",SEP.esc,2)+chapeuSVG(40,96,.9,M.palha,SEP.esc)+chapeuSVG(26,110,.9,M.palha,SEP.esc)+chapeuSVG(62,111,.9,M.palha,SEP.esc)+oculosSVG(158,110,1.35),
  samba2024:()=>R(0,0,200,118,M["fachada-creme"])+[0,1,2,3,4,5,6,7,8,9].map(k=>D("M"+(k*21-4)+" "+(8+[0,3,5,6,7,7,6,5,3,0][k])+" h18 l-9 15z",[M["fachada-rosa"],M["fachada-azul"],M.ouro,M["fachada-verde"]][k%4])).join("")+T("M-4 8 Q100 22 204 8",M["madeira-escura"],1.6)+R(0,100,200,18,M["fachada-ocre"])+E(104,103,56,5,sombra("fachada-ocre"))
    +D("M58 38 H124 V100 H58z",M.madeira)+E(58,69,14,31,sombra("madeira"))+E(124,69,14,31,M["madeira-escura"])+E(124,69,10.5,26,M.creme)+E(124,69,4,10,tom(M.creme,.9))+T("M60 40 L76 98 L92 40 L108 98 L122 44",M.creme,2.4)+R(58,37,66,4,M["madeira-escura"])+R(58,97,66,4,M["madeira-escura"])+'<g transform="translate(152 66) rotate(28)">'+R(-2.5,-4,5,40,M["madeira-escura"])+E(0,-9,10,10,M.palha)+'</g>'
});
const caixaDoChapeu = ()=>quadro(320,150,"Um chapéu de palha dentro de uma caixa", R(0,0,320,150,M.areia)+R(0,0,320,10,sombra("areia"))+R(0,0,10,150,sombra("areia"))+R(310,0,10,150,escuro("areia"))+'<g transform="translate(62 24) rotate(-4 98 52)">'+R(4,5,196,104,"rgba(74,63,60,.3)")+R(0,0,196,104,M.branco)+'</g>'+chapeuSVG(162,102,3,M.palha,M["madeira-escura"]));
const ART = id=>ARTES[id] ? '<svg viewBox="0 0 200 118" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+ARTES[id]()+'</svg>' : '';
const quadro = (w,h,rot,html)=>'<div class="zoom" style="max-width:'+w+'px;margin:10px auto 0"><svg viewBox="0 0 '+w+' '+h+'" width="100%" role="img" aria-label="'+rot+'" style="display:block">'+html+'</svg></div>';
const papelDaChave = ()=>quadro(320,150,"Uma chave antiga desenhada num papel, dentro de uma caixa", R(0,0,320,150,M.areia)+R(0,0,320,10,sombra("areia"))+R(0,0,10,150,sombra("areia"))+R(310,0,10,150,escuro("areia"))
  +'<g transform="translate(62 24) rotate(-4 98 52)">'+R(4,5,196,104,"rgba(74,63,60,.3)")+R(0,0,196,104,M.branco)+D("M176 0 L196 20 H176z",sombra("cal"))+'<g transform="translate(18 20) scale(1.6)">'+chave(SEP.tr,SEP.esc)+'</g></g>');
const pena = '<path d="M20 86 Q44 60 78 42 Q128 14 176 12 Q160 44 118 62 Q74 82 34 82z" fill="'+M.fuligem+'"/><path d="M34 80 Q96 58 176 12 Q160 44 118 62 Q74 82 34 82z" fill="'+M.grafite+'"/>'+T("M8 94 Q70 66 168 16",M.chumbo,2.6)+[[70,48,62,60],[104,30,96,46],[132,22,126,33]].map(([a,b,c,d])=>T("M"+a+" "+b+" L"+c+" "+d,M.chumbo,1.6)).join("");
const caixaDaPena = ()=>quadro(320,150,"Uma pena escura dentro de uma caixa", R(0,0,320,150,M.areia)+R(0,0,320,10,sombra("areia"))+R(0,0,10,150,sombra("areia"))+R(310,0,10,150,escuro("areia"))
  +'<g transform="translate(62 24) rotate(-4 98 52)">'+R(4,5,196,104,"rgba(74,63,60,.3)")+R(0,0,196,104,M.branco)+pena+'</g>');
const caixaDaLampada = ()=>quadro(320,150,"Uma lâmpada antiga dentro de uma caixa", R(0,0,320,150,M.areia)+R(0,0,320,10,sombra("areia"))+R(0,0,10,150,sombra("areia"))+R(310,0,10,150,escuro("areia"))
  +'<g transform="translate(62 24) rotate(-4 98 52)">'+R(4,5,196,104,"rgba(74,63,60,.3)")+R(0,0,196,104,M.branco)+'</g>'+lampada(160,92,1.25));
const torraoSVG = (x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+D("M3 26 L7 13 L15 8 L26 9 L33 18 L31 28 L20 31 L8 30z",M.trilha)+D("M7 13 L15 8 L26 9 L20 16 L9 17z",tom(M.trilha,1.12))+D("M26 9 L33 18 L31 28 L20 31 L20 16z",tom(M.trilha,.8))+R(5,21,14,1.6,tom(M.trilha,.86))+R(21,22,10,1.6,tom(M.trilha,.68))+E(12,25,1.6,1.1,M.cal)+E(15,13,1.4,1,M.cal)+E(26,17,1.3,1,M.cal)+'</g>';
const caixaDoTorrao = ()=>quadro(320,150,"Um torrão de terra dentro de uma caixa", R(0,0,320,150,M.areia)+R(0,0,320,10,sombra("areia"))+R(0,0,10,150,sombra("areia"))+R(310,0,10,150,escuro("areia"))
  +'<g transform="translate(62 24) rotate(-4 98 52)">'+R(4,5,196,104,"rgba(74,63,60,.3)")+R(0,0,196,104,M.branco)+'</g>'+torraoSVG(108,18,2.9));
const placaDaVila = ()=>quadro(320,120,"Placa do jogo: Fundada por Suzana Dias. Vila desde 1625.", R(0,0,320,120,M["folha-viva"])+R(0,104,320,16,M.concreto)+R(74,84,8,26,M.grafite)+R(238,84,8,26,M.grafite)+R(30,16,260,70,M["madeira-escura"])+R(35,21,250,60,M["fachada-creme"])
  +["Fundada por Suzana Dias.","Vila desde 1625."].map((l,k)=>'<text x="160" y="'+(47+k*23)+'" text-anchor="middle" font-family="Bricolage Grotesque, Arial" font-weight="800" font-size="18" fill="'+M.fuligem+'">'+l+'</text>').join(""));
/* dois papéis, um sentido do nome em cada */
const doisSentidos = ()=>quadro(320,112,"Dois papéis: lugar de muitas ilhas, e rio ruim de navegar", R(0,0,320,112,M.areia)+[[14,14,-2,"lugar de","muitas ilhas"],[168,14,2,"rio ruim","de navegar"]].map(([x,y,g,a,b])=>'<g transform="translate('+x+' '+y+') rotate('+g+' 69 42)">'+R(3,4,138,84,"rgba(74,63,60,.3)")+R(0,0,138,84,M.branco)+[a,b].map((t,k)=>'<text x="69" y="'+(38+k*24)+'" text-anchor="middle" font-family="Bricolage Grotesque, Arial" font-weight="800" font-size="19" fill="'+M.fuligem+'">'+t+'</text>').join("")+'</g>').join(""));
const placaDaCasa = ()=>quadro(320,120,"Placa do jogo, na parede da casa: O Anhanguera morou aqui.", R(0,0,320,120,M.cal)+R(0,108,320,12,M.rocha)+R(34,24,252,64,"rgba(74,63,60,.3)")+R(30,18,252,64,M["madeira-escura"])+R(35,23,242,54,M["fachada-creme"])
  +'<text x="156" y="56" text-anchor="middle" font-family="Bricolage Grotesque, Arial" font-weight="800" font-size="16.5" fill="'+M.fuligem+'">O Anhanguera morou aqui.</text>'+[38,274].map(x=>E(x,50,2.4,2.4,M.fuligem)).join(""));
const chaveNoMuro = ()=>quadro(320,130,"A chave pendurada num prego, no muro branco", R(0,0,320,130,M.cal)+R(0,0,320,16,M.telha)+R(0,16,320,4,escuro("telha"))+[30,110,220,280].map((x,k)=>E(x,50+k*17,20,3,tom(M.cal,.95))).join("")+E(107,64,4,4,M.grafite)+'<g transform="translate(74 32) scale(1.75)">'+chave(M.rocha,M["madeira-escura"])+'</g>');

/* ===== conteúdo: álbum em cinco tempos, com 18 espaços =====
   Por enquanto dá para ganhar as quinze figurinhas que não estão em pesquisa. As outras ficam em "falta", e as presas, em pesquisa. ===== */
const CAPS = { 1:{ t:"A cachoeira", abre:"Suba ao Morro do Major para abrir este capítulo." }, 2:{ t:"A vila", abre:"Vá à Rua do Meio para abrir este capítulo." }, 3:{ t:"A liberdade", abre:"Descubra de quem era a casa do Largo para abrir este capítulo." }, 4:{ t:"A luz", abre:"Descubra para onde foi a cachoeira para abrir este capítulo." }, 5:{ t:"O caminho e a festa", abre:"Vá à Praça 14 de Novembro para abrir este capítulo." } };
const presa = (id,cap,t)=>({ id, cap, ano:"", t, ti:t, grau:"documento", presa:true });
const CARDS = [
  { id:"suzana1628", cap:1, ano:"1628", grau:"documento", t:"Testamento de Suzana", ti:"Testamento de Suzana",
    f:"Suzana Dias doou terras para a capela de Santa Ana e pediu para ser enterrada lá. Tinha indígenas escravizados.", v:"Uma escritura, de 1624, e um testamento, de 1628.", n2:"Não diz em que ano a cidade começou.",
    diz:"Em 1º de agosto de 1624, Suzana Dias doou terras para a capela de Santa Ana. Na escritura, ela diz que o filho André era o fundador. No testamento, de 1628, pediu para ser enterrada na capela. Suzana também tinha indígenas escravizados: o papel os chama de “forros”, que quer dizer livres, mas eles foram repartidos entre os filhos. Estudos contam que a mãe dela era indígena.",
    doc:"Escritura de 01/08/1624, copiada no Livro do Tombo da Paróquia de Parnaíba, folha 109, e em Camargo, Notas para a historia de Parnahyba, 1935. Testamento de 1628 e inventário de 1634, em Inventários e Testamentos, v. 33, 1946, p. 11 a 21. A conferir: falta ler os originais.",
    nao:"Não diz quem levantou a primeira igreja nem em que ano a cidade começou. Em 1825, um vigário escreveu que foram ela e o filho.",
    src:"Transcrição da escritura: https://www.geni.com/people/Susana-Dias/6000000009997498140. Inventários e Testamentos, v. 33: https://archive.org/details/inventarios-e-testamentos-vol-01-a-31. Polyanthéa do Tricentenário de Parnahyba, 1925, p. 135. Metcalf, 1992, capítulo 1: https://publishing.cdlib.org/ucpressebooks/view?chunk.id=d0e553&doc.view=print&docId=ft3s2005k7",
    q:{ q:"O que Suzana Dias pediu no testamento?", o:["Ser enterrada na capela","Virar nome de rua","Mudar a vila de lugar"], c:0, w:{ 1:"A rua ganhou o nome dela muito depois.", 2:"O testamento fala da capela, não de mudança." } } },
  { id:"nome", cap:1, ano:"sem data", grau:"documento", t:"O nome Parnaíba", ti:"O nome Parnaíba",
    f:"O nome é indígena. Já foi lido como “lugar de muitas ilhas” e como “rio ruim de navegar”.", v:"Um livro de 1925, que reúne o que os estudiosos escreveram sobre o nome.", n2:"Traz opiniões diferentes. Não prova qual leitura é a certa.",
    diz:"O nome é indígena e já foi lido de dois jeitos: “lugar de muitas ilhas” e “rio ruim de navegar”. O livro liga as duas leituras a uma cachoeira do Tietê, cheia de ilhas.",
    doc:"Polyanthéa do Tricentenário de Parnahyba, 1925, p. 49 e 127. O livro cita João Mendes de Almeida e Theodoro Sampaio.",
    nao:"Traz opiniões diferentes. Não prova qual leitura é a certa.",
    src:"Polyanthéa do Tricentenário de Parnahyba, 1925, p. 49 e 127.",
    q:{ q:"O que as duas leituras descrevem?", o:["Uma cachoeira","Uma igreja","Uma ponte"], c:0, w:{ 1:"As leituras falam de rio e de ilhas, não de igreja.", 2:"As leituras falam de rio e de ilhas, não de ponte." } } },
  { id:"taperas1884", cap:1, ano:"1884", grau:"moradores", t:"Os taperás", ti:"Os taperás",
    f:"Milhares de taperás pousavam nas pedras perto da cachoeira. Saíam ao amanhecer e voltavam à tarde.", v:"Uma lembrança publicada num livro de 1925. O autor visitou a cachoeira em 1884.", n2:"Não diz qual espécie era nem quando elas foram embora.",
    diz:"João da Matta visitou a cachoeira em novembro de 1884. Ele conta que milhares de taperás pousavam nos blocos de pedra, saíam em bando ao nascer do sol e voltavam à tarde.",
    doc:"“Recordações de Parnahyba”, de João da Matta, na Polyanthéa do Tricentenário de Parnahyba, 1925, p. 60 e 61.",
    nao:"Não diz qual espécie era nem quando elas foram embora.",
    src:"Polyanthéa do Tricentenário de Parnahyba, 1925, p. 60 e 61.",
    q:{ q:"O que os taperás faziam à tarde?", o:["Voltavam para as pedras","Pescavam no rio","Iam para a igreja"], c:0, w:{ 1:"O autor não conta que eles pescavam.", 2:"Eles pousavam nas pedras, perto da água." } } },
  { id:"vila1625", cap:2, ano:"1625", grau:"documento", t:"Vira vila", ti:"Vira vila",
    f:"Em 14 de novembro, Parnaíba virou vila. A Câmara de São Paulo reclamou, e a reclamação ficou escrita.", v:"Uma ata da Câmara de São Paulo, de 1625.", n2:"Não diz quando chegaram os primeiros moradores.",
    diz:"Em 14 de novembro de 1625, Parnaíba virou vila. A Câmara de São Paulo protestou, e o protesto ficou escrito. Os livros mais antigos de Parnaíba se perderam.",
    doc:"Atas da Câmara de São Paulo, v. 3, p. 203 e 204, copiadas na Polyanthéa do Tricentenário de Parnahyba, 1925. A conferir: falta ler o original.",
    nao:"Não diz quando chegaram os primeiros moradores.",
    src:"Polyanthéa do Tricentenário de Parnahyba, 1925, que copia a ata.",
    q:{ q:"Como sabemos que Parnaíba virou vila?", o:["São Paulo reclamou por escrito","Há uma foto da época","Está numa placa"], c:0, w:{ 1:"Em 1625 ainda não existia fotografia.", 2:"Placa sozinha não prova. A ata foi escrita na época." } } },
  { id:"placa1676", cap:2, ano:"1676", grau:"documento", t:"Sem nome na placa", ti:"Sem nome na placa",
    f:"Uma estimativa contou 180 casas livres e 3.000 indígenas escravizados. Eles faziam a maior parte do trabalho.", v:"Uma estimativa de 1676, publicada num estudo.", n2:"Não diz o nome deles. E estimativa não é contagem exata.",
    diz:"Em 1676, Juan de Mongelos estimou que Parnaíba tinha 180 casas livres e 3.000 indígenas escravizados. Muitos foram trazidos à força. André Fernandes, filho de Suzana Dias, atacou missões guaranis.",
    doc:"Estimativa de Juan de Mongelos, de 1676, em Bandeirantes no Paraguai, 1949, p. 112. A conferir: falta ler o original.",
    nao:"Não diz o nome deles. E estimativa não é contagem exata.",
    src:"Metcalf, 1992, p. 46, 47 e 70, tabela 1: https://publishing.cdlib.org/ucpressebooks/view?docId=ft3s2005k7&doc.view=print",
    q:{ q:"Quem fazia a maior parte do trabalho?", o:["Indígenas escravizados","Os vereadores","Os padres"], c:0, w:{ 1:"Os vereadores cuidavam das leis da vila.", 2:"Os padres cuidavam da igreja." } } },
  { id:"mosteiro1643", cap:2, ano:"1643", grau:"documento", t:"O mosteiro e o barro", ti:"O mosteiro e o barro",
    f:"Frei Agostinho morou no mosteiro e fazia santos de barro. Artesãos guaranis entalharam os altares.", v:"Um estudo de 2018 sobre a arte de frei Agostinho.", n2:"Não diz o nome dos artesãos guaranis.",
    diz:"O mosteiro de São Bento começou em 1643. Frei Agostinho de Jesus morou nele por cerca de oito anos e fez imagens de barro. Artesãos guaranis, vindos do Guairá, entalharam os altares.",
    doc:"Rafael Schunk, “Frei Agostinho de Jesus”, Revista BBM, n.º 1, 2018, p. 32 a 58. A data também está na Polyanthéa, de 1925. O prédio não existe mais, e o lugar exato não está provado.",
    nao:"Não diz o nome dos artesãos guaranis.",
    src:"Schunk, 2018: https://revistas.usp.br/revistabbm/article/view/174134",
    q:{ q:"De que eram os santos de frei Agostinho?", o:["Barro","Ouro","Vidro"], c:0, w:{ 1:"Algumas imagens têm pintura dourada, mas são de barro.", 2:"Ele moldava com as mãos. Vidro não se molda assim." } } },
  { id:"matriz1882", cap:2, ano:"1882", grau:"documento", t:"A Matriz de hoje", ti:"A Matriz de hoje",
    f:"A Matriz de hoje tem planta de 1882. A antiga, de terra socada, foi levantada por trabalhadores indígenas.", v:"Uma planta de 1882, citada num livro de 1925, e um estudo sobre a vila.", n2:"Não diz o nome de quem levantou a igreja antiga.",
    diz:"A planta da Matriz de hoje traz a data de 1882. A igreja antiga era de taipa de pilão, que é terra socada. Trabalhadores indígenas começaram a levantá-la nos anos 1640.",
    doc:"Polyanthéa do Tricentenário de Parnahyba, 1925, p. 135 e 136, que cita a planta.",
    nao:"Não diz o nome de quem levantou a igreja antiga.",
    src:"Polyanthéa, 1925, p. 135 e 136. Metcalf, 1992, capítulo 2: https://publishing.cdlib.org/ucpressebooks/view?docId=ft3s2005k7&doc.view=print",
    q:{ q:"De que era feita a Matriz antiga?", o:["Terra socada","Cimento","Vidro"], c:0, w:{ 1:"O cimento de hoje ainda não era usado.", 2:"Vidro não segura uma parede de igreja." } } },
  { id:"centro1982", cap:2, ano:"1982", grau:"documento", t:"Centro protegido", ti:"Centro protegido",
    f:"O Estado passou a proteger 209 construções do Centro Histórico.", v:"Uma resolução do Estado, de 1982, e o estudo feito para ela.", n2:"Não diz que todas têm a mesma idade.",
    diz:"Em 13 de maio de 1982, o Estado passou a proteger 209 construções do Centro Histórico. A maior parte é mais nova que a vila: 73 são de 1880 a 1910.",
    doc:"Condephaat, Resolução 49, de 13/05/1982, Processo 21946/82. Diário Oficial de 28/05/1982.",
    nao:"Não diz que todas têm a mesma idade.",
    src:"Processo 21946/82: https://www.ipatrimonio.org/wp-content/uploads/2018/06/COND_021946_1982.pdf",
    q:{ q:"O que aconteceu com o Centro em 1982?", o:["Passou a ser protegido","Foi construído","Mudou de lugar"], c:0, w:{ 1:"As casas já existiam. Muitas são bem mais antigas.", 2:"As casas continuam no mesmo lugar." } } },
  { id:"casa1860", cap:3, ano:"1860", grau:"documento", t:"A casa do Largo", ti:"A casa do Largo",
    f:"Um testamento deixou a casa do Largo para uso de cinco pessoas que o dono escravizava.", v:"Um testamento, de 1860.", n2:"Não prova que o Anhanguera morou nela.",
    diz:"Num testamento, Francisco de Paula Barros deixou a casa do Largo para uso de cinco pessoas que ele escravizava, até o fim da vida delas. Depois, a casa ficaria para Santa Ana, a padroeira. Uma das pessoas era Valério de Paula Barros, criança em 1860, que morreu em 1927.",
    doc:"Testamento n.º 685, de 1860, 3.º Ofício da Família e Sucessões, São Paulo. Foram os moradores que contaram do testamento. Depois, ele foi achado. A conferir: falta ler o original.",
    nao:"Não prova que o Anhanguera morou nela. Também não diz quem levantou as paredes.",
    src:"Temporalidades (UFMG), v. 9, n. 2, 2017: https://periodicos.ufmg.br/index.php/temporalidades/article/download/5837/pdf/19202. O testamento foi achado por Maria Regina da Cunha Rodrigues em 1959 (Revista de História, n.º 48). Sobre o relato dos moradores e a busca de 1959: Benedito, Unifesp, 2015: https://repositorio.unifesp.br/items/3fb8b184-c708-4e64-8520-4dcadc9bf1ea.",
    q:{ q:"Para quem o testamento de 1860 deixou a casa?", o:["Cinco pessoas escravizadas","O Anhanguera","A Prefeitura"], c:0, w:{ 1:"Não há documento de que o Anhanguera morou nela.", 2:"O testamento não fala em Prefeitura." } } },
  { id:"ata1888", cap:3, ano:"1888", grau:"documento", t:"A ata da liberdade", ti:"A ata da liberdade",
    f:"Os vereadores registraram a lei que acabou com a escravidão e uma festa no dia 27.", v:"Uma ata da Câmara de Parnaíba, de 1888.", n2:"Não diz como ficou a vida das pessoas libertadas.",
    diz:"Em 21 de maio de 1888, a Câmara de Parnaíba registrou em ata a lei que acabou com a escravidão e uma festa no dia 27.",
    doc:"Ata da Câmara de Parnaíba, de 21/05/1888, documento 101, p. 412 a 418.",
    nao:"Não diz como ficou a vida das pessoas libertadas.",
    src:"Mota, C., USP, 2007, documento 101, p. 412 a 418.",
    q:{ q:"O que a ata de 1888 registra?", o:["O fim da escravidão","A fundação da vila","A chegada do trem"], c:0, w:{ 1:"A ata é de 1888. A vila é bem mais antiga.", 2:"A ata não fala em trem." } } },
  { id:"samba2024", cap:3, ano:"2024", grau:"documento", t:"Samba de bumbo", ti:"Samba de bumbo",
    f:"O Samba de Bumbo Paulista virou Patrimônio Cultural do Brasil. Grupos de Santana aparecem no estudo.", v:"Uma decisão do Iphan, de 2024.", n2:"Não diz o nome de quem começou o samba.",
    diz:"Em 9 de maio de 2024, o Iphan reconheceu o Samba de Bumbo Paulista. Segundo o estudo, ele nasceu entre pessoas negras, nas fazendas de café do século 19. O estudo cita grupos de Santana de Parnaíba.",
    doc:"Iphan, notícia de 09/05/2024, e Parecer Técnico n.º 5/2023/CORER/CGIR/DPI.",
    nao:"Não diz o nome de quem começou o samba.",
    src:"Iphan: https://www.gov.br/iphan/pt-br/assuntos/noticias/samba-de-bumbo-paulista-e-reconhecido-como-patrimonio-cultural-do-brasil",
    q:{ q:"O que o samba de bumbo virou em 2024?", o:["Patrimônio do Brasil","Uma novela","Uma rua"], c:0, w:{ 1:"A decisão é do Iphan, que cuida do patrimônio.", 2:"A decisão fala de música e dança, não de rua." } } },
  presa("cururuquara",3,"A festa do Cururuquara"),
  presa("usina1901",4,"A usina"), 
  { id:"lembranca1925", cap:4, ano:"1925", grau:"moradores", t:"A lembrança da cachoeira", ti:"A lembrança da cachoeira",
    f:"Um autor contou que os pescadores ficaram tristes com a notícia da obra. Para ele, a cidade foi sacrificada.", v:"Um texto assinado, num livro de 1925. É a opinião de quem escreveu.", n2:"Não mostra o que a empresa pensava.",
    diz:"Antonio C. Amaral escreveu que os pescadores comentavam com tristeza o fim das corredeiras. Ele conta que a obra trouxe trabalho por um tempo e que a energia foi para São Paulo. Na opinião dele, Parnaíba foi sacrificada.",
    doc:"“O Sacrificio”, de Antonio C. Amaral, na Polyanthéa do Tricentenário de Parnahyba, 1925, p. 68 a 72.",
    nao:"Não mostra o que a empresa pensava.",
    src:"Polyanthéa do Tricentenário de Parnahyba, 1925, p. 68 a 72.",
    q:{ q:"Quem ficou triste com a notícia da obra?", o:["Os pescadores","Os engenheiros","Os vereadores"], c:0, w:{ 1:"Os engenheiros vieram fazer a obra.", 2:"Os vereadores deram a licença para a obra." } } },
  { id:"visita1884", cap:4, ano:"1884", grau:"moradores", t:"A cachoeira de visitar", ti:"A cachoeira de visitar",
    f:"O barulho da cachoeira se ouvia a quilômetros. Em 1884, um visitante e dois professores foram até lá.", v:"Uma lembrança publicada num livro de 1925. Quem escreveu esteve lá.", n2:"Não diz quantas pessoas visitavam a cachoeira.",
    diz:"João da Matta foi à cachoeira em novembro de 1884, com os professores Joaquim Antonio Procopio e João Rodrigues de Jesus. Ele conta que o estrondo das águas chamava a atenção dos visitantes a alguns quilômetros.",
    doc:"“Recordações de Parnahyba”, de João da Matta, na Polyanthéa do Tricentenário de Parnahyba, 1925, p. 60 e 61.",
    nao:"Não diz quantas pessoas visitavam a cachoeira.",
    src:"Polyanthéa do Tricentenário de Parnahyba, 1925, p. 60 e 61.",
    q:{ q:"O que chamava a atenção de longe?", o:["O barulho da água","As luzes da cidade","O sino da igreja"], c:0, w:{ 1:"O autor fala do som da água, não de luzes.", 2:"O som que ele conta vinha do rio, não da igreja." } } },
  { id:"bonifacio1820", cap:5, ano:"1820", grau:"documento", t:"José Bonifácio passa", ti:"José Bonifácio passa",
    f:"José Bonifácio veio procurar minérios e dormiu na vila. O relato da viagem diz que o povo era “bom e virtuoso”.", v:"Um relato da viagem de 1820, copiado num livro de 1925.", n2:"Não diz em que casa ele dormiu.",
    diz:"Em 1820, José Bonifácio e o irmão, Martim Francisco, procuravam minérios. Passaram o rio por uma ponte de madeira e dormiram na vila. O relato diz que ela era pequena, com um povo “bom e virtuoso”.",
    doc:"“Viagem Mineralógica na Província de São Paulo”, de 1820, copiada na Polyanthéa do Tricentenário de Parnahyba, 1925, p. 154 a 158. A conferir: falta ler o original.",
    nao:"Não diz em que casa ele dormiu.",
    src:"Polyanthéa do Tricentenário de Parnahyba, 1925, p. 156 e 158.",
    q:{ q:"O que José Bonifácio veio procurar?", o:["Minérios","Uma praia","Um trem"], c:0, w:{ 1:"Parnaíba fica longe do mar.", 2:"Em 1820 ainda não havia trem no Brasil." } } },
  presa("gritonoite",5,"Grito da Noite"),
  { id:"touristes1925", cap:5, ano:"1925", grau:"documento", t:"Os “touristes” de automóvel", ti:"Os “touristes”",
    f:"Uma carta conta que o automóvel era dos “touristes” e dos ricos. Romeiros passavam aos milhares.", v:"Uma carta publicada no livro dos 300 anos, de 1925.", n2:"Não diz quantos turistas vinham.",
    diz:"Pedro Carlos da Pureza Procopio escreveu que o automóvel ainda era “o carro dos touristes e dos abastados”. Ele conta também que dezenas de milhares de romeiros passavam por Parnaíba a caminho de Pirapora.",
    doc:"Carta de Pedro Carlos da P. Procopio, na Polyanthéa do Tricentenário de Parnahyba, 1925, p. 31 a 35.",
    nao:"Não diz quantos turistas vinham.",
    src:"Polyanthéa do Tricentenário de Parnahyba, 1925, p. 34.",
    q:{ q:"Quem andava de automóvel em 1925?", o:["Turistas e gente rica","Todo mundo","Só os romeiros"], c:0, w:{ 1:"A carta diz que o automóvel ainda era caro.", 2:"A carta fala dos romeiros à parte, aos milhares." } } }
];
const tr = d=>T(d,"currentColor",2.3);
/* ===== perguntas de antes e depois; a nova só aparece no fim ===== */
const QUIZ = [
  { q:"O que deu nome a Parnaíba?", o:["Uma cachoeira do rio","Uma igreja","Uma ponte"], c:0 },
  { q:"De que são as paredes mais antigas do Centro?", o:["Terra socada","Cimento","Pedra"], c:0 },
  { q:"Para quem o testamento de 1860 deixou a casa do Largo?", o:["Cinco pessoas escravizadas","O Anhanguera","A Prefeitura"], c:0 },
  { q:"O que aconteceu com a cachoeira?", o:["Virou represa","Secou","Mudou de lugar"], c:0 },
  { q:"Antes de fotografar uma casa com moradores, o que fazer?", o:["Pedir licença","Nada","Fotografar de longe"], c:0 }
];
const QUIZ_T = { q:"Uma placa diz que alguém famoso morou numa casa. O que você procura para saber se é verdade?", o:["Um documento da época","Outra placa igual","Alguém que já ouviu falar"], c:0,
  exp:"Outra placa pode repetir o mesmo erro. Um documento da época ajuda a saber." };
/* ===== final: O que você mostraria a quem chega? Uma parada de cada lado; as escolhas são do aluno, sem certa nem errada ===== */
const FEITAS = ()=>ORDEM.filter(m=>!falta1(m)).length;
const ROTA = {
  aberta:()=>FEITAS()>1,
  intro:"O que você mostraria a quem chega? Escolha uma figurinha de história, uma de cultura e uma de turismo. Depois monte a rota e apresente.",
  convite:"Você já pode ser Guia Mirim. O que você mostraria a quem chega? O convite também fica no quadro.",
  lados:[{ k:"h", n:"História" }, { k:"c", n:"Cultura" }, { k:"t", n:"Turismo" }],
  lado:{ suzana1628:"h", vila1625:"h", placa1676:"h", casa1860:"h", ata1888:"h", bonifacio1820:"h", nome:"c", mosteiro1643:"c", matriz1882:"c", samba2024:"c", lembranca1925:"c", taperas1884:"t", centro1982:"c", visita1884:"t", touristes1925:"t" },
  lugar:{ suzana1628:"mirante", nome:"mirante", taperas1884:"mirante", placa1676:"meio", mosteiro1643:"meio", centro1982:"meio", vila1625:"largo", matriz1882:"largo", casa1860:"largo", ata1888:"largo", lembranca1925:"barragem", visita1884:"barragem", bonifacio1820:"praca", samba2024:"praca", touristes1925:"praca" },
  lugares:{ mirante:"Morro do Major", meio:"Rua do Meio", largo:"Largo da Matriz", barragem:"Barragem", praca:"Praça 14 de Novembro" },
  /* onde a visita para, em cada lugar */
  onde:{ mirante:["mirante",1030], meio:["meio",1912], largo:["largo",1611], barragem:["barragem",1100], praca:["praca",1720] },
  /* cada lado tem as suas perguntas, e cada figurinha, as suas respostas: tudo sai do texto da própria figurinha ou do lugar. Nenhuma é errada */
  perg:{ h:["O que aconteceu?","Quem faz parte desta história?","Com que cuidado contar?"], c:["O que vale a pena notar?","Quem criou ou mantém isto?","Como mostrar respeito?"], t:["O que atrai a visita?","Quem recebe quem chega?","Que cuidado o lugar pede?"] },
  ops:{
    suzana1628:[["Suzana doou terras para a capela","Ela pediu para ser enterrada na capela","Indígenas foram repartidos entre os filhos dela"],["Suzana Dias","André, o filho dela","Os indígenas escravizados"],["Contar também de quem foi escravizado","Dizer que falta ler os originais","Não inventar o ano em que a cidade começou"]],
    vila1625:[["Parnaíba virou vila","A Câmara de São Paulo reclamou","Os livros mais antigos se perderam"],["Os moradores da vila","A Câmara de São Paulo","Quem copiou a ata num livro"],["Mostrar de onde vem a data","Dizer que falta ler a ata original","Não inventar quem chegou primeiro"]],
    placa1676:[["Indígenas escravizados faziam a maior parte do trabalho","Muita gente foi trazida à força","Uma estimativa contou 3.000 indígenas escravizados"],["Os indígenas escravizados","André Fernandes, que atacou missões","Juan de Mongelos, que fez a estimativa"],["Falar deles com respeito","Dizer que estimativa não é contagem exata","Lembrar que faltam os nomes deles"]],
    casa1860:[["A casa ficou para uso de cinco pessoas","O dono escravizava quem recebeu a casa","O testamento foi achado em 1959"],["Valério, que era criança","As cinco pessoas escravizadas","Os moradores que contaram do testamento"],["Perguntar “como a gente sabe disso?”","Não afirmar que o Anhanguera morou aqui","Pedir licença para fotografar"]],
    ata1888:[["A Câmara registrou o fim da escravidão","Os vereadores registraram uma festa","A notícia da lei ficou escrita numa ata"],["As pessoas libertadas","Os vereadores","Quem guardou a ata"],["Falar das pessoas, não só da lei","Dizer que a ata não conta como elas viveram depois","Mostrar a data do documento"]],
    bonifacio1820:[["Dois irmãos vieram procurar minérios","Eles passaram o rio por uma ponte de madeira","Eles dormiram na vila"],["José Bonifácio","Martim Francisco, o irmão dele","Os moradores da vila"],["Dizer que não se sabe em que casa eles dormiram","Contar que o relato é da viagem deles","Dizer que falta ler o original"]],
    nome:[["O nome é indígena","“Lugar de muitas ilhas”","“Rio ruim de navegar”"],["Os povos indígenas","Quem estudou o nome","Quem fala o nome hoje"],["Contar as duas leituras","Não dizer que só uma é certa","Lembrar que o nome é indígena"]],
    mosteiro1643:[["Os santos de barro","Os altares entalhados","A estátua de frei Agostinho"],["Frei Agostinho","Os artesãos guaranis","Quem estuda essa arte"],["Lembrar os artesãos guaranis","Dizer que o mosteiro não existe mais","Não subir na estátua"]],
    matriz1882:[["A igreja de hoje, com planta de 1882","A igreja antiga era de terra socada","O Largo em volta da Matriz"],["Os trabalhadores indígenas da igreja antiga","Quem frequenta a igreja","Quem cuida da Matriz"],["Falar baixo perto da igreja","Pedir licença para fotografar","Lembrar quem levantou a igreja antiga"]],
    samba2024:[["O som do bumbo","A música e a dança","O título de Patrimônio Cultural do Brasil"],["As pessoas negras que criaram o samba","Os grupos de Santana","Quem toca e dança hoje"],["Ouvir quem faz o samba","Perguntar antes de gravar","Contar onde o samba nasceu"]],
    lembranca1925:[["A lembrança das corredeiras","A tristeza dos pescadores","Um texto publicado em 1925"],["Os pescadores","Antonio C. Amaral, que escreveu","Quem trabalhou na obra"],["Dizer que é a opinião de quem escreveu","Contar também o trabalho que a obra trouxe","Olhar a barragem só de fora"]],
    taperas1884:[["A vista do rio","A história dos taperás","O lugar onde ficava a cachoeira"],["Quem guia","Quem cuida do morro","Quem conta a história"],["Levar o lixo de volta","Ficar no caminho","Fazer pouco barulho"]],
    centro1982:[["209 construções protegidas","Casas de várias épocas","Paredes de terra"],["Quem levantou as casas","Quem mora nas casas","Quem conserva as casas"],["Não riscar a parede","Não se apoiar na parede","Pedir licença a quem mora"]],
    visita1884:[["O rio represado","A história da cachoeira","A barragem vista de fora"],["Quem guia, do lado de fora","Quem conta como era antes","Quem estuda o rio"],["Olhar de fora","Não passar da cerca","Não entrar na água"]],
    touristes1925:[["O coreto","As casas coloridas","Histórias de quem vinha de automóvel"],["Quem cozinha","Quem faz arte","Quem cuida da praça"],["Cumprimentar","Perguntar antes de mexer","Cuidar das flores"]] },
  fala:[["alegre","Meu bando saía de manhã e voltava à tarde. Agora sei por quê: aqui tinha pousada."]],
  cert:"Em cada parada, a rota mostrou o que há para contar, quem faz parte e que cuidado ter."
};
/* BNCC: só os códigos. A redação oficial de cada habilidade está no site do MEC (basenacionalcomum.mec.gov.br) */
const BNCC = ["EF03HI02","EF03HI04","EF06HI01","EF06HI02","EF06GE06","EF06GE11","EF08HI19"];
const CARD_BNCC = {
  suzana1628:["EF03HI02","EF06HI02"], vila1625:["EF06HI01","EF06HI02"], placa1676:["EF06HI02","EF08HI19"], casa1860:["EF06HI02","EF08HI19"], ata1888:["EF06HI02","EF08HI19"], bonifacio1820:["EF06HI01","EF06HI02"],
  nome:["EF03HI02"], mosteiro1643:["EF03HI04"], matriz1882:["EF03HI04"], samba2024:["EF03HI04","EF08HI19"], lembranca1925:["EF06HI02","EF06GE06","EF06GE11"],
  taperas1884:["EF06GE11"], centro1982:["EF03HI04"], visita1884:["EF06GE11"], touristes1925:["EF06HI01"] };
const FICHA = {
  missoes:"",
  aula:[["35 min","Duas missões, à escolha da turma, e a rota do final. As perguntas do fim já vêm depois da rota."],["10 min","Conversa com as perguntas abaixo."]],
  guia:"Abre depois de duas missões. O aluno guia um visitante pela cidade: escolhe três paradas, uma de história, uma de cultura e uma de turismo, leva a visita até lá e diz, em cada uma, o que há para contar, quem faz parte e que cuidado ter. Apresenta no modo projetor. No fim, certificado com apelido e turma, e as perguntas. Com só duas missões, algumas perguntas tratam de assunto ainda não visto.",
  perguntas:["O que a placa da casa não prova?","Quem ficou fora da placa da vila?","Quem ganhou e quem perdeu com a barragem?","O que é documento e o que é lembrança?","Quem ganha quando a visita é bem recebida?","O que é preciso para trabalhar como guia de turismo?"],
  avisos:"<b>Antes de ir,</b> confirme horários e condições com a Secretaria de Cultura e Turismo: (11) 4622-8700. A barragem se vê só de fora. Há casas com moradores: peça licença.",
  exemplo:'"Nossa rota é 1860, 1882 e 1884. Em 1860, um testamento deixou a casa do Largo para uso de cinco pessoas escravizadas. Em 1882 foi feita a planta da Matriz de hoje. Em 1884, visitantes iam ver a cachoeira, que virou represa."'
};
const FIM = {
  visita:"Vá com a escola ou com a família. Antes de ir, confirme horários e condições com a Secretaria de Cultura e Turismo: <span style=\"white-space:nowrap\">(11) 4622-8700</span>. A barragem se vê só de fora. Há casas com moradores: peça licença.",
  /* cada fonte: [nome, detalhe] */
  fontes:[
    { t:"Livros e estudos", i:"livro", f:[["Polyanthéa do Tricentenário de Parnahyba","1925"],["Alida Metcalf","1992"],["Schunk","Revista BBM, 2018"],["Revista Temporalidades","UFMG, v. 9, n. 2, 2017"],["Mota, C.","USP, 2007"]] },
    { t:"Leis e decretos", i:"lei", f:[["Processo de tombamento 21946/82",""],["Lei federal 8.623/1993","Profissão de guia de turismo"],["Decreto 946/1993","Profissão de guia de turismo"],["Portaria MTur 37/2021","Profissão de guia de turismo"]] },
    { t:"Órgãos públicos", i:"casa", f:[["Prefeitura de Santana de Parnaíba","Página da Secretaria de Cultura e Turismo"],["Iphan","Samba de Bumbo Paulista, 2024"],["IBGE","Malha municipal"],["Ministério do Turismo","Serviço Cadastrar Guia de Turismo (gov.br)"]] },
    { t:"No lugar e na rede", i:"mapa", f:[["Plataforma CircuitoBR","Locais da cidade"]] } ], arquivo:true,
  links:[["https://circuitobr.com.br/sp/santana-de-parnaiba","Vitrine de Santana de Parnaíba","Atrativos, eventos e roteiros da cidade"],
    ["https://cidades.circuito.tur.br/sp/santana-de-parnaiba","Observatório público de Santana de Parnaíba","Indicadores do turismo, com fonte e data"]]
};
const ALB_ICO = { 1:tr("M4 4h6v6h5M10 10v8M15 10v8M6 4v14M3 21q3 -2 6 0t6 0t6 0"), 2:tr("M12 2v4M10 4h4M4 21V12l8-6 8 6v9zM10 21v-5h4v5"), 3:tr("M10 12a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0H21M17 12v4M21 12v3"), 4:tr("M9 17h6M10 21h4M9 17c0-3-3-4-3-8a6 6 0 0 1 12 0c0 4-3 5-3 8"), 5:tr("M2 5q10 6 20 0M5 6.5v8l2.5-3 2.5 3V8M14 8v6.5l2.5-3 2.5 3v-8") };
/* segredos: um por tempo, e os cinco já estão na cidade */
const SEC_CAP = { revoada:1, espia:2, chave:3, cachoeira:4, banda:5 };
const SECRET_INFO = { revoada:["","A revoada","À tarde, o bando voltava para as pedras. Um visitante contou isso num livro de 1925."], espia:["","Quem espia?","De dentro se vê a rua. Da rua, quase não se vê dentro."], chave:["","A chave","Um testamento de 1860 deixou a casa para uso de cinco pessoas. Esta chave é inventada, para lembrar delas."], cachoeira:["","O barulho da cachoeira","Quem vinha visitar ouvia a cachoeira a quilômetros."], banda:["","A banda","A luz acendeu e a música começou."] };
const SEC_DICA = { revoada:"Lá no alto, espere a tarde chegar.", espia:"Tem janela que olha de volta.", chave:"Quem recebeu a casa precisava abrir a porta.", cachoeira:"O rio ainda lembra. Fique em silêncio.", banda:"Coreto vazio não fica vazio para sempre." };
/* achados da estante: os seis já estão na cidade */
const ITEMS = {
  regiao:{ n:"Mapa da região", ti:"Mapa da região", f:"Santana de Parnaíba faz parte do CIOESTE, com 14 municípios, e do Roteiro dos Bandeirantes, com 9.", t:"Santana de Parnaíba integra o CIOESTE, consórcio de 14 municípios, e a região turística Roteiro dos Bandeirantes, com 9 municípios.", where:"Base de pesquisa", src:"Páginas do CIOESTE e da IGR Roteiro dos Bandeirantes na plataforma CircuitoBR, consultadas em 11/10/2026 e 21/12/2026.", b:"Santana tem vizinhos que trabalham juntos pelo turismo." },
  pena:{ n:"Pena de taperá", ti:"Pena de taperá", f:"Os taperás saíam ao amanhecer e voltavam à tarde.", t:"Os taperás saíam ao amanhecer e voltavam à tarde. Esta pena é um objeto do jogo.", where:"Beiral na Praça 14 de Novembro", src:"Polyanthéa, 1925, p. 60 e 61.", b:"Achei! Vou guardar na estante.", g:"objeto", imagem:"Desenho do jogo. Não é peça de museu." }, barro:{ n:"Pedaço de barro moldado", ti:"Pedaço de barro moldado", f:"Frei Agostinho fazia santos de barro.", t:"Frei Agostinho fazia santos de barro. Este pedaço é um objeto do jogo.", b:"Achei! Vou guardar na estante.", where:"Jardim do Largo de São Bento", g:"objeto", src:"Schunk, 2018, Revista BBM, n.º 1.", imagem:"Desenho do jogo. Não é peça de museu." },
  torrao:{ n:"Torrão de taipa", ti:"Torrão de taipa", f:"Terra úmida socada entre tábuas vira parede. Chama-se taipa.", t:"Terra úmida socada entre tábuas vira parede. Chama-se taipa. Este torrão é um objeto do jogo.", b:"Achei! Vou guardar na estante.", where:"Pé de muro no Centro", g:"objeto", src:"Metcalf, 1992, p. 87, descreve a taipa de pilão.", imagem:"Desenho do jogo. Não é peça de museu." },
  entrada:{ n:"Entrada de cinema", ti:"Entrada de cinema", f:"O livro de 1925 já traz uma foto do Cine Teatro.", t:"O livro de 1925 já traz uma foto do Cine Teatro. Esta entrada é um objeto do jogo.", where:"Calçada do Cine Teatro", src:"Polyanthéa, 1925, p. 28.", b:"Achei! Vou guardar na estante.", g:"objeto", imagem:"Desenho do jogo. Não é peça de museu." }, livro:{ n:"Livro dos 300 anos", ti:"Livro dos 300 anos", f:"Em 1925, um livro festejou os 300 anos da vila.", t:"Em 1925, um livro festejou os 300 anos da vila. Muito do que o jogo conta saiu dele. Este exemplar é um objeto do jogo.", where:"Banco do CEMIC", src:"Polyanthéa do Tricentenário de Parnahyba, 1925.", b:"Achei! Vou guardar na estante.", g:"objeto", imagem:"Desenho do jogo. Não é peça de museu." }, binoculo:{ n:"Binóculo", ti:"Binóculo", f:"Do alto do morro dá para ver o rio, o Centro e a barragem.", t:"Do alto do morro dá para ver o rio, o Centro e a barragem. Uma paisagem também conta história. Este binóculo é um objeto do jogo.", b:"Achei! Vou guardar na estante.", where:"Mirante do Morro do Major", g:"objeto", src:"Vista descrita na ficha do Morro do Major, na plataforma CircuitoBR, consultada em 22/12/2026.", imagem:"Desenho do jogo. Não é peça de museu." }
};
const ESTANTE_ITENS = ["pena","barro","torrao","entrada","livro","binoculo"], PAPEIS = ["regiao"], ITEM_MAPA = "regiao", PRATELEIRAS = [["pena","barro","torrao"],["entrada","livro","binoculo"]];
const svg36 = h=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">'+h+'</svg>';
const ICO_CIDADE = {
  regiao:svg36(D("M3 8 L13 5 V29 L3 32z",M.creme)+D("M13 5 L23 8 V32 L13 29z",sombra("creme"))+D("M23 8 L33 5 V29 L23 32z",M.creme)+D("M6 13 L13 10 L20 14 L18 22 L9 24z",M["folha-viva"])+D("M20 14 L30 11 L30 21 L18 22z",M.ouro)+T("M6 13 L13 10 L20 14 L30 11 V21 L18 22 L9 24z M20 14 L18 22",M["mata-escura"],1.3)),
  pena:svg36('<g transform="rotate(32 18 18)">'+D("M18 3 Q27 11 23 25 L18 31 L13 25 Q9 11 18 3z",M.fuligem)+D("M18 3 Q27 11 23 25 L18 31z",M.grafite)+T("M18 7 V35",M["cinza-claro"],1.4)+T("M18 14 l5 -3 M18 19 l5.500 -3 M18 24 l5 -3 M18 14 l-5 -3 M18 19 l-5.500 -3 M18 24 l-5 -3",M.chumbo,1)+'</g>'),
  entrada:svg36('<g transform="rotate(-14 18 18)">'+D("M3 10 H33 V15.500 A2.800 2.800 0 0 0 33 21 V26 H3 V21 A2.800 2.800 0 0 0 3 15.500z",M["fachada-ocre"])+R(3,10,30,2,sombra("fachada-ocre"))+R(24,12,1.4,12,M.creme)+D("M10 13.500 L18 18 L10 22.500z",M.creme)+R(27,14,3,8,M.creme)+'</g>'),
  livro:svg36(D("M5 7 L25 4 V29 L5 32z",M["fachada-rosa"])+D("M25 4 L31 7 V31 L25 29z",M.creme)+D("M5 32 L25 29 L31 31 L11 34z",sombra("creme"))+D("M5 7 L9 6.400 V31.400 L5 32z",escuro("fachada-rosa"))+'<text x="17" y="21" text-anchor="middle" font-family="Bricolage Grotesque, Arial" font-weight="800" font-size="9" fill="'+M.branco+'">300</text>'),
  banda:svg36(D("M4 13 L18 3 L32 13z",M["fachada-amarela"])+D("M18 3 L32 13 H18z",sombra("fachada-amarela"))+[6,14,21,28].map(x=>R(x,13,2,13,M["esquadria-azul"])).join("")+R(5,26,26,6,M.cal)+E(18,17,3,3,M.ouro)+T("M13 24 v-5 l5 -1.500 v5",M.fuligem,1.4)+E(11.800,24,1.8,1.3,M.fuligem)+E(16.800,22.500,1.8,1.3,M.fuligem)),
  torrao:svg36(torraoSVG(0,0,1)),
  barro:svg36(D("M11 32 Q8 20 13 12 Q14 4 19 4 Q25 5 25 12 Q29 20 25 32z",M.telha)+D("M20 4 Q25 5 25 12 Q29 20 25 32 H19 Q24 18 20 4z",sombra("telha"))+T("M14 17 Q18 22 24 17 M14 24 Q19 28 25 23",escuro("telha"),1.6)+D("M9 33 L12 29 L16 33 L20 29 L25 33 V34 H9z",escuro("telha"))),
  espia:svg36(R(4,3,28,30,M["esquadria-azul"])+R(7,6,22,24,M.fuligem)+E(13.5,17,3.6,4.4,M.branco)+E(22.5,17,3.6,4.4,M.branco)+E(14,17.500,1.7,2,M.fuligem)+E(22,17.500,1.7,2,M.fuligem)+[-12,-4,4,12].map(q=>T("M"+Math.max(7,7+q)+" "+(6+Math.max(0,-q))+" L"+Math.min(29,31+q)+" "+Math.min(30,30-Math.max(0,q)+0)+"",M["esquadria-azul"],1.5)).join("")),
  binoculo:svg36(R(14,10,8,8,M.grafite)+D("M5 8 h9 l2 20 h-13z",M.chumbo)+D("M22 8 h9 l2 20 h-13z",M.chumbo)+D("M10 8 h4 l2 20 h-5z",M.grafite)+D("M27 8 h4 l2 20 h-5z",M.grafite)+R(5,5,9,5,M.grafite)+R(22,5,9,5,M.grafite)+E(9.5,29,6.5,3,M.fuligem)+E(26.5,29,6.5,3,M.fuligem)+E(9.5,29,4,1.6,M.ceu)+E(26.5,29,4,1.6,M.ceu)),
  cachoeira:svg36(R(4,5,28,6,M.madeira)+R(8,11,20,13,M.rio)+[9,14,19,24].map(x=>R(x,11,3,14,M.branco)).join("")+E(18,27,15,5,M.rio)+E(6,26,5,4,M.tronco)+E(30,26,5,4,M.tronco)+T("M10 31 q4 -2 8 0 t8 0",M.branco,1.8)),
  revoada:svg36(E(18,31,13,5,M.tronco)+E(15,29.5,9,3,M.madeira)+[[10,9,.8],[25,7,.75],[18,16,.9],[28,19,.7],[8,21,.7]].map(([x,y,k])=>taperinha(x,y,k,M.fuligem)).join("")),
  chave:svg36('<g transform="translate(1 13) rotate(-35 17 7) scale(.34)">'+chave(M.rocha,M["madeira-escura"])+'</g>')
};
const STAMPS = [{ t:"Casa do Largo", f:"Um testamento de 1860 deixou a casa para uso de cinco pessoas que o dono escravizava.", src:"Testamento de 1860. A referência completa está no Arquivo." },
  { t:"Morro do Major", f:"Do alto se vê o rio, o Centro e a barragem. Antes da barragem havia uma cachoeira.", src:"Polyanthéa, 1925. A referência completa está no Arquivo." },
  { t:"Barragem", f:"A cachoeira virou represa. São Paulo ganhou energia, e Parnaíba perdeu a cachoeira.", src:"Polyanthéa, 1925. A referência completa está no Arquivo." },
  { t:"Centro Histórico", f:"O Estado protege 209 construções do Centro. Nem todas têm a mesma idade.", src:"Resolução de 1982. A referência completa está no Arquivo." },
  { t:"Praça", f:"Há mais de 200 anos passa gente por aqui. Quem recebe também faz a cidade.", src:"Relato de 1820. A referência completa está no Arquivo." }];
/* contorno do município: malha do IBGE */
const CONTORNO = { vw:340, vh:203, rotulo:"Contorno de Santana de Parnaíba com os pinos do Centro Histórico e da barragem", bairros:{}, pins:{ centro:[171.5,97.4,"Centro Histórico: Largo da Matriz e Morro do Major"], barragem:[180.9,113.5,"Barragem Edgard de Souza"] },
  path:"M328 134.2 L327.1 130.9 L321.2 124.4 L320.7 120.9 L320.9 117.2 L320.5 114.6 L316.9 108.8 L316 103.3 L316.3 100.7 L315.7 99.1 L315.7 95 L312.9 92.7 L313.1 87.2 L311.5 84.4 L308.2 82.4 L307.6 79.6 L305.9 76.7 L302.3 75.6 L299.8 73 L298.3 70.4 L297.4 66.1 L293 67.2 L291.5 68.5 L289.1 69 L287.9 74.3 L287.9 76.7 L286 77.6 L283.2 75.9 L282.2 73.3 L280.4 71.1 L277.6 71.1 L275.4 69 L274.3 66.9 L273 66.7 L272 64.4 L266.5 64.7 L264.2 64.3 L257.7 65 L253.3 61.4 L249.4 60.8 L244.7 61.9 L242.9 60.5 L241.3 57.6 L236.1 55.4 L237.8 53.7 L237.9 50.6 L235.5 49.7 L236.6 47 L236.3 45.4 L237.1 42.6 L238.7 41.2 L235.4 38.3 L234.5 34.9 L232.1 35.5 L230.5 32.6 L227.3 31.9 L225.2 30.7 L223.6 29 L222.1 29.9 L219.3 27.7 L216.2 27.5 L215.2 26.8 L213.4 28.1 L214.1 30.1 L212.6 31.6 L212.9 32.9 L207.4 31.5 L202 33.6 L198.6 32.8 L196.4 33.3 L193.6 33 L192.8 31.5 L189.6 30.9 L187.7 29.6 L187.6 27.5 L184.1 26.2 L182.4 27.5 L179.3 23.9 L178.8 22.6 L175.9 22.7 L175.3 20.6 L178.1 18.7 L176.4 14.5 L172.8 18.2 L170 19.4 L165.6 18.8 L163.3 17.5 L157.6 18.5 L156.8 15.5 L154.1 15.2 L151.2 12.1 L147.6 12 L146.6 13.6 L147.6 15.5 L146.4 17.7 L142.4 17.4 L141.4 18.2 L140.2 21.4 L138.8 20.3 L135.9 21.3 L132.6 20.9 L128.8 22.9 L126.7 27.4 L125.4 29 L123 28.8 L121.1 30 L122.2 31.7 L126.7 32.8 L131.5 32 L135.4 34.4 L136.2 36.2 L134.8 37.8 L129.6 40 L128 41.6 L126.8 44.7 L127 46.7 L122.8 49.7 L121.2 48.6 L117 49.5 L115.8 48.9 L111.9 49.7 L110.1 49.3 L107.8 51.5 L105.7 61.2 L103.3 63.5 L101.9 68.8 L100.7 70.6 L95 72.1 L90.3 76.2 L88.7 76.7 L82.2 81.2 L79.7 82.1 L75.3 82.4 L74.2 78.6 L71.4 78.6 L69 76.7 L67.2 76.5 L64.5 78.3 L61.6 79.1 L59.4 78.5 L53 79.1 L50.5 79.9 L48.6 81.2 L45.4 81.2 L40.4 80.5 L37.6 81.1 L30.5 80.7 L28 83.3 L23.5 84 L18.3 85.7 L12 85.3 L14.1 87.5 L17.7 88.5 L19.9 93.1 L22.9 95.3 L24.8 94.9 L26.4 93.3 L30.5 93.1 L33.8 95.8 L35 97.8 L36.8 97.9 L39.6 100 L41 99.5 L47.7 101 L45.6 103.6 L47.7 106.4 L46 108.7 L46.1 112.3 L43.7 113.6 L43.3 117.5 L44.6 118.3 L47 121.3 L46.4 127 L44.8 132 L39.3 138.3 L39 139.7 L40.6 142.4 L43.4 145.4 L43.7 147 L39.8 150.6 L38.1 153.7 L39.3 156.4 L42 156.1 L44.2 157.7 L44.8 159.8 L46.8 164 L48.6 165.7 L50.1 171.1 L53.4 174.9 L56.5 177.6 L57.7 180.2 L57.8 182.6 L60.8 187.1 L66.8 189.1 L72.9 188.9 L74.6 190.3 L76.7 190.5 L79.1 187.4 L79.1 185.5 L81.3 184 L84.5 184.3 L88.7 185.9 L94.7 182.3 L97.5 182.9 L99.5 181 L102.2 180.4 L105.5 181.3 L106.9 180.8 L109.3 176.9 L108.1 174.4 L110.6 169.6 L113.5 168 L118.8 166.2 L121 163.5 L119.9 161.1 L121 158.6 L123.1 158.6 L124.2 155.3 L130.8 157.3 L132.4 156.9 L135.6 158.8 L136.3 160.9 L139.5 158.5 L142.3 158.9 L143.8 160.2 L146.4 161.1 L148.2 160.1 L151.2 159.8 L153.3 160.1 L154.7 161.8 L156.8 161.2 L161.3 162.5 L163.2 162.4 L168.9 160.1 L171.3 161.2 L175.3 161.9 L176 164.4 L178.4 166.2 L183.6 166 L186.1 165.1 L188.9 165.1 L191.3 166.3 L194.5 166.6 L196.5 165.9 L197.2 163.7 L200.2 158.6 L199.7 157 L204.4 155.6 L210.2 155.7 L209.8 151.1 L210.6 148.6 L210.6 142.1 L213.4 141.2 L214.6 139.6 L218.9 139.2 L220.9 138.4 L222.9 136.4 L223.8 140.5 L222.9 144.5 L223.3 147.4 L225 149.9 L226.9 149.5 L235.5 146 L237.9 147 L238.1 148.3 L240.1 148.9 L241.7 151.4 L244.6 151.5 L246.3 154 L251.9 154.5 L254.9 155.4 L258.3 155.4 L261.7 153.5 L263.5 151.1 L267 153.8 L270.3 152.7 L272.8 154.1 L275.4 154.5 L276.6 153.4 L279.1 154 L281.4 156.4 L282.8 156.3 L285.6 153.8 L289.2 153.1 L292.2 153.2 L293.2 152.2 L297.2 151.2 L298.6 152.1 L300.6 150.5 L302.4 153.1 L306.2 153.8 L308.2 155.4 L308.5 157.9 L312 156.1 L314.1 157.7 L317.5 156.4 L319.2 152.8 L318.9 150.6 L319.7 147.9 L319.3 146.7 L319.9 143.8 L321.5 141.5 L325.1 140 L327.5 135.8 Z" };
/* o Largo e o Morro ficam a menos de 400 metros um do outro: no mapa do município, o pino é um só */
const MURAL = [{ k:"mirante", t:"Onde ficava a pousada?", art:"mirante", pin:"centro", d:"Morro do Major" }, { k:"parede", t:"De que é feita esta parede?", art:"parede", pin:"centro", d:"Rua do Meio" }, { k:"largo", t:"De quem era esta casa?", art:"casa1860", pin:"centro", d:"Casa do Largo" }, { k:"barragem", t:"Para onde foi a cachoeira?", art:"barragem", pin:"barragem", d:"Barragem Edgard de Souza", cond:"Abre depois do Morro do Major", livre:()=>livre("barragem") }, { k:"praca", t:"Quem chega, quem recebe", art:"praca", pin:"centro", d:"Praça 14 de Novembro", cond:"Abre depois de duas missões", livre:()=>livre("praca") }, { k:"guia", t:"O que você mostraria a quem chega?", art:"rota", pin:"", d:"Monte e apresente a sua rota", cond:"Abre depois de duas missões" }];
const PINS = [{ id:"base", n:"Base de pesquisa", place:"base", lb:"Base" }, { id:"largo", n:"Largo da Matriz", place:"largo", lb:"Largo da Matriz", m:"largo", steps:[0,1,2,3,4], extras:["torrao","livro"] }, { id:"meio", n:"Rua do Meio", place:"meio", lb:"Rua do Meio", m:"parede", steps:[0,1,2], extras:["barro"] }, { id:"mirante", n:"Morro do Major", place:"mirante", lb:"Morro do Major", m:"mirante", steps:[0,1,2], extras:["binoculo"] }, { id:"barragem", n:"Barragem Edgard de Souza", place:"barragem", lb:"Barragem", m:"barragem", steps:[0,1,2] }, { id:"praca", n:"Praça 14 de Novembro", place:"praca", lb:"Praça 14 de Novembro", m:"praca", steps:[0,1,2], extras:["pena"] }, { id:"baixo", n:"Rua de Baixo", place:"baixo", lb:"Rua de Baixo", m:"praca", steps:[], extras:["entrada"] }];

/* ===== missão: De quem era esta casa? =====
   0 achar a base · 1 a caixa da arquivista · 2 a placa · 3 as três caixas e a ata de 1888 · 4 a descoberta de 1860, o cuidado e o carimbo ===== */
const PASSOS = ["Entre na base, na casa do CEMIC","Fale com a arquivista","Leia a placa da casa do Largo","Separe as frases em três caixas","Descubra quem recebeu a casa"].map(g=>({ g }));
const PERGUNTA = "Descubra: de quem era a casa do Largo?";
const etapa = ()=>jogo.S.steps.largo;
/* a arquivista entrega até três caixas por vez, e o aluno escolhe a ordem. S.foco guarda a missão que ele abriu por último */
const PASSOS_M = ["Ache o rio, o Centro e a barragem","Ache o lugar que deu o nome","Descubra o que havia no rio"].map(g=>({ g }));
const PASSOS_B = ["Compare o antes e o agora","Separe ganhos e perdas","Responda: valeu a pena?"].map(g=>({ g }));
const PASSOS_P = ["Levante um pedaço de parede","","Conte quem ficou fora da placa"].map(g=>({ g }));
Object.defineProperty(PASSOS_P[1],"g",{ get:()=>{ const n = corFalta().length; return n>2 ? "Descubra a idade das casas pelas cores" : n ? "Ache "+(n>1 ? "mais duas casas" : "mais uma casa")+" com cores diferentes" : "Fale com o Taperá sobre as cores"; } });
const PASSOS_C = ["Descubra quem chegou primeiro","Receba três visitantes","Veja quem ganhou com a visita"].map(g=>({ g }));
const CAIXAS = {
  praca:{ n:"chapéu", de:"do", passos:PASSOS_C, papel:()=>caixaDoChapeu(), diz:"Nesta caixa há um chapéu de romeiro.", pergunta:"Descubra: quem chega e quem recebe?", fim:"Você descobriu. A resposta está na figurinha de 1925." },
  parede:{ n:"torrão", de:"do", passos:PASSOS_P, papel:()=>caixaDoTorrao(), diz:"Nesta caixa há um torrão de terra.", pergunta:"Descubra: de que é feita esta parede?", fim:"Você descobriu. A resposta está na figurinha de 1882." },
  mirante:{ n:"pena", passos:PASSOS_M, papel:()=>caixaDaPena(), diz:"Nesta caixa há uma pena escura.", pergunta:"Descubra: onde ficava a pousada?", fim:"Você descobriu. A resposta está na figurinha de 1884." },
  largo:{ n:"chave", passos:PASSOS, papel:()=>papelDaChave(), diz:"Nesta caixa há uma chave desenhada num papel.", pergunta:PERGUNTA, fim:"Você descobriu. A resposta está na figurinha de 1860." },
  barragem:{ n:"lâmpada", passos:PASSOS_B, papel:()=>caixaDaLampada(), diz:"Nesta caixa há uma lâmpada antiga.", pergunta:"Descubra: para onde foi a cachoeira?", fim:"Você descobriu. A cachoeira virou represa." } };
const ORDEM = ["mirante","parede","largo","barragem","praca"], daCaixa = m=>(CAIXAS[m].de||"da")+" "+CAIXAS[m].n;
const etapaM = ()=>jogo.S.steps.mirante||0, passoDe = m=>jogo.S.steps[m]||0, falta1 = m=>passoDe(m)<CAIXAS[m].passos.length;
/* a barragem só abre depois do mirante, porque responde à pergunta que ele deixa */
/* e a praça, depois de duas missões quaisquer */
const livre = m=>m==="barragem" ? !falta1("mirante") : m!=="praca" || passoDe("praca")>0 || ORDEM.filter(k=>k!=="praca" && !falta1(k)).length>1;
const conheceu = ()=>etapa()>=2 || !!jogo.S.foco || ORDEM.some(m=>m!=="largo" && passoDe(m)>0);
function emCurso(){
  const f = jogo.S.foco; if(f && falta1(f) && (f!=="largo" || etapa()>=2)) return f;
  return etapa()>=2 && falta1("largo") ? "largo" : ["mirante","parede","barragem","praca"].find(m=>passoDe(m)>0 && falta1(m)) || null;
}
function comeca(m){ jogo.S.foco = m; if(m==="largo" && etapa()<2) jogo.S.steps.largo = 2; jogo.save(); jogo.setGoal(); }
const botao = (t,fim)=>{ document.getElementById("nx").onclick = ()=>{ jogo.close(); fim && fim(); }; }, CONT = t=>'<div class="row"><button class="btn" id="nx" data-focus>'+t+'</button></div>';
function passo(cena, i){ ({ largo:[entrar, caixaDaArquivista, lerPlaca, separar, descobrir], mirante:[acharNaVista, sentidos, cachoeira], parede:[levantarParede, idadeDaCasa, foraDaPlaca], barragem:[antesEAgora, ganhouPerdeu, valeuAPena], praca:[ordemDosViajantes, receber, quemGanhou] })[cena][i](); }
const gente = (skin,shirt,hair,hairStyle,o)=>Object.assign({ pack:false, skin:M["pele-"+skin], shirt:M[shirt], hair:M[hair], hairStyle }, o);
const VISITAS = [
  { rot:"Uma família: duas pessoas adultas e uma criança", gs:[[70,gente(5,"roupa-laranja","carvao","coque")],[130,gente(4,"roupa-azul","castanho-escuro","curto",{ acc:"bone", hat:M.grafite })],[182,gente(5,"roupa-turquesa","carvao","crespo",{ kid:true })]], q:"Uma família com fome pergunta: “Onde comer?”", o:["Num lugar de quem é daqui","Numa rede igual à de toda cidade","Em lugar nenhum"],
    w:{ 1:"Essa comida tem em todo lugar. Mostre o que é daqui.", 2:"A família está com fome. Dá para ajudar." }, ok:"Quem é daqui cozinha, e a família conhece a comida da cidade." },
  { rot:"Uma pessoa em cadeira de rodas", gs:[[126,gente(3,"roupa-roxa","castanho","coque",{ mob:"cadeira", acc:"oculos" })]], q:"Uma pessoa em cadeira de rodas pergunta: “Como chego ao Largo?”", o:["Ajudo a achar um caminho sem ladeira","Mando pela ladeira","Digo que não dá"],
    w:{ 1:"Na ladeira ela pode ficar presa ou se machucar.", 2:"A cidade também é dela. Procure o caminho com ela." }, ok:"Pergunte também se ela quer ajuda. Ela sabe do que precisa." },
  { rot:"Três pessoas com câmera no peito", cam:true, gs:[[66,gente(6,"roupa-turquesa","carvao","crespo")],[126,gente(2,"roupa-laranja","ruivo","curto")],[186,gente(4,"mata","carvao","coque")]], q:"Um grupo com câmera pergunta: “Pode fotografar a casa?”", o:["Peçam a quem mora","Podem entrar","Fotografem pela janela"],
    w:{ 1:"A casa é de alguém. Ninguém entra sem convite.", 2:"Pela janela aparece a vida de quem mora ali." }, ok:"Tem gente morando na casa. Primeiro se pede licença." } ];
const RECEBE = [
  { n:"Quem cozinha", f:"Eu cozinho.", a:gente(5,"branco","carvao","coque",{ acc:"bone", hat:M.branco }) },
  { n:"Quem faz", f:"Eu faço arte com as mãos.", a:gente(3,"roupa-laranja","cinza-claro","curto",{ acc:"oculos" }) },
  { n:"Quem guia", f:"Eu conto a história da cidade.", a:gente(6,"roupa-turquesa","carvao","crespo") },
  { n:"Quem cuida", f:"Eu cuido da praça.", a:gente(4,"mata","castanho-escuro","coque",{ acc:"chapeu", hat:M.palha }) } ];
/* ===== o palco de Santana: a atividade acontece no lugar =====
   CENA_G são as pessoas que entram só durante a atividade; as do passado não aparecem */
const balaoT = (t,bt,ao)=>({ quem:"Taperá", t, x:()=>jogo.cabecaMasc()[0], y:()=>jogo.cabecaMasc()[1], w:86, alto:96, bt, ao });
const balaoP = (x,t,bt,ao)=>({ t, x, y:-98, w:62, alto:120, bt, ao });
const perto = (d,alto,o)=>Object.assign({ x0:L.x-d, x1:L.x+d, alto:alto||320 }, o);
const { palcoNovo, palcoFecha, olhares, anima, suave, fundido } = jogo;
let CENA_G = [];
/* uma fala com botão; tocar na cena também segue */
function fala(foco, t, bt, ao, x, mais){ palcoNovo(Object.assign({ foco, baloes:[x==null ? balaoT(t,bt,ao) : balaoP(x,t,bt,ao)], toca:ao }, mais)); }
const opcoes = (os,c)=>'<div class="pal-ops '+(c||"pal-duo")+'">'+os.map((o,i)=>'<button type="button" class="pal-o" data-k="'+i+'">'+o+'</button>').join("")+'</div>';
const liga = (f,fn)=>f.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>fn(+b.dataset.k));
/* gente que entra: some, aparece ou anda junto com o aluno */
const visita = (x,l)=>l.map((a,i)=>({ x:x+i*46, a }));
function desenhaGente(){ CENA_G.forEach(p=>jogo.drawPerson(p.x,30-(p.y||0),p.a,2.3,0)); }

/* --- base: a arquivista entrega a caixa; os palpites vêm logo depois --- */
const OB = h=>'<svg viewBox="0 0 64 64" aria-hidden="true">'+h+'</svg>';
const OBJ_MESA = {
  mirante:{ n:"Pena", certo:["mirante"], dica:"Pássaro gosta de lugar alto.", svg:OB('<g transform="rotate(32 32 32)">'+D("M32 4 Q48 20 41 44 L32 54 L23 44 Q16 20 32 4z",M.fuligem)+D("M32 4 Q48 20 41 44 L32 54z",M.grafite)+T("M32 12 V62",M["cinza-claro"],2.4)+T("M32 26 l8 -5 M32 36 l8 -5 M32 26 l-8 -5 M32 36 l-8 -5",M.chumbo,1.6)+'</g>') },
  parede:{ n:"Torrão de terra", certo:["parede"], dica:"Procure uma parede antiga, numa rua.", svg:OB(D("M8 50 L12 26 L28 12 L48 17 L58 36 L54 50z",M.trilha)+D("M12 26 L28 12 L48 17 L34 30z",luz("trilha"))+D("M34 30 L48 17 L58 36 L54 50 H36z",sombra("trilha"))+E(20,38,3,2,M.cal)+E(28,44,2,1.500,M.cal)) },
  largo:{ n:"Chave", certo:["largo"], dica:"Toda chave é de uma porta. Procure uma casa.", svg:OB('<g transform="translate(-2 14) rotate(-24 32 18) scale(.66)">'+chave(M["madeira-escura"],M.fuligem)+'</g>') },
  barragem:{ n:"Lâmpada", certo:["barragem"], dica:"Pense em água que vira luz.", svg:OB(E(32,24,19,19,M["fachada-amarela"])+E(26,18,6,6,M.creme)+T("M26 26 l4 8 h4 l4 -8",M["madeira-escura"],2)+R(24,42,16,6,M.cinza)+R(25,49,14,5,M.chumbo)+R(28,55,8,4,M.cinza)) },
  praca:{ n:"Chapéu", certo:["praca"], dica:"Muita gente chegava para a festa. Procure a praça.", svg:OB(E(32,44,28,9,M.palha)+D("M16 44 Q16 16 32 16 Q48 16 48 44z",M.palha)+D("M34 16 Q48 17 48 44 H40 Q42 26 34 16z",sombra("palha"))+R(16,36,32,6,M["madeira-escura"])) } };
const LUG_MESA = [{ k:"mirante", n:"Morro do Major", x:64, y:52 }, { k:"parede", n:"Rua do Meio", x:172, y:62 }, { k:"largo", n:"Casa do Largo", x:290, y:56 }, { k:"praca", n:"Praça 14 de Novembro", x:98, y:144 }, { k:"barragem", n:"Barragem", x:292, y:158 }];
const casaM = (x,y,c,k)=>'<g transform="translate('+x+' '+y+') scale('+(k||1)+')">'+R(0,-14,24,14,M[c])+D("M-3 -14 L5 -22 H19 L27 -14z",M.telha)+R(4,-10,5,6,M["esquadria-azul"])+R(14,-10,6,10,M["madeira-escura"])+'</g>', copaM = (x,y,r)=>R(x-1,y,3,r,M.madeira)+E(x,y,r,r,M.mata)+E(x-r*.3,y-r*.3,r*.55,r*.55,M["folha-viva"]);
const mapaMesa = ()=>'<svg viewBox="0 0 360 220" aria-hidden="true">'+R(0,0,360,220,M["grama-clara"])+D("M0 96 Q30 18 78 22 Q124 30 142 92 L120 104 H0z","#8FBF6C")+D("M78 22 Q124 30 142 92 L120 104 Q112 50 78 22z",M.grama)+[[24,58],[40,40],[108,56],[92,34]].map(([x,y])=>D("M"+x+" "+y+" l5 -9 7 2 3 7z",M.rocha)).join("")
  +T("M118 108 Q160 96 206 100 T344 92",M.areia,13)+T("M150 110 Q150 134 140 160",M.areia,11)+T("M246 98 Q262 124 270 146",M.areia,9)
  +D("M0 196 Q80 176 170 190 T360 176 V220 H0z",M.rio)+T("M24 204 q12 -5 24 0 t24 0 M130 206 q12 -5 24 0 t24 0 M318 200 q10 -5 20 0",luz("ceu"),2.4)+R(240,170,86,15,M["cinza-claro"])+[246,262,278,294,310].map(x=>R(x,174,8,20,M.cinza)).join("")
  +casaM(206,92,"fachada-azul",.9)+casaM(134,94,"fachada-amarela",.8)+casaM(226,42,"cal",.9)+'<g transform="translate(322 96)">'+R(0,-30,26,30,M["fachada-amarela"])+R(8,-50,10,22,M["fachada-amarela"])+D("M6 -50 L13 -60 L20 -50z",M["cinza-claro"])+R(10,-14,7,14,M["madeira-escura"])+'</g>'+casaM(34,180,"fachada-rosa",.8)+casaM(152,176,"fachada-verde",.8)
  +[[14,126,8],[54,116,7],[196,140,9],[214,150,7],[342,130,9],[346,24,10],[126,20,7],[198,22,8]].map(q=>copaM(...q)).join("")+'</svg>';
/* a mesa: o objeto que o aluno leva ao lugar certo abre a missão daquele lugar */
function mesaDeObjetos(){
  const cs = ORDEM.filter(m=>falta1(m) && livre(m)); if(!cs.length) return MESA(true);
  jogo.mesaMapa({ mapa:mapaMesa(), lugares:LUG_MESA, objs:cs.map(m=>Object.assign({ k:m, ok:CAIXAS[m].pergunta }, OBJ_MESA[m])) }, m=>{ const ir = ()=>comeca(m); if(!jogo.S.pre.length && ORDEM.every(q=>q==="largo" || !passoDe(q))) jogo.palpites(ir); else ir(); });
}
function caixaDaArquivista(){ fala({ x0:Math.min(905,L.x)-190, x1:Math.max(905,L.x)+190, alto:320 }, "Cada coisa desta mesa veio de um lugar da cidade. De onde?", "Ver a mesa", ()=>{ palcoFecha(); mesaDeObjetos(); }, 905); }
function entrar(){ jogo.advance(); jogo.goBase(); }

/* --- Largo: a placa, as três caixas na sala e as cinco luzes --- */
let PLACA_V = null, SALA = null;
const PROVAS = [["Muita gente conta","É tradição. Vale contar, mas não prova."],["Um documento diz","Isso provaria! Mas esse documento ninguém achou até hoje."],["Tem foto da casa","A foto mostra a casa, não quem morou nela."]];
function lerPlaca(){
  const foco = { x0:1484, x1:1910, alto:400 }; PLACA_V = { t:"" }; const viu = new Set();
  const tela = t=>palcoNovo({ foco, evita:()=>[[1490,-300,1730,-160]], baloes:[balaoT(t||"A placa diz que o Anhanguera morou aqui. Mas como ela sabe?")], semFoco:!!t,
    faixa:'<p class="pal-t">Complete a placa. Experimente.</p>'+opcoes(PROVAS.map(p=>p[0]))+(viu.has(1)?'<div class="pal-ops"><button type="button" class="pal-o vai" id="plOk">Então ainda não se sabe</button></div>':''),
    pronto:f=>{ liga(f,i=>{ SFX.act(); viu.add(i); PLACA_V.t = PROVAS[i][0]; tela(PROVAS[i][1]); }); const ok = f.querySelector("#plOk"); if(ok) ok.onclick = ()=>{ SFX.item(); PLACA_V = null; palcoFecha(); jogo.advance(); }; } });
  tela();
}
function placaGrande(){
  if(!PLACA_V) return; const x = 1608, y = -296; rect(x-116,y-4,232,134,M["madeira-escura"]); rect(x-108,y+4,216,118,M["fachada-creme"]); txt("O Anhanguera",x,y+26,22,M.fuligem,"center",800); txt("morou aqui.",x,y+52,22,M.fuligem,"center",800);
  rect(x-98,y+74,196,38,PLACA_V.t?M.branco:sombra("fachada-creme")); txt(PLACA_V.t||"?",x,y+94,17,M.fuligem,"center",800);
}
const FRASES = [
  ["Em 1860, um testamento deixou a casa para uso de cinco pessoas escravizadas.",0,"Testamento é documento."],
  ["O Anhanguera morou aqui.",1,"Muita gente conta. O documento não apareceu."],
  ["Em 1888, a Câmara registrou o fim da escravidão.",0,"Está na ata daquele ano. É documento."],
  ["O nome de quem levantou as paredes.",2,"Ainda não achamos esses nomes."] ];
const CX_X = [200,400,600], CX_N = ["Documento","Tradição","Não se sabe"];
function naSala(x, fn){ fundido(()=>jogo.beginPlace("sala", x), fn, M.creme); }
function saiDaSala(fn){ fundido(()=>{ SALA = null; jogo.beginPlace("largo", 1522); }, fn, M.creme); }
function separar(){
  SALA = { m:"caixas", i:0, dentro:[[],[],[]], p:[400,-250] }; naSala(60, ()=>{
    const foco = { x0:20, x1:780, alto:330, pe:70 };
    const poe = c=>{ const [,certo,diz] = FRASES[SALA.i]; if(c!==certo){ SFX.erro(); SALA.p = [400,-250]; return tela(["Tem papel da época sobre isso?","Isso é só o que se conta?","Será que não se sabe mesmo?"][c]); }
      const de = SALA.p.slice(); SFX.act(); anima(300, t=>{ SALA.p = [de[0]+(CX_X[c]-de[0])*suave(t), de[1]+(-70-de[1])*suave(t)]; }, ()=>{ SALA.dentro[c].push(SALA.i); SALA.i++; SALA.p = [400,-250]; if(SALA.i<FRASES.length) return tela(diz);
        const fim = ()=>{ palcoFecha(); jogo.unlockCard("ata1888"); saiDaSala(()=>{ jogo.advance(); jogo.tipShow("caderno"); }); }; fala(foco, diz+" Cada frase achou a sua caixa.", "Pronto", fim); }); };
    const perto1 = x=>CX_X.reduce((b,q,k)=>Math.abs(q-x)<Math.abs(CX_X[b]-x)?k:b,0);
    const tela = t=>palcoNovo({ foco, semFoco:!!t, evita:()=>[[120,-150,680,10],[330,-300,470,-200]], baloes:t?[balaoT(t)]:[], faixa:'<p class="pal-n">Papel '+(SALA.i+1)+' de '+FRASES.length+'</p><p class="pal-t">'+FRASES[SALA.i][0]+'</p>', sr:(t?t+" ":"")+FRASES[SALA.i][0]+" Em que caixa vai?",
      alvos:CX_X.map((x,c)=>({ id:"cx"+c, x, y:-62, w:170, h:120, cls:"quieto", lb:CX_N[c], rot:"Pôr na caixa: "+CX_N[c], ao:()=>poe(c) })).concat([{ id:"papel", x:()=>SALA.p[0], y:()=>SALA.p[1], w:130, h:90, rot:"Papel. Arraste até uma caixa ou toque na caixa", ao:()=>tela("Arraste o papel ou toque numa caixa."), arrasta:{ move:(x,y)=>{ SALA.p = [x,y]; }, solta:(x,y)=>{ if(y>-160) poe(perto1(x)); else SALA.p = [400,-250]; } } }]) });
    tela();
  });
}
/* cinco luzes, uma para cada pessoa que recebeu o uso da casa. A de Valério é a menor: ele era criança */
const LUZ_X = [124,262,400,538,676];
function descobrir(){
  SALA = { m:"luzes", on:LUZ_X.map(()=>false) }; naSala(60, ()=>{
    const foco = { x0:40, x1:760, alto:330, pe:60 }, n = ()=>SALA.on.filter(Boolean).length;
    const fim = ()=>{ palcoFecha(); jogo.unlockCard("casa1860"); saiDaSala(olharDaCasa); };
    const tela = t=>palcoNovo({ foco, semFoco:n()>0, evita:()=>[[80,-230,720,-60]], baloes:[balaoT(t)], faixa:'<p class="pal-t">Acenda uma luz para cada pessoa. '+n()+' de 5</p>',
      alvos:LUZ_X.map((x,i)=>({ id:"l"+i, x, y:i===4?-128:-142, w:84, h:120, cls:"quieto", feito:SALA.on[i], rot:"Luz "+(i+1)+(SALA.on[i]?", acesa":", apagada"), ao:()=>{ SALA.on[i] = true; SFX.item(); if(n()<5) return tela(i===4 ? "Esta é de Valério. Em 1860, ele era criança." : t);
        fala(foco, (i===4 ? "Esta é de Valério, que era criança. " : "")+"O dono escravizava estas cinco pessoas. O testamento deixou a casa para uso delas.", "Guardar a memória", fim); } })) });
    tela("Em 1860, um testamento deixou esta casa para cinco pessoas usarem.");
  });
}
function olharDaCasa(){
  olhares({ id:"largo", foco:{ x0:1390, x1:1890, alto:330 }, olhares:{
    historia:{ t:"Em 1888, a Câmara escreveu na ata que a escravidão tinha acabado. A ata não conta como as pessoas viveram depois." },
    cultura:{ t:"Quem conta a história de Valério não deixa ninguém esquecer.", gente:[{ x:1640, a:RECEBE[2].a },{ x:1720, a:CRIANCA },{ x:1770, a:VISITAS[0].gs[1][1] }] },
    turismo:{ t:"Antes de fotografar a casa, a visita pede licença.", gente:visita(1640,VISITAS[2].gs.map(g=>g[1])) } } },
    ()=>fala(perto(230), "Ouviu uma história sem prova? Pergunte: como a gente sabe disso?", "Boa pergunta", ()=>{ palcoFecha(); jogo.stamp(0, ()=>jogo.sceneDone()); }));
}
/* a sala da casa: interior inventado pelo jogo, sem peça de época que alguém possa tomar por real */
function drawSala(now){
  rect(V0,-1400,V1-V0,1400,M.cal); rect(V0,-520,V1-V0,18,M["madeira-escura"]); for(let x=-600;x<1500;x+=170) rect(x,-560,22,58,M.madeira); rect(V0,-16,V1-V0,16,M["madeira-escura"]);
  rect(V0,0,V1-V0,900,M.madeira); for(let y=22;y<700;y+=44) rect(V0,y,V1-V0,3,escuro("madeira"));
  for(const x of [-150,860]){ rect(x-8,-392,136,186,M["madeira-escura"]); rect(x,-384,120,170,M.ceu); el(x+40,-226,44,26,M["folha-viva"]); el(x+92,-222,34,22,M.mata); rect(x+57,-384,6,170,M["madeira-escura"]); rect(x,-302,120,6,M["madeira-escura"]); }
  const s = SALA||{}; rect(56,-40,688,12,M["madeira-escura"]); rect(56,-28,688,5,escuro("madeira-escura")); for(const x of [76,704]) rect(x,-28,20,40,M["madeira-escura"]);
  if(s.m==="caixas"){ CX_X.forEach((x,c)=>{ const k = ["areia","fachada-rosa","cinza-claro"][c]; s.dentro[c].forEach((_,j)=>{ ctx.save(); ctx.translate(x-26+j*24,-104); ctx.rotate(-.1+j*.13); rect(-20,-26,42,52,M.branco); rect(-13,-17,28,3,M.chumbo); rect(-13,-9,20,3,M.chumbo); ctx.restore(); }); rect(x-72,-96,144,58,M[k]); rect(x+38,-96,34,58,sombra(k)); rect(x-76,-100,152,8,escuro(k)); });
    if(s.i<FRASES.length){ const [x,y] = s.p; ctx.save(); ctx.translate(x,y); ctx.rotate(-.04); rect(-54,-36,112,78,"rgba(74,63,60,.28)"); rect(-58,-40,112,78,M.branco); for(const [j,w] of [[0,84],[1,92],[2,70],[3,52]]) rect(-46,-26+j*14,w,5,M.chumbo); ctx.restore(); } }
  if(s.m==="luzes"){ const n = s.on.filter(Boolean).length; ctx.save(); ctx.globalAlpha = .5-.08*n; rect(V0,-1400,V1-V0,2300,M.fuligem); ctx.restore();
    LUZ_X.forEach((x,i)=>{ const h = i===4?.76:1, on = s.on[i]; if(on){ ctx.save(); ctx.globalAlpha = .2; circ(x,-150*h-10,82*h,M.ouro); circ(x,-150*h-10,50*h,M.ouro); ctx.restore(); } rect(x-24*h,-50,48*h,10,M.telha); rect(x-10*h,-50-74*h,20*h,74*h,M.creme); rect(x+3*h,-50-74*h,7*h,74*h,sombra("creme")); rect(x-1.5,-56-74*h,3,8,M.fuligem); if(on){ const q = jogo.reduced?0:Math.sin(now/130+i)*1.6; el(x+q*.4,-70-74*h,8*h,18*h,M["roupa-laranja"]); el(x,-64-74*h,4.5*h,10*h,M.ouro); } }); }
}

/* --- Morro do Major: a vista, o nome e a cachoeira em três olhares --- */
const VISTA_A = { rio:[296,-146,250,172], centro:[752,-216,450,272], barragem:[288,-352,310,116] }, FOCO_M = { x0:120, x1:1090, alto:450 };
const alvosDaVista = (ks,fn,ok)=>ks.map(k=>({ id:k, x:VISTA_A[k][0], y:VISTA_A[k][1], w:VISTA_A[k][2], h:VISTA_A[k][3], cls:"vz", feito:ok && ok.includes(k), rot:ALVOS.find(a=>a.id===k).lb+(ok && ok.includes(k)?", já achado":""), ao:()=>fn(k) }));
const ALVOS = [
  { id:"rio", q:"Daqui vejo tudo! Onde está o rio?", e:"o rio Tietê", lb:"Água entre as margens", ok:"É o Tietê!" },
  { id:"centro", q:"E o Centro Histórico?", e:"o Centro Histórico", lb:"Igreja e casas coladas", ok:"Isso, com a Matriz!" },
  { id:"barragem", q:"E a barragem, que segura a água?", e:"a barragem", lb:"Muro com água caindo", ok:"" } ];
function acharNaVista(){
  const ok = [], tela = t=>{ const a = ALVOS[ok.length]; palcoNovo({ foco:FOCO_M, semFoco:!!t, evita:()=>[[130,-420,980,-60]], baloes:[balaoT((t?t+" ":"")+a.q)], alvos:alvosDaVista(["rio","centro","barragem"], k=>{ if(k!==a.id){ SFX.erro(); return tela("Aí está "+ALVOS.find(o=>o.id===k).e+"."); } SFX.item(); ok.push(k); if(ok.length<3) return tela(a.ok); palcoFecha(); jogo.unlockCard("suzana1628"); jogo.advance(); }, ok) }); };
  tela();
}
function sentidos(){
  const tela = t=>palcoNovo({ foco:FOCO_M, semFoco:!!t, evita:()=>[[130,-420,980,-60]], baloes:[balaoT(t||"Parnaíba é um nome indígena. Já foi lido destes dois jeitos.")], faixa:'<p class="pal-t">“Lugar de muitas ilhas” e “rio ruim de navegar”</p><p class="pal-n">Que lugar da vista combina com os dois?</p>',
    alvos:alvosDaVista(["rio","centro","barragem"], k=>{ if(k!=="rio"){ SFX.erro(); return tela(k==="centro" ? "Ilha e barco no meio das casas? Procure água." : "A barragem veio muito depois do nome."); } SFX.item(); const fim = ()=>{ palcoFecha(); jogo.unlockCard("nome"); jogo.advance(); }; fala(FOCO_M, "O rio! Mas hoje ele parece tão calmo. O que havia ali?", "Vamos ver", fim); }) });
  tela();
}
let LIXO = null;
function cachoeira(){
  const foco = { x0:90, x1:720, alto:440 };
  olhares({ id:"mirante", foco, olhares:{
    historia:{ semSepia:true, desenha:(now,k)=>antigamente(1, V0, -2600, V1-V0, 3600), t:"Aqui havia uma cachoeira! Em 1884, milhares de taperás pousavam nestas pedras. Era a pousada dos meus avós." },
    cultura:{ t:"O nome Parnaíba guarda a cachoeira. Quem conta o que ele quer dizer mantém a lembrança viva.", gente:[{ x:560, a:RECEBE[2].a },{ x:636, a:CRIANCA }] },
    turismo:{ t:"Daqui de cima, você mostra o rio e conta da cachoeira. A visita fica no caminho e leva o lixo de volta.", gente:visita(560,[VISITAS[0].gs[0][1],VISITAS[0].gs[2][1]]) } } },
    ()=>{ jogo.unlockCard("taperas1884"); lixoNoMorro(); });
}
function lixoNoMorro(){
  LIXO = [[300,10,0],[470,16,1],[610,8,2]]; const tela = ()=>palcoNovo({ foco:{ x0:210, x1:720, alto:330 }, limpo:true, evita:()=>[[260,-20,650,40]], baloes:[balaoT(LIXO.length>2 ? "Alguém deixou lixo no mirante. Vamos levar de volta?" : "Falta pouco!")], semFoco:LIXO.length<3,
    alvos:LIXO.map(q=>({ id:"x"+q[2], x:q[0], y:q[1], w:70, h:64, rot:"Recolher "+["a garrafa","o papel","a lata"][q[2]], ao:()=>{ LIXO = LIXO.filter(o=>o!==q); SFX.item(); if(LIXO.length) return tela(); LIXO = null; const fim = ()=>{ palcoFecha(); jogo.stamp(1, ()=>jogo.sceneDone()); }; fala({ x0:120, x1:720, alto:430 }, "O morro ficou limpo! Mas hoje só vejo água parada. Para onde foi a cachoeira?", "Vou descobrir", fim); } })) });
  tela();
}
function desenhaLixo(){ (LIXO||[]).forEach(([x,y,t])=>{ if(t===0){ rect(x-18,y-6,30,14,M["agua-clara"]||luz("ceu")); rect(x+12,y-3,9,8,M["fachada-azul"]); } else if(t===1) pg(M.branco,x-16,y+6,x-10,y-9,x+4,y-12,x+16,y-2,x+9,y+9); else { rect(x-8,y-16,18,24,M.telha); rect(x-8,y-16,18,4,M["cinza-claro"]); rect(x-8,y+4,18,4,M["cinza-claro"]); } }); }

/* --- Rua do Meio: a parede sobe na rua, a cor das casas se acha andando, a placa ganha uma linha --- */
let OBRA = null;
const OBRA_X = 2104, OBRA_H = [0,0,118,102,90,80,80];
const DIZ_OBRA = ["","A forma segura a terra. E agora?","Terra solta não para em pé. Soque!","Baixou! Mais uma vez.","Está quase dura. De novo!","Ficou dura. Pode tirar as tábuas.",""];
const NAO_OBRA = { terra:e=>e===0?"Sem as tábuas, a terra se espalha.":"Já tem terra. Falta socar.", socar:e=>e===0?"Ainda não há terra para socar.":e===1?"Está vazio. Falta a terra.":"Já está dura. Tire as tábuas.", tabuas:()=>"Sem as tábuas agora, a terra cai." };
function levantarParede(){
  const foco = { x0:1866, x1:2352, alto:290, pe:70 }; OBRA = { e:0, t:-9e9 };
  const faz = k=>{ const e = OBRA.e, certo = k==="tabuas" ? e===0||e===5 : k==="terra" ? e===1 : e>1&&e<5; if(!certo){ SFX.erro(); return tela(NAO_OBRA[k](e)); }
    OBRA.e++; OBRA.t = performance.now(); if(k==="socar") SFX.batida ? SFX.batida() : SFX.carimbo(); else SFX.act(); if(OBRA.e<6) return tela(DIZ_OBRA[OBRA.e]);
    SFX.item(); const fim = ()=>{ palcoFecha(); OBRA = null; jogo.unlockCard("matriz1882"); jogo.advance(); }; fala(foco, "Ficou em pé! É só terra úmida, bem socada. A Matriz antiga era assim.", "Que forte!", fim); };
  const tela = t=>{ const e = OBRA.e; palcoNovo({ foco, semFoco:!!t, evita:()=>[[1970,-150,2320,30]], baloes:[balaoT(t||"Vamos levantar um pedaço de parede como antigamente? O que vem primeiro?")],
    alvos:[{ id:"tabuas", x:e?OBRA_X:2010, y:e?-60:-12, w:e?124:74, h:e?130:64, cls:"quieto", lb:e?"Tirar as tábuas":"Tábuas", rot:e?"Tirar as tábuas":"Montar as tábuas", ao:()=>faz("tabuas") },{ id:"terra", x:2206, y:-4, w:70, h:64, cls:"quieto", lb:"Terra", rot:"Pôr a terra", ao:()=>faz("terra") },{ id:"socar", x:2298, y:-40, w:62, h:128, cls:"quieto", lb:"Socar", rot:"Socar a terra", ao:()=>faz("socar") }].filter(a=>!(a.id==="tabuas" && e>0 && e<5)) }); };
  tela();
}
function obraNaRua(now){
  const e = OBRA ? OBRA.e : passoDe("parede")>0 ? 6 : 0, x = OBRA_X-48, h = OBRA_H[e], b = 16, q = OBRA ? Math.min(1,(now-OBRA.t)/260) : 1, forma = e>0 && e<6;
  if(e===0) for(let k=0;k<4;k++){ rect(1972+k*3,8-k*9,78,8,k%2?luz("madeira"):M.madeira); rect(1972+k*3,14-k*9,78,2,escuro("madeira")); }
  if(forma) for(const p of [x-14,x+102]) rect(p,b-132,9,132,M["madeira-escura"]);
  if(h){ const y = b-h; rect(x,y,96,h,M.trilha); rect(x+76,y,20,h,sombra("trilha")); if(e===2) for(let k=0;k<6;k++) el(x+9+k*16,y,12,6+k%3*2,k%2?M.trilha:luz("trilha")); else for(let k=1;k<h/11;k++) rect(x,b-k*11,96,2,escuro("trilha")); }
  if(forma) for(let k=0;k<(e===1?6:4);k++){ rect(x-20,b-20-k*20,138,17,k%2?luz("madeira"):M.madeira); rect(x-20,b-6-k*20,138,3,escuro("madeira")); }
  el(2212,12,34*(e<2?1:.62),17*(e<2?1:.6),M.trilha); el(2204,5,20*(e<2?1:.6),10*(e<2?1:.6),luz("trilha"));
  if(OBRA){ const soca = e>2 && e<6 && q<1, px = soca?OBRA_X:2292, py = soca ? b-h-60*(1-q) : b; rect(px-4,py-128,8,108,M["madeira-escura"]); rect(px-13,py-24,26,24,M.tronco); }
}
/* as três combinações de cor que o estudo de 1982 usa como pista; a casa de verdade não ganha data */
const CORES = [["Branco e madeira sem pintura","antes de 1800"],["Parede colorida e madeira verde","1800 a 1910"],["Várias cores na mesma casa","depois de 1910"]];
const CASAS_COR = [[420,0],[1010,2],[2476,1],[2936,1]], casasV = ()=>jogo.S.casas||[], corFalta = ()=>CASAS_COR.filter(c=>!casasV().includes(c[1]));
const casaPerto = ()=>{ const l = corFalta(); return (l.length ? l.reduce((a,b)=>Math.abs(b[0]-L.x)<Math.abs(a[0]-L.x)?b:a) : CASAS_COR[2]); };
function idadeDaCasa(){
  const c = casaPerto(), foco = { x0:c[0]-250, x1:c[0]+250, alto:340 }; if(!corFalta().length) return fecha();
  function fecha(){ fala(perto(240), "A cor é pista, não prova. Casa também se repinta!", "Entendi", ()=>{ palcoFecha(); jogo.unlockCard("centro1982"); jogo.advance(); }); }
  const tela = t=>palcoNovo({ foco, limpo:true, semFoco:!!t, baloes:[balaoT(t||(casasV().length ? "Mais uma casa! Que cores ela tem?" : "As cores dão pistas da idade. Que cores esta casa tem?"))], faixa:opcoes(CORES.map(q=>q[0]),"pal-duo"),
    pronto:f=>liga(f,i=>{ if(i!==c[1]){ SFX.erro(); return tela("Olhe a parede e depois a porta."); } SFX.item(); jogo.S.casas = casasV().concat([i]); jogo.save(); const seg = ()=>{ if(!corFalta().length) return fecha(); palcoFecha(); jogo.setGoal(); };
      fala(foco, "No estudo de 1982, estas cores são pista de casa de "+CORES[i][1]+".", corFalta().length?"Achar outra":"Continuar", seg); }) });
  tela();
}
const LINHAS = [["Curta","Indígenas escravizados trabalharam aqui.","Cabe bem, e todo mundo lê. Faltou contar que era a maior parte do trabalho."],["Completa","Indígenas escravizados faziam a maior parte do trabalho.","Conta mais. As letras ficaram pequenas, e é preciso chegar perto."]];
function foraDaPlaca(){
  const foco = { x0:3860, x1:4150, alto:300 }, tela = ()=>palcoNovo({ foco, evita:()=>[[3930,-170,4078,20]], baloes:[balaoT("A placa só fala de Suzana Dias. Faltou quem mais trabalhou nesta vila!")], faixa:'<p class="pal-t">Que linha você põe na placa?</p>'+opcoes(LINHAS.map(l=>l[0]+": “"+l[1]+"”")),
    pronto:f=>liga(f,i=>{ jogo.S.placaL = i; jogo.save(); SFX.carimbo(); jogo.unlockCard("placa1676"); fala(foco, LINHAS[i][2], "Ver a rua", olharDaRua, null, { evita:()=>[[3930,-170,4078,60]] }); }) });
  tela();
}
function olharDaRua(){
  olhares({ id:"parede", foco:{ x0:3800, x1:4320, alto:330 }, olhares:{
    historia:{ t:"Em 1676, alguém estimou 3.000 indígenas escravizados em Parnaíba. Muitos foram trazidos à força." },
    cultura:{ t:"Parede de terra se desmancha. Quem mora e cuida mantém a rua de pé.", gente:[{ x:4196, a:RECEBE[3].a },{ x:4262, a:RECEBE[1].a }] },
    turismo:{ t:"Tem gente morando nestas casas. A visita passa sem barulho e não encosta na parede de terra.", gente:visita(4190,VISITAS[2].gs.map(g=>g[1])) } } },
    ()=>fala(perto(230), "Muitas mãos levantaram esta vila. Agora a placa conta. E parede de terra se olha sem encostar!", "Combinado", ()=>{ palcoFecha(); jogo.stamp(3, ()=>jogo.sceneDone()); }));
}
function linhaDaPlaca(){ const i = jogo.S.placaL; if(i==null) return; const x = PLACA_X; rect(x-62,-52,124,i?46:36,M["madeira-escura"]); rect(x-58,-49,116,i?40:30,M.branco); (i ? ["Indígenas escravizados","faziam a maior parte","do trabalho."] : ["Indígenas escravizados","trabalharam aqui."]).forEach((t,k)=>txt(t,x,-41+k*(i?12:14),i?9.5:10.5,M.fuligem,"center",800)); }

/* --- barragem: a barra na tela inteira, ganhou ou perdeu, e a opinião --- */
let BARRA = null, CARTA = null;
function antesEAgora(){
  const foco = { x0:560, x1:1360, alto:470 }, viu = {}; BARRA = .5;
  palcoNovo({ foco, limpo:true, evita:()=>[[600,-430,1320,-190]], baloes:[balaoT("Puxe a barra até o fim, para os dois lados. O que mudou?")], faixa:'<div class="pal-l"><b class="pal-t">Agora</b><div class="regua pal-x"><input type="range" id="vBar" min="0" max="100" step="5" value="50" aria-label="Barra entre agora e antes"></div><b class="pal-t">Antes</b></div><div class="pal-ops pal-duo"><button type="button" class="pal-o" id="bAg">Só agora</button><button type="button" class="pal-o" id="bAn">Só antes</button></div><p class="pal-n" id="vDiz" aria-live="polite"></p>',
    pronto:f=>{ const r = f.querySelector("#vBar"), diz = f.querySelector("#vDiz"), poe = v=>{ r.value = v; BARRA = v/100; if(v>=95) viu.a = 1; if(v<=5) viu.g = 1; const t = v>=95 ? "Antes: a água caía entre as pedras." : v<=5 ? "Agora: a barragem segura o rio." : ""; diz.textContent = t; r.setAttribute("aria-valuetext", t||"Agora de um lado, antes do outro"); if(viu.a && viu.g && !viu.ok){ viu.ok = 1; SFX.item(); setTimeout(fim, jogo.reduced?300:1100); } };
      const vai = a=>{ const de = +r.value; anima(500, t=>poe(Math.round(de+(a-de)*suave(t)))); }; r.oninput = ()=>poe(+r.value); f.querySelector("#bAg").onclick = ()=>vai(0); f.querySelector("#bAn").onclick = ()=>vai(100); } });
  const fim = ()=>{ if(BARRA==null) return; const seg = ()=>{ BARRA = null; palcoFecha(); jogo.unlockCard("visita1884"); jogo.advance(); }; fala(foco, "A cachoeira virou represa. O barulho dela se ouvia a quilômetros!", "E o que veio depois?", seg); };
}
const CARTAS_B = [["Energia para São Paulo",0,"São Paulo ganhou energia e cresceu."],["Trabalho na obra",0,"Teve trabalho, mas acabou junto com a obra."],["A cachoeira",1,"Sumiu embaixo da represa."],["A atração que recebia visita",1,"Tinha gente que vinha só para ver."]];
function ganhouPerdeu(){
  const foco = { x0:L.x-300, x1:L.x+300, alto:420 }; CARTA = { i:0, x:L.x, d:[] };
  const tela = t=>palcoNovo({ foco, semFoco:!!t, evita:()=>[[L.x-70,-330,L.x+70,-190]], baloes:[balaoT(t||"A barragem trouxe umas coisas e levou outras.")], faixa:'<p class="pal-t">'+CARTAS_B[CARTA.i][0]+': ganho ou perda?</p>'+opcoes(["Ganho","Perda"]),
    pronto:f=>liga(f,k=>{ const c = CARTAS_B[CARTA.i]; if(k!==c[1]){ SFX.erro(); return tela(k ? "Isso a obra trouxe. Pense de novo." : "Isso a obra levou embora. Pense de novo."); } SFX.act(); CARTA.d.push(k); CARTA.i++; if(CARTA.i<CARTAS_B.length) return tela(c[2]); const fim = ()=>{ CARTA = null; palcoFecha(); jogo.unlockCard("lembranca1925"); jogo.advance(); }; fala(foco, c[2]+" Dois ganhos, duas perdas.", "Hum…", fim); }) });
  tela();
}
function icB(i, x, y, k){ ctx.save(); ctx.translate(x,y); ctx.scale(k,k); circ(0,0,46,M["madeira-escura"]); circ(0,0,41,M.creme);
  if(i===0){ el(0,-8,18,19,M.ouro); rect(-8,8,16,14,M.chumbo); rect(-8,12,16,3,M["cinza-claro"]); } else if(i===1){ ln(M.madeira,7,-16,22,12,-10); pg(M.chumbo,4,-14,16,-26,26,-14,14,-4); } else if(i===2){ rect(-22,-24,44,40,M.rio); for(const q of [-16,-6,4,14]) rect(q,-24,5,40,M.branco); for(const q of [-16,0,16]) el(q,18,11,6,M.branco); } else { rect(-20,-6,40,28,M.telha); rect(-20,4,40,4,escuro("telha")); rect(-8,-14,16,8,M["madeira-escura"]); el(0,-22,20,5,M.palha); el(0,-26,10,7,M.palha); }
  ctx.restore(); }
function cartasB(){ if(!CARTA) return; const cx = CARTA.x; let n = [0,0]; for(const [k,t] of [[0,"Ganho"],[1,"Perda"]]){ const x = cx+(k?200:-200); rect(x-78,-352,156,34,k?M.telha:M.mata); txt(t,x,-335,20,M.branco,"center",800); }
  CARTA.d.forEach((k,i)=>icB(i, cx+(k?200:-200)+(n[k]++?38:-38), -262, .74)); if(CARTA.i<CARTAS_B.length) icB(CARTA.i, cx, -262, 1.2); }
const PESCA = { pack:false, skin:M["pele-4"], shirt:M.creme, pants:M["madeira-escura"], hair:M.carvao, acc:"chapeu", hat:M.palha };
function valeuAPena(){
  const foco = { x0:L.x-250, x1:L.x+260, alto:330 }, px = L.x+150, C = VISITAS[2].gs[1][1], OP = [["Sim","Eu vivia da pesca nas corredeiras. Para mim, foi uma perda.",[PESCA]],["Não","Minha luz veio desta barragem. Para mim, foi um ganho.",[C]],["Depende",null,[PESCA,C]]];
  palcoNovo({ foco, baloes:[balaoT("Valeu a pena? Aqui não há resposta certa.")], faixa:opcoes(OP.map(o=>o[0]),"pal-tri"), pronto:f=>liga(f,i=>{ jogo.S.opB = i; jogo.save(); SFX.act(); CENA_G = visita(px, OP[i][2]).map((g,k)=>({ ...g, x:px+k*70 }));
    const seg = ()=>{ CENA_G = []; olharDoRio(); }; palcoNovo({ foco, baloes:[i<2 ? balaoP(px, OP[i][1], "Entendi", seg) : balaoT("São Paulo ganhou energia. Parnaíba perdeu a cachoeira. Cada um conta de um jeito.","Entendi",seg)], faixa:'<p class="pal-n">Personagens inventados pelo jogo, a partir de um texto de 1925.</p>', toca:seg }); }) });
}
function olharDoRio(){
  olhares({ id:"barragem", foco:{ x0:L.x-330, x1:Math.min(BAR_W,L.x+330), alto:440 }, olhares:{
    historia:{ semSepia:true, desenha:()=>{ antesB(1, V0, -2600, V1-V0, 2574); }, t:"Em 1884, visitantes vinham ver a cachoeira. O estrondo das águas os chamava de longe." },
    cultura:{ t:"Em 1925, alguém escreveu que os pescadores falavam com tristeza das corredeiras. Lembrar também é cultura.", gente:[{ x:L.x+110, a:RECEBE[2].a },{ x:L.x+190, a:CRIANCA }] },
    turismo:{ t:"Depois da cerca, é proibido entrar. A visita olha de fora, e você conta como era a cachoeira.", gente:visita(L.x+110,VISITAS[0].gs.map(g=>g[1])) } } },
    ()=>fala(perto(240), "Achei a pousada! Ela não está mais aqui, mas agora você também sabe que existiu.", "Vou lembrar", ()=>{ palcoFecha(); jogo.stamp(2, ()=>jogo.sceneDone()); }));
}

/* --- Praça: três viajantes, três visitas que o aluno acompanha, e quem ganhou --- */
const VIAJ = [["Minérios","1820: dois irmãos procuravam minérios. Dormiram na vila."],["Romaria","1887: um romeiro passou a caminho de Pirapora."],["Automóvel","1925: automóvel ainda era coisa de turista e de gente rica."]];
let MALAS = null;
function ordemDosViajantes(){
  let ord; do ord = jogo.shuffled(3); while(ord.join("")==="012"); const x0 = L.x, xs = ord.map((_,i)=>x0-376+i*140), foco = { x0:x0-456, x1:x0+50, alto:350, pe:90 }; MALAS = { ord, xs, n:0 };
  const tela = t=>palcoNovo({ foco, limpo:true, semFoco:!!t, evita:()=>[[x0-450,-14,x0-20,110]], baloes:[balaoT(t||"Três viajantes, três épocas. Quem chegou primeiro?")], alvos:ord.map((v,i)=>({ id:"v"+v, x:xs[i], y:46, w:128, h:104, cls:"quieto", feito:v<MALAS.n, lb:v<MALAS.n?VIAJ[v][1].slice(0,4):VIAJ[v][0], rot:["Procurar minérios","Ir à romaria","Passear de automóvel"][v], ao:()=>{ if(v!==MALAS.n){ SFX.erro(); return tela(v===2 ? "Automóvel é invenção mais nova. Alguém veio antes." : "Alguém veio antes desse."); }
    SFX.item(); MALAS.n++; if(MALAS.n<3) return tela(VIAJ[v][1]+" E depois?"); const fim = ()=>{ MALAS = null; palcoFecha(); jogo.unlockCard("bonifacio1820"); jogo.advance(); }; fala(foco, VIAJ[v][1]+" Faz tempo que chega gente aqui!", "E hoje?", fim); } })) });
  tela();
}
function malas(){ if(!MALAS) return; MALAS.ord.forEach((v,i)=>{ const x = MALAS.xs[i], y = 62; el(x,y+10,56,9,sombra("concreto")); if(v===0){ pg(M.madeira,x-44,y+8,x-36,y-26,x+36,y-26,x+44,y+8); rect(x-30,y-14,60,4,escuro("madeira")); for(const [a,b,r] of [[-18,-32,12],[4,-38,15],[22,-31,10]]){ el(x+a,y+b,r,r*.8,M.rocha); el(x+a-3,y+b-3,r*.4,r*.3,M.ouro); } }
  else if(v===1){ rect(x-32,y-34,64,42,M.telha); rect(x-32,y-18,64,5,escuro("telha")); el(x,y-38,38,9,M.palha); el(x,y-46,20,14,M.palha); rect(x-19,y-44,38,5,M.fuligem); }
  else { rect(x-50,y-30,100,22,M.grafite); pg(M.grafite,x-24,y-30,x-16,y-58,x+30,y-58,x+34,y-30); rect(x-10,y-53,36,20,M.ceu); for(const q of [-30,30]){ circ(x+q,y,15,M.fuligem); circ(x+q,y,8,M["cinza-claro"]); } rect(x-56,y-26,8,8,M.ouro); } }); }
/* o grupo anda ao lado do aluno até o lugar indicado */
function acompanha(ate, fim){ const de = L.x, g0 = CENA_G.map(p=>p.x-de), d = Math.max(700,Math.min(2600,Math.abs(ate-de)*1.7)), vel = ate>de?1:-1; palcoFecha(); jogo.locked = true; let u = 0;
  anima(d, t=>{ L.x = de+(ate-de)*suave(t); L.dir = vel; L.walk = t<1?t*d:0; CENA_G.forEach((p,i)=>p.x = L.x+g0[i]); if(t-u>.12){ u = t; SFX.step(); } }, ()=>{ L.walk = 0; L.fx = L.x-24*vel; jogo.locked = false; fim(); }); }
function receber(){
  const chega = v=>{ CENA_G = visita(L.x+92, VISITAS[v].gs.map(g=>g[1])); }, foco = ()=>({ x0:L.x-170, x1:L.x+300, alto:320 }), px = ()=>CENA_G[0].x, vai = (t,bt,fim,mais)=>palcoNovo(Object.assign({ foco:foco(), baloes:[balaoP(px(),t,bt,fim)], toca:fim }, mais));
  const pede = (t,q,os,fn,aviso)=>palcoNovo({ foco:foco(), limpo:true, baloes:[balaoP(px(),t), aviso&&balaoT(aviso)], faixa:(q?'<p class="pal-t">'+q+'</p>':"")+opcoes(os), pronto:f=>liga(f,fn) });
  const um = ()=>{ chega(0); pede("Que fome! Onde a gente come?","Leve a família até lá.",["Mesas de quem cozinha aqui","Lanche no banco da praça"], i=>acompanha(i?BANCO_X-190:3150, ()=>vai(i ? "Rápido e debaixo da árvore! O lixo volta com a gente." : "Comida feita aqui! Demorou um pouquinho, e valeu.", "Bom apetite!", dois))); };
  const dois = ()=>{ chega(1); const p = a=>pede(a||"Quero ir ao Largo. Você me ajuda a achar o caminho?","Ande com ela e escolha a rua.",["Subir a ladeira: é mais curto","Dar a volta: é plano"], i=>{ if(!i) return anima(500, t=>{ CENA_G[0].x += .5*Math.sin(t*6); }, ()=>{ SFX.erro(); p("Aqui sobe demais para mim. Tem outra rua?"); }); acompanha(L.x>2900 ? L.x-620 : L.x+620, ()=>vai("Chegamos, e fui no meu ritmo. Obrigada por perguntar o que eu precisava!", "Foi bom ir junto", tres)); }); p(); };
  const tres = ()=>{ chega(2); pede("Que casa linda! Pode fotografar?","Tem gente morando na casa.",["Pedir a quem mora","Fotografar só a praça"], i=>vai(i ? "Boa! A foto da praça sai agora, sem incomodar ninguém." : "A gente esperou, e a pessoa deixou. Agora a foto tem história!", "Boa visita!", ()=>{ CENA_G = []; palcoFecha(); jogo.advance(); })); };
  um();
}
const CRIANCA = gente(5,"roupa-turquesa","carvao","crespo",{ kid:true });
function quemGanhou(){
  const viu = new Set(), x0 = L.x, foco = { x0:x0-90, x1:x0+390, alto:330 }; CENA_G = RECEBE.map((r,i)=>({ x:x0+70+i*84, a:r.a }));
  const tela = i=>palcoNovo({ foco, limpo:true, semFoco:i!=null, baloes:[i==null ? balaoT("A visita foi embora. Quem ganhou com ela? Pergunte.") : balaoP(CENA_G[i].x, RECEBE[i].f, viu.size===4?"Todo mundo ganhou":"", seg)], alvos:RECEBE.map((r,k)=>({ id:"r"+k, x:CENA_G[k].x, y:-34, w:72, h:128, cls:"quieto", rot:"Falar com "+r.n.toLowerCase().replace("quem","quem"), ao:()=>{ viu.add(k); SFX.talk(); tela(k); } })) }), seg = ()=>{ CENA_G = []; olharDaPraca(); };
  tela();
}
function olharDaPraca(){
  olhares({ id:"praca", festa:true, foco:{ x0:L.x-140, x1:L.x+430, alto:330 }, olhares:{
    historia:{ t:"Em 1925, dezenas de milhares de romeiros passavam por Parnaíba a caminho de Pirapora." },
    cultura:{ t:"O samba de bumbo nasceu entre pessoas negras, nas fazendas de café. Hoje, grupos de Santana mantêm o bumbo tocando.", gente:[{ x:L.x+150, a:RECEBE[1].a },{ x:L.x+226, a:RECEBE[2].a }], desenha:()=>{ const x = L.x+190, y = 20; el(x,y-22,26,30,M.telha); el(x-3,y-24,19,23,M.creme); } },
    turismo:{ t:"Quem chega quer comer, achar o caminho e levar uma lembrança. Você apresenta quem cozinha, quem guia e quem faz arte aqui.", gente:visita(L.x+120,VISITAS[0].gs.map(g=>g[1])) } } },
    ()=>{ jogo.unlockCard("touristes1925"); fala(perto(240), "Receber bem também é história. Romeiro que sai daqui vai para Pirapora. Como será a chegada?", "Quero saber", ()=>{ palcoFecha(); jogo.stamp(4, ()=>jogo.sceneDone()); }); });
}
/* por cima da cena, atrás do aluno */
function sobreLugar(id, now){ janela(); if(id==="barragem" && BARRA!=null){ const f = jogo.PALCO.foco||{x0:560,x1:1360}, X = f.x0+(f.x1-f.x0)*BARRA, w = V1-V0, a = BARRA>=.995 ? V1 : BARRA<=.005 ? V0 : X; if(a>V0){ ctx.save(); ctx.beginPath(); ctx.rect(V0,-2600,a-V0,2574); ctx.clip(); antesB(1, V0, -2600, w, 2574); ctx.restore(); if(a<V1) rect(a-4,-2600,8,2574,M.ouro); } }
  if(id==="barragem") cartasB(); if(id==="mirante") desenhaLixo(); if(id==="praca") malas(); if(id==="largo") placaGrande(); if(id==="meio") linhaDaPlaca(); desenhaGente(); }
/* a cidade responde: gente que só aparece depois da missão, e que chama o aluno pelo apelido */
const depois = (m,x,a,oi)=>({ a, oi, get x(){ return falta1(m) ? -9999 : x; } });
const AMB_CIDADE = {
  base:[{ x:905, a:ARQUIVISTA, oi:"Oi, {n}!" }],
  mirante:[depois("mirante",1380,RECEBE[2].a,"{n}, trouxe gente para ver!"),depois("mirante",1450,VISITAS[0].gs[0][1]),depois("mirante",1500,CRIANCA)],
  largo:[depois("largo",1660,RECEBE[2].a,"Oi, {n}! Contei de Valério hoje."),depois("largo",1585,VISITAS[2].gs[0][1])],
  meio:[depois("parede",3890,VISITAS[2].gs[2][1],"Oi, {n}! Li a sua linha."),depois("parede",2290,RECEBE[1].a)],
  barragem:[depois("barragem",1300,RECEBE[2].a,"Oi, {n}! Aqui era a cachoeira."),depois("barragem",1370,CRIANCA)],
  praca:[{ x:3440, a:RECEBE[0].a, oi:"Bem-vindo à praça, {n}!" },{ x:1190, a:RECEBE[2].a },{ x:2560, a:RECEBE[3].a },depois("praca",3260,VISITAS[0].gs[0][1]),depois("praca",3306,VISITAS[0].gs[2][1])] };
/* paradas curtas, fora dos passos: a antiga Câmara, no Largo, a estátua, em São Bento, e o coreto, na praça */
const PARADAS = {
  samba:{ t:"O coreto", card:"samba2024", f:"Coreto é lugar de música. Santana tem grupos de samba de bumbo." },
  camara:{ t:"A antiga Câmara", card:"vila1625", f:"Os livros mais antigos da vila se perderam. A reclamação de São Paulo ficou escrita." },
  agostinho:{ t:"A estátua", card:"mosteiro1643", f:"Esta estátua mostra frei Agostinho fazendo uma imagem. O mosteiro dele não existe mais." } };
function parada(k){
  const p = PARADAS[k];
  jogo.open(jogo.mascMini("curioso",p.t)+'<div class="zoom" style="max-width:400px;margin:10px auto 0">'+ART(p.card)+'</div><p class="qtext">'+p.f+'</p>'+CONT("Continuar"));
  botao("", ()=>{ jogo.findSecret(k); jogo.unlockCard(p.card, jogo.setGoal); });
}
/* quem entra na base pelo menu, antes da porta, também chegou; e quem chega a um lugar passa a jogar a missão dele */
function parado(){
  if(L.place==="base" && etapa()===0) jogo.advance();
  const m = L.place==="meio" ? "parede" : L.place==="baixo" ? "praca" : L.place;
  if(CAIXAS[m] && falta1(m) && livre(m) && jogo.S.foco!==m && (m!=="largo" || etapa()>=2)) comeca(m);
  /* depois da arquivista, o Largo ganha a Rua do Meio e a parada na antiga Câmara */
  if(conheceu() && !PLACES.largo.hot.includes(PARA_MEIO)) PLACES.largo.hot.push(PARA_MEIO, NA_CAMARA);
  /* a praça e a Rua de Baixo abrem depois de duas missões */
  if(livre("praca") && !PLACES.largo.hot.includes(PARA_PRACA)) PLACES.largo.hot.push(PARA_PRACA, PARA_BAIXO);
  /* a banda: esperar em frente ao coreto ou no banco ao lado */
  if(L.place==="praca" && !sumiu("banda") && !BANDA && L.idle>3000 && noCoreto(60)) BANDA = { t:null };
  /* quem espia? parar em frente à janela de treliça */
  if(L.place==="meio" && !sumiu("espia") && !OLHOS && L.idle>4000 && Math.abs(L.x-ESPIA_XY[0])<80) OLHOS = { t:null };
  /* a revoada: só depois da missão, para não contar antes o que havia no rio */
  if(L.place==="mirante" && !falta1("mirante") && !sumiu("revoada") && !BANDO && L.idle>7000) BANDO = { t:null };
  /* o barulho da cachoeira: parar e escutar, também só depois da missão */
  if(L.place==="barragem" && !falta1("barragem") && !sumiu("cachoeira") && !SOM && L.idle>7000) SOM = { t:null };
  /* o caminho do mirante até a barragem só aparece quando a missão abre */
  if(livre("barragem") && !PLACES.mirante.hot.includes(TRILHA)) PLACES.mirante.hot.push(TRILHA);
}
/* sem dizer onde: só quantas faltam, e que a pista é o olhar do Taperá. A revoada não tem lugar: a pista é a do álbum */
const ONDE_ESTA = { torrao:"olhe o pé dos muros", chave:"olhe uma porta de perto", livro:"olhe um banco", barro:"olhe o jardim", espia:"pare perto de uma janela", pena:"olhe o beiral do telhado", banda:"visite o coreto", entrada:"olhe a calçada do cinema", binoculo:"olhe entre as pedras" },
  /* a pista vem do que falta no lugar onde o aluno está */
  dicaAqui = ()=>{ const h = (PLACES[L.place]||{ hot:[] }).hot.find(q=>q.quieto && ONDE_ESTA[q.extra||q.fala] && !sumiu(q.extra||q.fala)); return h ? ONDE_ESTA[h.extra||h.fala] : ""; }, OCULTO_META = n=>L.place==="mirante" && jogo.hasItem("binoculo") ? "Falta 1 segredo: espere a tarde chegar" : L.place==="barragem" ? "Falta 1 segredo: fique em silêncio" : L.place==="praca" && sumiu("pena") && sumiu("banda") ? "Falta 1 coisa escondida na Rua de Baixo" : "Escondido: "+(dicaAqui()||"siga o olhar do Taperá"), OCULTO_FALA = ()=>L.place==="barragem" ? "O rio ainda guarda um segredo. Fique em silêncio." : "Ainda há coisa escondida."+(dicaAqui() ? " Uma dica: "+dicaAqui()+"." : " Veja para onde eu olho.");
const ESCONDE = { mirante:["binoculo","revoada"], largo:["torrao","chave","livro"], parede:["barro","espia"], barragem:["cachoeira"], praca:["pena","banda","entrada"] };
function pendenteNaBase(){
  const c = emCurso(), n = m=>ESCONDE[m].filter(k=>!sumiu(k)).length, volte = (m,onde)=>({ k:m, g:"Volte "+onde+": "+(n(m)>1 ? "faltam "+n(m)+" coisas escondidas" : "falta 1 coisa escondida") });
  if(c) return { k:"board", g:CAIXAS[c].passos[passoDe(c)].g };
  if(etapa()<2) return { k:"board", g:PASSOS[etapa()].g };
  if(falta1("mirante")) return { k:"desk", g:"Escolha um objeto, na mesa" };
  if(falta1("parede")) return { k:"desk", g:"Escolha um objeto, na mesa" };
  if(falta1("barragem")) return { k:"desk", g:"Escolha um objeto, na mesa" };
  if(falta1("praca")) return { k:"desk", g:"Escolha um objeto, na mesa" };
  if(!(jogo.S.guia && jogo.S.guia.feito)) return { k:"board", g:"Monte a sua rota no quadro" };
  return n("mirante") ? volte("mirante","ao Morro do Major") : n("largo") ? volte("largo","ao Largo") : n("parede") ? { ...volte("parede","à Rua do Meio"), k:"meio" } : n("barragem") ? volte("barragem","à barragem") : n("praca") ? (sumiu("pena") && sumiu("banda") ? { k:"baixo", g:"Vá à Rua de Baixo: falta 1 coisa escondida" } : volte("praca","à praça"))
    : !sumiu("camara") ? { k:"largo", g:"Volte ao Largo e visite a antiga Câmara" } : !sumiu("agostinho") ? { k:"meio", g:"Volte à Rua do Meio e visite a estátua" } : !sumiu("samba") ? { k:"praca", g:"Volte à praça e visite o coreto" } : { k:"board", g:"Missões feitas. Escolha um lugar no quadro" };
}
/* a mesa da base guarda as caixas: abre a da missão em andamento, ou a próxima, e deixa trocar */
function MESA(ver){
  SFX.act(); if(ver!==true && conheceu() && !emCurso() && ORDEM.some(m=>falta1(m) && livre(m))){ mesaDeObjetos(); jogo.DISMISS = true; return; } const tit = de=>'<h2 class="bc">A CAIXA '+de.toUpperCase()+' <span class="serif">';
  if(!conheceu()){ jogo.open(tit("da")+'arquivista</span></h2><p style="margin-top:8px">A caixa está fechada. Fale com a arquivista.</p>'+CONT("Fechar")); return botao(); }
  const mostra = m=>{
    const c = CAIXAS[m], os = ORDEM.filter(o=>o!==m && livre(o)); if(falta1(m)) comeca(m);
    jogo.open(tit(c.de||"da")+c.n+'</span></h2>'+c.papel()+'<p class="qtext">'+c.pergunta+'</p><p style="margin-top:6px">'+(falta1(m) ? "Próximo passo: "+c.passos[passoDe(m)].g.replace(/^./,x=>x.toLowerCase())+"." : c.fim)+'</p>'
      +'<div class="row">'+(jogo.S.done ? '<button class="btn sec" id="verRes">Ver resultado</button>' : '')+'<button class="btn" id="nx" data-focus>Fechar</button></div>'
      +(os.length ? '<div class="cx-outras"><p id="cxO">Outras caixas</p><div role="group" aria-labelledby="cxO" style="grid-template-columns:repeat('+Math.min(os.length,4)+',1fr)">'+os.map(o=>'<button type="button" class="chip" data-cx="'+o+'" aria-label="Ver a caixa '+daCaixa(o)+'">'+CAIXAS[o].n.replace(/^./,x=>x.toUpperCase())+'</button>').join("")+'</div></div>' : ''));
    const vr = document.getElementById("verRes"); if(vr) vr.onclick = ()=>{ jogo.close(); jogo.result(); };
    botao(); jogo.panel.querySelectorAll("[data-cx]").forEach(b=>b.onclick=()=>mostra(b.dataset.cx)); jogo.DISMISS = true;
  };
  mostra(emCurso() || ORDEM.find(m=>falta1(m) && livre(m)) || "mirante");
}
/* escondidos: sem marcador e sem brilho. Quem aponta é o olhar do Taperá */
const CHAVE_XY = [1385,-46], TORRAO_XY = [812,4], BINO_XY = [1010,-46], LIVRO_XY = [2772,-42], sumiu = k=>ITEMS[k] ? jogo.hasItem(k) : !!(jogo.S.secrets && jogo.S.secrets[k]);
function escondidos(){
  if(!sumiu("torrao")){ const [x,y] = TORRAO_XY, c = "trilha"; pg(M[c], x-15,y, x-12,y-12, x-3,y-18, x+9,y-16, x+15,y-6, x+13,y); pg(luz(c), x-12,y-12, x-3,y-18, x+9,y-16, x+2,y-10); pg(sombra(c), x+2,y-10, x+9,y-16, x+15,y-6, x+13,y, x+3,y); el(x-6,y-5,1.8,1.2,M.cal); }
  if(visto(2720,2830)) banco(2772,12);
  if(!sumiu("livro")){ const [x,y] = LIVRO_XY; pg(M["fachada-rosa"], x-15,y+12, x-11,y+2, x+13,y+2, x+15,y+12); rect(x-15,y+12,30,5,M.creme); rect(x-15,y+16,30,3,escuro("fachada-rosa")); ln(M.creme,1.6,x-6,y+7,x+7,y+7); }
  if(!sumiu("chave")){ const [x,y] = CHAVE_XY; el(x,y-9,2,2,M.grafite); ctx.strokeStyle = M["madeira-escura"]; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x,y-3,5.5,0,Math.PI*2); ctx.stroke(); rect(x-1.5,y+2,3,20,M["madeira-escura"]); rect(x+1,y+14,6,2.5,M["madeira-escura"]); rect(x+1,y+19,7,2.5,M["madeira-escura"]); }
}
function runExtra(k){
  if(ITEMS[k]) return jogo.giveItem(k, jogo.setGoal);
  if(PARADAS[k]) return parada(k);
  if(k==="banda"){ if(!BANDA) BANDA = { t:null }; return; }
  if(k==="espia"){ if(!OLHOS) OLHOS = { t:null }; return; }
  SFX.chave(); jogo.findSecret("chave"); jogo.setGoal();
  jogo.open('<div class="speaker">'+mascote("surpreso")+'<div><div class="who">Segredo: A chave</div><p>'+SECRET_INFO.chave[2]+'</p></div></div>'+chaveNoMuro()+CONT("Continuar"));
  botao(); jogo.DISMISS = true;
}

/* ===== Largo da Matriz: a ordem é a da rua, conferida em foto; as larguras são aproximadas ===== */
const J = (x,y,w,h,o)=>Object.assign({t:"j",x,y,w,h},o), PT = (x,w,h,o)=>Object.assign({t:"p",x,w,h},o);
const verde = { cor:"esquadria-verde" }, am = { mold:"fachada-amarela", cor:"madeira-escura", folha:"vidro" };
const CASAS = [
  { x:2500, nome:"n.º 39", W:300, H:284, cor:"cal", cob:"beiral", ht:50, vaos:[J(48,62,46,56,am),PT(186,50,124,{mold:"fachada-amarela",cor:"esquadria-verde",arco:"baixo"}),J(48,186,46,52,am),J(188,186,46,52,am)] },
  { x:2800, nome:"CEMIC", W:200, H:298, cor:"fachada-ocre", cob:"beiral", ht:44, base:["lisa","concreto",14], vaos:[20,80,140].flatMap(q=>[PT(q,40,130,{...verde,mold:"esquadria-verde"}),J(q,186,40,70,{...verde,mold:"esquadria-verde",folha:"veneziana"})]) },
  { x:3000, nome:"sobrado rosa", W:216, H:270, cor:"fachada-rosa", cob:"beiral", ht:26, cunhal:true, friso:[222,206], base:["lisa","concreto",16],
    vaos:[PT(26,44,170,{arco:"pleno",cor:"madeira-escura"}),J(88,64,42,106,{arco:"pleno",cor:"madeira-escura",folha:"vidro"}),J(150,64,42,106,{arco:"pleno",cor:"madeira-escura",folha:"vidro"})] },
  { x:3556, nome:"antiga Delegacia", W:520, H:212, cor:"fachada-azul", cob:"reta", ht:28, cunhal:true, friso:[188], base:["lisa","branco",12],
    vaos:[J(42,58,56,88,{...verde,folha:"vidro"}),J(134,58,56,88,{...verde,folha:"vidro"}),PT(234,56,130,verde),J(334,58,56,88,{...verde,folha:"vidro"}),J(424,58,56,88,{...verde,folha:"vidro"})] },
  { x:4350, nome:"Casa do Artesão", W:420, H:176, cor:"fachada-rosa", cob:"reta", ht:24, base:["lisa","fachada-rosa",36], vaos:[PT(40,48,122),J(132,58,48,66,{folha:"vidro"}),PT(226,48,122),J(322,58,48,66,{folha:"vidro"})] }
];
const LARGO_W = 5080, PARA_MEIO = { x:2365, vai:"meio", vx:200, lb:"Rua do Meio" }, NA_CAMARA = { x:3386, fala:"camara", lb:"Antiga Câmara" }, PARA_PRACA = { x:1230, vai:"praca", vx:200, lb:"Praça 14 de Novembro" }, PARA_BAIXO = { x:4213, vai:"baixo", vx:200, lb:"Rua de Baixo" };
function serraEMata(){
  hillBand(40,-250,120,M.serra,.25); hillBand(120,-150,90,M.mata,.45);
  for(let x=Math.floor(V0/90)*90;x<V1+60;x+=90){ const r = ((x*31)%97+97)%97; copa(x+r*.4,-170-r*.7,36+r*.16,r%2?M["mata-escura"]:M.mata,M["folha-viva"]); }
  rect(V0,-120,V1-V0,120,M.mata);
}
function drawPlace(id, now){ janela(); if(id==="sala") drawSala(now); else if(id==="mirante") drawMirante(now); else if(id==="barragem") drawBarragem(now); else if(id==="meio") drawMeio(now); else if(id==="praca") drawPraca(now); else if(id==="baixo") drawBaixo(); else drawLargo(); }
function drawLargo(){
  /* céu */
  nuvens([[300,-470,1.1],[1240,-560,1.3],[2060,-520,1],[2980,-590,1.2],[3900,-540,1.1],[4700,-600,1.3],[700,-900,1.3],[1900,-1000,1.1],[3300,-960,1.3],[4400,-1020,1]]);
  serraEMata();
  /* casas e jardim, da Rua Coronel Raimundo à Casa do Artesão */
  if(visto(-200,60)) arvore(-20,-4,260);
  if(visto(20,250)) ruaFundo(40,190,["fachada-rosa","fachada-amarela","fachada-creme"],["fachada-azul","fachada-ocre","cal"]);
  if(visto(230,1110)){
    arvore(1030,-56,290); arvore(300,-56,220); ctx.save(); ctx.translate(480,-62); ctx.scale(.88,.88); matriz(0,0); ctx.restore();
    rect(236,-66,860,66,M.rocha); for(let r=0;r<4;r++) for(let x=238+(r%2)*14,i=0;x<1080;x+=29,i++) rect(x,-63+r*15.6,26,13,(i*5+r*3)%4===0?M.concreto:(i+r)%3?luz("rocha"):sombra("rocha"));
    rect(232,-73,868,9,M.concreto); rect(232,-64,868,2,escuro("rocha")); sebe(240,470,-73,22); sebe(872,1088,-73,22);
    /* escada do adro */
    for(let k=0;k<7;k++){ rect(612-k*5,-72+k*10.3,116+k*10,10.3,k%2?luz("concreto"):M.concreto); rect(612-k*5,-72+k*10.3,116+k*10,2.5,M.cal); }
    ln(M.grafite,4,608,-108,578,-36,578,0); ln(M.grafite,4,732,-108,762,-36,762,0);
    palmeira(880,-14,300); palmeira(1016,-14,370); palmeira(1068,-20,290); rect(850,-22,246,22,M["folha-viva"]); sebe(850,1096,2,22); flores(860,1090,-18,["branco","ouro"]);
    rect(270,-24,190,24,M["folha-viva"]); pedestal(364,-14); sebe(270,460,2,20); flores(278,456,-16,["fachada-rosa","branco","ouro"]);
  }
  /* passagem para a praça do coreto; à direita, o muro branco da Casa do Anhanguera */
  if(visto(1090,1480)){ rect(1096,-150,264,150,M.grama); rect(1348,-120,124,120,M.mata); arvore(1132,-120,220); arvore(1330,-128,240); coretoLonge(1240,-136); pg(M.concreto, 1110,0, 1206,-136, 1276,-136, 1348,0); for(let k=1;k<11;k++){ const t=k/11, a=1110+96*t, z=1348-72*t; rect(a+4,-136*t,z-a-8,4.5-3*t,k%2?M.cinza:luz("cinza")); } pg(M.rocha, 1096,0, 1096,-92, 1200,-140, 1200,-130, 1112,0);
    rect(1346,-74,126,74,M.cal); rect(1346,-12,126,12,M.rocha); rect(1342,-82,130,9,M.telha); rect(1342,-74,130,3,escuro("telha")); }
  if(visto(1450,1860)){ anhanguera(1470,0); /* a placa do jogo, na parede */ rect(1725,-112,24,18,M["madeira-escura"]); rect(1727,-110,20,14,M["fachada-creme"]); rect(1730,-107,14,2,M.fuligem); rect(1730,-102,10,2,M.fuligem); }
  if(visto(1810,2280)) casarao(1830,0);
  if(visto(2230,2500)) ruaFundo(2234,262,["cal","fachada-rosa","fachada-amarela"],["cal","fachada-azul","fachada-salmao"]);
  if(visto(4076,4350)) ruaFundo(4080,266,["fachada-azul","fachada-creme","fachada-rosa"],["fachada-salmao","cal","fachada-verde"]);
  for(const c of CASAS) if(visto(c.x-20,c.x+c.W+20)) casa(c.x,0,c);
  if(visto(3200,3570)) camara(3216,0);
  if(visto(4760,6400)){ rect(4770,-60,1700,60,M.grama); arvore(4830,-10,300); arvore(5010,-10,250); sebe(4774,6400,2,26); }
  /* chão, e na frente dele o que fica na calçada */
  rua(); escondidos();
  for(const x of LAMPIOES) if(visto(x-30,x+30)) lampiao(x,14,232);
  for(const [x,a,b] of PLACAS) if(visto(x-140,x+140)) placa(x,16,a,b);
}
/* postes e placas nunca ficam na frente de porta */
const LAMPIOES = [250, 1104, 1826, 2492, 3552, 4342, 5010], PLACAS = [[948,"Igreja Matriz","de Santa Ana"],[1404,"Casa do","Anhanguera"],[4890,"Casa do Artesão"]];
/* onde o Taperá pousa: lampião, beiral, muro e platibanda */
const POUSOS = LAMPIOES.map(x=>[x,-268]).concat([[446,-92],[800,-73],[1600,-248],[1740,-248],[1950,-370],[2140,-370],[2600,-318],[2740,-318],[2900,-318],[3110,-296],[3300,-266],[3470,-266],[3690,-247],[3950,-247],[4050,-247],[4460,-207],[4680,-207]]);

/* ===== Rua do Meio, do Casarão ao Largo de São Bento: lado ímpar. Cor, andares e vãos conferidos em foto; larguras aproximadas, e nem toda casa entra.
   O mosteiro não é desenhado: o lugar exato não está provado ===== */
const mad = { cor:"madeira", mold:"madeira-escura" }, azul = { cor:"esquadria-azul", mold:"fachada-azul" }, vbr = { cor:"branco", folha:"vidro" }, verdeT = { cor:"esquadria-verde", mold:"esquadria-verde" }, ocre = { cor:"fachada-ocre", mold:"fachada-ocre" };
const RUA = [
  { x:190, nome:"n.º 15", W:520, H:284, cor:"cal", cob:"beiral", ht:46, base:["lisa","concreto",12], vaos:[...[34,112,190].map(q=>PT(q,46,124,mad)),J(296,72,46,54,{...mad,folha:"vidro"}),PT(420,56,134,mad),...[36,114,192,296,424].map(q=>J(q,182,44,66,{...mad,folha:"vidro"}))] },
  { x:710, nome:"n.º 33", W:470, H:204, cor:"fachada-amarela", cob:"beiral", ht:38, cunhal:true, base:["lisa","fachada-ocre",46], vaos:[...[38,126,214,302].map(q=>J(q,72,48,86,vbr)),PT(396,50,132,{cor:"cal",folha:"trelica"})] },
  { x:1180, nome:"n.º 39", W:440, H:204, cor:"cal", cob:"beiral", ht:42, base:["lisa","fachada-azul",26], vaos:[J(36,62,42,88,{...azul,folha:"trelica"}),J(122,62,46,88,{...azul,folha:"trelica"}),PT(214,52,134,azul),J(316,50,72,112,{...azul,folha:"trelica"})] },
  { x:1620, nome:"n.º 51", W:350, H:196, cor:"cal", cob:"beiral", ht:46, base:["lisa","fachada-azul",26], vaos:[J(44,58,50,72,{...azul,folha:"veneziana"}),J(150,58,50,72,{...azul,folha:"veneziana"}),J(260,58,40,72,{...azul,folha:"veneziana"})] },
  { x:2226, nome:"n.º 71", W:500, H:204, cor:"fachada-creme", cob:"beiral", ht:38, base:["lisa","fachada-ocre",46], vaos:[PT(34,66,140,verdeT),PT(152,52,130,verdeT),...[256,336,416].map(q=>J(q,60,44,86,{...verdeT,folha:"vidro"}))] },
  { x:2726, nome:"n.º 97", W:420, H:212, cor:"fachada-creme", cob:"beiral", ht:36, friso:[190], base:["pedra","fachada-amarela",44], vaos:[J(36,62,44,94,{...verdeT,folha:"veneziana"}),J(112,62,44,94,{...verdeT,folha:"veneziana"}),PT(196,48,138,verdeT),J(304,62,60,94,{...verdeT,folha:"veneziana"})] },
  { x:3146, nome:"n.º 105", W:440, H:212, cor:"cal", cob:"beiral", ht:36, friso:[190], base:["lisa","fachada-rosa",56], respiro:[40,110,276], vaos:[J(34,72,42,90,{cor:"madeira",mold:"esquadria-verde"}),J(104,72,42,90,{cor:"madeira",mold:"esquadria-verde"}),PT(182,52,144,verdeT),J(266,72,64,90,{cor:"madeira-escura",mold:"esquadria-verde"}),PT(368,50,144,verdeT)] },
  { x:3586, nome:"n.º 129", W:380, H:186, cor:"fachada-salmao", cob:"beiral", ht:40, friso:[44], cunhal:true, vaos:[PT(26,44,122,verdeT),J(136,62,46,72,vbr),J(256,62,62,72,vbr)] },
  { x:4060, nome:"n.º 80", W:380, H:192, cor:"cal", cob:"beiral", ht:52, base:["lisa","concreto",10], vaos:[PT(56,62,138,ocre),J(178,58,50,84,{...vbr,mold:"fachada-ocre",arco:"baixo"}),J(286,58,50,84,{...vbr,mold:"fachada-ocre",arco:"baixo"})] },
  { x:5060, nome:"Casa do Padre", W:380, H:236, cor:"cal", cob:"reta", ht:24, cunhal:true, friso:[208,70], base:["lisa","fachada-rosa",66], respiro:[50,176,300], vaos:[...[40,166,290].map(q=>J(q,88,48,100,{...vbr,mold:"fachada-rosa"}))] }
];
const MEIO_W = 5560, ESPIA_XY = [1532,-116], BARRO_XY = [4905,-6], PLACA_X = 4004, EST_X = 4700, LAMP_M = [182, 706, 1974, 2722, 3582, 4470, 5030];
/* frei Agostinho sentado, fazendo uma imagem: desenho próprio do jogo, no plano, sem copiar a escultura que existe lá */
function estatua(x, b){
  const c = "fuligem"; pg(M.palha, x-42,b, x-42,b-104, x+42,b-104, x+42,b); rect(x+16,b-104,26,104,sombra("palha")); rect(x-48,b-112,96,9,luz("palha")); rect(x-50,b-6,100,6,M.concreto);
  const y = b-112; rect(x-36,y-7,72,7,M.grafite);
  rect(x-32,y-58,15,51,M[c]); rect(x-23,y-58,6,51,M.grafite); rect(x-34,y-62,19,5,luz(c)); pg(luz(c), x-31,y-62, x-29,y-92, x-24.5,y-99, x-20,y-92, x-18,y-62); circ(x-24.5,y-99,4,luz(c));
  pg(M[c], x-6,y-7, x-10,y-34, x+2,y-46, x+4,y-72, x+16,y-80, x+27,y-70, x+31,y-36, x+28,y-7); pg(M.grafite, x+14,y-7, x+18,y-40, x+20,y-76, x+27,y-70, x+31,y-36, x+28,y-7); ln(luz(c),2,x-3,y-30,x+10,y-12); ln(luz(c),2,x+4,y-40,x+14,y-22);
  ln(M[c],8,x+10,y-62,x-6,y-60); ln(M[c],8,x-6,y-60,x-17,y-70); el(x+8,y-90,8.5,10.5,luz(c)); pg(M[c], x+4,y-99, x+14,y-100, x+18,y-88, x+14,y-80, x+11,y-90); el(x+1,y-88,2.4,2,luz(c));
}
/* a janela de treliça: os olhos ficam atrás da madeira. Com movimento reduzido, ficam abertos e parados */
let OLHOS = null;
function olhosNaJanela(now){
  if(OLHOS.t==null) OLHOS.t = now;
  const t = now-OLHOS.t, [x,y] = ESPIA_XY, f = jogo.reduced ? 1 : t<300 ? t/300 : [900,1150,2100].some(q=>t>q && t<q+130) ? .08 : 1;
  ctx.save(); ctx.beginPath(); ctx.rect(x-33,y-32,66,64); ctx.clip(); rect(x-33,y-32,66,64,M.fuligem);
  for(const g of [-15,15]){ el(x+g,y,11,13*f,M.branco); if(f>.3) circ(x+g+Math.max(-4,Math.min(4,(L.x-x)*.08)),y+3,5,M.grafite); }
  for(let q=-80;q<150;q+=16){ ln(M["esquadria-azul"],2.6,x-33+q,y-32,x+31+q,y+32); ln(M["esquadria-azul"],2.6,x-33+q,y+32,x+31+q,y-32); }
  ctx.restore();
  if(Math.abs(L.x-x)>220){ OLHOS = null; return; }
  if(t>(jogo.reduced ? 2600 : 3000) && !jogo.locked){ OLHOS = null; jogo.findSecret("espia"); jogo.setGoal();
    jogo.open('<div class="speaker">'+mascote("surpreso")+'<div><div class="who">Segredo: Quem espia?</div><p>'+SECRET_INFO.espia[2]+'</p></div></div>'+janelaQueEspia()+CONT("Continuar")); botao(); jogo.DISMISS = true; }
}
const janelaQueEspia = ()=>quadro(320,130,"Dois olhos atrás de uma janela de treliça azul", R(0,0,320,130,M.cal)+R(84,8,152,116,M["fachada-azul"])+R(94,16,132,100,M.fuligem)+[132,188].map(x=>E(x,64,19,23,M.branco)+E(x+2,68,8.5,10,M.grafite)+E(x+5,64,2.6,3,M.branco)).join("")
  +'<svg x="94" y="16" width="132" height="100" viewBox="0 0 132 100">'+Array.from({length:15},(_,k)=>T("M"+(k*18-110)+" 0 l100 100 M"+(k*18-110)+" 100 l100 -100",M["esquadria-azul"],3)).join("")+'</svg>'+R(157,16,6,100,M["fachada-azul"]));
function drawMeio(now){
  nuvens([[300,-500,1.1],[1100,-560,1.3],[1900,-520,1],[2700,-590,1.2],[3500,-540,1.1],[4300,-600,1.3],[5100,-540,1.1],[700,-900,1.3],[1900,-1000,1.1],[3300,-960,1.3],[4600,-1020,1]]);
  serraEMata();
  if(visto(-260,190)) casarao(-226,0);
  if(visto(1960,2240)) ruaFundo(1974,248,["cal","fachada-azul","fachada-creme"],["fachada-creme","fachada-rosa","cal"]);
  /* Largo de São Bento: muro de pedra com palmeiras atrás, jardim e estátua */
  if(visto(3950,5700)){
    arvore(4016,-10,230); for(const [x,h] of [[4530,380],[4592,430],[4770,440],[4838,390],[4960,420]]) palmeira(x,-60,h);
    rect(4440,-104,620,104,M.rocha); for(let r=0;r<6;r++) for(let x=4442+(r%2)*13,i=0;x<5052;x+=27,i++) rect(x,-101+r*16.5,24,14,(i*5+r*3)%4===0?M.concreto:(i+r)%3?luz("rocha"):sombra("rocha")); rect(4436,-110,626,8,M.concreto);
    rect(4450,-20,604,20,M["folha-viva"]); sebe(4456,4640,-2,24); sebe(4760,4860,-2,24); sebe(4940,5050,-2,24); flores(4460,4636,-18,["fachada-rosa","branco"]); flores(4764,4856,-18,["branco","ouro"]);
    arvore(5510,-6,280);
  }
  for(const c of RUA) if(visto(c.x-20,c.x+c.W+20)) casa(c.x,0,c);
  if(visto(1180,1980)) for(const x of [1180,1604,1954]) rect(x,-190,16,190,M["fachada-azul"]);
  if(OLHOS && visto(1480,1590)) olhosNaJanela(now);
  rua();
  if(visto(EST_X-80,EST_X+80)) estatua(EST_X,8);
  /* na ladeira, a parede que o aluno levanta */
  if(visto(1940,2340)) obraNaRua(now);
  /* a placa do jogo */
  if(visto(PLACA_X-90,PLACA_X+90)){ for(const q of [-44,38]) rect(PLACA_X+q,-60,6,74,M.grafite); rect(PLACA_X-62,-116,124,62,M["madeira-escura"]); rect(PLACA_X-58,-112,116,54,M["fachada-creme"]); txt("Fundada por",PLACA_X,-100,12,M.fuligem,"center",800); txt("Suzana Dias.",PLACA_X,-86,12,M.fuligem,"center",800); txt("Vila desde 1625.",PLACA_X,-70,12,M.fuligem,"center",800); }
  if(!sumiu("barro") && visto(BARRO_XY[0]-40,BARRO_XY[0]+40)){ const [x,y] = BARRO_XY; pg(M.telha, x-9,y+8, x-10,y-6, x-4,y-18, x+4,y-19, x+9,y-8, x+8,y+8, x+2,y+3, x-3,y+8); pg(sombra("telha"), x+1,y-18, x+4,y-19, x+9,y-8, x+8,y+8, x+2,y+3); ln(escuro("telha"),1.6,x-7,y-5,x+6,y-2); }
  for(const x of LAMP_M) if(visto(x-30,x+30)) lampiao(x,14,232);
  if(visto(4300,4700)) placa(4566,16,"Largo de","São Bento");
}
const POUSOS_M = LAMP_M.map(x=>[x,-268]).concat([[330,-314],[560,-314],[850,-226],[1050,-226],[1300,-230],[1460,-230],[1790,-226],[2350,-226],[2560,-226],[2860,-232],[3040,-232],[3300,-232],[3480,-232],[3760,-210],[4180,-228],[4330,-228],[4840,-110],[5180,-265],[5340,-265]]);

/* ===== Praça 14 de Novembro: lateral da Matriz, casas do lado sul, coreto e começo da Rua de Cima. Cor, andares e vãos conferidos em foto; larguras aproximadas ===== */
const vidroB = { cor:"branco", folha:"vidro" }, azulV = { cor:"esquadria-azul", mold:"branco" }, brownV = { cor:"madeira-escura", mold:"madeira" };
const PRACA = [
  { x:-340, nome:"lateral da Matriz", W:410, H:300, cor:"fachada-amarela", cob:"beiral", ht:50, friso:[160,14], cunhal:true, vaos:[J(60,190,36,66,{arco:"baixo",cor:"grafite"}),J(290,190,36,66,{arco:"baixo",cor:"grafite"}),PT(170,60,120,{arco:"baixo",cor:"madeira-escura"})] },
  { x:240, nome:"n.º 15 a 25", W:560, H:178, cor:"fachada-rosa", cob:"beiral", ht:42, base:["lisa","fachada-rosa",40], vaos:[PT(36,50,124,mad),PT(142,50,124,mad),PT(248,50,124,mad),PT(376,46,128,mad),J(466,62,50,68,{cor:"madeira",mold:"esquadria-verde"})] },
  { x:800, nome:"n.º 43", W:260, H:290, cor:"fachada-creme", cob:"beiral", ht:40, base:["lisa","branco",14], vaos:[PT(30,52,134,azulV),J(116,62,44,74,azulV),J(194,62,44,74,azulV),...[34,116,194].map(q=>J(q,176,44,84,{...azulV,folha:"vidro",sacada:"cinza-claro"}))] },
  { x:1060, nome:"casa verde", W:270, H:178, cor:"fachada-verde", cob:"reta", ht:20, vaos:[J(44,62,46,76,{...vidroB,arco:"pleno"}),PT(166,56,122,mad)] },
  { x:1330, nome:"sobrado creme", W:240, H:262, cor:"fachada-creme", cob:"beiral", ht:34, base:["lisa","fachada-rosa",26], vaos:[PT(30,54,130,brownV),J(128,62,66,70,{cor:"branco",mold:"madeira-escura",folha:"trelica"}),J(38,186,58,44,brownV),J(142,186,58,44,brownV)] },
  { x:1570, nome:"casa amarela", W:300, H:182, cor:"fachada-amarela", cob:"beiral", ht:42, base:["lisa","concreto",14], vaos:[PT(34,52,126,verdeT),J(138,66,42,62,vidroB),J(224,66,42,62,vidroB)] },
  { x:1870, nome:"casa branca", W:290, H:186, cor:"cal", cob:"beiral", ht:46, base:["lisa","madeira",22], vaos:[J(34,66,48,62,mad),PT(122,52,128,mad),J(214,66,48,62,mad)] },
  { x:2880, nome:"casa de janela azul", W:270, H:180, cor:"cal", cob:"beiral", ht:42, base:["lisa","fachada-creme",24], vaos:[J(34,62,44,66,azul),PT(112,48,124,azul),J(196,62,44,66,azul)] },
  { x:3150, nome:"casa com mesas", W:480, H:190, cor:"fachada-rosa", cob:"beiral", ht:40, cunhal:true, base:["lisa","fachada-rosa",30], vaos:[PT(36,54,130,brownV),J(136,60,54,76,brownV),PT(246,54,130,brownV),J(350,60,54,76,brownV)] },
  { x:3910, nome:"Rua de Cima", W:520, H:196, cor:"cal", cob:"beiral", ht:44, base:["lisa","concreto",12], vaos:[J(46,62,54,76,{...vidroB,mold:"esquadria-verde",arco:"baixo"}),PT(158,54,130,verdeT),J(278,62,54,76,{...vidroB,mold:"esquadria-verde",arco:"baixo"}),J(406,62,54,76,{...vidroB,mold:"esquadria-verde",arco:"baixo"})] }
];
const PRACA_W = 4500, CORETO_X = 2400, BANCO_X = 2690, PENA_XY = [1478,-268], LAMP_C = [214,1322,2204,2864,3640,3896];
function banco(x, b){ for(const q of [-44,36]) rect(x+q,b-34,8,34,M.grafite); for(const y of [36,58,70]) rect(x-52,b-y,104,8,M.madeira); for(const y of [30,52,64]) rect(x-52,b-y,104,2,escuro("madeira")); for(const q of [-44,36]) rect(x+q,b-70,6,38,M.grafite); }
/* coreto: base clara com painéis amarelos, colunas e guarda-corpo azuis, cobertura amarela de pontas erguidas. Desenho próprio do jogo */
function coreto(x, b, luzes){
  const A = "fachada-amarela", Z = "esquadria-azul";
  rect(x-140,b-8,280,8,sombra("concreto")); rect(x-126,b-62,252,56,M.cal); rect(x+40,b-62,86,56,luz("cal")); rect(x-132,b-68,264,8,M.branco);
  for(const q of [-112,-22,68]) rect(x+q,b-52,44,38,M[A]); for(let k=0;k<4;k++) rect(x+126+k*11,b-54+k*12,14,54-k*12,k%2?M.concreto:luz("concreto"));
  if(luzes){ ctx.globalAlpha = .55; pg(M.ouro, x-118,b-222, x+118,b-222, x+118,b-68, x-118,b-68); ctx.globalAlpha = 1; }
  for(const q of [-118,-62,54,110]){ rect(x+q,b-222,8,154,M[Z]); rect(x+q+5,b-222,3,154,escuro(Z)); rect(x+q-3,b-226,14,6,M[A]); }
  rect(x-118,b-112,236,5,M[Z]); for(let q=-110;q<112;q+=9) rect(x+q,b-108,2.500,40,M[Z]); rect(x-118,b-74,236,4,M[Z]);
  for(let k=0;k<8;k++){ ctx.fillStyle = M[Z]; ctx.beginPath(); ctx.arc(x-103+k*29.500,b-221,12,0,Math.PI); ctx.fill(); }
  pg(M[A], x-142,b-240, x-118,b-226, x+118,b-226, x+142,b-240, x+104,b-252, x+18,b-308, x-18,b-308, x-104,b-252); pg(sombra(A), x+20,b-226, x+118,b-226, x+142,b-240, x+104,b-252, x+18,b-308, x,b-308); pg(luz(A), x-60,b-226, x-34,b-268, x,b-292, x+34,b-268, x+60,b-226);
  rect(x-20,b-314,40,7,M[A]); rect(x-1.500,b-368,3,56,M.grafite); pg(M.grafite, x+1,b-364, x+24,b-358, x+1,b-350); circ(x,b-318,4,M.grafite);
  for(const q of [-84,-28,28,84]) circ(x+q,b-206,luzes?6:4,luzes?M.ouro:M.creme);
}
/* a banda: a tarde escurece, a luz do coreto acende e as notas sobem. Com movimento reduzido, tudo aparece parado */
let BANDA = null;
const noCoreto = folga=>L.x>CORETO_X-150-folga && L.x<BANCO_X+folga;
function bandaNoCoreto(now, camada){
  const t = now-BANDA.t, f = jogo.reduced ? 1 : Math.min(1,t/900)*Math.max(0,Math.min(1,(5600-t)/500));
  if(camada==="noite"){ ctx.globalAlpha = .42*f; rect(V0,-1200,V1-V0,1200,M.fuligem); ctx.globalAlpha = 1; return; }
  for(let k=0;k<7;k++){ const q = jogo.reduced ? .15+k*.12 : (t/3200+k/7)%1, a = jogo.reduced ? 1 : f*Math.min(1,q*6)*Math.min(1,(1-q)*3); if(a<=0) continue;
    const x = CORETO_X-150+k*50+(jogo.reduced?0:Math.sin(t/420+k)*12), y = -250-q*210; ctx.globalAlpha = a;
    for(const [c,g] of [[M["madeira-escura"],4],[M.ouro,0]]){ el(x,y,10+g/2,7.500+g/2,c); rect(x+7-g/2,y-36-g/2,3.500+g,36+g,c); if(k%2) rect(x+7-g/2,y-36-g/2,17+g,6+g,c); } }
  ctx.globalAlpha = 1;
  if(t>5600 && !jogo.locked){ BANDA = null; jogo.findSecret("banda"); jogo.setGoal();
    jogo.open('<div class="speaker">'+mascote("surpreso")+'<div><div class="who">Segredo: A banda</div><p>'+SECRET_INFO.banda[2]+'</p></div></div>'+coretoAceso()+CONT("Continuar")); botao(); jogo.DISMISS = true; }
}
const coretoAceso = ()=>quadro(320,140,"O coreto com a luz acesa e notas de música", R(0,0,320,140,M.fuligem)+R(0,118,320,22,M.grafite)+R(104,44,112,54,M.ouro)+R(98,98,124,22,M.cal)+[104,140,176,212].map(x=>R(x,42,5,56,M["esquadria-azul"])).join("")+R(104,76,112,3,M["esquadria-azul"])+D("M84 44 L148 10 H172 L236 44z",M["fachada-amarela"])+D("M160 10 H172 L236 44 H176z",sombra("fachada-amarela"))
  +[[52,70],[74,36],[250,30],[274,66]].map(([x,y])=>E(x,y,7,5,M.ouro)+R(x+4.500,y-24,2.600,24,M.ouro)+R(x+4.500,y-24,12,4,M.ouro)).join(""));
function drawPraca(now){
  nuvens([[300,-470,1.1],[1240,-560,1.3],[2060,-520,1],[2980,-590,1.2],[3900,-540,1.1],[700,-900,1.3],[1900,-1000,1.1],[3300,-960,1.3],[4400,-1020,1]]); serraEMata();
  if(visto(40,260)) arvore(150,-10,250);
  if(visto(2100,2920)){ rect(2160,-60,720,60,M.grama); arvore(2216,-14,330); arvore(2830,-14,320); arvore(2570,-30,240); sebe(2164,2280,0,24); sebe(2530,2876,0,24); flores(2170,2276,-16,["fachada-rosa","branco"]); flores(2536,2872,-16,["fachada-rosa","branco","fachada-rosa"]); }
  if(visto(3620,3920)) ruaFundo(3636,268,["fachada-creme","fachada-rosa","cal"],["cal","fachada-azul","fachada-amarela"]);
  for(const c of PRACA) if(visto(c.x-20,c.x+c.W+20)) casa(c.x,0,c);
  if(visto(4400,5400)){ arvore(4560,-8,300); arvore(4760,-8,260); }
  if(BANDA){ if(BANDA.t==null){ BANDA.t = now; SFX.banda(); } if(!noCoreto(260)) BANDA = null; }
  if(BANDA) bandaNoCoreto(now,"noite");
  rua(); if(visto(CORETO_X-180,CORETO_X+200)) coreto(CORETO_X,8,!!BANDA);
  if(visto(BANCO_X-60,BANCO_X+60)) banco(BANCO_X,14);
  /* guarda-sóis da casa com mesas */
  if(visto(3180,3620)) for(const x of [3318,3536]){ rect(x-2,-126,4,138,M.madeira); pg(M["roupa-laranja"], x-60,-104, x,-140, x+60,-104); pg(sombra("roupa-laranja"), x,-140, x+60,-104, x+14,-104); rect(x-34,-32,68,6,M["madeira-escura"]); for(const q of [-26,22]) rect(x+q,-28,4,40,M.grafite); }
  if(!sumiu("pena") && visto(PENA_XY[0]-20,PENA_XY[0]+20)){ const [x,y] = PENA_XY; pg(M.fuligem, x-13,y+9, x-7,y-5, x+6,y-13, x+13,y-12, x+9,y-2, x-3,y+7); ln(M["cinza-claro"],1.5,x-15,y+12,x+9,y-9); }
  for(const x of LAMP_C) if(visto(x-30,x+30)) lampiao(x,14,232);
  if(visto(1900,2260)) placa(2116,16,"Praça 14 de","Novembro"); if(visto(3620,3900)) placa(3768,16,"Rua de Cima");
  if(BANDA) bandaNoCoreto(now,"notas");
}
const POUSOS_C = LAMP_C.map(x=>[x,-268]).concat([[420,-222],[640,-222],[930,-332],[1190,-208],[1420,-298],[1720,-226],[2010,-234],[2300,-240],[3010,-224],[3260,-232],[3440,-232],[4060,-242],[4290,-242]]);

/* ===== Rua de Baixo (Suzana Dias): só o trecho do Cine Teatro, conferido em foto ===== */
const BAIXO_W = 1700, ENTRADA_XY = [820,6], CINE_X = 340, LAMP_B = [250, 958, 1580], BAIXO = [
  { x:CINE_X, nome:"Cine Teatro", W:570, H:252, cor:"fachada-ocre", cob:"curva", ht:44, base:["pedra","madeira",52], friso:[232], vaos:[J(54,70,54,134,{...brownV,mold:"branco",arco:"pleno"}),PT(248,74,204,{cor:"madeira-escura",arco:"pleno"}),J(462,70,54,134,{...brownV,mold:"branco",arco:"pleno"})] },
  { x:980, nome:"casa rosa", W:320, H:190, cor:"fachada-salmao", cob:"reta", ht:26, base:["lisa","fachada-rosa",34], vaos:[PT(30,50,130,verdeT),J(128,62,48,76,{...verdeT,folha:"vidro"}),PT(226,50,130,verdeT)] },
  { x:1300, nome:"casa azul", W:260, H:184, cor:"fachada-azul", cob:"reta", ht:24, base:["lisa","branco",14], vaos:[J(36,62,50,72,vidroB),PT(150,54,126,{cor:"branco"})] } ];
function drawBaixo(){
  nuvens([[200,-500,1.1],[900,-580,1.3],[1500,-540,1],[500,-900,1.2],[1300,-980,1.1]]); serraEMata();
  if(visto(-100,320)){ arvore(60,-8,290); arvore(210,-8,230); }
  for(const c of BAIXO) if(visto(c.x-20,c.x+c.W+20)) casa(c.x,0,c);
  if(visto(CINE_X-20,CINE_X+600)){ for(const q of [0,146,398,544]){ rect(CINE_X+q,-250,26,250,M.branco); rect(CINE_X+q+20,-250,6,250,sombra("branco")); } txt("Cine Teatro",CINE_X+285,-276,22,M["madeira-escura"],"center",800); }
  if(visto(1560,2400)){ arvore(1660,-8,280); arvore(1850,-8,300); sebe(1570,2400,2,26); }
  rua();
  if(!sumiu("entrada")){ const [x,y] = ENTRADA_XY; ctx.save(); ctx.translate(x,y); ctx.rotate(-.16); rect(-15,-8,30,15,M["fachada-ocre"]); rect(-15,-8,30,2,sombra("fachada-ocre")); rect(6,-6,1.500,11,M.creme); pg(M.creme, -9,-4, -1,0, -9,4); ctx.restore(); }
  for(const x of LAMP_B) if(visto(x-30,x+30)) lampiao(x,14,232);
  if(visto(1000,1300)) placa(1132,16,"Rua de Baixo","Suzana Dias");
}

/* ===== mirante do Morro do Major: quem olha está de frente para o sul, com o rio e a barragem à esquerda.
   Sem foto do mirante: a cruz e o chão são aproximados, e a barragem parece mais perto do que é ===== */
const em = (x,b,e,f)=>{ ctx.save(); ctx.translate(x,b); ctx.scale(e,e); f(); ctx.restore(); };
const V = { cor:"esquadria-verde" }, VV = { cor:"esquadria-verde", folha:"vidro" }, VM = { cor:"madeira-escura", mold:"madeira-escura" };
const TIPOS = [
  c=>({ W:190, H:170, cor:c, cob:"beiral", ht:44, vaos:[PT(20,46,118,V),J(94,58,30,60,VV),J(144,58,30,60,VV)] }),
  c=>({ W:130, H:166, cor:c, cob:"beiral", ht:40, vaos:[PT(16,44,116,V),J(80,58,32,60,VV)] }),
  ()=>({ W:250, H:164, cor:"cal", cob:"beiral", ht:52, vaos:[J(24,62,42,46,VM),PT(102,48,114,VM),J(182,62,42,46,VM)] }),
  c=>({ W:200, H:280, cor:c, cob:"beiral", ht:50, friso:[150], vaos:[PT(18,44,120,V),J(80,56,40,64,VV),PT(138,44,120,V),J(20,176,40,70,VV),J(80,176,40,70,VV),J(140,176,40,70,VV)] }) ];
const FILAS = [ /* cada rua: começo, chão, tamanho e as casas (tipo e cor) */
  [880,-268,.3,[[2],[1,"fachada-rosa"],[0,"fachada-azul"],[1,"fachada-amarela"],[0,"fachada-rosa"],[0,"fachada-amarela"],[2],[0,"fachada-ocre"],[1,"fachada-azul"],[0,"fachada-verde"],[0,"fachada-creme"],[2],[1,"fachada-salmao"]]],
  [1092,-184,.34,[[0,"fachada-rosa"],[1,"fachada-amarela"],[0,"fachada-azul"],[0,"fachada-salmao"],[3,"fachada-ocre"],[1,"fachada-rosa"],[2],[0,"fachada-verde"],[1,"fachada-creme"],[0,"fachada-amarela"]]],
  [596,-92,.38,[[0,"fachada-azul"],[1,"fachada-rosa"],[0,"fachada-amarela"],[2],[0,"fachada-salmao"],[1,"fachada-verde"],[0,"fachada-rosa"],[3,"fachada-azul"],[1,"fachada-amarela"],[2],[0,"fachada-creme"],[0,"fachada-rosa"],[1,"fachada-ocre"],[0,"fachada-verde"]]] ]
  .map(([x,b,e,cs])=>{ const v = cs.map(([t,c],i)=>{ const o = TIPOS[t](c), q = { x, o }; x += o.W*e+(i%4===3?26:0); return q; }); return { b, e, v, x1:x }; });
function leitoDoRio(c, c2){
  ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(172,-300); ctx.lineTo(392,-300); ctx.bezierCurveTo(430,-220,470,-130,520,-20); ctx.lineTo(20,-20); ctx.bezierCurveTo(60,-130,130,-220,172,-300); ctx.fill();
  for(let k=0;k<26;k++){ const t = ((k*37)%26)/26, y = -276+t*236, a = 166-t*120, z = 398+t*110, w = 16+t*22, x = a+14+((k*61)%100)/100*(z-a-w-28); rect(x,y,w,2+t*1.6,c2); }
}
function barragem(){
  rect(110,-392,330,16,M["cinza-claro"]); rect(110,-376,330,5,M.cinza); rect(110,-372,330,76,M.concreto);
  for(let k=0;k<4;k++){ const x = 146+k*66; rect(x,-364,46,68,sombra("concreto")); rect(x,-364,46,18,M.chumbo); if(k===1||k===2){ pg(M.branco, x+2,-346, x+44,-346, x+50,-288, x-4,-288); for(const q of [9,21,33]) rect(x+q,-342,3,50,M["cinza-claro"]); } else rect(x,-346,46,50,escuro("concreto")); }
  for(let k=0;k<5;k++){ const x = 126+k*66; rect(x,-398,20,104,M.concreto); rect(x+13,-398,7,104,sombra("concreto")); rect(x-3,-402,26,6,M.cal); }
  for(let k=0;k<9;k++) el(182+k*24,-290+(k%2)*4,16,5,M.branco);
}
/* a paisagem: serra, morro, barragem, rio e as três ruas do Centro */
function vista(){
  ctx.fillStyle = M.serra; ctx.beginPath(); ctx.moveTo(-1500,0); ctx.lineTo(-1500,-400); ctx.quadraticCurveTo(-500,-470,150,-412); ctx.quadraticCurveTo(480,-470,820,-420); ctx.quadraticCurveTo(1500,-520,2300,-440); ctx.lineTo(4000,-430); ctx.lineTo(4000,0); ctx.fill();
  ctx.fillStyle = M.mata; ctx.beginPath(); ctx.moveTo(430,0); ctx.lineTo(430,-370); ctx.quadraticCurveTo(900,-380,1280,-458); ctx.quadraticCurveTo(1750,-470,2300,-380); ctx.lineTo(4000,-360); ctx.lineTo(4000,0); ctx.fill();
  rect(-1500,-374,1610,374,M.mata); rect(-1500,-300,5500,300,M["folha-viva"]);
  for(let x=-600;x<2900;x+=46){ if(x>70&&x<430 || !visto(x-60,x+60)) continue; const q = ((x*31)%97+97)%97; copa(x,-318-q*(x<100?.5:.9),24+q*.12,q%2?M["mata-escura"]:M.mata,M["folha-viva"]); }
  if(visto(-20,560)){ leitoDoRio(M.rio, luz("ceu")); barragem(); for(const [x,y,z] of [[96,-300,20],[70,-250,22],[36,-190,26],[2,-120,30],[446,-292,18],[470,-236,20],[506,-170,22],[540,-100,24]]) copa(x,y,z,M.mata,M["folha-viva"]); }
  /* ruas na encosta: muro de pedra, rua e casas */
  for(const [x,y] of [[850,-268],[572,-184],[572,-92]]){ rect(x,y,1500-(850-572)+(850-x),10,M["cinza-claro"]); rect(x,y,1500-(850-572)+(850-x),3,M.cal); rect(x,y+10,1500-(850-572)+(850-x),12,M.rocha); for(let q=x+4;q<x+1200;q+=17) if(visto(q,q+17)) rect(q,y+12+(q%2)*2,13,6,luz("rocha")); }
  for(const f of FILAS) for(const c of f.v) if(visto(c.x-10,c.x+c.o.W*f.e+10)) em(c.x,f.b,f.e,()=>casa(0,0,c.o));
  if(visto(560,1100)){ em(588,-184,.42,()=>matriz(0,0)); palmeira2(786); em(808,-184,.36,()=>anhanguera(0,0)); em(944,-184,.34,()=>casarao(0,0)); em(840,-268,.62,()=>coretoLonge(0,0)); }
  for(const [x,y,z] of [[1540,-200,24],[1590,-206,30],[1700,-290,28],[1760,-284,34],[1830,-292,30],[1660,-204,26],[1740,-200,34],[1812,-196,28],[1900,-240,40],[1960,-190,46],[1700,-112,28],[1770,-104,34],[1850,-110,40],[1930,-90,44],[2020,-130,50],[2110,-210,52],[2200,-150,56]]) if(visto(x-60,x+60)) copa(x,y,z,z%4?M.mata:M["mata-escura"],M["folha-viva"]);
  for(const [x,b,h] of [[2150,-40,190],[2320,-60,230],[2080,-180,110]]) if(visto(x-80,x+80)) arvore(x,b,h);
}
const palmeira2 = x=>em(x,-184,.3,()=>palmeira(0,0,260));
/* o mesmo lugar em sépia, com a cachoeira no lugar da barragem. Só o rio fica com cor. k vai de 0 a 1 */
function antigamente(k, x, y, w, h){
  ctx.save(); ctx.globalAlpha = k; ctx.globalCompositeOperation = "color"; rect(x,y,w,h,M.trilha); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = k*.3; rect(x,y,w,h,M.areia); ctx.globalAlpha = k;
  if(visto(-20,560)){
    const T1 = sombra("madeira"), T3 = M.creme, mt = (px,py,z)=>copa(px,py,z,M["madeira-escura"],M.tronco);
    /* bloco de pedra: sombra embaixo, face clara em cima à esquerda, uma fresta */
    const pd = (px,py,a,b)=>{ el(px+a*.06,py+b*.16,a,b*.9,M.tronco); el(px,py,a*.97,b*.88,T1); el(px-a*.1,py-b*.16,a*.8,b*.66,M.palha); el(px-a*.24,py-b*.34,a*.48,b*.32,T3); if(a>18) ln(T1,2,px+a*.12,py-b*.7,px+a*.26,py-b*.1,px+a*.16,py+b*.4); };
    rect(70,-412,400,120,M.palha); for(const [q,z] of [[84,30],[120,24],[426,26],[462,30]]) mt(q,-388,z);
    pg(M.rio, 190,-398, 366,-398, 412,-290, 150,-290);
    /* a queda em quatro degraus: fios de água de alturas diferentes e espuma no pé de cada um */
    for(let q=0;q<4;q++){ const y = -392+q*26, x0 = 186-q*10, x1 = 370+q*12;
      for(let x=x0,j=0;x<x1;x+=7,j++){ const h = 13+((j*37+q*19)%11); rect(x,y+((j*13)%5),4.5,h,(j+q)%4 ? M.branco : luz("ceu")); }
      for(let x=x0+4,j=0;x<x1;x+=17,j++) el(x,y+22+((j*7)%4),12,4.5,M.branco); }
    leitoDoRio(M.rio, M.branco); for(let j=0;j<11;j++) el(172+j*23,-286+(j%3)*5,17,5.5,M.branco);
    for(const a of [[168,-372,26,15],[396,-374,28,16],[134,-340,34,20],[430,-342,36,21],[246,-362,17,9],[322,-338,20,11],[204,-330,22,12],[276,-322,15,8],[372,-320,22,12],[104,-302,40,22],[152,-298,24,14],[452,-304,42,23],[408,-294,26,14],[232,-296,24,12],[338,-292,28,13],[284,-280,16,8],[186,-262,20,10],[398,-256,26,12],[92,-250,32,17],[466,-246,34,18],[300,-250,13,6],[70,-196,34,17],[500,-186,34,17],[226,-184,15,7],[424,-128,18,8],[92,-92,24,10]]) pd(...a);
    /* ilhotas cobertas de mata */
    for(const [px,py,a] of [[250,-226,46],[360,-176,56],[180,-136,58],[372,-88,64]]){ el(px,py+5,a,a*.2,T1); el(px,py,a*.95,a*.17,M.palha); mt(px-a*.4,py-a*.22,a*.3); mt(px+a*.08,py-a*.32,a*.38); mt(px+a*.5,py-a*.18,a*.26); }
    for(const [px,py,z] of [[70,-250,22],[36,-190,26],[2,-120,30],[484,-236,20],[506,-170,22],[540,-100,24]]) mt(px,py,z);
  }
  ctx.restore();
}
/* a revoada: a tarde cai em sépia e o bando volta para as pedras. Com movimento reduzido, o bando aparece parado */
let BANDO = null;
function revoada(now){
  if(BANDO.t==null){ BANDO.t = now; SFX.asa(); }
  const t = now-BANDO.t, k = jogo.reduced ? 1 : Math.min(1,t/1200); if(BANDO.t<now && !BANDO.som && t>1600){ BANDO.som = 1; SFX.asa(); }
  antigamente(k, V0, -2400, V1-V0, 2400);
  const a = jogo.reduced ? .5 : Math.max(0,(t-700)/5200), larg = V1-V0, teto = Math.max(-620, -ctx.canvas.height*.8/ctx.getTransform().a+90);
  for(let i=0;i<46;i++){ const r1 = ((i*73)%100)/100, r2 = ((i*41)%100)/100, x = V1+60+r1*larg*.7-a*larg*1.9, y = teto+r2*150+Math.sin(i+(jogo.reduced?0:now/300))*8+a*70, e = .7+r1*.6, b = jogo.reduced ? .5 : (Math.sin(now/70+i*2)+1)/2;
    ctx.strokeStyle = M.fuligem; ctx.lineWidth = 4*e; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x-15*e,y-9*e*b); ctx.quadraticCurveTo(x-6*e,y-9*e*b,x,y); ctx.quadraticCurveTo(x+6*e,y-9*e*b,x+15*e,y-9*e*b); ctx.stroke(); el(x,y+1,3*e,4.5*e,M.fuligem); el(x,y+3*e,1.8*e,2*e,M.branco); }
  ctx.lineCap = "butt";
  if(t>(jogo.reduced ? 3500 : 6200) && !jogo.locked){ BANDO = null; jogo.findSecret("revoada"); jogo.setGoal(); achouRevoada(); }
}
function achouRevoada(){
  jogo.open('<div class="speaker">'+mascote("surpreso")+'<div><div class="who">Segredo: A revoada</div><p>'+SECRET_INFO.revoada[2]+'</p></div></div><div class="zoom" style="max-width:400px;margin:10px auto 0">'+ART("taperas1884")+'</div>'+CONT("Continuar"));
  botao(); jogo.DISMISS = true;
}
const pedregulho = (x,y,a,h)=>{ pg(M.rocha, x-a,y, x-a*.8,y-h*.7, x-a*.2,y-h, x+a*.5,y-h*.92, x+a,y-h*.4, x+a*.96,y); pg(luz("cinza-claro"), x-a*.8,y-h*.7, x-a*.2,y-h, x+a*.5,y-h*.92, x+a*.1,y-h*.6); pg(sombra("rocha"), x+a*.1,y-h*.6, x+a*.5,y-h*.92, x+a,y-h*.4, x+a*.96,y, x+a*.3,y); };
const PEDRAS = [[620,64,44],[1010,58,40],[1420,60,42],[2040,56,40]], ARV_M = [[-60,300],[2330,320]], MIR_W = 2260;
function drawMirante(now){
  nuvens([[300,-560,1.2],[900,-640,1],[1500,-590,1.3],[2050,-660,1.1],[600,-940,1.2],[1300,-1000,1.1],[1900,-960,1.3]]);
  vista(); if(BANDO) revoada(now);
  /* a beirada do morro: mata embaixo, capim em cima */
  for(let x=Math.floor(V0/44)*44;x<V1+44;x+=44){ const q = ((x*17)%53+53)%53; copa(x,-20+q*.16,34,q%2?M["mata-escura"]:M.mata,q%3?M["folha-viva"]:M.mata); }
  rect(V0,-6,V1-V0,960,M.grama); capim(Math.floor(V0/9)*9,V1,0,16,[M["folha-viva"],M.grama,M.mata],9);
  rect(V0,18,V1-V0,34,M.trilha); rect(V0,18,V1-V0,4,luz("trilha")); rect(V0,48,V1-V0,4,sombra("trilha"));
  for(let x=Math.floor(V0/70)*70;x<V1;x+=70){ const q = ((x*29)%61+61)%61; el(x+q,28+q*.3,5,2.5,sombra("trilha")); for(let j=0;j<4;j++) el(x+((q*7+j*31)%70),78+j*62+q*.5,24,5,M["folha-viva"]); }
  for(const [x,h] of ARV_M) if(visto(x-120,x+120)) arvore(x,-2,h);
  for(const [x,a,h] of PEDRAS) if(visto(x-80,x+80)) pedregulho(x,8,a,h);
  /* a cruz */
  if(visto(1700,1960)){ pg(M.concreto, 1772,8, 1782,-14, 1878,-14, 1888,8); rect(1782,-14,96,5,M.cal); rect(1820,-292,20,278,M.cal); rect(1833,-292,7,278,sombra("cal")); rect(1766,-236,128,20,M.cal); rect(1766,-221,128,5,sombra("cal")); }
  if(visto(1500,1800)) placa(1630,14,"Mirante","Morro do Major");
  if(!sumiu("binoculo")){ const [x,y] = BINO_XY; for(const q of [-9,3]){ pg(M.chumbo, x+q,y-12, x+q+7,y-12, x+q+9,y+8, x+q-2,y+8); rect(x+q+4,y-12,3,19,M.grafite); rect(x+q,y-15,7,4,M.grafite); el(x+q+3.5,y+8,5.5,2,M.fuligem); } rect(x-3,y-8,7,6,M.grafite); }
}

/* ===== barragem, vista de fora: o aluno fica no caminho, atrás da cerca. Torre, comportas e pedras conferidas em foto; medidas aproximadas ===== */
const TRILHA = { x:120, vai:"barragem", vx:300, lb:"Ir à barragem" };
const arr = (n,f)=>{ for(let i=0;i<n;i++) f(i); };
function leitoB(c, c2){
  pg(c, 330,-206, 1590,-206, 1790,-24, 150,-24);
  arr(46,k=>{ const t = k/46, y = -196+t*160, a = 330-t*170, z = 1590+t*180, w = 34+t*50, x = a+16+((k*k*17+k*43)%101)/101*(z-a-w-32); rect(x,y,w,2.5+t*2,c2); });
}
const lajeB = (x,y,a,b,c)=>{ el(x+a*.05,y+b*.16,a,b*.92,tom(c,.6)); el(x,y,a*.97,b*.88,tom(c,.82)); el(x-a*.1,y-b*.16,a*.8,b*.64,c); el(x-a*.24,y-b*.34,a*.46,b*.3,tom(c,1.12)); };
const PEDRAS_B = [[392,-196,60,24],[508,-186,40,16],[1450,-188,52,20],[1552,-194,58,26],[700,-176,34,13],[1210,-178,40,15],[960,-168,30,11],[300,-128,54,24],[1650,-126,60,26],[560,-118,34,13],[1360,-112,42,16]];
function vistaB(){
  ctx.fillStyle = M.serra; ctx.beginPath(); ctx.moveTo(-1500,0); ctx.lineTo(-1500,-470); ctx.quadraticCurveTo(-300,-560,520,-480); ctx.quadraticCurveTo(1100,-560,1700,-500); ctx.lineTo(4000,-540); ctx.lineTo(4000,0); ctx.fill();
  ctx.fillStyle = M["folha-viva"]; ctx.beginPath(); ctx.moveTo(-1500,0); ctx.lineTo(-1500,-430); ctx.quadraticCurveTo(300,-440,900,-446); ctx.quadraticCurveTo(1400,-520,2100,-450); ctx.lineTo(4000,-470); ctx.lineTo(4000,0); ctx.fill();
  for(let x=-900;x<2900;x+=58){ const q = ((x*31)%97+97)%97; if(visto(x-60,x+60)) copa(x,-416-q*.34,24+q*.16,q%2?M["mata-escura"]:M.mata,M["folha-viva"]); }
  rect(-1500,-392,5500,392,M.mata);
  leitoB(M.rio, luz("ceu"));
  /* a barragem: passarela, pilares, comportas e água caindo */
  rect(300,-398,1320,204,M.concreto); rect(300,-412,1320,14,M["cinza-claro"]); rect(300,-398,1320,5,M.cinza); for(let x=304;x<1620;x+=26) rect(x,-430,3,18,M.cinza); rect(300,-432,1320,4,M.cinza);
  arr(5,k=>{ const x = 424+k*224; if(!visto(x-30,x+240)) return; rect(x,-392,180,198,escuro("concreto")); rect(x,-388,180,44,M.chumbo); arr(6,q=>rect(x+4+q*30,-388,3,44,M.cinza)); rect(x,-362,180,4,M.cinza);
    if(k===4 || k===0) rect(x,-344,180,150,sombra("concreto")); else { pg(M.branco, x+2,-334, x+178,-334, x+184,-198, x-4,-198); arr(9,q=>rect(x+10+q*19,-326+((q*7)%4)*10,5,118-((q*7)%4)*10,q%3?M["cinza-claro"]:luz("ceu"))); } });
  arr(6,k=>{ const x = 380+k*224; if(!visto(x-10,x+60)) return; rect(x,-424,44,232,M.cal); rect(x+30,-424,14,232,sombra("cal")); rect(x-5,-430,54,10,M["cinza-claro"]); });
  arr(24,k=>{ const x = 650+k*28; el(x,-196+(k%3)*4,24,8,M.branco); });
  /* casa de máquinas, à esquerda */
  rect(214,-420,120,226,M.cal); rect(310,-420,24,226,sombra("cal")); rect(208,-430,132,12,M["cinza-claro"]); arr(3,k=>{ rect(228+k*27,-392,17,34,M.chumbo); rect(228+k*27,-340,17,34,M.chumbo); });
  for(const a of PEDRAS_B) lajeB(a[0],a[1],a[2],a[3],M.rocha);
  for(const [x,y,z] of [[190,-250,46],[150,-180,54],[96,-120,60],[230,-196,34],[1640,-250,44],[1700,-190,54],[1770,-126,62],[1610,-214,30],[60,-230,50],[1810,-240,56]]) if(visto(x-80,x+80)) copa(x,y,z,z%4?M.mata:M["mata-escura"],M["folha-viva"]);
}
/* o mesmo ponto em sépia, antes da obra: a cachoeira larga entre blocos de pedra. Só o rio fica com cor */
function antesB(k, x, y, w, h){
  ctx.save(); ctx.globalAlpha = k; ctx.globalCompositeOperation = "color"; rect(x,y,w,h,M.trilha); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = k*.3; rect(x,y,w,h,M.areia); ctx.globalAlpha = k;
  const mt = (a,b,z)=>copa(a,b,z,M["madeira-escura"],M.tronco), pd = (a,b,c,d)=>lajeB(a,b,c,d,M.palha);
  rect(200,-440,1430,250,M.palha); for(let q=214;q<1640;q+=62) mt(q,-420-((q*7)%5)*5,34); 
  leitoB(M.rio, M.branco);
  pg(M.rio, 470,-404, 1450,-404, 1600,-200, 320,-200);
  /* a queda: quatro degraus tortos de água branca, com riscos de rio e espuma no pé */
  arr(4,q=>{ const x0 = 470-q*36, x1 = 1450+q*36, n = 14, dy = a=>Math.sin(a*1.7+q*2.1)*9+Math.sin(a*.6+q)*8, y0 = -396+q*49, ps = [];
    arr(n+1,a=>ps.push(x0+(x1-x0)*a/n, y0+dy(a))); for(let a=n;a>=0;a--) ps.push(x0-8+(x1-x0+16)*a/n, y0+34+dy(a+1)); pg(M.branco, ...ps);
    arr(34,a=>{ const u = ((a*47+q*23)%101)/101, x = x0+10+u*(x1-x0-20), k = u*n, l = 14+((a*29)%17); rect(x,y0+dy(k)+3+((a*13)%9),3+(a%3)*1.6,l,a%3 ? luz("ceu") : M.rio); });
    arr(22,a=>{ const u = (a+.5)/22; el(x0+u*(x1-x0),y0+37+dy(u*n+1),20+((a*7)%5)*4,6+((a*3)%4),M.branco); }); });
  for(const a of [[440,-392,64,30],[1480,-390,66,32],[640,-372,40,19],[900,-384,34,15],[1180,-366,46,21],[1360,-346,40,20],[540,-326,58,28],[790,-326,44,20],[1040,-318,36,16],[1270,-300,56,26],[370,-310,72,40],[1550,-306,76,42],[680,-268,50,24],[960,-262,48,21],[1420,-250,52,26],[470,-246,54,28],[1150,-240,42,19],[820,-214,56,24],[330,-206,70,36],[1600,-210,74,38],[1320,-196,46,21],[590,-186,46,20],[1040,-172,50,20]]) pd(...a);
  for(const a of PEDRAS_B) pd(...a);
  for(const [a,b,z] of [[250,-300,60],[190,-250,46],[150,-180,54],[230,-196,34],[1640,-300,58],[1700,-190,54],[1610,-246,34]]) mt(a,b,z);
  ctx.restore();
}
/* o barulho da cachoeira: som e, junto, ondas que saem da água. Com movimento reduzido, as ondas ficam paradas */
let SOM = null;
function ondas(now){
  if(SOM.t==null){ SOM.t = now; SFX.cachoeira(); }
  const t = now-SOM.t, cx = Math.max(700,Math.min(1240,L.cam)); ctx.save(); ctx.lineCap = "round";
  arr(6,k=>{ const f = jogo.reduced ? (k+1)/7 : ((t/2600+k/6)%1), r = 60+f*420, a = jogo.reduced ? .85 : Math.min(1,t/700)*(1-f)*Math.max(0,Math.min(1,(5400-t)/700)); if(a<=0) return;
    ctx.globalAlpha = a; for(const [c,l] of [[M["madeira-escura"],11],[M.branco,6]]){ ctx.strokeStyle = c; ctx.lineWidth = l; for(const g of [0,1]){ ctx.beginPath(); ctx.arc(cx,-230,r,g?Math.PI-.62:-.62,g?Math.PI+.42:.42); ctx.stroke(); } } });
  ctx.restore();
  if(t>(jogo.reduced ? 4000 : 5400) && !jogo.locked){ SOM = null; jogo.findSecret("cachoeira"); jogo.setGoal();
    jogo.open('<div class="speaker">'+mascote("surpreso")+'<div><div class="who">Segredo: O barulho da cachoeira</div><p>'+SECRET_INFO.cachoeira[2]+'</p></div></div><div class="zoom" style="max-width:400px;margin:10px auto 0">'+ART("visita1884")+'</div>'+CONT("Continuar"));
    botao(); jogo.DISMISS = true; }
}
/* torre de energia: treliça de quatro pés */
function torre(x, h){
  const y = v=>-h*v, m = v=>62*(1-v)+9; for(const g of [-1,1]) ln(M.chumbo,6,x+g*m(0),4,x+g*m(1),y(1));
  arr(7,k=>{ const a = k/7, b = (k+1)/7; ln(M.cinza,3,x-m(a),y(a),x+m(b),y(b)); ln(M.cinza,3,x+m(a),y(a),x-m(b),y(b)); ln(M.chumbo,3,x-m(b),y(b),x+m(b),y(b)); });
  for(const v of [.74,.88]){ ln(M.chumbo,5,x-70,y(v),x+70,y(v)); ln(M.chumbo,3,x-70,y(v),x,y(v+.07)); ln(M.chumbo,3,x+70,y(v),x,y(v+.07)); for(const g of [-64,64]) rect(x+g-2,y(v),4,14,M.grafite); }
}
const TORRES = [[-20,470],[1880,500]], BAR_W = 2000;
function drawBarragem(now){
  nuvens([[200,-660,1.2],[760,-720,1],[1300,-640,1.3],[1800,-730,1.1],[500,-980,1.2],[1200,-1010,1.1],[1750,-960,1.3]]);
  vistaB();
  for(const v of [.74,.88]) for(const g of [-64,64]){ ctx.strokeStyle = M.chumbo; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(TORRES[0][0]+g,-470*v+14); ctx.quadraticCurveTo(930,-470*v+96,TORRES[1][0]+g,-500*v+14); ctx.stroke(); }
  for(const [x,h] of TORRES) if(visto(x-90,x+90)) torre(x,h);
  if(SOM) ondas(now);
  rect(V0,-26,V1-V0,980,M.grama); capim(Math.floor(V0/9)*9,V1,-22,14,[M["folha-viva"],M.grama,M.mata],9);
  /* a cerca: ninguém passa dela */
  for(let x=Math.floor(V0/110)*110;x<V1+110;x+=110){ for(const y of [-74,-52,-30,-8]) rect(x,y,110,2.4,M.chumbo); for(let q=0;q<110;q+=11){ ln(M.cinza,1.1,x+q,-74,x+q+11,-8); ln(M.cinza,1.1,x+q+11,-74,x+q,-8); } rect(x-4,-86,8,90,M.concreto); rect(x+1,-86,3,90,sombra("concreto")); }
  rect(V0,18,V1-V0,34,M.trilha); rect(V0,18,V1-V0,4,luz("trilha")); rect(V0,48,V1-V0,4,sombra("trilha"));
  for(let x=Math.floor(V0/70)*70;x<V1;x+=70){ const q = ((x*29)%61+61)%61; el(x+q,28+q*.3,5,2.5,sombra("trilha")); arr(4,j=>el(x+((q*7+j*31)%70),78+j*62+q*.5,24,5,M["folha-viva"])); }
  if(visto(200,520)) placa(400,14,"Barragem","Edgard de Souza");
}
const PLACES = { sala:{ name:"Casa do Largo", mission:"largo", W:800, start:60, solto:true, quietinho:true, meta:()=>"Descubra quem usou esta casa", ground:()=>0, hot:[] }, praca:{ name:"Praça 14 de Novembro", chega:"O coreto fica mais à frente.", mission:"praca", W:PRACA_W, start:200, ground:()=>0, pousos:POUSOS_C, hot:[
  { x:980, step:0 }, { x:1720, step:1 }, { x:3200, step:2 }, { x:110, vai:"largo", vx:1230, lb:"Largo da Matriz" }, { x:CORETO_X, fala:"samba", lb:"Coreto" },
  { x:PENA_XY[0], y:PENA_XY[1], extra:"pena", quieto:true }, { x:BANCO_X, y:-30, fala:"banda", quieto:true } ] },
  baixo:{ name:"Rua de Baixo", mission:"praca", W:BAIXO_W, start:200, ground:()=>0, pousos:LAMP_B.map(x=>[x,-268]).concat([[470,-284],[780,-284],[1140,-226],[1420,-218]]), hot:[
  { x:110, vai:"largo", vx:4213, lb:"Largo da Matriz" }, { x:ENTRADA_XY[0], y:ENTRADA_XY[1], extra:"entrada", quieto:true } ] }, meio:{ name:"Rua do Meio", mission:"parede", W:MEIO_W, start:200, ground:()=>0, pousos:POUSOS_M, hot:[
  { x:1912, step:0 }, { get x(){ return casaPerto()[0]; }, step:1 }, { x:PLACA_X+112, step:2 }, { x:110, vai:"largo", vx:2365, lb:"Largo da Matriz" }, { x:EST_X+88, fala:"agostinho", lb:"Estátua" },
  { x:ESPIA_XY[0], y:ESPIA_XY[1], fala:"espia", quieto:true }, { x:BARRO_XY[0], y:BARRO_XY[1], extra:"barro", quieto:true } ] }, barragem:{ name:"Barragem Edgard de Souza", mission:"barragem", W:BAR_W, start:300, ground:()=>0, pousos:[770,990,1210,1430,1650].map(x=>[x,-84]), hot:[
  { x:660, step:0 }, { x:1100, step:1 }, { x:1540, step:2 }, { x:110, vai:"mirante", vx:300, lb:"Subir ao mirante" }, { x:-9999, y:0, fala:"cachoeira", quieto:true } ] }, mirante:{ name:"Morro do Major", mission:"mirante", W:MIR_W, start:1640, ground:()=>0, pousos:PEDRAS.filter(q=>q[0]!==1010).map(q=>[q[0]-6,-q[2]+6]).concat([[1586,-144],[1676,-144],[1200,-22],[880,-22]]), hot:[
  { x:1030, step:0 }, { x:486, step:1 }, { x:430, step:2 }, { x:2120, vai:"largo", vx:300, lb:"Descer ao Largo" },
  { x:BINO_XY[0], y:BINO_XY[1], extra:"binoculo", quieto:true }, { x:-9999, y:0, fala:"revoada", quieto:true } ] }, largo:{ name:"Largo da Matriz", mission:"largo", W:LARGO_W, start:540, ground:()=>0, pousos:POUSOS, hot:[
  { x:2900, step:0, lb:"Entre aqui" }, { x:1862, step:2 }, { x:1611, step:3 }, { x:1522, step:4 }, { x:2900, vai:"base", lb:"Base" },
  { x:LIVRO_XY[0], y:LIVRO_XY[1], extra:"livro", quieto:true }, { x:TORRAO_XY[0], y:TORRAO_XY[1], extra:"torrao", quieto:true }, { x:CHAVE_XY[0], y:CHAVE_XY[1], fala:"chave", quieto:true } ] } };

return {
  /* quem é a cidade, onde o jogo começa, e o nome da partida salva */
  NOME, TITULO, CHAMADA, ABERTURA, CHAVE, INICIO, SO_LATERAL:true,
  /* personagem */
  PERSONAGEM, mascote,
  /* lugares; a cena vista de cima não existe em Santana, só o registro que o motor usa para contar os passos */
  SCENES:{ largo:{ id:"largo", name:"Largo da Matriz", W:2, H:2, T:grid(2,2,rng(1)), start:[0,0], labels:[], npcs:[], ambient:[], steps:PASSOS }, mirante:{ id:"mirante", name:"Morro do Major", W:2, H:2, T:grid(2,2,rng(1)), start:[0,0], labels:[], npcs:[], ambient:[], steps:PASSOS_M }, parede:{ id:"parede", name:"Rua do Meio", fim:"Missão da parede concluída", W:2, H:2, T:grid(2,2,rng(1)), start:[0,0], labels:[], npcs:[], ambient:[], steps:PASSOS_P }, barragem:{ id:"barragem", name:"Barragem", fim:"Barragem concluída", W:2, H:2, T:grid(2,2,rng(1)), start:[0,0], labels:[], npcs:[], ambient:[], steps:PASSOS_B }, praca:{ id:"praca", name:"Praça 14 de Novembro", fim:"Missão da praça concluída", W:2, H:2, T:grid(2,2,rng(1)), start:[0,0], labels:[], npcs:[], ambient:[], steps:PASSOS_C } },
  SOM_LUGAR:{ largo:["sino","ave"], meio:["ave","gente"], baixo:["ave"], mirante:["vento","ave"], barragem:["rio"], praca:["gente","ave"] },
  PLACES, MISSION_SCENES:["mirante","parede","barragem","praca"], emCurso, FIRST_PLACE:{ largo:"largo", mirante:"mirante", parede:"meio", barragem:"barragem", praca:"praca" }, GROUND_BOTTOM:{ sala:900, praca:900, baixo:900, largo:900, meio:900, mirante:900, barragem:900 }, drawPlace, sobreLugar, runExtra, parado, AMB_P:AMB_CIDADE,
  /* base */
  BASE, MESA, MESA_NOME:"Caixa da arquivista", janelaBaseL, logosBaseL, pendenteNaBase, CONTORNO, MURAL, PINS,
  logoL, openLogo, REGIAO, IMG, mesaL, OCULTO_META, OCULTO_FALA, SELO_RELATO:"Segundo um relato", RETOMADA:"O 3º ano entra como retomada.",
  DICAS:{ objetivo:{ say:()=>etapa()===0 ? "Entre na casa do CEMIC. Toque em Ir até lá." : "Toque em Ir até lá para seguir a missão.", hl:"#goBtn" }, desk:"Na mesa fica a caixa da missão.", board:"Toque no quadro para ver a missão." },
  /* missão, álbum, segredos, estante e carimbo */
  QUIZ, QUIZ_T, ROTA, FICHA, BNCC, CARD_BNCC, FIM,
  passo, FIM_CENA:"Missão concluída!", CAPS, CARDS, ART, ALB_ICO, SEC_CAP, SECRET_INFO, SEC_DICA, DICA_NO_ALBUM:true, ITEMS, ESTANTE_ITENS, PAPEIS, ITEM_MAPA, PRATELEIRAS, ICO_CIDADE, STAMPS
};
};
/* o cartão de Santana na ligação entre as cidades; o motor lê sem abrir o pacote */
window.MUNICIPIOS["santana-de-parnaiba"].cartao = { nome:"Santana de Parnaíba", chave:"tapera-santana-de-parnaiba-v1", mae:[], filhas:["cajamar","pirapora-do-bom-jesus"],
  frase:"A vila antiga, o rio e a cachoeira que sumiu.",
  convites:{ cajamar:"Santana tem filhas. Cajamar é uma delas, desde 1958. Quer voar até lá? O Araçazinho te mostra o caminho.",
    "pirapora-do-bom-jesus":"Os romeiros passavam por aqui para chegar a Pirapora. Quer ver onde o caminho termina?",
    todas:"Santana tem duas filhas neste jogo: Cajamar e Pirapora. Qual você quer conhecer agora?" } };
