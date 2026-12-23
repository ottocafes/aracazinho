/* ===== Pacote de Pirapora do Bom Jesus =====
   O Pirá, as cores, a abertura até a Ponte Velha, a base na beira do rio e quatro missões no palco: Quem achou?, Cabe todo mundo?, Como pedra vira cal? e O rio de antes e de agora. */
window.MUNICIPIOS = window.MUNICIPIOS || {};
window.MUNICIPIOS["pirapora-do-bom-jesus"] = function(jogo){
"use strict";
const { M, L, ctx, grid, rng, tom, rect, txt, el, pg, ln, cil, copa, arvore, palmeira, hillBand, nuvens, capim, SFX } = jogo;

/* ===== cores do mundo: com as 45 do motor e as 12 de Santana, as 8 de Pirapora fecham as 65 com nome.
   Das de Santana entram aqui só as que esta cidade usa. Luz e sombra saem da própria cor: .97, .8 e .7 ===== */
Object.assign(M, {
  "fachada-amarela":"#E0B04C", "fachada-creme":"#EAD9A8", "fachada-rosa":"#D98F7A", "esquadria-verde":"#2F6B4F", "esquadria-azul":"#2E6DA4", "rio":"#4F7FA6", "serra":"#8FB59A",
  "prata":"#B7C4CE", "nadadeira":"#D9583B", "tijolo-vivo":"#C56B4A", "fachada-lilas":"#C9BFDD", "fachada-agua":"#7CC4DC", "fachada-menta":"#B5D9A8", "piso-barro":"#A8573E", "capim":"#C9A84E"
});
const luz = c=>tom(M[c],.97), sombra = c=>tom(M[c],.8), escuro = c=>tom(M[c],.7);

const NOME = "Pirapora do Bom Jesus", TITULO = "Pirá em Pirapora do Bom Jesus", CHAVE = "pira-pirapora-do-bom-jesus-v1", INICIO = "portal";
const CHAMADA = "O caminho dos romeiros, o rio Tietê e os fornos de cal.";
const ABERTURA = [["alegre","Oi! Eu sou o Pirá, do brasão de Pirapora. Meus avós pulavam o salto para subir o rio."], ["curioso","O peixe subia e voltava. Muita gente também vem e volta. Você me ajuda a descobrir por quê?"]];

/* ===== Pirá: folha de modelo =====
   Um desenho só, da prancha aprovada. mascote() faz o balão, sem filete; cena() faz a mesma figura com o filete branco,
   obrigatório no mundo: sem ele o corpo some no calçamento, no céu e na grama. Caixa 120x120. ===== */
const TINTA = "#0A2E1E", BOCHECHA = "#B93A15", ALVO = "#FFFFFF";
const PERSONAGEM = { nome:"Pirá", folha:"Um desenho só para balão e cena. Corpo em prata, nadadeiras e cauda na cor nadadeira, barriga branca, contorno em mata-funda. Na cena, um filete branco em volta de tudo.",
  expr:{ neutro:"Fala comum", alegre:"Acerto e carimbo", curioso:"Novidade", pensativo:"Pergunta", surpreso:"Segredo", preocupado:"Cuidado", dormindo:"Jogo parado" },
  poses:{ pulando:"Quando o aluno anda", parado:"Quando o aluno para", "no rio":"Perto da água", apontando:"Tutorial e dicas", dormindo:"Jogo parado, com bolhas" },
  pula:{ lado:96, altura:44, alto:105, dur:330, maior:230, passo:60, entrada:1100, sono:12000, escala:.66, caixa:[-16,-14,152,152,60,125] },
  cena:(e, pose)=>desenho(e, pose, 'viewBox="-16 -14 152 152" width="456" height="456"', true),
  folhaCena };

const RABO = "M60 94 C52 104 40 110 30 126 C44 128 54 124 60 116 C66 124 76 128 90 126 C80 110 68 104 60 94Z", CORPO = "M60 16 C82 16 93 36 92 58 C91 82 75 101 60 105 C45 101 29 82 28 58 C27 36 38 16 60 16Z", CRISTA = "M42 25 C44 12 52 4 64 0 C64 8 72 12 80 26 C68 15 54 15 42 25Z";
const NAD_E = "M27 64 C14 62 5 70 3 82 C12 84 14 90 22 92 C30 88 34 78 32 68Z", NAD_D = "M93 64 C106 62 115 70 117 82 C108 84 106 90 98 92 C90 88 86 78 88 68Z", APONTA_D = "M92 66 C98 52 110 42 122 38 C122 48 126 52 122 62 C116 74 104 80 92 78Z";
const PULO_E = "M28 60 C16 52 8 40 0 38 C2 50 -2 54 4 62 C10 74 22 78 32 74Z", PULO_D = "M92 60 C104 52 112 40 120 38 C118 50 122 54 116 62 C110 74 98 78 88 74Z";
const ESCAMAS = [[70,33,7],[77.5,36,6],[85,40,5],[92.5,46,4]].map(([y,x,n])=>{ const v = (120-2*x)/n; return Array.from({length:n},(_,i)=>"M"+(x+v*i).toFixed(1)+" "+y+" q"+(v/2).toFixed(1)+" 5.6 "+v.toFixed(1)+" 0").join(" "); }).join(" ");
const forma = (d,c)=>'<path d="'+d+'" fill="'+c+'"/>', traco = (d,c,w,o)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"'+(o?' opacity="'+o+'"':'')+'/>';
const cheia = (d,c)=>'<path d="'+d+'" fill="'+c+'" stroke="'+TINTA+'" stroke-width="3" stroke-linejoin="round"/>', borda = d=>'<path d="'+d+'" fill="'+ALVO+'" stroke="'+ALVO+'" stroke-width="9" stroke-linejoin="round"/>';
const bola = (x,y,r,w)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+ALVO+'" stroke="'+TINTA+'" stroke-width="'+w+'"/>', bochecha = x=>'<ellipse cx="'+x+'" cy="62" rx="4.6" ry="2.8" fill="'+BOCHECHA+'" opacity=".5"/>';
const olhos = (dx,dy,r,p)=>[45,75].map(x=>bola(x,47,r||9.4,1.8)+'<circle cx="'+(x+dx)+'" cy="'+(47+dy)+'" r="'+(p||4.8)+'" fill="'+TINTA+'"/><circle cx="'+(x+dx+1.6).toFixed(1)+'" cy="'+(47+dy-1.7).toFixed(1)+'" r="1.6" fill="'+ALVO+'"/>').join("");
const linha = (d,w)=>traco(d,TINTA,w||3), BOCA = linha("M53 66 Q60 71 67 66");
function rosto(e, lado){
  if(lado) return olhos(4.2,.4)+BOCA;
  switch(e){
    case "alegre": return linha("M35 49 Q44 37 53 49 M67 49 Q76 37 85 49",3.4)+'<path d="M50 64 Q60 82 70 64Z" fill="'+TINTA+'" stroke="'+TINTA+'" stroke-width="2" stroke-linejoin="round"/>'+forma("M55 72 Q60 76.5 65 72 Q60 69 55 72Z",BOCHECHA);
    case "curioso": return olhos(3.2,-1.6)+linha("M36 34.5 L50 34.5 M68 32 Q77 25 85 32")+BOCA;
    case "pensativo": return olhos(-3,-3.6)+linha("M36 33 Q44 28 52 33 M68 33 Q76 28 84 33")+linha("M55 68 L66 66");
    case "surpreso": return olhos(0,0,11,3.4)+linha("M35 31 Q44 23 52 30 M68 30 Q76 23 85 31")+'<ellipse cx="60" cy="70" rx="5" ry="6.4" fill="'+TINTA+'"/>';
    case "preocupado": return olhos(0,2)+linha("M35 36 L51 30 M69 30 L85 36")+linha("M53 70 Q60 64 67 70")+'<path d="M98 26 Q104 35 98 38 Q92 35 98 26Z" fill="'+ALVO+'" stroke="'+TINTA+'" stroke-width="1.6"/>';
    case "dormindo": return linha("M36 47 Q44 54 52 47 M68 47 Q76 54 84 47")+linha("M56 67 Q60 70 64 67")+bola(92,34,4.5,1.6)+bola(101,23,7,1.6);
    default: return olhos(1,1)+BOCA;
  }
}
function desenho(e, pose, caixa, filete){
  e = pose==="dormindo" ? "dormindo" : PERSONAGEM.expr[e] ? e : "neutro";
  const pula = pose==="pulando", ne = pula ? PULO_E : NAD_E, nd = pula ? PULO_D : pose==="apontando" ? APONTA_D : NAD_D;
  const peixe = (filete ? [RABO,CRISTA,ne,nd,CORPO].map(borda).join("") : '')
    + cheia(RABO,M.nadadeira) + forma("M60 96 C55 104 50 111 49 121 Q55 119 60 114.5 Q65 119 71 121 C70 111 65 104 60 96Z",M["castanho-escuro"]) + traco("M47 108 L39 120 M73 108 L81 120",TINTA,1.6,.45)
    + cheia(CRISTA,M.nadadeira) + traco("M52 18 L56 8 M62 15 L64 6 M71 18 L69 11",TINTA,1.6,.45) + cheia(ne,M.nadadeira) + cheia(nd,M.nadadeira) + cheia(CORPO,M.prata)
    + forma("M60 17.5 C77 17.5 87 30 90 44 C80 31 70 27.5 60 27.5 C50 27.5 40 31 30 44 C33 30 43 17.5 60 17.5Z",escuro("prata"))
    + forma("M60 62 C72 61 79 64 79 69 C75 86 68 95 60 99.5 C52 95 45 86 41 69 C41 64 48 61 60 62Z",ALVO) + traco(ESCAMAS,escuro("prata"),1.7)
    + traco("M33.5 47 Q29.8 58 35 68 M86.5 47 Q90.2 58 85 68",TINTA,2.2,.6) + traco("M45 23.5 Q51 20.5 57 20.5",ALVO,3,.55)
    + bochecha(39) + bochecha(81) + rosto(e, pose==="olhando de lado");
  /* no rio só a parte de cima aparece, com ondas em volta */
  const onda = (rx,ry,w,o)=>'<ellipse cx="60" cy="94" rx="'+rx+'" ry="'+ry+'" fill="none" stroke="'+ALVO+'" stroke-width="'+w+'" opacity="'+o+'"/>';
  const corpo = pose==="no rio" ? onda(68,9,2,.55)+onda(48,6.5,2.6,.9)+'<svg x="-16" y="-14" width="152" height="109" viewBox="-16 -14 152 109">'+peixe+'</svg>'+traco("M22 95 Q41 101 60 95 T98 95",ALVO,3) : peixe;
  return '<svg xmlns="http://www.w3.org/2000/svg" '+caixa+' data-expr="'+e+'" aria-hidden="true">'+corpo+'</svg>';
}
function mascote(e, pose, px, cena){ return desenho(e, pose, 'viewBox="-12 -5.6 144 144"'+(px?' width="'+px+'" height="'+px+'"':''), cena); }
/* na folha de modelo: as cinco poses, com o filete, sobre céu, calçada, rio, grama e mata */
function folhaCena(cv, img){
  const g2 = cv.getContext("2d"), W = cv.width/5;
  [["ceu","pulando","alegre"],["concreto","parado","neutro"],["rio","no rio","neutro"],["grama","apontando","alegre"],["mata","dormindo","dormindo"]].forEach(([c,p,e],i)=>{ g2.fillStyle = M[c]; g2.fillRect(i*W,0,W+1,cv.height);
    const im = img(e, p), pinta = ()=>g2.drawImage(im, i*W+W/2-52, 3, 104, 104); if(im.complete && im.naturalWidth) pinta(); else im.onload = pinta; });
}

/* ===== peças da cidade =====
   Desenhadas uma vez numa tela guardada e copiadas a cada quadro. g é a tela da vez ===== */
let g = ctx;
const R = (c,x,y,w,h)=>{ g.fillStyle = c; g.fillRect(x,y,w,h); }, F = (c,d)=>{ g.fillStyle = c; g.fill(new Path2D(d)); }, E = (c,x,y,a,b)=>{ g.fillStyle = c; g.beginPath(); g.ellipse(x,y,a,b,0,0,Math.PI*2); g.fill(); };
const T = (c,w,d)=>{ g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = "round"; g.stroke(new Path2D(d)); };
const em = (x,y,e,f)=>{ g.save(); g.translate(x,y); g.scale(e,e); f(); g.restore(); };
/* guarda(nome, x, y, w, h, escala, f): f desenha no seu próprio sistema; refaz se a tela pedir mais nitidez */
const GUARDADO = {};
function guarda(nome, x, y, w, h, escala, f, max){
  let q = GUARDADO[nome]; const e = Math.max(.7, Math.min(max||1.7, escala));
  if(!q || q.e<e/1.15){ const cv = document.createElement("canvas"); cv.width = Math.ceil(w*e); cv.height = Math.ceil(h*e); const antes = g; g = cv.getContext("2d"); g.setTransform(e,0,0,e,-x*e,-y*e); f(); g = antes; q = GUARDADO[nome] = { cv, e, x, y, w, h }; }
  return q;
}
const cola = (q, alvo)=>alvo.drawImage(q.cv, q.x, q.y, q.cv.width/q.e, q.cv.height/q.e);

function arv(x, y, s, clara){ const [a,b] = clara ? [M.mata,M["folha-viva"]] : [M["mata-escura"],M.mata]; R(M.tronco, x-1.6*s,y-10*s,3.2*s,12*s); for(const [dx,dy,rx,ry,c] of [[-8,-16,11,9,a],[8,-15,11,9,a],[0,-25,13,11,a],[-4,-28,8,6,b],[6,-19,6,4,b]]) E(c, x+dx*s,y+dy*s,rx*s,ry*s); }
function palm(x, y, h){ F(M.concreto, "M"+(x-2.4)+" "+y+" L"+(x-1.3)+" "+(y-h)+" L"+(x+1.3)+" "+(y-h)+" L"+(x+2.4)+" "+y+"Z");
  [-168,-140,-112,-68,-40,-12].forEach((a,i)=>{ const dx = Math.cos(a*Math.PI/180)*24, dy = Math.sin(a*Math.PI/180)*15, t = y-h; F(i%2?M["mata-escura"]:M.mata, "M"+x+" "+t+" Q"+(x+dx*.6)+" "+(t+dy-6)+" "+(x+dx)+" "+(t+dy+13)+" Q"+(x+dx*.45)+" "+(t+dy+3)+" "+x+" "+t+"Z"); }); }
const arco = (x,y,w,h)=>"M"+x+" "+(y+h)+" V"+(y+w/2)+" A"+w/2+" "+w/2+" 0 0 1 "+(x+w)+" "+(y+w/2)+" V"+(y+h)+"Z";
function jan(x, y, w, h, folha, moldura, emArco){ const m = moldura||M.branco; if(emArco){ F(m, arco(x-2,y-2,w+4,h+4)); F(folha, arco(x,y,w,h)); return; } R(m, x-2,y-2,w+4,h+4); R(folha, x,y,w,h); R(m, x+w/2-.6,y,1.2,h); }
/* casa da beira do rio: 1 a 3 andares, base no muro, varanda corrida virada para a água */
function casa(x, b, w, n, c, varanda, reta){
  const h = n*36+6, y = b-h, k = Math.max(2,Math.floor(w/26)), v = w/k; R(M[c], x,y,w,h); R(sombra(c), x+w*.82,y,w*.18,h); R(escuro(c), x,b-9,w,9);
  if(reta){ R(luz(c), x-2,y-7,w+4,9); R(escuro(c), x-2,y+1,w+4,2); } else { F(M.telha, "M"+(x-5)+" "+(y+2)+" L"+(x+5)+" "+(y-14)+" H"+(x+w-5)+" L"+(x+w+5)+" "+(y+2)+"Z"); R(escuro("telha"), x-5,y+1,w+10,3); }
  for(let a=0;a<n;a++){ const yy = y+11+a*36; for(let i=0;i<k;i++) jan(x+v*i+v/2-6,yy,12,16,M["esquadria-azul"]);
    if(varanda && a){ R(escuro(c), x-3,yy+20,w+6,3.4); R(M.branco, x-3,yy+9,w+6,1.6); for(let i=0;i<=(w+4)/6;i++) R(M.branco, x-2+i*6,yy+9,1.2,12); } }
}
/* Santuário: branco e amarelo, duas torres iguais com cúpula, relógio na da direita. Embaixo, no largo */
const mist = (a,b,k)=>"#"+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,"0")).join("");
function santuario(x, b, rosa){
  const W = rosa ? mist(M.branco,M["fachada-rosa"],.35) : M.branco, Y = M[rosa ? "fachada-rosa" : "fachada-amarela"], D = M.grafite, W2 = tom(W,.8);
  F(W2, "M"+(x+168)+" "+b+" V"+(b-108)+" L"+(x+214)+" "+(b-98)+" V"+b+"Z"); F(M.telha, "M"+(x+166)+" "+(b-108)+" L"+(x+176)+" "+(b-124)+" L"+(x+220)+" "+(b-112)+" L"+(x+216)+" "+(b-97)+"Z"); for(let i=0;i<3;i++) jan(x+178+i*14,b-84,7,20,D,Y,true);
  R(W, x,b-126,170,126); F(W, "M"+(x+36)+" "+(b-126)+" L"+(x+85)+" "+(b-152)+" L"+(x+134)+" "+(b-126)+"Z"); T(Y,4,"M"+(x+36)+" "+(b-126)+" L"+(x+85)+" "+(b-152)+" L"+(x+134)+" "+(b-126)+"Z"); E(Y, x+85,b-136,5,5); E(W, x+85,b-136,3,3); T(D,2,"M"+(x+85)+" "+(b-152)+" v-17 M"+(x+79)+" "+(b-163)+" h12");
  for(const t of [x,x+130]){ R(W, t,b-182,40,182); R(W2, t+33,b-182,7,182); jan(t+14,b-168,12,24,D,Y,true); R(Y, t-3,b-184,46,5); R(Y, t-3,b-138,46,4);
    F(M["cinza-claro"], "M"+(t+2)+" "+(b-184)+" C"+(t+1)+" "+(b-204)+" "+(t+12)+" "+(b-212)+" "+(t+20)+" "+(b-220)+" C"+(t+28)+" "+(b-212)+" "+(t+39)+" "+(b-204)+" "+(t+38)+" "+(b-184)+"Z"); F(M.cinza, "M"+(t+27)+" "+(b-212)+" C"+(t+36)+" "+(b-204)+" "+(t+39)+" "+(b-198)+" "+(t+38)+" "+(b-184)+" H"+(t+29)+" C"+(t+30)+" "+(b-198)+" "+(t+29)+" "+(b-206)+" "+(t+27)+" "+(b-212)+"Z");
    T(D,1.8,"M"+(t+20)+" "+(b-220)+" v-14 M"+(t+15)+" "+(b-229)+" h10"); R(Y, t,b-138,3,138); R(Y, t+30,b-138,3,138); }
  E(D, x+150,b-190,7,7); E(W, x+150,b-190,5.4,5.4); T(D,1.2,"M"+(x+150)+" "+(b-190)+" v-3.6 M"+(x+150)+" "+(b-190)+" h2.8");
  R(Y, x-3,b-128,176,5); R(Y, x-2,b-72,174,4); for(const k of [14,53,79,105,144]) jan(x+k,b-108,12,26,D,Y,true); for(const k of [46,62,102,118]) R(Y, x+k,b-66,8,66);
  for(const k of [13,143]){ jan(x+k,b-48,14,32,W2,Y,true); R(M.concreto, x+k+4.5,b-38,5,20); } jan(x+76,b-52,18,49,D,Y,true); R(M.concreto, x-6,b-5,182,5);
}
/* as três vistas datadas: 0 rosa (2005) · 1 em obra (2009), só a torre da direita já amarela · 2 branco e amarelo (2011) */
function santuarioEm(x, b, k){
  if(k!==1) return santuario(x,b,k===0);
  for(const [x0,w,rosa] of [[x-30,157,true],[x+127,120,false]]){ g.save(); g.beginPath(); g.rect(x0,b-260,w,270); g.clip(); santuario(x,b,rosa); g.restore(); }
  for(const q of [174,190]) T(M.chumbo,1.6,"M"+(x+q)+" "+b+" V"+(b-176)); for(let y=16;y<180;y+=20) T(M.chumbo,1.2,"M"+(x+174)+" "+(b-y)+" h16 l-16 -16");
}
/* Mosteiro: tijolo com cunhais claros, comprido, e a torre pontuda de pedra. Em cima, no morro */
function mosteiro(x, b){
  const W = M.cal, D = M.grafite, V = "tijolo-vivo";
  F(M.concreto, "M"+(x+166)+" "+(b-60)+" L"+(x+172)+" "+(b-128)+" L"+(x+184)+" "+(b-188)+" L"+(x+196)+" "+(b-128)+" L"+(x+202)+" "+(b-60)+"Z"); F(sombra("concreto"), "M"+(x+184)+" "+(b-188)+" L"+(x+196)+" "+(b-128)+" L"+(x+202)+" "+(b-60)+" H"+(x+186)+"Z");
  T(D,1.8,"M"+(x+184)+" "+(b-188)+" v-13 M"+(x+179.5)+" "+(b-196)+" h9"); jan(x+179,b-120,10,28,D,W,true); for(const k of [168,198]) F(M.concreto, "M"+(x+k-4)+" "+(b-90)+" L"+(x+k)+" "+(b-122)+" L"+(x+k+4)+" "+(b-90)+"Z");
  R(M[V], x,b-92,70,92); F(M.telha, "M"+(x-5)+" "+(b-91)+" L"+(x+10)+" "+(b-108)+" H"+(x+60)+" L"+(x+75)+" "+(b-91)+"Z"); R(M[V], x+70,b-74,250,74); F(M.telha, "M"+(x+66)+" "+(b-73)+" L"+(x+76)+" "+(b-86)+" H"+(x+316)+" L"+(x+326)+" "+(b-73)+"Z");
  R(luz(V), x+144,b-78,80,78); F(W, "M"+(x+138)+" "+(b-77)+" L"+(x+184)+" "+(b-100)+" L"+(x+230)+" "+(b-77)+"Z"); F(luz(V), "M"+(x+152)+" "+(b-80)+" L"+(x+184)+" "+(b-94)+" L"+(x+216)+" "+(b-80)+"Z");
  R(W, x,b-46,320,3); for(const k of [0,66,142,222,316]) R(W, x+k,b-(k<70?90:73),4,k<70?90:73);
  for(const [a,z] of [[12,60],[82,136],[152,218],[234,310]]) for(let k=a;k<z;k+=18){ jan(x+k,b-66,8,14,D,W); jan(x+k,b-34,8,20,D,W,true); }
}
/* Portal: dois pilares de pedra bruta, arco de ferro com o nome, portão aberto e muro de altura desigual */
const PEDRA = ["rocha","cinza","concreto"];
function pedras(r, x, y, w, h){ F(escuro("rocha"), "M"+x+" "+y+"h"+w+"v"+h+"h"+(-w)+"Z"); for(let yy=y+2;yy<y+h-6;){ const hh = 9+r()*5; for(let xx=x+2;xx<x+w-5;){ const ww = Math.min(11+r()*9, x+w-2-xx), a = Math.min(hh,y+h-2-yy)-1.6, i = Math.floor(r()*6); g.fillStyle = i<3 ? [M.rocha,luz("rocha"),sombra("rocha")][i] : i<5 ? M[PEDRA[i-3]] : sombra("concreto"); g.beginPath(); g.roundRect ? g.roundRect(xx,yy,Math.max(1,ww-1.6),a,3) : g.rect(xx,yy,Math.max(1,ww-1.6),a); g.fill(); xx += ww; } yy += hh; } }
function portal(){
  const r = rng(7), V = sombra("grafite");
  pedras(r,-150,-96,150,96); pedras(r,-190,-70,42,70); pedras(r,186,-96,70,96); pedras(r,254,-150,190,150); pedras(r,300,-196,144,50); pedras(r,0,-232,36,232); pedras(r,150,-232,36,232);
  T(V,4,"M14 -234 Q93 -304 172 -234 M14 -218 Q93 -286 172 -218"); for(let i=1;i<12;i++){ const t = i/12, X = 14+158*t, Y = -234-140*t*(1-t); T(V,2,"M"+X+" "+Y+" v15"); F(V,"M"+(X-3.4)+" "+(Y-3)+" L"+X+" "+(Y-13)+" L"+(X+3.4)+" "+(Y-3)+"Z"); }
  R(M["madeira-escura"], 14,-281,158,28); for(const k of [18,168]) F(V,"M"+(k-8)+" -232 h16 l-3 -7 q8 -9 -5 -19 q-13 10 -5 19Z");
  for(let i=0;i<7;i++) T(M["esquadria-verde"],2.6,"M"+(152-i*7)+" "+(-6+i*1.6)+" V"+(-176-i*2)); for(const q of [30,90,150]) T(M["esquadria-verde"],2.6,"M152 "+(-q)+" L110 "+(-q-2));
}
/* Ponte Velha vista da margem: sai da beira das casas e vem até a margem do Portal */
function ponteVista(){
  for(const [x,y,w,h] of [[1306,396,12,20],[1336,424,17,30],[1374,466,23,42]]){ R(sombra("concreto"), x,y,w,h); R(escuro("concreto"), x+w*.6,y,w*.4,h); }
  F(escuro("concreto"), "M1290 372 L1290 380 L1404 590 L1404 575Z"); F(M.concreto, "M1290 372 L1318 372 L1520 575 L1404 575Z");
  F(luz("concreto"), "M1300 372 L1310 372 L1478 575 L1440 575Z");
  for(const [a,b] of [[1290,1404],[1318,1520]]){ for(let i=0;i<=13;i++){ const t = Math.pow(i/13,1.6), x = a+(b-a)*t, y = 372+203*t, h = 10+30*t; R(M.cal, x-1-t*1.5,y-h,2+t*3,h); } F(M.cal, "M"+a+" 361 L"+a+" 364 L"+b+" 540 L"+b+" 533Z"); }
}
/* a cidade do outro lado do rio, em quatro planos: serra e Cruzeiro; Mosteiro e mata; Santuário e casas; rio.
   Medidas da arte de abertura; as pontas vão além dela para a caminhada não acabar no vazio */
const AGUA = 392, VX = -720, VW = 2560, VH = 590;
function beira(){
  const b = 372;
  for(const [x,w,n,c,v,r] of [[-560,62,2,"fachada-creme",0,0],[-250,58,1,"cal",0,0],[-190,60,2,"fachada-menta",0,1],[-30,64,1,"fachada-rosa",0,0],[196,70,1,"fachada-creme",0,0],[270,62,2,"fachada-menta",0,1],[520,64,2,"fachada-amarela",0,0],[588,60,1,"cal",0,0],[652,58,2,"fachada-lilas",0,0]]) casa(x,b,w,n,c,v,r);
  /* parque com a Praça do Encontro */
  F(M.grama,"M330 372 Q420 352 516 372Z"); for(const x of [346,384,500]) arv(x,372,1.15,true); T(M.cal,5,"M448 372 v-34 M438 350 h20"); F(M.telha,"M398 354 L418 340 L438 354Z"); R(M["madeira-escura"],402,354,3,18); R(M["madeira-escura"],431,354,3,18);
  R(M["piso-barro"],712,364,300,8); santuario(758,366); palm(740,372,64); palm(958+30,372,58); palm(1002,372,70);
  for(const [x,w,n,c,v,r] of [[1022,56,2,"fachada-menta",0,1],[1080,60,3,"fachada-rosa",1,0],[1142,48,2,"fachada-agua",0,0],[1192,64,3,"fachada-menta",1,1],[1330,56,2,"fachada-creme",0,0],[1388,52,2,"fachada-agua",0,1],[1444,60,3,"fachada-rosa",1,0],[1600,60,2,"fachada-lilas",0,0]]) casa(x,b,w,n,c,v,r);
  for(const x of [-700,-660,-480,-430,-380,-330,-110,-70,60,100,140,176,1530,1566,1690,1730,1770,1810]) arv(x,374,1.4,true);
}
function cidade(){
  const r = rng(3);
  F(M.serra,"M-720 170 Q-560 116 -380 150 T0 190 Q200 130 420 158 T860 120 T1240 96 T1840 150 V400 H-720Z");
  F(M.capim,"M-720 226 Q-480 170 -300 210 T0 236 Q260 176 560 206 T1050 150 T1390 128 T1840 176 V400 H-720Z"); F(M.grama,"M-720 226 Q-480 170 -300 210 T0 236 Q260 176 560 206 T1050 150 T1390 128 T1840 176 V232 Q1600 176 1390 170 T1050 190 T560 240 T0 262 Q-300 250 -720 262Z");
  /* o Cruzeiro, no alto do morro */
  R(M.rocha,1372,122,26,12); R(M.concreto,1379,111,12,12); T(M.grafite,2.6,"M1385 111 v-34 M1375 88 h20");
  F(M["mata-escura"],"M-720 306 Q-480 250 -300 286 T0 300 Q180 236 420 268 T820 236 T1180 250 T1840 270 V400 H-720Z");
  for(let i=0;i<74;i++) arv(-720+i*35+r()*22, 290+r()*30, .9+r()*.6, r()>.5);
  em(642,270,1.3,()=>mosteiro(0,0)); for(const x of [622,640,1070,1090]) arv(x,296,1.4,true); for(let i=0;i<27;i++) arv(632+i*17, 300+(r()-.5)*8, .8+r()*.3, r()>.5);
  beira(); R(M.concreto,VX,370,VW,12); R(sombra("rocha"),VX,381,VW,12); R(M.telha,330,358,690,2.4); for(let i=0;i<47;i++) R(M.telha,330+i*15,358,1.8,13);
  /* o Tietê, com a cidade refletida */
  R(M.rio,VX,AGUA,VW,VH-AGUA); g.save(); g.beginPath(); g.rect(VX,AGUA,VW,VH-AGUA); g.clip(); g.globalAlpha = .3; g.translate(0,2*AGUA-20); g.scale(1,-1); beira(); g.restore();
  g.save(); g.globalAlpha = .45; for(let i=0;i<110;i++) R([M.branco,luz("ceu"),sombra("rio")][i%3], VX+r()*VW, AGUA+8+r()*175, 20+r()*70, 1.8); g.restore();
  ponteVista();
}
const vista = e=>guarda("cidade", VX, 0, VW, VH, e, cidade);

/* ===== os dois lugares da abertura ===== */
const VE = .8, V_X = 560, V_Y = -490, PORTAL_W = 1980, PONTE_X = V_X+1462*VE, PORTAL_X = 520, PONTE_W = 1900, CHEGADA = 1420, PORTA_X = 1778, LARGO_X = 1600;
const cada = (V0, V1, passo, f)=>{ for(let x=Math.floor(V0/passo)*passo;x<V1+passo;x+=passo) f(x, (((x/passo)*37)%61+61)%61); };
function drawPlace(id){
  const a = ctx.getTransform().a, [V0,V1] = verV().map((v,i)=>v+(i?40:-40)); g = ctx;
  ({ ponte:drawPonte, fornos:drawFornos, mosteiro:drawMosteiro, largo:drawLargo, beirario:drawBeira, morro:drawMorro }[id] || drawPortal)(V0, V1, a);
}
const placa = (x,y,t)=>{ rect(x-4,y-100,8,100,M.madeira); rect(x-66,y-134,132,36,M.castanho); txt(t,x,y-116,18,M.branco,"center",800); };
function piso(V0, V1){ rect(V0,0,V1-V0,960,M.concreto); rect(V0,0,V1-V0,4,sombra("concreto")); for(let r=0;r<14;r++) cada(V0,V1,74,(x,q)=>rect(x+(r%2)*37+q*.2,16+r*30,44+q*.2,16,q%3?luz("concreto"):sombra("concreto"))); }
function drawPortal(V0, V1, a){
  nuvens([[250,-600,1.2],[900,-560,.9],[1500,-620,1.2],[1750,-930,1.1],[500,-960,1.2],[1100,-1000,1.1]]);
  ctx.save(); ctx.translate(V_X,V_Y); ctx.scale(VE,VE); const q = vista(a*VE); cola(q, ctx);
  /* nas pontas a vista continua, espelhada, para o fundo nunca acabar */
  for(const [b,falta] of [[q.x, V0<V_X+q.x*VE],[q.x+q.w, V1>V_X+(q.x+q.w)*VE]]) if(falta){ ctx.save(); ctx.translate(2*b,0); ctx.scale(-1,1); cola(q, ctx); ctx.restore(); }
  ctx.restore();
  rect(V0,-34,V1-V0,34,M.grama); capim(Math.floor(V0/9)*9,V1,-28,14,[M["folha-viva"],M.grama,M.mata],9);
  piso(V0,V1);
  /* a cabeceira da ponte chega ao chão */
  F(M.concreto,"M"+(V_X+1404*VE)+" -31 L"+(V_X+1520*VE)+" -31 L"+(V_X+1560*VE)+" 4 L"+(V_X+1400*VE)+" 4Z");
  if(V0<PORTAL_X+260){ ctx.save(); ctx.translate(PORTAL_X,8); ctx.scale(-1.1,1.1); cola(guarda("portal",-200,-330,660,340,a*1.1,portal), ctx); ctx.restore(); txt("Portal dos Romeiros",PORTAL_X-102,-292,16,M.branco,"center",800); }
  if(L.place==="acolhida"){ if(!sumiu("ferradura")) ferradura(...FERRADURA_XY); desenhaLargo(); if(!sumiu("escama")) escamaNoChao(...ESCAMA_XY); }
}
/* em cima da Ponte Velha: o rio dos dois lados, a margem do Portal à esquerda e as casas à direita */
function drawPonte(V0, V1){
  nuvens([[200,-560,1.1],[850,-640,1.2],[1500,-580,1],[500,-940,1.2],[1300,-980,1.1]]);
  hillBand(60,-300,110,M.serra,.25); hillBand(200,-220,60,M.capim,.4); cada(V0,V1,84,(x,q)=>copa(x+q*.6,-196-q*.4,30+q*.2,q%2?M["mata-escura"]:M.mata,q%2?M.mata:M["folha-viva"]));
  rect(V0,-196,V1-V0,44,M.mata); rect(V0,-154,V1-V0,1200,M.rio);
  cada(V0,V1,110,(x,q)=>{ for(let j=0;j<9;j++){ const y = -140+j*(j<2?34:86)+q*.7; if(y<-40 || y>120) rect(x+((q*7+j*47)%110),y,40+q*.6,2.5,j%2?sombra("rio"):luz("ceu")); } });
  /* margem do Portal */
  if(V0<260){ F(M.grama,"M"+(V0-10)+" -150 L150 -150 Q230 -60 250 90 L280 1000 L"+(V0-10)+" 1000Z"); for(const [x,y,s] of [[40,-60,5],[130,-100,3.6]]) arv(x,y,s,true); }
  /* margem do Centro: as casas com os fundos para a água */
  if(V1>1380){ F(M.rocha,"M1450 -60 L"+(V1+10)+" -60 L"+(V1+10)+" 1000 L1450 1000Z"); [[1470,56,2,"fachada-agua",0,1],[1530,60,3,"fachada-rosa",1,0],[1594,50,2,"fachada-creme",0,0],[1648,62,3,"fachada-menta",1,1],[1714,56,2,"fachada-lilas",0,0]].forEach(([x,w,n,c,v,t])=>em(1450+(x-1470)*2.2,-30,2.2,()=>casa(0,0,w,n,c,v,t))); }
  /* a porta da base: casa inventada, no fim da ponte */
  if(V1>PORTA_X-200){ rect(PORTA_X-46,-168,92,158,M.branco); rect(PORTA_X-37,-158,74,148,M["esquadria-verde"]); rect(PORTA_X,-158,37,148,sombra("esquadria-verde")); el(PORTA_X-8,-84,4,4,M.ouro); rect(PORTA_X-86,-206,172,30,M["madeira-escura"]); txt("Base de pesquisa",PORTA_X,-191,17,M.branco,"center",800); }
  /* placa turística: o caminho para o largo */
  if(V1>LARGO_X-120) placa(LARGO_X,-4,"Largo →");
  /* pilares, tabuleiro e grade */
  for(const x of [470,820,1170]) if(x>V0-60 && x<V1+60){ F(sombra("concreto"),"M"+(x-34)+" 70 h68 l16 930 h-100Z"); F(escuro("concreto"),"M"+(x+10)+" 70 h24 l16 930 h-34Z"); }
  rect(V0,-10,V1-V0,64,M.concreto); rect(V0,-10,V1-V0,4,luz("concreto")); cada(V0,V1,120,x=>rect(x,-6,2.5,60,sombra("concreto"))); rect(V0,54,V1-V0,26,sombra("concreto")); rect(V0,74,V1-V0,6,escuro("concreto"));
  const g0 = Math.max(V0,190), g1 = Math.min(V1,1440); if(g1>g0){ cada(g0,g1,34,x=>{ if(x>=190 && x<=1440) rect(x,-62,9,56,M.cal); }); rect(g0,-70,g1-g0,10,M.cal); rect(g0,-62,g1-g0,2.5,sombra("cal")); rect(g0,-14,g1-g0,6,M.cal); }
}

/* ===== abertura: 0 tocar em três lugares · 1 ir até a ponte · 2 atravessar · 3 entrar na base · 4 a caixa com a pista ===== */
const PASSOS = ["Conheça a cidade do outro lado do rio","Vá até a Ponte Velha","Atravesse a Ponte Velha","Entre na base, no fim da ponte","Fale com quem cuida da memória"].map(t=>({ g:t }));
const etapa = ()=>jogo.S.steps.portal;
/* recorte da vista com os três lugares, em medidas da arte; cada área em % do recorte */
const REC = { x:630, y:0, w:890, h:575 }, LUGARES = [
  { n:"Mosteiro", d:"Fica no alto do morro.", lb:"Prédio comprido de tijolo, no alto do morro", z:[640,4,424,270] },
  { n:"Santuário", d:"Fica embaixo, de frente para o rio.", lb:"Igreja branca e amarela, com duas torres, embaixo", z:[750,152,230,222] },
  { n:"Ponte Velha", d:"É por ela que a gente atravessa.", lb:"Ponte sobre o rio", z:[1284,345,234,226] } ];
function chegou(){ if(etapa()!==2) return; SFX.carimbo(); jogo.advance(); }

/* ===== desenhos em SVG: figurinhas, cartas e estante. O passado é em sépia, sem pessoa nenhuma ===== */
const sR = (x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>', sE = (x,y,a,b,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'"/>';
const SEP = { ceu:M.creme, serra:M.areia, chao:M.palha, tr:M.tronco, esc:M["madeira-escura"], cal:M.cal, forno:M.madeira };
const pedraSVG = (x,y,k,c)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+forma("M-15 0 L-13 -11 L-3 -18 L9 -15 L16 -5 L13 0Z",c)+forma("M-13 -11 L-3 -18 L9 -15 L1 -9Z",tom(c,1.12))+forma("M1 -9 L9 -15 L16 -5 L13 0 H3Z",tom(c,.8))+'</g>';
const poSVG = (x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+forma("M-20 0 Q-8 -4 -2 -13 Q6 -5 20 0Z",M.branco)+forma("M-2 -13 Q6 -5 20 0 H4Z",sombra("branco"))+'</g>';
/* forno de cal visto de fora: cilindro de tijolo com cintas de ferro. c é a cor do tijolo; mato, o que cresceu em cima */
const fornoSVG = (x,b,w,h,c,mato)=>sR(x-w/2,b-h,w,h,c)+sR(x+w*.18,b-h,w*.32,h,tom(c,.8))+sR(x-w*.36,b-h,w*.16,h,tom(c,1.08))+sE(x,b,w/2,w*.12,tom(c,.8))+sE(x,b-h,w/2,w*.13,tom(c,.7))+[1,2,3,4].map(k=>traco("M"+(x-w/2)+" "+(b-h+k*h/5)+" Q"+x+" "+(b-h+k*h/5+w*.16)+" "+(x+w/2)+" "+(b-h+k*h/5),SEP.tr,1.4,.7)).join("")+(mato ? sE(x-w*.2,b-h-3,w*.36,w*.24,M.mata)+sE(x+w*.24,b-h-6,w*.3,w*.26,M["mata-escura"])+sE(x-w*.26,b-h-7,w*.18,w*.12,M["folha-viva"]) : '');
const fundoSep = ()=>sR(0,0,200,118,SEP.ceu)+forma("M0 58 Q50 32 104 48 T200 38 V96 H0z",SEP.serra)+sR(0,90,200,28,SEP.chao);
const capelaSVG = (x,b,k)=>'<g transform="translate('+x+' '+b+') scale('+k+')">'+sR(-20,-30,40,30,SEP.cal)+forma("M-24 -30 L0 -50 L24 -30Z",SEP.tr)+sR(-5,-16,10,16,SEP.esc)+traco("M0 -50 V-62 M-4 -58 H4",SEP.tr,2.4)+'</g>';
const colegioSVG = (x,b,k)=>'<g transform="translate('+x+' '+b+') scale('+k+')">'+forma("M44 -26 L50 -58 L56 -26Z",tom(SEP.serra,.7))+sR(0,-26,92,26,SEP.forno)+forma("M-3 -26 L4 -33 H88 L95 -26Z",SEP.tr)+[6,18,30,42,54,66,78].map(q=>sR(q,-20,6,11,SEP.cal)).join("")+'</g>';
const chapeuSVG = (x,y,k,c)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+sE(0,0,11,3.4,c)+forma("M-6 -1 Q-6 -9 0 -9 Q6 -9 6 -1Z",c)+sR(-6,-3,12,2,SEP.esc)+'</g>';
const muitosChapeus = (x,y,w,h,k)=>{ const r = rng(5); let o = ""; for(let j=0;j<h/11;j++) for(let i=0;i<w/20;i++) o += chapeuSVG((x+10+i*20+(j%2)*9+r()*4).toFixed(1), (y+12+j*11+r()*3).toFixed(1), k*(.7+j*.1), [SEP.chao,SEP.forno,SEP.cal][Math.floor(r()*3)]); return o; };
const pegadas = p=>p.map(([x,y],i)=>sE(x+(i%2?5:0),y,2.6,4,SEP.tr)).join(""), cajadoSVG = (x,b,k)=>'<g transform="translate('+x+' '+b+') scale('+k+')">'+traco("M0 0 L6 -58",SEP.esc,4)+chapeuSVG(6,-54,1.7,SEP.tr)+'</g>';
const ARTES = {
  calcario:()=>fundoSep()+forma("M0 92 V46 L26 40 L40 56 L62 58 L74 78 L92 92Z",tom(SEP.serra,.8))+forma("M0 92 V62 L22 58 L36 72 L56 76 L66 92Z",tom(SEP.serra,.68))+[[78,98,.8],[96,102,.6],[58,103,.7]].map(([x,y,k])=>pedraSVG(x,y,k,M.concreto)).join("")
    +[[112,26,8],[132,42,-5]].map(([x,y,r])=>'<g transform="translate('+x+' '+y+') rotate('+r+')">'+sR(3,3,48,58,"rgba(74,63,60,.3)")+sR(0,0,48,58,M.branco)+[10,17,24,31,38].map((q,k)=>sR(7,q,[34,30,34,26,20][k],1.8,SEP.tr)).join("")+sE(36,48,5,5,SEP.forno)+'</g>').join(""),
  familia:()=>fundoSep()+fornoSVG(56,98,30,62,SEP.forno)+fornoSVG(94,98,30,66,SEP.forno)+'<g opacity=".55">'+fornoSVG(136,96,32,70,SEP.serra)+'</g>'+forma("M150 12 H190 V36 H170 L162 45 V36 H150Z",M.branco)+[19,26].map(y=>sR(156,y,y>20?20:28,2,SEP.tr)).join(""),
  verdefora:()=>sR(0,0,200,118,M.ceu)+forma("M0 52 Q50 30 104 44 T200 36 V96 H0z",M["mata-escura"])+sR(0,84,200,34,M.grama)+fornoSVG(58,92,28,52,M.barro,true)+fornoSVG(102,94,30,58,M.barro,true)+fornoSVG(148,96,32,60,M.barro,true)+[10,50,90,130,170].map(x=>sR(x,82,5,34,M.madeira)).join("")+[88,97,106].map(y=>traco("M0 "+y+" H200",M["cinza-claro"],1.4)).join(""),
  bonifacio1820:()=>fundoSep()+capelaSVG(52,92,1.1)+pedraSVG(118,100,1.3,SEP.tr)+pedraSVG(142,103,.8,SEP.esc)+'<g transform="rotate(28 160 74)">'+sR(157,52,6,50,SEP.forno)+forma("M138 56 Q160 40 182 56 Q160 50 138 56Z",SEP.tr)+'</g>',
  ponte1854:()=>fundoSep()+sR(0,84,200,34,tom(SEP.serra,.86))+forma("M14 70 H128 V80 H118 V104 H106 V80 H74 V104 H62 V80 H30 V104 H18 V80 H14Z",SEP.forno)+[20,40,60,80,100,120].map(x=>sR(x,60,3,10,SEP.esc)).join("")+sR(14,58,112,3,SEP.esc)+traco("M130 70 H186",SEP.esc,2,.5)+pedraSVG(150,104,1,M.concreto)+poSVG(178,105,.9),
  licenca1725:()=>fundoSep()+capelaSVG(48,92,1.15)+'<g transform="translate(96 16) rotate(4)">'+sR(3,3,70,78,"rgba(74,63,60,.3)")+sR(0,0,70,78,M.branco)+[12,20,28,36,44].map((q,k)=>sR(9,q,[50,46,52,48,30][k],2,SEP.tr)).join("")+sE(52,62,8,8,M.telha)+sE(52,62,4.500,4.500,tom(M.telha,.8))+'</g>',
  pulo:()=>sR(0,0,200,118,M.ceu)+forma("M0 56 Q50 34 104 46 T200 40 V90 H0z",M.mata)+sR(0,72,200,46,M.rio)+forma("M0 76 Q30 66 52 78 L46 118 H0Z",M.rocha)+forma("M152 82 Q176 68 200 78 V118 H160Z",sombra("rocha"))+traco("M44 88 q14 -7 28 0 t28 0 t28 0 t28 0 M50 104 q14 -7 28 0 t28 0 t28 0",ALVO,2.600)+traco("M52 72 Q92 0 142 62",ALVO,2,.7)+'<g transform="translate(100 34) rotate(18)">'+forma("M-34 0 Q-10 -18 22 -4 L36 -16 Q32 0 38 14 L22 5 Q-10 18 -34 0Z",M.prata)+forma("M-34 0 Q-10 18 22 5 Q-6 6 -34 0Z",escuro("prata"))+forma("M-6 -11 L6 -20 L10 -9Z",M.nadadeira)+sE(-23,-2,2.200,2.200,TINTA)+'</g>',
  achado1825:()=>fundoSep()+sR(0,88,200,30,tom(SEP.serra,.86))+traco("M10 98 q10 -5 20 0 t20 0 M70 110 q10 -5 20 0 t20 0",SEP.cal,2)+pedraSVG(52,100,1.700,SEP.forno)+'<g transform="translate(104 20) rotate(-5)">'+sR(3,3,74,58,"rgba(74,63,60,.3)")+sR(0,0,74,58,M.branco)+[12,20,28,36,44].map((q,k)=>sR(9,q,[54,48,56,50,28][k],2,SEP.tr)).join("")+'</g>'+traco("M150 92 L178 48",SEP.esc,3)+forma("M172 60 Q170 34 188 24 Q192 44 176 60Z",SEP.cal),
  encontro:()=>sR(0,0,200,118,M.ceu)+forma("M0 58 Q60 38 120 50 T200 44 V90 H0z",M.mata)+sR(0,72,200,14,M.rio)+sR(0,84,200,34,M["grama-clara"])+forma("M70 118 Q96 96 98 88 H112 Q116 98 140 118Z",M.cal)+sR(100,30,8,58,M.cal)+sR(88,44,32,8,M.cal)+sR(106,30,2,58,sombra("cal"))+[[30,46],[154,46]].map(([x,y])=>sR(x+3,y+12,4,34,M["madeira-escura"])+sR(x+23,y+12,4,34,M["madeira-escura"])+forma("M"+(x-8)+" "+(y+14)+" L"+(x+10)+" "+y+" H"+(x+20)+" L"+(x+38)+" "+(y+14)+"Z",M.telha)).join(""),
  trem1910:()=>fundoSep()+[0,1,2,3,4,5,6].map(i=>sR(8+i*17,102,6,10,SEP.esc)).join("")+traco("M0 104 H92 M0 110 H92",SEP.tr,2.400)+traco("M92 104 H200 M92 110 H200",SEP.tr,2,.35)+'<g transform="translate(66 16) rotate(-4)">'+sR(3,3,84,62,"rgba(74,63,60,.3)")+sR(0,0,84,62,M.branco)+[10,18].map(q=>sR(9,q,44,2,SEP.tr)).join("")+sR(14,38,34,10,SEP.esc)+sR(36,28,14,20,SEP.esc)+sR(18,30,5,8,SEP.esc)+[20,32,44].map(q=>sE(q,50,4.200,4.200,SEP.tr)).join("")+sR(56,40,18,8,SEP.forno)+[60,70].map(q=>sE(q,50,3.200,3.200,SEP.tr)).join("")+'</g>',
  mosteiro1897:()=>fundoSep()+forma("M0 92 Q60 66 120 70 T200 78 V96 H0z",tom(SEP.serra,.82))+colegioSVG(36,76,1)+'<g transform="translate(142 84)">'+forma("M0 0 Q11 -7 22 0 V22 Q11 15 0 22Z M22 0 Q33 -7 44 0 V22 Q33 15 22 22Z",M.branco)+traco("M22 0 V22 M5 5 h11 M5 10 h11 M28 5 h11 M28 10 h11",SEP.tr,1.4)+'</g>',
  romaria1914:()=>fundoSep()+forma("M80 118 Q120 96 96 76 T128 50 L136 50 Q112 66 124 78 T140 118Z",SEP.cal)+pegadas([[104,110],[114,102],[110,92],[116,84],[108,74]])+cajadoSVG(48,104,1)+forma("M150 60 H190 V80 H150Z",SEP.forno)+sR(168,80,4,24,SEP.esc)+forma("M158 68 H174 V64 L184 70 L174 76 V72 H158Z",SEP.cal),
  milhares1925:()=>fundoSep()+muitosChapeus(0,60,200,58,.9)+'<g transform="translate(62 12) rotate(-5)">'+sR(3,3,76,46,"rgba(74,63,60,.3)")+sR(0,0,76,46,M.branco)+traco("M0 0 L38 26 L76 0",SEP.tr,1.8)+traco("M10 32 h30 M10 38 h22",SEP.tr,1.8)+'</g>',
  peixes1925:()=>cena1925(200,118),
  riohoje:()=>sR(0,0,200,118,M.ceu)+forma("M0 54 Q50 32 104 44 T200 38 V80 H0z",M.mata)+sR(0,66,200,52,M.rio)+traco("M10 80 q10 -5 20 0 t20 0 M22 104 q10 -5 20 0 t20 0 M140 82 q10 -5 20 0 t20 0 M148 106 q10 -5 20 0",luz("ceu"),2)+sR(90,14,20,10,M["cinza-claro"])+forma("M92 24 H108 V38 Q124 44 124 58 V102 Q124 108 118 108 H82 Q76 108 76 102 V58 Q76 44 92 38Z",M.branco)+forma("M80 64 H120 V100 Q120 104 116 104 H84 Q80 104 80 100Z",M.rocha)+forma("M80 64 H120 V70 H80Z",luz("rocha"))+traco("M108 78 h8 M108 86 h8 M108 94 h8",M.branco,2),
  municipio1958:()=>sR(0,0,200,118,M.creme)+sR(0,92,200,26,M.areia)+'<g transform="translate(14 8) scale(.3)">'+forma(CONTORNO.path,M.mata)+'</g><g transform="translate(120 18) rotate(4)">'+sR(3,3,60,72,"rgba(74,63,60,.3)")+sR(0,0,60,72,M.branco)+[12,20,28,36,44].map((q,k)=>sR(8,q,[44,38,44,40,26][k],2,M.grafite)).join("")+sE(44,58,7,7,M.ouro)+'</g>',
  rasgao1925:()=>fundoSep()+forma("M0 118 V34 Q34 30 62 84 L74 118Z",tom(SEP.serra,.72))+forma("M200 118 V30 Q158 34 136 84 L126 118Z",tom(SEP.serra,.6))+sR(58,96,84,22,tom(SEP.serra,.9))+traco("M70 106 h22 M100 112 h26",SEP.cal,2)+sR(60,72,80,7,SEP.cal)+[70,96,122].map(x=>sR(x,78,9,32,SEP.cal)+sR(x+6,78,3,32,SEP.forno)).join("")+traco("M16 32 Q100 44 184 28",SEP.esc,1.8)+sR(150,34,34,26,SEP.forno)+forma("M146 35 L167 24 L188 35Z",SEP.tr)+[155,167].map(x=>sR(x,42,7,9,SEP.cal)).join(""),
  rota:()=>sR(0,0,200,118,M.areia)+forma("M0 78 Q50 62 104 76 T200 66 V90 Q150 100 100 90 T0 100Z",M.rio)+traco("M34 74 Q66 20 100 52 T168 42",M["madeira-escura"],3,.6)+[[34,74],[100,52],[168,42]].map(([x,y])=>forma("M"+x+" "+y+" L"+(x-12)+" "+(y-22)+" Q"+(x-12)+" "+(y-38)+" "+x+" "+(y-38)+" Q"+(x+12)+" "+(y-38)+" "+(x+12)+" "+(y-22)+"Z",M["fachada-rosa"])+sE(x,y-25,5,5,M.branco)).join(""),
  /* no quadro, cada missão mostra a sua pista */
  forno:()=>fundoSep()+fornoSVG(66,98,38,72,SEP.forno)+pedraSVG(120,102,1.2,M.cinza)+poSVG(162,103,1),
  pedrario:()=>sR(0,0,200,118,M.rio)+[24,46,86,104].map((y,k)=>traco("M"+(16+k*14)+" "+y+" q10 -5 20 0 t20 0 M"+(120+k*8)+" "+(y+6)+" q10 -5 20 0",luz("ceu"),2)).join("")+sE(102,82,46,9,sombra("rio"))+pedraSVG(100,86,2.6,M.rocha),
  chapeu:()=>sR(0,0,200,118,M["fachada-creme"])+sR(0,84,200,34,M.trilha)+sE(100,82,58,13,sombra("palha"))+sE(100,79,58,12,M.palha)+forma("M70 78 Q70 42 100 42 Q130 42 130 78Z",M.palha)+forma("M108 43 Q130 46 130 78 H112Z",sombra("palha"))+sR(70,68,60,9,M["madeira-escura"])+[[60,96],[142,98],[120,104],[82,106]].map(([x,y])=>sE(x,y,9,3,luz("areia"))).join(""),
  baqueta:()=>sR(0,0,200,118,M["fachada-lilas"])+sR(0,86,200,32,M.madeira)+'<g transform="rotate(-18 100 70)">'+sR(40,66,96,8,M.palha)+sR(40,71,96,3,sombra("palha"))+sE(144,70,17,14,M.cal)+sE(148,74,12,9,sombra("cal"))+'</g>',
  escama:()=>sR(0,0,200,118,M.rio)+[22,96,108].map((y,k)=>traco("M"+(12+k*30)+" "+y+" q12 -6 24 0 t24 0 t24 0",luz("ceu"),2)).join("")+forma("M100 24 Q138 34 134 66 Q126 94 100 98 Q74 94 66 66 Q62 34 100 24Z",M.prata)+forma("M100 24 Q138 34 134 66 Q126 94 100 98 Q122 66 100 24Z",escuro("prata"))+traco("M78 62 Q100 78 122 62 M74 48 Q100 64 126 48",ALVO,2.4,.7)
};
const ART = id=>'<svg viewBox="0 0 200 118" aria-hidden="true">'+(ARTES[id] ? ARTES[id]() : '')+'</svg>';

/* ===== álbum: 20 espaços em cinco tempos. As três do tempo 3 estão em pesquisa ===== */
const CAPS = { 1:{ t:"O peixe e a pedra", abre:"Vá à Praça do Encontro para abrir este capítulo." }, 2:{ t:"O caminho", abre:"Vá ao Portal dos Romeiros para abrir este capítulo." }, 3:{ t:"O bumbo", abre:"Este capítulo está em conversa com a cidade." }, 4:{ t:"A pedra que vira cal", abre:"Vá aos Fornos do Cacupé para abrir este capítulo." }, 5:{ t:"O rio", abre:"Vá ao Morro da Capuava para abrir este capítulo." } };
const presa = (id,cap,t)=>({ id, cap, ano:"", t, ti:t, grau:"documento", presa:true });
const CARDS = [
  { id:"licenca1725", cap:1, ano:"1725", grau:"documento", t:"A licença", ti:"A licença", pista:"Separe o que tem documento do que a tradição conta.",
    f:"A Igreja autorizou uma capela em Pirapora. José de Almeida Naves pediu e deu a terra.", v:"Um livro de 1925, que copiou registros da igreja.", n2:"Não diz quem achou a imagem.",
    diz:"Em 7 de maio de 1725, a Sé do Rio de Janeiro autorizou uma capela em Pirapora. Quem pediu foi José de Almeida Naves. Ele também deu a terra. O IBGE põe essa doação em 1730.",
    doc:"Livro de 1925, que copiou registros antigos da igreja. A conferir: lemos a cópia, falta ver o documento de 1725.",
    nao:"Não diz quem achou a imagem.",
    src:"Polyanthéa do Tricentenário de Parnahyba, 1925, p. 147 e 149. O dia da licença vem de O Senhor Bom Jesus de Pirapora: 300 anos, revista Imagem Brasileira, UFMG, n.º 15, 2025. IBGE, histórico de Pirapora do Bom Jesus.",
    q:{ q:"O que foi autorizado em 1725?", o:["Uma capela","Uma ponte","Uma escola"], c:0, w:{ 1:"A ponte aparece em outro documento, de 1854.", 2:"O colégio só chegou em 1897." } } },
  { id:"pulo", cap:1, ano:"sem data", grau:"documento", t:"O pulo do peixe", ti:"O pulo do peixe", pista:"Olhe a água, na beira do rio.",
    f:"Pirapora vem do tupi e quer dizer pulo do peixe.", v:"A Prefeitura e a Câmara, que explicam o nome.", n2:"Não diz qual peixe pulava.",
    diz:"O nome vem do tupi. A Prefeitura explica que os peixes pulavam a corredeira do rio para subir e fazer a desova.",
    doc:"Páginas da Prefeitura e da Câmara sobre a história da cidade. O histórico do IBGE dá o mesmo sentido.",
    nao:"Não diz qual peixe pulava.",
    src:"Prefeitura de Pirapora do Bom Jesus, História da cidade, consulta em 22/12/2026. IBGE, histórico de Pirapora do Bom Jesus.",
    q:{ q:"O que quer dizer Pirapora?", o:["Pulo do peixe","Rio de pedra","Casa do santo"], c:0, w:{ 1:"Tem rio nessa história, mas o nome fala de um bicho.", 2:"O nome é tupi e fala de um bicho do rio." } } },
  { id:"achado1825", cap:1, ano:"1825", grau:"moradores", t:"O achado", ti:"O achado", pista:"Abra os quatro relatos na Praça do Encontro.",
    f:"Conta-se que a imagem do Bom Jesus apareceu na beira do Tietê.", v:"Um registro do vigário de Parnaíba, de 1825.", n2:"Foi escrito cerca de cem anos depois do achado.",
    diz:"Segundo a tradição, a imagem do Bom Jesus apareceu no rio Tietê, apoiada numa pedra. Para muita gente ela é sagrada. Por isso o jogo não desenha a imagem.",
    doc:"Registro escrito pelo vigário de Parnaíba em 1825, no livro da paróquia. A conferir: conhecemos esse registro por um estudo de 2025, falta ler o original.",
    nao:"Foi escrito cerca de cem anos depois do achado. O histórico do IBGE diz que foi José de Almeida Naves, “com seus escravos”. O jogo escreve pessoas escravizadas. Um projeto de lei fala de pescadores. Alguns moradores falam de tropeiros ou mineradores. Não achamos documento daquele dia com o nome de quem estava lá.",
    src:"O Senhor Bom Jesus de Pirapora: 300 anos, revista Imagem Brasileira, UFMG, n.º 15, 2025. IBGE, histórico de Pirapora do Bom Jesus. Prefeitura de Pirapora do Bom Jesus, História da cidade. História do carro de boi: Mário Wagner Vieira da Cunha, 1937, p. 6, citado por Fernanda de Freitas Dias, Unesp, 2008, p. 96.",
    q:{ q:"Quando o vigário escreveu?", o:["Cerca de cem anos depois","No mesmo dia","Antes da capela"], c:0, w:{ 1:"O registro é de 1825. A história do achado é bem mais antiga.", 2:"A capela é de 1725. O registro é de 1825." } } },
  { id:"encontro", cap:1, ano:"sem data", grau:"moradores", t:"Praça do Encontro", ti:"Praça do Encontro", pista:"Cuide da praça para ganhar esta.",
    f:"A praça marca o ponto onde, pela tradição, a imagem foi achada.", v:"A tradição da cidade, contada na praça.", n2:"Não prova o ponto exato.",
    diz:"A cidade conta que a imagem foi achada ali, na beira do rio. A praça lembra essa história.",
    doc:"Tradição da cidade. Não é documento da época. A conferir com a cidade: desde quando a praça marca esse ponto.",
    nao:"Não prova o ponto exato.",
    src:"Tradição da cidade sobre a Praça do Encontro.",
    q:{ q:"O que a praça marca?", o:["O lugar do achado","O fim da estrada","A primeira usina"], c:0, w:{ 1:"A praça fica na beira do rio. Ela lembra uma história.", 2:"A praça lembra uma história bem mais antiga que a usina." } } },
  { id:"bonifacio1820", cap:2, ano:"1820", grau:"documento", t:"José Bonifácio", ti:"José Bonifácio", pista:"Descubra quem chegou primeiro.",
    f:"Ele saiu de Parnaíba, procurou minério e chegou à capela do Bom Jesus.", v:"O relato da viagem, copiado num livro de 1925.", n2:"Não diz se havia romeiros naquele dia.",
    diz:"Em 1820, José Bonifácio e o irmão saíram de Parnaíba no Sábado de Aleluia e chegaram à capela do Bom Jesus. Procuraram ouro no Tietê e não acharam. Perto da igreja, encontraram minério de ferro.",
    doc:"Relato da viagem, escrito por quem viajou e copiado num livro de 1925. Conferimos também na página 15 da edição de 1846.",
    nao:"Não diz se havia romeiros naquele dia.",
    src:"Viagem mineralógica na província de São Paulo, copiada em Polyanthéa do Tricentenário de Parnahyba, 1925, p. 158 a 162. Edição de 1846: Geologia elementar, de Nérée Boubée, Rio de Janeiro, Apêndice, p. 14 e 15, Biblioteca Brasiliana, USP. Reedição no Boletim Paulista de Geografia, n.º 16, 1954, a partir da p. 74.",
    q:{ q:"O que ele procurava?", o:["Minério","Peixe","Um barco"], c:0, w:{ 1:"O relato fala de ouro e ferro, não de peixe.", 2:"O relato fala do que há na terra. Não era um barco." } } },
  { id:"ponte1854", cap:2, ano:"1854", grau:"documento", t:"A ponte", ti:"A ponte", pista:"Olhe o rio lá do Portal.",
    f:"O vigário ofereceu pedra e cal para terminar a ponte sobre o Tietê, junto à capela.", v:"Um ofício do vigário ao presidente da Província, de 1854.", n2:"Não diz se a ponte ficou pronta.",
    diz:"Em 1854, faltava dinheiro para terminar uma ponte sobre o Tietê, junto à capela. O vigário ofereceu a pedra e a cal que faltavam.",
    doc:"Ofício do vigário Joaquim José de Oliveira ao presidente da Província, de 23/02/1854. Vimos a imagem do original, que tem o carimbo do Arquivo do Estado.",
    nao:"Não diz se a ponte ficou pronta. Também não sabemos se ela é a Ponte Velha de hoje.",
    src:"Imagem e transcrição na dissertação de Mota, Universidade de São Paulo, 2007, documento 26, p. 161 a 163.",
    q:{ q:"O que o vigário ofereceu para a ponte?", o:["Pedra e cal","Madeira e ferro","Barcos"], c:0, w:{ 1:"O ofício fala em outro material. A cal vem da pedra.", 2:"Era para terminar uma ponte, não para atravessar de barco." } } },
  { id:"mosteiro1897", cap:2, ano:"1897", grau:"documento", t:"O Mosteiro", ti:"O Mosteiro", pista:"Suba o morro e veja quem veio para ficar.",
    f:"Cônegos vindos da Bélgica fundaram um colégio no alto do morro.", v:"Um estudo de 2025 sobre as escolas desses cônegos.", n2:"Não diz o nome de quem levantou as paredes.",
    diz:"Cônegos premonstratenses vindos da Bélgica fundaram ali o Collegio São Norberto, em 1897. Depois, a casa foi seminário.",
    doc:"Estudo de 2025 sobre as escolas desses cônegos. A conferir com a cidade: o ano da primeira aula, quando o colégio fechou e o nome usado hoje.",
    nao:"Não diz o nome de quem levantou as paredes. O jogo diz Mosteiro, como a cidade fala. O lugar também aparece como Seminário e como Museu São Norberto.",
    src:"Cadernos de História da Educação, Universidade Federal de Uberlândia, v. 24, 2025.",
    q:{ q:"O que funcionou no Mosteiro?", o:["Um colégio","Uma fábrica","Um mercado"], c:0, w:{ 1:"O estudo fala de escolas, não de fábricas.", 2:"O estudo fala de escolas, não de comércio." } } },
  { id:"romaria1914", cap:2, ano:"1914", grau:"documento", t:"Romaria de Jundiaí", ti:"Romaria de Jundiaí", pista:"Receba bem quem chega ao Portal.",
    f:"Desde 1914, romeiros saem de Jundiaí rumo a Pirapora.", v:"A Prefeitura de Jundiaí, que conta as edições.", n2:"Não diz como foi a primeira viagem.",
    diz:"A Prefeitura de Jundiaí conta que a romaria começou em 1914, com 13 amigos que foram pedir paz. Um estudo de 1964 fala em quatro cavaleiros. Em 2014, ia gente a pé, a cavalo, de charrete e de bicicleta.",
    doc:"Informação da Prefeitura de Jundiaí, que conta as edições da romaria. Não é um papel escrito em 1914.",
    nao:"Não diz como os 13 amigos viajaram em 1914.",
    src:"Prefeitura de Jundiaí, Confira a história da Romaria Diocesana, 10/04/2014, e notícias de 16/05/2015 e 13/05/2026. Consulta em 22/12/2026. Maria Cecília França, Boletim Paulista de Geografia, n.º 41, 1964, p. 62.",
    q:{ q:"De onde sai esta romaria?", o:["Jundiaí","Santos","Campinas"], c:0, w:{ 1:"Santos fica no litoral. Veja o nome da romaria.", 2:"Campinas é outra cidade. Veja o nome da romaria." } } },
  { id:"milhares1925", cap:2, ano:"1925", grau:"documento", t:"Dezenas de milhares", ti:"Dezenas de milhares", pista:"Olhe a estrada antes do Portal.",
    f:"Uma carta conta que dezenas de milhares de romeiros passavam por Parnaíba rumo a Pirapora.", v:"Uma carta publicada num livro de 1925.", n2:"É uma estimativa. Ninguém contou um a um.",
    diz:"Uma carta fala dos romeiros que passavam por Parnaíba o ano todo e nas festas de agosto, às dezenas de milhares. Eles iam para Pirapora.",
    doc:"Carta publicada num livro de 1925, que comemorou os 300 anos de Parnaíba.",
    nao:"É uma estimativa. Ninguém contou um a um.",
    src:"Polyanthéa do Tricentenário de Parnahyba, 1925, p. 34.",
    q:{ q:"Para onde iam os romeiros?", o:["Pirapora","São Paulo","O mar"], c:0, w:{ 1:"A carta fala de quem ia para o outro lado, rumo à capela.", 2:"A carta fala de uma cidade na beira do Tietê." } } },
  presa("samba1937",3,"O samba proibido"), presa("mariaesther",3,"Dona Maria Esther"), presa("casasamba",3,"Casa do Samba"),
  { id:"calcario", cap:4, ano:"1944 e 1956", grau:"documento", t:"Calcário no Cacupé", ti:"Calcário no Cacupé", pista:"Descubra como pedra vira cal.",
    f:"O governo autorizou Flávio Beneduce a tirar calcário no Sítio Cacupé.", v:"Dois decretos do governo federal.", n2:"Não diz quando os fornos foram feitos.",
    diz:"Em 1944 e em 1956, decretos federais autorizaram Flávio Beneduce a tirar calcário no Sítio Cacupé.",
    doc:"Decretos federais 16.541, de 08/09/1944, e 40.509, de 10/12/1956, publicados no Diário Oficial da União.",
    nao:"Não diz quando os fornos foram feitos. No jogo eles se chamam Fornos do Cacupé. A Prefeitura de Cajamar usa o nome Fornos do Ponunduva.",
    src:"Decretos federais 16.541/1944 e 40.509/1956, Câmara dos Deputados, Legislação Informatizada.",
    q:{ q:"O que os decretos autorizaram?", o:["Tirar calcário","Fazer um trem","Pescar no rio"], c:0, w:{ 1:"Os decretos falam de pedra, não de trem.", 2:"Os decretos falam de pedra, não de peixe." } } },
  { id:"trem1910", cap:4, ano:"1910", grau:"documento", t:"O trem no papel", ti:"O trem no papel", pista:"Pare no coreto do largo.",
    f:"O Estado autorizou um trem de Perus até a vila de Pirapora.", v:"Um decreto do Estado, de 1910.", n2:"Não diz se o trilho chegou aqui.",
    diz:"Em 1910, um decreto do Estado autorizou uma estrada de ferro da estação de Perus até a vila de Pirapora.",
    doc:"Decreto estadual 1.866, de 26/04/1910. É o mesmo documento da figurinha do trem em Cajamar.",
    nao:"Não diz se o trilho chegou aqui. Também não diz o que o trem ia levar.",
    src:"Legislação do Estado de São Paulo, Decreto 1.866/1910.",
    q:{ q:"Até onde o trem podia ir?", o:["Pirapora","Santos","Jundiaí"], c:0, w:{ 1:"Santos fica no litoral. O decreto fala de uma vila na beira do Tietê.", 2:"De Jundiaí vem uma romaria. O trem ia para outro lugar." } } },
  { id:"familia", cap:4, ano:"1951 e 1963", grau:"moradores", t:"O que a família conta", ti:"O que a família conta", pista:"Separe o que tem documento do que a família conta.",
    f:"Dois fornos ficaram prontos em 1951, e o último em 1963.", v:"O relato de uma neta de Flávio Beneduce.", n2:"Um livro de 1950 já contava um forno no Cacupé. As datas não combinam.",
    diz:"Uma neta de Flávio Beneduce conta que os dois primeiros fornos ficaram prontos em 1951, e o último em 1963. A família também conta que umas 20 famílias de trabalhadores moravam no sítio e que a casa de férias virou escola para os filhos deles.",
    doc:"Relato de uma neta de Flávio Beneduce, na página do Sítio Cacupé. É lembrança de família, não documento da época.",
    nao:"As datas não combinam com um livro de 1950, que já contava um forno de Flávio no Cacupé. Não sabemos qual dos fornos era o do livro.",
    src:"Página do Sítio Cacupé. Theodoro Knecht, Ocorrências minerais do Estado de São Paulo, v. 1, Instituto Geográfico e Geológico, 1950, p. 67 e 68.",
    q:{ q:"Quem contou essas datas?", o:["Uma neta","Um jornal","Um mapa"], c:0, w:{ 1:"Não foi jornal. Foi alguém da família.", 2:"Mapa mostra lugar. Quem contou foi alguém da família." } } },
  { id:"verdefora", cap:4, ano:"hoje", grau:"documento", t:"Ver de fora", ti:"Ver de fora", pista:"Cuide da ruína para ganhar esta.",
    f:"A mata tomou parte das ruínas. A estrutura tem risco de queda.", v:"O Plano Diretor de Turismo de Cajamar.", n2:"Ali o lugar se chama só Fornos.",
    diz:"A mata tomou parte das ruínas, e a estrutura tem risco de queda. A área é particular, e não se entra. Por isso o jogo mostra os fornos sempre de fora.",
    doc:"Plano Diretor de Turismo de Cajamar, na página sobre os Fornos.",
    nao:"Ali o lugar se chama só Fornos. O jogo diz Fornos do Cacupé, pelo nome do sítio.",
    src:"Plano Diretor de Turismo de Cajamar, p. 220 e 221.",
    q:{ q:"Como visitar a ruína?", o:["Olhando de fora","Subindo nela","Entrando sozinho"], c:0, w:{ 1:"A estrutura pode cair. Subir é perigoso.", 2:"A estrutura pode cair. Ninguém entra." } } },
  { id:"rasgao1925", cap:5, ano:"1925", grau:"documento", t:"Usina do Rasgão", ti:"Usina do Rasgão", pista:"No morro, olhe rio abaixo.",
    f:"A Light montava as turbinas de uma usina no Tietê, em Pirapora.", v:"Fotos num livro de 1925.", n2:"Não diz o dia em que começou a funcionar.",
    diz:"Em 1925, um livro mostrou fotos da Usina do Rasgão em obra: a represa, o canal e a montagem das turbinas. O texto diz que ela ficava pouco além de Pirapora.",
    doc:"Fotos e legendas de um livro de 1925. A Light era a empresa que fornecia luz e força.",
    nao:"Não diz o dia em que começou a funcionar. A usina é área de trabalho, por isso o jogo mostra só o desenho.",
    src:"Polyanthéa do Tricentenário de Parnahyba, 1925, p. 59, 109 e 157.",
    q:{ q:"O que as fotos mostram?", o:["Turbinas sendo montadas","Uma festa","Um trem"], c:0, w:{ 1:"As fotos mostram uma obra, não uma festa.", 2:"As fotos são de uma usina, na beira do Tietê." } } },
  { id:"municipio1958", cap:5, ano:"1958", grau:"documento", t:"Vira município", ti:"Vira município", pista:"Descubra quem pode cuidar do rio.",
    f:"Pirapora e Cajamar viraram municípios pela mesma lei.", v:"Uma lei do Estado, de 31 de dezembro de 1958.", n2:"A cidade comemora 1959, ano de outra lei.",
    diz:"Em abril de 1958, um jornal contou que moradores de Pirapora e de Cajamar queriam se separar de Santana de Parnaíba. Em 31 de dezembro, uma lei do Estado criou os dois municípios.",
    doc:"Lei estadual 5.121, de 31/12/1958. É o mesmo documento da figurinha do município em Cajamar.",
    nao:"Não explica por que a cidade comemora 1959. Nesse ano saiu outra lei, a 5.285, que promulgou de novo a de 1958.",
    src:"Lei estadual 5.121/1958 e Lei estadual 5.285/1959, Assembleia Legislativa de São Paulo. O Estado de S. Paulo, 17/04/1958, p. 15.",
    q:{ q:"Que cidade nasceu na mesma lei?", o:["Cajamar","Itu","Jundiaí"], c:0, w:{ 1:"Itu já era cidade muito antes de 1958.", 2:"Jundiaí já era cidade muito antes de 1958." } } },
  { id:"peixes1925", cap:5, ano:"1925", grau:"documento", t:"Os peixes do salto", ti:"Os peixes do salto", pista:"Monte a paisagem do rio em 1925.",
    f:"Cardumes tentavam subir o Salto de Pirapora para a desova.", v:"Um texto num livro de 1925.", n2:"Não diz o nome dos peixes.",
    diz:"O livro conta que cardumes tentavam subir o Salto de Pirapora, em vão. Os peixes procuravam águas calmas para a desova, que é quando eles põem os ovos.",
    doc:"Texto de um livro de 1925 sobre o rio Tietê. Em outra página, o livro diz que o salto ficava a uns dois quilômetros da capela.",
    nao:"Não diz o nome dos peixes. O Pirá foi desenhado como uma tabarana, peixe que o mesmo livro conta em Parnaíba.",
    src:"Polyanthéa do Tricentenário de Parnahyba, 1925, p. 13, 47, 49 e 70.",
    q:{ q:"Por que os peixes subiam?", o:["Para a desova","Para fugir do sol","Para dormir"], c:0, w:{ 1:"O livro não fala do sol. Ele fala dos ovos dos peixes.", 2:"Subir o salto dava muito trabalho. Não era hora de dormir." } } },
  { id:"riohoje", cap:5, ano:"2025", grau:"documento", t:"O rio hoje", ti:"O rio hoje", pista:"Compare dois anos do rio, no morro.",
    f:"Em 2025, a água do Tietê em Pirapora estava poluída.", v:"Notas da CETESB, que mede a água dos rios.", n2:"Não diz quando o rio vai melhorar.",
    diz:"A CETESB mede a água do rio e dá uma nota. Em 2025, dois pontos em Pirapora tiveram nota ruim. O outro, na represa, teve nota péssima. Muito dessa sujeira vem do esgoto de cidades rio acima.",
    doc:"Nota técnica da CETESB, o órgão do Estado que mede a água dos rios. As notas são a média de 2025 e vão de 0 a 100: represa de Pirapora, 16. Logo depois da barragem, 20. Rasgão, 22.",
    nao:"Não diz quando o rio vai melhorar. A nota é do ano de 2025: em outro ano, ela pode mudar.",
    src:"CETESB, Avaliação dos Resultados do Programa Integra Tietê, 15/09/2026, tabela 5, p. 12. CETESB, Relatório de Qualidade das Águas Interiores no Estado de São Paulo 2025, apêndices G e H.",
    q:{ q:"Como foram as notas da água em 2025?", o:["Ruins ou péssimas","Muito boas","Ninguém mediu"], c:0, w:{ 1:"A água estava poluída. A nota foi baixa.", 2:"A CETESB mede a água do rio e dá uma nota." } } }
];
const ico24 = d=>'<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
const ALB_ICO = { 1:ico24("M3 12q6 -8 13 0q-7 8 -13 0M16 12l5 -4v8zM7 11.500h.1"), 2:ico24("M9 21q-4 -5 2 -8t2 -10M19 21q-3 -6 -1 -9t-1 -9"), 3:ico24("M4 8q8 -5 16 0v8q-8 5 -16 0zM4 8q8 5 16 0"), 4:ico24("M6 21V7q6 -4 12 0v14zM6 12h12M6 16.500h12M10 21v-3h4v3"), 5:ico24("M3 8q4.500 -4 9 0t9 0M3 14q4.500 -4 9 0t9 0M3 20q4.500 -4 9 0t9 0") };

/* ===== segredo, achado e carimbos ===== */
const SEC_CAP = { pedradorio:1, sino:2, pedreira:4, salto:5 }, SECRET_INFO = { pedradorio:["","A pedra","A água baixou e mostrou uma pedra."], sino:["","O sino","O sino tocou no alto do morro."], pedreira:["","A pedreira dorme","Passou um bicho da mata entre as ruínas."], salto:["","O salto","Um cardume saltou no rio, como em 1925."] }, SEC_DICA = { pedradorio:"O rio esconde e o rio mostra.", sino:"No alto, pare e escute.", pedreira:"Onde havia fogo, agora há mato.", salto:"Olhe para o rio como se fosse 1925." };
const ITEMS = { pedra:{ n:"Pedra de calcário", ti:"Pedra de calcário", f:"A pedra se chama calcário. Muito quente, ela vira cal.", t:"A pedra se chama calcário. Muito quente, ela vira cal. Esta pedra é um objeto do jogo.", where:"Estrada dos fornos", b:"Achei! Vou guardar na estante.", g:"objeto",
  src:"Theodoro Knecht, Ocorrências minerais do Estado de São Paulo, v. 1, Instituto Geográfico e Geológico, 1950, p. 67 e 68.", imagem:"Desenho do jogo. Não é peça de museu." },
  ferradura:{ n:"Ferradura", ti:"Ferradura", f:"Muita gente chega a cavalo. A ferradura protege a pata.", t:"Muita gente chega a Pirapora a cavalo. A ferradura protege a pata do animal. Esta ferradura é um objeto do jogo.", where:"Estrada dos Romeiros", b:"Achei! Vou guardar na estante.", g:"objeto",
    src:"Objeto inventado para o jogo. Lembra os romeiros que chegam a cavalo.", imagem:"Desenho do jogo. Não é peça de museu." },
  livro:{ n:"Livro escolar antigo", ti:"Livro escolar", f:"No alto do morro funcionou um colégio. Este livro lembra os alunos.", t:"No alto do morro funcionou um colégio. Este livro lembra os alunos. Ele é um objeto do jogo.", where:"Banco do Mosteiro", b:"Achei! Vou guardar na estante.", g:"objeto",
    src:"Objeto inventado para o jogo. Sobre o colégio, veja a figurinha O Mosteiro.", imagem:"Desenho do jogo. Não é peça de museu." },
  tinta:{ n:"Lata de tinta amarela", ti:"Tinta amarela", f:"O Santuário já foi rosa. Em 2011, ele já estava branco e amarelo.", t:"O Santuário já foi rosa. Em 2011, ele já estava branco e amarelo. Esta lata é um objeto do jogo.", where:"Largo do Santuário", b:"Achei! Vou guardar na estante.", g:"objeto",
    src:"Objeto inventado para o jogo. As cores vêm de fotos de 20/03/2005 (OS2Warp), 08/04/2009 (Friduxa) e 14/05/2011 (joao batista Shimoto), no Wikimedia Commons.", imagem:"Desenho do jogo. Não é peça de museu." },
  bilhete:{ n:"Bilhete de trem em branco", ti:"Bilhete em branco", f:"O trem foi autorizado até Pirapora. O bilhete está em branco porque falta saber o resto.", t:"O trem foi autorizado até Pirapora. O bilhete está em branco porque falta saber o resto. Ele é um objeto do jogo.", where:"Coreto", b:"Achei! Vou guardar na estante.", g:"objeto",
    src:"Objeto inventado para o jogo. Sobre o decreto, veja a figurinha O trem no papel.", imagem:"Desenho do jogo. Não é peça de museu. O desenho do coreto é simples e está a conferir: falta uma foto do lugar." } };
ITEMS.escama = { n:"Escama prateada", ti:"Escama prateada", f:"Ela brilha como as escamas do Pirá. Lembra os cardumes do salto.", t:"Ela brilha como as escamas do Pirá. Lembra os cardumes do salto. Esta escama é um objeto do jogo.", where:"Margem do Portal", b:"Achei! Vou guardar na estante.", g:"objeto",
  src:"Objeto inventado para o jogo. Sobre os cardumes, veja a figurinha Os peixes do salto.", imagem:"Desenho do jogo. Não é peça de museu." };
const ESTANTE_ITENS = ["pedra","ferradura","livro","tinta","bilhete","escama"], PRATELEIRAS = [["pedra","ferradura","livro"],["tinta","bilhete","escama"]], svg36 = h=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">'+h+'</svg>';
const BICHO_D = "M2 21 Q8 12 15 14 Q23 11 27 15 L30 10 L32 14 L36 17 L30 20 L28 22 V30 H25 V23 H15 V30 H12 V22 Q8 20 2 21Z";
const FERRA_D = "M9 5 Q3 14 6 24 Q9 32 18 32 Q27 32 30 24 Q33 14 27 5 L22 6 Q27 15 24.500 22 Q22.500 26.500 18 26.500 Q13.500 26.500 11.500 22 Q9 15 14 6Z", SINO_D = "M18 5 Q26 6 26 16 Q26 23 30 27 H6 Q10 23 10 16 Q10 6 18 5Z";
const ESCAMA_D = "M18 4 Q31 8 30 20 Q27 31 18 33 Q9 31 6 20 Q5 8 18 4Z", PEIXE_D = "M-34 0 Q-10 -18 22 -4 L36 -16 Q32 0 38 14 L22 5 Q-10 18 -34 0Z";
const ICO_CIDADE = { escama:svg36(forma(ESCAMA_D,M.prata)+forma("M18 4 Q31 8 30 20 Q27 31 18 33 Q26 20 18 4Z",escuro("prata"))+traco("M11 19 Q18 25 25 19 M10 13 Q18 19 26 13",ALVO,1.6,.8)),
  salto:svg36(sR(0,0,36,36,SEP.serra)+sR(0,24,36,12,tom(SEP.serra,.8))+[[12,13,-28,.3],[24,19,-20,.28],[14,26,-34,.24]].map(([x,y,r,k])=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale(-'+k+' '+k+')">'+forma(PEIXE_D,SEP.tr)+'</g>').join("")),
  ferradura:svg36(forma(FERRA_D,M.cinza)+[[8.500,14],[9.500,22],[14,28],[22,28],[26.500,22],[27.500,14]].map(([x,y])=>sE(x,y,1.1,1.1,M.grafite)).join("")), livro:svg36(forma("M4 10 Q11 6 18 10 V29 Q11 25 4 29Z",M["fachada-rosa"])+forma("M32 10 Q25 6 18 10 V29 Q25 25 32 29Z",sombra("fachada-rosa"))+traco("M8 14 Q12 12 15 14 M8 18 Q12 16 15 18",M.creme,1.6)),
  tinta:svg36(sR(7,11,22,20,M["cinza-claro"])+sR(23,11,6,20,M.cinza)+sR(7,17,22,9,M["fachada-amarela"])+sE(18,31,11,3,M.cinza)+sE(18,11,11,3.600,M["fachada-amarela"])+forma("M9 12 Q10 22 12 22 Q14 22 14 13Z",M["fachada-amarela"])+traco("M7 11 Q18 -4 29 11",M.grafite,1.800)),
  bilhete:svg36('<g transform="rotate(-10 18 18)">'+forma("M3 10 H33 V15 Q30 18 33 21 V26 H3 V21 Q6 18 3 15Z",M.creme)+traco("M25 11 V25",M["madeira-escura"],1.400,.7)+traco("M8 15 H20 M8 20 H16",sombra("palha"),1.600,.6)+'</g>'),
  pedradorio:svg36(sR(0,0,36,36,M.rio)+traco("M3 8 q5 -3 10 0 t10 0 t10 0",luz("ceu"),1.800)+pedraSVG(18,27,1,M.rocha)+traco("M2 28 q5 -3 10 0 t10 0 t12 0",luz("ceu"),2)),
  sino:svg36(sE(18,29,4,3,M["madeira-escura"])+forma(SINO_D,M.ouro)+traco("M5 9 Q1 15 4 21 M31 9 Q35 15 32 21",M.grafite,2)), pedra:svg36(pedraSVG(17.5,28,1.05,M.cinza)), pedreira:svg36(sR(3,8,11,24,M.barro)+sE(8.5,8,6.5,4,M.mata)+sR(0,30,36,4,M.grama)+forma(BICHO_D,M.tronco)) };
/* os das missões que ainda não abriram ficam como espaço vazio no quadro */
const STAMPS = [{ t:"Praça do Encontro", f:"A cidade lembra aqui uma história. Cada um conta de um jeito.", src:"Tradição da cidade. A referência completa está no Arquivo." },{ t:"Portal dos Romeiros", f:"Pela estrada e pela ponte, muita gente chega e volta.", src:"Carta publicada num livro de 1925. A referência completa está no Arquivo." },{ t:"Casa do Samba" },{ t:"Fornos do Cacupé", f:"Aqui a pedra virava cal. Hoje a mata cresce em volta.", src:"Livro de 1950 sobre os minerais do Estado. A referência completa está no Arquivo." },{ t:"Morro da Capuava", f:"Daqui se vê o Tietê, o rio do pulo do peixe.", src:"Páginas da Prefeitura e da Câmara sobre o nome da cidade. A referência completa está no Arquivo." }];
const N_PRACA = 0, N_PORTAL = 1, N_FORNOS = 3, N_RIO = 4;

/* ===== quadro ===== contorno do município: malha do IBGE, código 3539103. Os fornos ficam a cerca de 9,4 km do Centro */
const CONTORNO = { vw:340, vh:307, rotulo:"Contorno de Pirapora do Bom Jesus com os pinos do Centro e dos Fornos do Cacupé", bairros:{}, pins:{ centro:[108,197,"Centro"], fornos:[286,122,"Fornos do Cacupé"] },
  path:"M31.5 285.9 L41.6 286.6 L57.1 282.7 L61.2 278.5 L90.2 279.4 L97.2 275.9 L115.6 274.8 L119.9 271.8 L126.7 275.2 L131.2 275.2 L132.9 281.3 L144.0 279.4 L164.5 264.8 L173.6 262.5 L177.7 251.1 L181.5 247.3 L184.9 231.8 L188.6 228.3 L206.5 227.1 L209.0 229.0 L215.7 224.1 L217.4 216.0 L230.4 207.4 L229.1 204.3 L222.9 200.6 L215.2 201.8 L208.0 200.2 L206.3 197.4 L209.3 195.5 L213.1 195.7 L218.6 186.0 L224.6 182.7 L230.0 183.4 L234.7 181.8 L236.8 183.7 L240.4 177.1 L246.8 177.6 L248.7 174.1 L247.0 171.1 L248.7 168.5 L254.5 168.8 L259.2 173.7 L263.5 174.1 L256.8 154.6 L262.2 153.0 L266.2 148.3 L280.5 149.5 L296.7 139.7 L300.4 136.7 L302.3 131.8 L304.6 130.6 L309.8 133.4 L313.4 130.9 L314.5 127.4 L320.0 125.1 L318.1 115.5 L320.0 110.9 L318.7 106.7 L313.4 102.5 L305.3 100.2 L304.0 96.7 L300.2 93.9 L288.0 101.6 L276.7 103.0 L272.8 101.1 L266.2 101.4 L263.0 104.8 L261.7 113.9 L258.8 114.8 L252.6 121.1 L249.8 117.4 L251.1 112.8 L245.3 107.9 L238.9 97.2 L237.6 91.4 L242.8 82.1 L244.0 21.6 L241.3 25.3 L236.6 20.0 L232.1 23.7 L229.1 23.7 L228.3 28.4 L224.0 29.1 L221.0 31.9 L217.8 27.0 L198.8 33.0 L196.9 35.6 L192.6 32.1 L189.8 26.0 L179.0 31.6 L174.9 31.6 L167.9 37.7 L167.4 39.8 L163.8 40.0 L161.7 38.1 L158.1 39.5 L146.3 48.8 L138.0 46.7 L135.0 50.2 L130.5 47.0 L129.0 49.5 L121.1 42.8 L111.3 48.6 L112.4 51.4 L110.5 54.9 L110.7 59.1 L105.8 56.5 L103.0 56.5 L101.1 59.1 L94.3 57.9 L92.5 60.7 L88.3 60.7 L78.7 64.4 L76.5 67.2 L77.4 70.7 L71.6 76.3 L66.3 73.2 L58.2 77.2 L43.9 78.3 L40.7 82.1 L34.1 83.9 L23.4 91.6 L20.0 92.3 L26.4 105.8 L26.0 113.7 L29.0 121.4 L27.7 126.9 L29.6 131.3 L34.3 130.6 L38.8 136.0 L46.2 137.4 L49.7 148.3 L46.5 154.1 L39.8 156.5 L34.5 154.1 L31.9 156.0 L31.3 161.3 L22.8 168.5 L20.4 174.4 L23.4 180.4 L23.8 187.4 L29.2 189.0 L29.2 193.4 L33.2 196.2 L34.5 201.1 L31.9 204.1 L33.2 206.7 L31.9 209.2 L27.5 211.3 L27.3 215.3 L32.2 219.4 L26.6 226.2 L30.2 227.4 L31.3 231.3 L29.4 232.5 L28.7 238.7 L23.6 240.8 L23.0 245.9 L24.7 258.5 L28.7 257.3 L33.9 263.4 L36.4 272.4 L36.6 277.1 L34.3 283.4z" };
/* fechada: aparece no quadro sem botão. tot 0 faz o motor não cobrar a missão nas perguntas do fim */
const fechada = (k,t,art,pin,d,cond)=>({ k, t, art, pin, d, cond, livre:()=>false, abrir:()=>{}, tot:0, st:()=>0 });
const MURAL = [ { k:"achou", t:"Quem achou?", art:"pedrario", pin:"centro", d:"Largo e Praça do Encontro", cond:"Abre depois da Ponte Velha", livre:()=>etapa()>=3 }, { k:"cabe", t:"Cabe todo mundo?", art:"chapeu", pin:"centro", d:"Portal dos Romeiros e Mosteiro", cond:"Abre depois da Ponte Velha", livre:()=>etapa()>=3 }, fechada("samba","Quem podia tocar?","baqueta","","Casa do Samba","Em conversa com a cidade"),
  { k:"fornos", t:"Como pedra vira cal?", art:"forno", pin:"fornos", d:"Fornos do Cacupé", cond:"Abre depois da Ponte Velha", livre:()=>etapa()>=3 }, { k:"rio", t:"O que o rio precisa?", art:"escama", pin:"centro", d:"Morro da Capuava", cond:"Abre depois de outra missão", livre:()=>rioAbre() },
  { k:"guia", t:"O que você mostraria a quem chega?", art:"rota", pin:"", d:"Monte e apresente a sua rota", cond:"Abre depois de duas missões" } ];
const PINS = [{ id:"base", n:"Base de pesquisa", place:"base", lb:"Base" }, { id:"fornos", n:"Fornos do Cacupé", place:"fornos", lb:"Fornos do Cacupé", m:"fornos", steps:[0,1,2], extras:["pedra"] },
  { id:"largo", n:"Largo do Santuário", place:"largo", lb:"Largo", m:"achou", steps:[0], extras:["tinta","bilhete"] }, { id:"beirario", n:"Praça do Encontro", place:"beirario", lb:"Praça do Encontro", m:"achou", steps:[1,2] },
  { id:"portal", n:"Portal dos Romeiros", place:"acolhida", lb:"Portal", m:"cabe", steps:[0,1], extras:["ferradura","escama"] }, { id:"mosteiro", n:"Mosteiro", place:"mosteiro", lb:"Mosteiro", m:"cabe", steps:[2], extras:["livro"] },
  { id:"morro", n:"Morro da Capuava", place:"morro", lb:"Morro da Capuava", m:"rio", steps:[0,1,2] }];

/* ===== a base: sala inventada, numa casa da beira do rio. Quem cuida da memória também é papel inventado, sem nome ===== */
const MEMORIA = { skin:M["pele-5"], hairStyle:"crespo", hair:M.cinza, shirt:M["roupa-laranja"], acc:"oculos", pack:false };
const PASSOS_F = ["Descubra a ordem do trabalho","Acenda o forno","Separe o que se sabe"].map(t=>({ g:t }));
const PASSOS_A = [{ g:"Veja a cena do achado" },{ get g(){ const n = faltaOuvir().length; return n>1 ? "Pergunte na praça quem achou: faltam "+n : "Falta ouvir 1 pessoa na praça"; } },{ g:"Separe o que se sabe, ao lado da cruz" }];
const PASSOS_R = ["Monte a paisagem de 1925","Compare com o rio em 2011","Descubra quem cuida de quê"].map(t=>({ g:t }));
const PASSOS_C = ["Ponha em ordem quem chegou","Arrume o largo para quem vem","Suba e veja quem ficou no Mosteiro"].map(t=>({ g:t }));
/* quem cuida da memória tem uma caixa para cada missão livre, e o aluno escolhe a ordem. S.foco guarda a que ele abriu por último.
   Partida antiga não tem foco: segue nos fornos, que era a única missão */
const CAIXAS = {
  achou:{ n:"pedra de rio", de:"da", passos:PASSOS_A, rot:"Uma pedra lisa, no raso do rio", art:"pedrario", diz:"Nesta caixa há uma pedra de rio.", pergunta:"Descubra: quem achou?", fim:"Você descobriu: cada um conta de um jeito, e ainda falta gente nessa história." },
  cabe:{ n:"chapéu", de:"do", passos:PASSOS_C, art:"chapeu", rot:"Um chapéu de palha com poeira da estrada", diz:"Nesta caixa há um chapéu com poeira.", pergunta:"Descubra: cabe todo mundo?", fim:"Você descobriu: quem é bem recebido tem vontade de voltar." },
  fornos:{ n:"pó branco", de:"do", passos:PASSOS_F, diz:"Nesta caixa há uma pedra cinza e um punhado de pó branco.", pergunta:"Descubra: como pedra vira cal?", fim:"Você descobriu: muito quente, a pedra vira cal." },
  rio:{ n:"escama prateada", de:"da", passos:PASSOS_R, art:"escama", rot:"Uma escama prateada sobre a água", diz:"Nesta caixa há uma escama prateada.", pergunta:"Descubra: o que o rio precisa?", fim:"Você descobriu: o rio precisa de muita gente cuidando." } };
const ORDEM = ["achou","cabe","fornos","rio"], passoDe = m=>jogo.S.steps[m]||0, falta1 = m=>passoDe(m)<CAIXAS[m].passos.length, daCaixa = m=>CAIXAS[m].de+" "+CAIXAS[m].n;
/* a caixa do rio só chega depois de uma missão pronta, qualquer uma */
const rioAbre = ()=>passoDe("rio")>0 || ["achou","cabe","fornos"].some(m=>!falta1(m)), naMesa = ()=>ORDEM.filter(m=>m!=="rio" || rioAbre());
const noCabe = ()=>passoDe("cabe"), sumiu = k=>ITEMS[k] ? jogo.hasItem(k) : !!(jogo.S.secrets && jogo.S.secrets[k]);
const abriu = ()=>etapa()>=5 || !!jogo.S.foco || ORDEM.some(m=>passoDe(m)>0 && !(m==="fornos" && jogo.S.desvio && jogo.S.desvio.fim));
function emCurso(){ if(!abriu()) return null; const f = jogo.S.foco || "fornos"; return falta1(f) ? f : ORDEM.find(m=>passoDe(m)>0 && falta1(m)) || null; }
function comeca(m){ jogo.S.foco = m; if(etapa()<5 && !noDesvio()) jogo.S.steps.portal = 5; jogo.save(); jogo.setGoal(); }
/* a porta leva ao lugar da missão aberta; sem missão aberta, à ponte */
const PORTA = { x:1250, get vai(){ const c = emCurso(); return c==="achou" ? (passoDe("achou")<1 ? "largo" : "beirario") : c==="cabe" ? (noCabe()<2 ? "acolhida" : "mosteiro") : c==="rio" ? "morro" : c || "ponte"; }, get vx(){ return { largo:640, beirario:500, acolhida:620, mosteiro:200, fornos:160, morro:200, ponte:PORTA_X-140 }[this.vai]; }, get lb(){ return { largo:"Largo do Santuário", beirario:"Praça do Encontro", acolhida:"Portal dos Romeiros", mosteiro:"Mosteiro", fornos:"Fornos do Cacupé", morro:"Morro da Capuava", ponte:"Sair" }[this.vai]; } };
const BASE = { start:1130, hot:[{ x:300, base:"board", lb:"Quadro" }, { x:710, base:"desk", lb:"Caixa" }, { x:905, step:4 }, { x:1035, base:"shelf", lb:"Estante" }, PORTA] };
/* pela janela: o rio e o Portal, na outra margem */
function janelaBaseL(){
  rect(512,-358,156,136,M.branco); rect(660,-358,8,136,sombra("branco")); rect(522,-348,136,112,M.ceu);
  ctx.save(); ctx.beginPath(); ctx.rect(522,-348,136,112); ctx.clip();
  pg(M.serra, 522,-300, 566,-318, 612,-304, 658,-322, 658,-236, 522,-236); pg(M.mata, 522,-288, 590,-298, 658,-284, 658,-236, 522,-236); rect(522,-274,136,8,M.grama);
  rect(604,-296,6,24,M.rocha); rect(628,-296,6,24,M.rocha); ctx.strokeStyle = M.grafite; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(619,-296,12,Math.PI,0); ctx.stroke();
  rect(522,-266,136,30,M.rio); for(const [x,y,w] of [[530,-258,26],[572,-250,34],[618,-258,28],[540,-243,30]]) rect(x,y,w,2,luz("ceu"));
  ctx.restore(); rect(587,-348,6,112,M.branco); rect(522,-294,136,5,M.branco); rect(506,-222,168,8,M.branco); rect(506,-214,168,3,sombra("cal"));
}
function logosBaseL(){ txt("Base de pesquisa",725,-420,22,M["esquadria-verde"],"center",800); txt("Sala inventada para o jogo",725,-393,15,M.grafite,"center",600); }
function mesaL(){
  const b = -136, a = abriu(), c = a && emCurso(), chapeu = c==="cabe"; for(const [y,w,c] of [[0,74,"fachada-rosa"],[1,68,"palha"],[2,72,"fachada-menta"]]){ rect(590,b-11-y*11,w,11,M[c]); rect(590,b-3-y*11,w,3,sombra(c)); rect(598,b-9-y*11,20,5,M.branco); }
  rect(668,b-60,128,60,M.areia); rect(762,b-60,34,60,sombra("areia")); if(a) rect(668,b-60,128,5,escuro("areia")); else { rect(662,b-74,140,18,M.palha); rect(762,b-74,40,18,sombra("palha")); }
  rect(690,b-40,54,22,M.branco); rect(697,b-34,40,3,M["madeira-escura"]); rect(697,b-27,28,3,M["madeira-escura"]);
  if(chapeu){ el(826,b-4,26,6,M.palha); rect(813,b-24,26,20,M.palha); rect(828,b-24,11,20,sombra("palha")); rect(813,b-12,26,5,M["madeira-escura"]); }
  else if(c==="achou"){ el(819,b-8,17,9,M.rocha); el(815,b-11,10,4,luz("rocha")); el(819,b-1,15,2,sombra("rocha")); }
  else if(c==="rio"){ ctx.save(); ctx.translate(803,b-30); ctx.scale(.9,.9); ctx.fillStyle = M.prata; ctx.fill(new Path2D(ESCAMA_D)); ctx.strokeStyle = escuro("prata"); ctx.lineWidth = 2; ctx.stroke(new Path2D("M11 19 Q18 25 25 19 M10 13 Q18 19 26 13")); ctx.restore(); }
  else if(a){ pg(M.cinza, 804,b, 806,b-13, 816,b-20, 828,b-16, 834,b-5, 832,b); pg(sombra("cinza"), 819,b-10, 828,b-16, 834,b-5, 832,b, 821,b); }
}
const CONT = t=>'<div class="row"><button class="btn" id="nx" data-focus>'+t+'</button></div>', botao = fim=>{ document.getElementById("nx").onclick = ()=>{ jogo.close(); fim && fim(); }; };
const PISTA = m=>CAIXAS[m].art ? '<div class="zoom" style="max-width:240px;margin:10px auto 0" role="img" aria-label="'+CAIXAS[m].rot+'">'+ART(CAIXAS[m].art).replace("<svg ",'<svg style="display:block;width:100%" ')+'</div>' : '<div class="zoom" style="max-width:320px;margin:10px auto 0"><svg viewBox="0 0 320 120" role="img" aria-label="Uma pedra cinza e um punhado de pó branco" style="display:block;width:100%">'+sR(0,0,320,120,M.areia)+sR(0,0,320,10,sombra("areia"))+sR(0,96,320,24,sombra("areia"))+pedraSVG(100,98,2.8,M.cinza)+poSVG(222,98,2.6)+'</svg></div>';
/* a mesa guarda as caixas: abre a da missão em andamento, ou a próxima, e deixa trocar */
function MESA(){
  SFX.act();
  if(!abriu()){ jogo.open('<h2 class="bc">A CAIXA DA <span class="serif">missão</span></h2><p style="margin-top:8px">A caixa está fechada. Fale com quem cuida da memória.</p>'+CONT("Fechar")); return botao(); }
  const mostra = m=>{
    const c = CAIXAS[m], os = naMesa().filter(o=>o!==m); if(falta1(m)) comeca(m);
    jogo.open('<h2 class="bc">A CAIXA '+c.de.toUpperCase()+' <span class="serif">'+c.n+'</span></h2>'+PISTA(m)+'<p class="qtext">'+c.pergunta+'</p><p style="margin-top:6px">'+(falta1(m) ? "Próximo passo: "+c.passos[passoDe(m)].g.replace(/^./,x=>x.toLowerCase())+"." : c.fim)+'</p><div class="row">'+(jogo.S.done ? '<button class="btn sec" id="verRes">Ver resultado</button>' : '')+'<button class="btn" id="nx" data-focus>Fechar</button></div>'
      +'<div class="cx-outras"><p id="cxO">'+(os.length>1 ? "Outras caixas" : "Outra caixa")+'</p><div role="group" aria-labelledby="cxO">'+os.map(o=>'<button type="button" class="chip" data-cx="'+o+'" aria-label="Ver a caixa '+daCaixa(o)+'">'+CAIXAS[o].n.replace(/^./,x=>x.toUpperCase())+'</button>').join("")+'</div></div>');
    const vr = document.getElementById("verRes"); if(vr) vr.onclick = ()=>{ jogo.close(); jogo.result(); };
    botao(); jogo.panel.querySelectorAll("[data-cx]").forEach(b=>b.onclick = ()=>mostra(b.dataset.cx)); jogo.DISMISS = true;
  };
  mostra(emCurso() || naMesa().find(falta1) || "cabe");
}
/* partida que passou da comparação antes de O rio hoje existir */
const devendoRio = ()=>passoDe("rio")>1 && !jogo.S.cards.riohoje;
const VER = ["ponte1854","milhares1925"], visto = k=>!!(jogo.S.secrets && jogo.S.secrets[k]);
function pendenteNaBase(){
  if(etapa()<3 && !abriu()) return { k:etapa()<2 ? "portal" : "ponte", g:PASSOS[etapa()].g };
  const c = emCurso(); if(c) return { k:"board", g:CAIXAS[c].passos[passoDe(c)].g };
  if(!abriu()) return { k:"board", g:PASSOS[4].g };
  const p = naMesa().find(falta1); if(p) return { k:"desk", g:"Abra a caixa "+daCaixa(p)+", na mesa" };
  if(!(jogo.S.guia && jogo.S.guia.feito)) return { k:"board", g:"Monte a sua rota no quadro" };
  const n = ks=>ks.filter(k=>!sumiu(k)).length, volte = (k,onde,ks)=>({ k, g:"Volte "+onde+": "+(n(ks)>1 ? "faltam "+n(ks)+" coisas escondidas" : ITEMS[ks.find(q=>!sumiu(q))] ? "falta 1 coisa escondida" : "falta 1 segredo") });
  if(n(["pedra","pedreira"])) return volte("fornos","aos fornos",["pedra","pedreira"]);
  if(VER.some(k=>!visto(k))) return { k:"acolhida", g:"Volte ao Portal e olhe em volta" };
  if(n(["ferradura","escama"])) return volte("acolhida","ao Portal",["ferradura","escama"]);
  if(n(["livro","sino"])) return volte("mosteiro","ao Mosteiro",["livro","sino"]);
  if(!visto("pulo")) return { k:"beirario", g:"Volte à beira do rio e olhe em volta" };
  if(!visto("trem1910")) return { k:"largo", g:"Volte ao largo e veja o coreto" };
  if(n(["tinta","bilhete"])) return volte("largo","ao largo",["tinta","bilhete"]);
  if(n(["pedradorio"])) return volte("beirario","à beira do rio",["pedradorio"]);
  if(devendoRio()) return { k:"morro", g:"Volte ao morro: chegou uma figurinha" };
  if(!visto("rasgao1925")) return { k:"morro", g:"Volte ao morro e olhe rio abaixo" };
  if(n(["salto"])) return volte("morro","ao morro",["salto"]);
  return { k:"ponte", g:"Passeie pelas duas margens" };
}

/* ===== final: O que você mostraria a quem chega? Uma parada de cada lado; as escolhas são do aluno, sem certa nem errada ===== */
const FEITAS = ()=>ORDEM.filter(m=>!falta1(m));
const MOTIVO = { achou:"Uma história", cabe:"Alguém que recebe", fornos:"Um trabalho", rio:"Um rio" };
const ROTA = {
  aberta:()=>FEITAS().length>1,
  intro:"O que você mostraria a quem chega? Escolha uma figurinha de história, uma de cultura e uma de turismo. Depois monte a rota e apresente.",
  convite:"Você já pode ser Guia Mirim. O que você mostraria a quem chega? O convite também fica no quadro e no coreto do largo.",
  lados:[{ k:"h", n:"História" }, { k:"c", n:"Cultura" }, { k:"t", n:"Turismo" }],
  lado:{ licenca1725:"h", bonifacio1820:"h", mosteiro1897:"h", trem1910:"h", calcario:"h", rasgao1925:"h", municipio1958:"h", pulo:"c", achado1825:"c", romaria1914:"c", familia:"c", peixes1925:"h", encontro:"t", ponte1854:"h", milhares1925:"t", verdefora:"t", riohoje:"t" },
  lugar:{ licenca1725:"largo", bonifacio1820:"largo", mosteiro1897:"mosteiro", trem1910:"largo", calcario:"fornos", rasgao1925:"morro", municipio1958:"morro", pulo:"encontro", achado1825:"encontro", romaria1914:"portal", familia:"fornos", peixes1925:"morro", encontro:"encontro", ponte1854:"portal", milhares1925:"portal", verdefora:"fornos", riohoje:"morro" },
  lugares:{ largo:"Largo do Santuário", encontro:"Praça do Encontro", portal:"Portal dos Romeiros", mosteiro:"Mosteiro", fornos:"Fornos do Cacupé", morro:"Morro da Capuava" },
  /* onde a visita para, em cada lugar */
  onde:{ largo:["largo",1060], encontro:["beirario",1190], portal:["acolhida",900], mosteiro:["mosteiro",1100], fornos:["fornos",1230], morro:["morro",1180] },
  /* cada lado tem as suas perguntas, e cada figurinha, as suas respostas: saem do texto da própria figurinha ou do cuidado que o lugar pede. Nenhuma é errada */
  perg:{ h:["O que aconteceu?","Quem faz parte desta história?","Com que cuidado contar?"], c:["O que vale a pena notar?","Quem criou ou mantém isto?","Como mostrar respeito?"], t:["O que atrai a visita?","Quem recebe quem chega?","Que cuidado o lugar pede?"] },
  ops:{
    licenca1725:[["A Igreja autorizou uma capela","José de Almeida Naves fez o pedido","Ele também deu a terra"],["José de Almeida Naves","A Sé do Rio de Janeiro","Quem copiou os registros num livro"],["Dizer que falta ver o documento de 1725","Não dizer que ele conta quem achou a imagem","Mostrar de onde vem a data"]],
    bonifacio1820:[["Dois irmãos chegaram à capela","Eles procuraram ouro e não acharam","Eles encontraram minério de ferro"],["José Bonifácio","O irmão dele","Quem copiou o relato num livro"],["Contar que o relato é de quem viajou","Dizer que ele não fala de romeiros naquele dia","Mostrar a data da viagem"]],
    mosteiro1897:[["Cônegos da Bélgica fundaram um colégio","O colégio ficava no alto do morro","Depois, a casa foi seminário"],["Os cônegos da Bélgica","Os alunos do colégio","Quem levantou as paredes"],["Dizer que faltam os nomes de quem levantou as paredes","Contar que o lugar tem mais de um nome","Não confundir com o Santuário"]],
    trem1910:[["O Estado autorizou um trem até Pirapora","O trem sairia da estação de Perus","O plano ficou escrito num decreto"],["O governo do Estado","Quem planejou o trem","Quem guardou o decreto"],["Não dizer que o trem chegou","Dizer que autorizar não é construir","Mostrar a data do decreto"]],
    calcario:[["O governo autorizou tirar calcário","Foram dois decretos","A pedra saía do Sítio Cacupé"],["Flávio Beneduce","O governo federal","Quem trabalhou com a pedra"],["Dizer que os decretos não contam quando os fornos foram feitos","Contar que o lugar tem mais de um nome","Lembrar de quem trabalhou"]],
    rasgao1925:[["A Light montava uma usina no Tietê","As fotos mostram a represa em obra","As turbinas estavam sendo montadas"],["A Light","Quem trabalhou na obra","Quem fez as fotos"],["Não inventar o dia em que ela começou","Dizer que a usina é área de trabalho","Mostrar de onde vêm as fotos"]],
    municipio1958:[["Pirapora virou município","Cajamar entrou na mesma lei","Antes, as duas eram de Parnaíba"],["Os moradores de Pirapora","Os moradores de Cajamar","Quem fez a lei"],["Contar que a cidade comemora 1959","Dizer que a figurinha não explica essa diferença","Mostrar a lei"]],
    pulo:[["O nome vem do tupi","Pirapora quer dizer pulo do peixe","Os peixes pulavam a corredeira"],["Os povos de língua tupi","Quem fala o nome hoje","Quem conta a história do nome"],["Lembrar que o nome é indígena","Dizer que não se sabe qual peixe pulava","Explicar o nome a quem chega"]],
    achado1825:[["A história é uma tradição","Há mais de um jeito de contar","O registro veio cerca de cem anos depois"],["Quem tem fé","Quem conta a história em casa","O vigário que escreveu o registro"],["Respeitar quem acha a imagem sagrada","Contar mais de um relato","Dizer que é tradição"]],
    romaria1914:[["Ela começou em 1914","Treze amigos foram pedir paz","Já foi gente a pé, a cavalo e de bicicleta"],["Os 13 amigos do começo","Os romeiros de Jundiaí","Quem recebe em Pirapora"],["Dar passagem a quem caminha","Pedir licença para fotografar","Respeitar a fé de cada um"]],
    familia:[["A família lembra de fornos de 1951 e 1963","Umas 20 famílias moravam no sítio","A casa de férias virou escola"],["A neta de Flávio Beneduce","As famílias de trabalhadores","Quem guarda a lembrança"],["Ouvir a família com atenção","Dizer que é lembrança","Contar que um livro de 1950 já cita um forno"]],
    peixes1925:[["Cardumes tentavam subir o salto","Os peixes procuravam águas calmas","Um livro de 1925 contou isso"],["Quem escreveu o livro","Quem conhecia o rio","Quem conta isso hoje"],["Cuidar do rio","Dizer que é um texto de 1925","Dizer que faltam os nomes dos peixes"]],
    encontro:[["A beira do rio Tietê","A história do achado","O lugar da tradição"],["Quem guia","Quem cuida da praça","Quem conta a história"],["Fazer silêncio se alguém reza","Levar o lixo de volta","Dizer que o ponto exato não tem prova"]],
    ponte1854:[["Faltava dinheiro para terminar a ponte","O vigário ofereceu pedra e cal","Tudo ficou escrito num ofício"],["O vigário Joaquim José de Oliveira","O presidente da Província","Quem trabalhou na ponte"],["Dizer que não se sabe se a ponte ficou pronta","Não dizer que é a mesma ponte de hoje","Mostrar a data do ofício"]],
    milhares1925:[["A estrada dos romeiros","As festas de agosto","Tanta gente que chegava"],["Quem recebe no Portal","Quem cozinha","Quem hospeda"],["Não deixar lixo na estrada","Respeitar quem caminha","Dizer que o número é estimativa"]],
    verdefora:[["As ruínas dos fornos","A mata em volta","A história da cal"],["Quem guia, do lado de fora","Quem cuida do sítio","Quem conta a história da cal"],["Olhar só de fora","Não entrar, porque a área é particular","Lembrar do risco de queda"]],
    riohoje:[["A vista do Tietê","A história dos peixes","Saber como está a água"],["Quem guia","Quem mede a água","Quem cuida do rio"],["Não entrar na água","Não jogar lixo no rio","Dizer o ano da medida"]] },
  /* só os motivos das missões feitas. A escolha não é guardada e não tem certa */
  antes:fim=>{
    jogo.open(jogo.mascMini("curioso","Os motivos que você juntou")+'<p class="qtext" id="mvT">Qual deles faria você voltar?</p><p class="small" style="margin:6px 0 0">Não há resposta certa.</p><div class="opts" role="group" aria-labelledby="mvT">'+FEITAS().map((m,i)=>'<button type="button" class="opt" data-mv="'+m+'"'+(i?'':' data-focus')+'><b>'+MOTIVO[m]+'</b><br><span class="small">'+MURAL.find(q=>q.k===m).t+'</span></button>').join("")+'</div>', true);
    jogo.panel.querySelectorAll("[data-mv]").forEach(b=>b.onclick = ()=>{ jogo.close(); fim(); });
  },
  fala:[["pensativo","Peixe sobe o rio para continuar a vida. Gente volta porque alguém recebeu bem."],["alegre","Agora eu sei."]],
  cert:"Em cada parada, a rota mostrou o que há para contar, quem faz parte e que cuidado ter."
};
/* o coreto guarda a figurinha do trem e, com duas missões feitas, também abre a rota */
function noCoreto(){
  const feito = !!(jogo.S.guia && jogo.S.guia.feito);
  jogo.open(jogo.mascMini("alegre","No coreto")+'<p class="qtext">O que você mostraria a quem chega?</p><div class="row"><button class="btn sec" id="ctTrem">Ver a figurinha do trem</button><button class="btn" id="ctRota" data-focus>'+(feito ? "Montar outra rota" : "Montar a rota")+'</button></div>');
  document.getElementById("ctTrem").onclick = ()=>{ jogo.close(); jogo.unlockCard("trem1910", jogo.setGoal); };
  document.getElementById("ctRota").onclick = ()=>{ jogo.close(); jogo.guiaIntro(); }; jogo.DISMISS = true;
}
const QUIZ = [
  { q:"O que quer dizer Pirapora?", o:["Pulo do peixe","Casa do santo","Rio de pedra"], c:0 },
  { q:"O que os fornos do Cacupé faziam?", o:["Cal","Pão","Tijolo"], c:0 },
  { q:"Pirapora virou município pela mesma lei que qual cidade?", o:["Cajamar","São Paulo","Itu"], c:0 },
  { q:"O que há em cima do morro, atrás do Santuário?", o:["O Mosteiro","Uma usina","Uma fábrica"], c:0 },
  { q:"Como se visita uma ruína com risco de queda?", o:["Olhando de fora","Entrando rápido","Subindo com cuidado"], c:0 }
];
const QUIZ_T = { q:"Duas pessoas contam a mesma história de jeitos diferentes. O que você faz?", o:["Procuro o que cada uma usou para saber","Escolho a mais bonita","Fico com a primeira"], c:0,
  exp:"Saber de onde vem cada história ajuda a comparar as duas." };
/* BNCC: só os códigos, os mesmos de Santana. A redação oficial de cada habilidade está no site do MEC (basenacionalcomum.mec.gov.br) */
const BNCC = ["EF03HI02","EF03HI04","EF06HI01","EF06HI02","EF06GE06","EF06GE11","EF08HI19"];
const CARD_BNCC = {
  licenca1725:["EF06HI02"], bonifacio1820:["EF06HI01","EF06HI02"], mosteiro1897:["EF03HI04"], trem1910:["EF06HI02"], calcario:["EF06HI02","EF06GE06"], rasgao1925:["EF06GE06"], municipio1958:["EF03HI02","EF06HI02"],
  pulo:["EF03HI02"], achado1825:["EF03HI02","EF06HI02","EF08HI19"], romaria1914:["EF03HI04"], familia:["EF03HI02","EF06HI02"], peixes1925:["EF06HI02","EF06GE11"],
  encontro:["EF03HI04"], ponte1854:["EF06HI02"], milhares1925:["EF06HI02"], verdefora:["EF03HI04","EF06GE06"], riohoje:["EF06GE06","EF06GE11"] };
const FICHA = {
  missoes:"",
  aula:[["35 min","Abertura, duas missões à escolha da turma e a rota do final. As perguntas do fim já vêm depois da rota."],["10 min","Conversa com as perguntas abaixo."]],
  guia:"Abre depois de duas missões. O aluno guia um visitante pela cidade: escolhe três paradas, uma de história, uma de cultura e uma de turismo, leva a visita até lá e diz, em cada uma, o que há para contar, quem faz parte e que cuidado ter. Apresenta no modo projetor. No fim, certificado com apelido e turma, e as perguntas. Com só duas missões, algumas perguntas tratam de assunto ainda não visto.",
  perguntas:["Por que os relatos do achado não combinam?","O que é documento e o que é lembrança de família?","Do que cada visitante precisa para ser bem recebido?","O que mudou no rio entre 1925 e 2025? Quem pode cuidar dele?","Por que os fornos só se veem de fora?","O que é preciso para trabalhar como guia de turismo?"],
  avisos:"<b>Antes de ir,</b> confirme horários e condições com a Secretaria de Turismo de Pirapora do Bom Jesus. Não entre nos fornos: a área é particular e a estrutura tem risco de queda. Não entre no rio. O achado é tradição de fé: o jogo não pede reza nem gesto.",
  exemplo:'"Nossa rota é 1854, 1914 e 1958. Em 1854, o vigário ofereceu pedra e cal para terminar uma ponte. Desde 1914, romeiros saem de Jundiaí rumo a Pirapora. Em 1958, uma lei fez de Pirapora um município. A carta de 1854 não diz se a ponte ficou pronta."'
};
const FIM = {
  visita:"Vá com a escola ou com a família. Antes de ir, confirme horários e condições com a Secretaria de Turismo de Pirapora do Bom Jesus. Não entre nos fornos: a área é particular e a estrutura tem risco de queda. Não entre no rio.",
  fontes:"Polyanthéa do Tricentenário de Parnahyba, 1925. O Senhor Bom Jesus de Pirapora: 300 anos, revista Imagem Brasileira (UFMG), n.º 15, 2025. Cadernos de História da Educação (UFU), v. 24, 2025. Mota, C., USP, 2007. Decretos federais 16.541/1944 e 40.509/1956. Decreto estadual 1.866/1910. Lei estadual 5.121/1958. IBGE, histórico do município e malha municipal. Prefeituras de Pirapora do Bom Jesus e de Jundiaí. Plano Diretor de Turismo de Cajamar. CETESB, 2026. Lei federal 8.623/1993, Decreto 946/1993 e Portaria MTur 37/2021 (profissão de guia de turismo). Ministério do Turismo, serviço Cadastrar Guia de Turismo (gov.br). A fonte completa de cada figurinha está no Arquivo, na estante da base.",
  links:[["https://circuitobr.com.br/sp/pirapora-do-bom-jesus","Vitrine de Pirapora do Bom Jesus","Atrativos, eventos e roteiros da cidade"],
    ["https://cidades.circuito.tur.br/sp/pirapora-do-bom-jesus","Observatório público de Pirapora do Bom Jesus","Indicadores do turismo, com fonte e data"]]
};

/* ===== Fornos do Cacupé: a estrada, a cerca e as ruínas, sempre vistas de fora. É a arte da parada de Cajamar, refeita aqui ===== */
const FORNOS_W = 2340, PEDRA_XY = [560,14], FX = 700;
let BICHO = null; const BICHO_MS = 5200;
function muro(x0, x1, base, top){
  const w = x1-x0, d = "M"+x0+" "+base+" V"+(top+12)+" L"+(x0+w*.3)+" "+top+" L"+(x0+w*.55)+" "+(top+18)+" L"+(x0+w*.8)+" "+(top+4)+" L"+x1+" "+(top+20)+" V"+base+"Z";
  g.save(); g.clip(new Path2D(d)); R(tom(M.rocha,.62),x0,top,w,base-top);
  for(let yy=top, r=0; yy<base; r++){ const rh = 11+((r*7)%3)*3; for(let xx=x0-((r*13)%20); xx<x1;){ const q = 16+((xx*7+r*11)%20), v = (xx*13+r*7)%4; R([M.rocha,tom(M.rocha,.9),tom(M.rocha,.82),M.concreto][v],xx+1.5,yy+1.5,q-3,rh-3); xx += q; } yy += rh; }
  g.restore(); for(let k=0;k<6;k++){ const vx = x0+w*(.08+k*.17), n = 4+((k*5)%5); for(let j=0;j<n;j++) E(j%2?M.mata:M["folha-viva"],vx+Math.sin(j*1.3)*5,top+16+j*10,6,4.5); copa(vx,top+10,14+(k%2)*6,M.mata,M["folha-viva"]); }
}
function forno(x, base, w, h, mato){
  cil(x,base,w,h,M.barro); g.save(); g.beginPath(); g.rect(x-w/2,base-h,w,h+w*.2); g.clip(); for(let yy=base-h+8;yy<base+10;yy+=9) R(tom(M.barro,.8),x-w/2,yy,w,1.4); g.restore();
  g.strokeStyle = M.grafite; g.lineWidth = 3; for(let k=1;k<7;k++){ g.beginPath(); g.ellipse(x,base-h+k*h/7,w/2,w*.14,0,0,Math.PI); g.stroke(); } R(M.grafite,x-w*.22,base-h,3,h+w*.12); R(M.grafite,x+w*.17,base-h,3,h+w*.13);
  E(tom(M.barro,.86),x,base-h,w/2,w*.14); E(M.tronco,x+2,base-h+1,w/2-7,w*.14-3);
  if(mato){ copa(x-14,base-h-18,30,M.mata,M["folha-viva"]); copa(x+18,base-h-28,24,M["mata-escura"]); } else if(mato!==0){ copa(x-w*.3,base-h-4,14,M.mata,M["folha-viva"]); }
}
/* o segredo: um bicho da mata passa entre as ruínas, só em silhueta. Com movimento reduzido ele aparece parado */
function drawBicho(){
  if(!BICHO) return; const t = Math.min(1,(performance.now()-BICHO.t)/BICHO_MS), anda = !jogo.reduced, x = FX+(anda ? 650+t*470 : 900), y = -58, p = anda ? Math.sin(t*46)*3 : 0;
  ctx.save(); ctx.translate(x,y-p*.3); ctx.scale(2.6,2.6); ctx.translate(-18,-30); ctx.fillStyle = M.tronco; ctx.fill(new Path2D(BICHO_D)); ctx.restore();
}
function drawFornos(V0, V1){
  nuvens([[200,-760,1.2],[900,-940,1],[1400,-700,1.1],[2000,-880,1.1]]); hillBand(80,-360,70,M["mata-escura"],.3);
  for(let x=-150;x<2600;x+=104){ const r = ((x*31+700)%100)/100; if(x>V0-160 && x<V1+160) arvore(x+r*40,-150,170+r*70); }
  F(M.grama,"M"+(V0-10)+" 0 V-140 Q"+(V0+V1)/2+" -158 "+(V1+10)+" -132 V0Z");
  if(V1>FX+500){ muro(FX+636,FX+846,-56,-250); muro(FX+918,FX+1116,-46,-236); forno(FX+600,-60,80,230); forno(FX+880,-50,84,250); forno(FX+1160,-40,96,270,true); arvore(FX+1186,-300,190); palmeira(FX+1252,-40,330); drawBicho(); }
  /* a beira da estrada, antes da cerca */
  for(const [x,h] of [[150,250],[330,300],[760,280],[900,230]]) if(x>V0-160 && x<V1+160) arvore(x,-22,h);
  capim(Math.floor(V0/8)*8,V1,-6,70,[M["grama-clara"],M.grama,M["folha-viva"],tom(M["grama-clara"],.88)],8);
  rect(V0,0,V1-V0,64,M.trilha); rect(V0,0,V1-V0,4,sombra("trilha")); for(const y of [20,46]) rect(V0,y,V1-V0,5,luz("areia")); cada(V0,V1,90,(x,q)=>el(x+q,10+q*.7,4+q*.05,2,sombra("trilha")));
  rect(V0,64,V1-V0,940,M.grama); capim(Math.floor(V0/10)*10,V1,70,26,[M["folha-viva"],M.grama],10);
  if(!sumiu("pedra")){ const [x,y] = PEDRA_XY; pg(M.cinza, x-16,y, x-13,y-12, x-3,y-19, x+10,y-15, x+17,y-5, x+14,y); pg(luz("concreto"), x-13,y-12, x-3,y-19, x+10,y-15, x+1,y-9); pg(sombra("cinza"), x+1,y-9, x+10,y-15, x+17,y-5, x+14,y, x+3,y); }
  /* a cerca separa a estrada da ruína */
  const c0 = Math.max(V0,1040); if(V1>1040){ cada(c0,V1,150,x=>{ if(x>=1040){ rect(x-4,-66,8,66,M.madeira); rect(x,-66,4,66,sombra("madeira")); } }); for(const y of [-56,-38,-20]) ln(M.cinza,1.4,c0,y,V1,y); }
}

/* ===== missão 4: Como pedra vira cal? · 0 as quatro cartas · 1 acender o forno · 2 as três caixas, o cuidado e o carimbo ===== */
/* ===== missão 1: Quem achou? · 0 a cena do achado, no largo · 1 os quatro relatos · 2 as três caixas, o cuidado e o carimbo, na Praça do Encontro =====
   a cena é inventada e não copia o mural da cidade: duas pessoas grandes na frente e uma pequena ao fundo. A imagem achada nunca aparece */
const pessoaSVG = (x,b,k,pele,roupa,chapeu)=>'<g transform="translate('+x+' '+b+') scale('+k+')">'+sE(0,0,15,3.5,"rgba(74,63,60,.28)")+forma("M-9 -26 H9 L8 0 H2 L0 -16 L-2 0 H-8Z",SEP.esc)+forma("M-10 -52 Q0 -57 10 -52 L11 -24 H-11Z",roupa)+forma("M3 -54 Q8 -54 10 -52 L11 -24 H4Z",tom(roupa,.84))+traco("M-10 -49 L-15 -32 L-9 -24",roupa,5)+traco("M10 -49 L18 -38 L26 -34",roupa,5)+sE(-8,-23,3,3,pele)+sE(28,-33,3,3,pele)+sR(-3,-58,6,7,tom(pele,.86))+sE(0,-64,8,9,pele)+(chapeu ? sE(0,-69,15,3.6,chapeu)+forma("M-8 -69 Q-8 -80 0 -80 Q8 -80 8 -69Z",chapeu) : forma("M-8.500 -64 Q-9 -75 0 -75 Q9 -75 8.500 -64 Q4 -70 0 -70 Q-4 -70 -8.500 -64Z",SEP.tr))+'</g>';
const cenaAchadoG = ()=>sR(0,0,320,200,SEP.ceu)+forma("M0 62 Q70 28 150 50 T320 40 V130 H0z",tom(SEP.serra,.8))+forma("M0 104 Q160 82 320 98 V200 H0z",SEP.chao)+sR(284,70,26,24,SEP.cal)+forma("M279 71 L297 56 L315 71Z",SEP.tr)+pessoaSVG(244,106,.58,SEP.tr,SEP.forno)
  +forma("M0 166 Q90 152 170 168 T320 158 V200 H0z",tom(SEP.serra,.84))+traco("M190 182 q12 -5 24 0 t24 0 M30 190 q12 -5 24 0 t24 0 M262 176 q10 -5 20 0",SEP.cal,2.2)+pedraSVG(226,176,1.5,SEP.forno)+pedraSVG(258,170,.9,SEP.esc)+pessoaSVG(72,164,1.38,M["pele-2"],SEP.cal,SEP.esc)+pessoaSVG(148,168,1.42,M["pele-2"],SEP.forno,SEP.tr);
const NA_CENA = [["Pessoa grande, na frente, à esquerda",[38,46,70,122]],["Pessoa grande, na frente, no meio",[116,46,72,126]],["Pessoa pequena, ao fundo",[214,54,62,58]]];
/* ===== o largo e a beira do rio. Compostos de fotos; medidas aproximadas. O coreto é simples: falta foto do lugar ===== */
const LG_W = 2160, SX = 800, SE = 1.8, SOBE_X = 1340, CORETO_X = 1640, TINTA_XY = [470,16], BILHETE_XY = [1812,20], BR_W = 1920, CRUZ_X = 1090, RIO_XY = [1640,-74], BAIXA_MS = 5200;
let BAIXA = null;
function banca(x, c){
  for(const q of [-62,58]) rect(x+q,-150,5,150,M["madeira-escura"]); rect(x-66,-62,132,10,M.madeira); rect(x-62,-52,124,46,tom(M.madeira,.84));
  [M.telha,M.ouro,M["folha-viva"],M["fachada-rosa"]].forEach((q,i)=>{ for(let k=0;k<3;k++) el(x-48+i*31+k*8,-67-(k%2)*5,6,6,q); });
  for(let i=0;i<8;i++) pg(i%2 ? M.branco : M[c], x-76+i*19,-140, x-64+i*16,-178, x-48+i*16,-178, x-57+i*19,-140); rect(x-76,-140,152,8,sombra(c));
}
function coreto(x){
  rect(x-112,-30,224,30,M.cal); rect(x-112,-30,224,5,luz("cal")); rect(x-112,-6,224,6,sombra("cal")); rect(x-26,-20,52,20,M.concreto); rect(x-26,-20,52,3,luz("concreto")); rect(x-34,-10,68,10,M.concreto);
  for(const q of [-100,-52,46,94]) rect(x+q,-176,7,146,M["esquadria-verde"]); for(const [a,b] of [[-100,48],[52,48]]){ rect(x+a,-72,b,4,M["esquadria-verde"]); for(let k=6;k<b;k+=9) rect(x+a+k,-70,2.5,40,M["esquadria-verde"]); }
  pg(M.telha, x-128,-174, x-30,-232, x+30,-232, x+128,-174); pg(sombra("telha"), x+30,-232, x+128,-174, x+44,-174); rect(x-128,-176,256,7,escuro("telha")); pg(M.telha, x-22,-230, x,-256, x+22,-230); el(x,-258,4,4,M.grafite);
}
function drawLargo(V0, V1, a){
  nuvens([[200,-700,1.2],[720,-980,1],[1420,-760,1.1],[2000,-960,1]]); hillBand(90,-330,90,M.serra,.25); hillBand(30,-240,60,M.capim,.3);
  cada(V0,V1,92,(x,q)=>copa(x+q,-150-q,46+q*.3,q%2?M["mata-escura"]:M.mata,q%2?M.mata:M["folha-viva"]));
  /* o Mosteiro, atrás e no alto */
  if(V1>1180){ F(M["grama-clara"],"M1190 0 V-230 Q1300 -276 1420 -276 H1840 Q1980 -266 2080 -150 V0Z"); ctx.save(); ctx.translate(1500,-270); ctx.scale(.85,.85); cola(guarda("mosteiroLargo",-10,-215,350,220,a*.85,()=>mosteiro(0,0)), ctx); ctx.restore(); for(const [x,y,h] of [[1440,-250,100],[1540,-232,92],[1850,-236,110],[1930,-214,120]]) arvore(x,y,h); }
  rect(V0,-60,V1-V0,64,M.mata);
  /* casas coloridas */
  if(V0<700) [[110,54,2,"fachada-agua",0,1],[232,48,3,"fachada-rosa",0,0],[342,60,2,"fachada-menta",0,0]].forEach(([x,w,n,c,v,t])=>{ em(x,-2,2.2,()=>casa(0,0,w,n,c,v,t)); rect(x+w*1.1-17,-70,34,68,M["madeira-escura"]); rect(x+w*1.1-14,-66,28,64,M["esquadria-verde"]); });
  if(V1>1960) [[1990,56,2,"fachada-creme",0,0],[2116,50,2,"fachada-lilas",0,1]].forEach(([x,w,n,c,v,t])=>em(x,-2,2.2,()=>casa(0,0,w,n,c,v,t)));
  palmeira(752,0,300);
  if(V1>SX-60 && V0<SX+560){ ctx.save(); ctx.translate(SX,-14); ctx.scale(SE,SE); cola(guarda("santuarioPerto",-12,-245,250,252,a*SE,()=>santuario(0,0),4), ctx); ctx.restore(); rect(SX-22,-20,350,10,luz("concreto")); rect(SX-30,-10,366,12,M.concreto); }
  palmeira(1262,0,300);
  /* chão de piso avermelhado */
  rect(V0,0,V1-V0,960,M["piso-barro"]); rect(V0,0,V1-V0,4,escuro("piso-barro")); for(let r=0;r<16;r++) cada(V0,V1,72,(x,q)=>rect(x+(r%2)*36,14+r*30,68,26,q%3?luz("piso-barro"):tom(M["piso-barro"],.92)));
  if(V0<720 && V1>520) banca(620,"fachada-amarela"); if(V1>1380) banca(1480,"esquadria-azul");
  if(V1>SOBE_X-120) placa(SOBE_X,0,"Mosteiro ↑"); if(V1>CORETO_X-140) coreto(CORETO_X); if(V1>1920) placa(2040,0,"Beira do rio");
  if(!sumiu("tinta")){ const [x,y] = TINTA_XY; rect(x-11,y-22,22,22,M["cinza-claro"]); rect(x+5,y-22,6,22,M.cinza); rect(x-11,y-16,22,9,M["fachada-amarela"]); el(x,y,11,3,M.cinza); el(x,y-22,11,3.6,M["fachada-amarela"]); }
  if(!sumiu("bilhete")){ const [x,y] = BILHETE_XY; pg(M.creme, x-15,y-4, x+13,y-11, x+16,y-3, x-12,y+4); ln(M["madeira-escura"],1.4,x+7,y-9,x+10,y-1); }
}
function quiosque(x){
  for(const q of [-56,48]) rect(x+q,-160,9,160,M["madeira-escura"]); rect(x-40,-34,80,7,M.madeira); for(const q of [-34,28]) rect(x+q,-28,6,28,M["madeira-escura"]);
  pg(M.telha, x-104,-154, x-18,-208, x+18,-208, x+104,-154); pg(sombra("telha"), x+18,-208, x+104,-154, x+34,-154); rect(x-104,-156,208,6,escuro("telha"));
}
function drawBeira(V0, V1, a){
  nuvens([[240,-620,1.2],[820,-900,1],[1500,-660,1.1]]); hillBand(70,-330,90,M.serra,.25); hillBand(20,-262,50,M.capim,.3); cada(V0,V1,88,(x,q)=>copa(x+q,-226-q*.5,34+q*.3,q%2?M["mata-escura"]:M.mata,q%2?M.mata:M["folha-viva"]));
  /* do outro lado do rio, o Portal */
  rect(V0,-214,V1-V0,26,M.grama); ctx.save(); ctx.translate(980,-196); ctx.scale(.42,.42); cola(guarda("portalLonge",-200,-330,660,340,a*.42,portal), ctx); ctx.restore();
  /* o rio: no segredo a água baixa e a pedra aparece */
  const [px,py] = RIO_XY, q = BAIXA ? Math.min(1,(performance.now()-BAIXA.t)/BAIXA_MS) : 0, baixa = !BAIXA ? 0 : jogo.reduced ? 1 : Math.min(1,q*2.4), agua = -40-baixa*34;
  rect(V0,-190,V1-V0,176,M.rio); cada(V0,V1,104,(x,r)=>{ for(let j=0;j<5;j++) rect(x+((r*7+j*43)%104),-180+j*24+r*.2,36+r*.5,2.5,j%2?sombra("rio"):luz("ceu")); });
  if(BAIXA && V1>1400){ F(sombra("trilha"),"M1430 -30 Q1500 "+agua+" 1640 "+agua+" T1860 -30Z"); ctx.save(); ctx.beginPath(); ctx.rect(px-90,-200,180,agua+200+baixa*30); ctx.clip(); const y = py+10+(1-baixa)*60; pg(M.rocha, px-52,y, px-44,y-34, px-12,y-56, px+30,y-48, px+54,y-18, px+48,y); pg(luz("rocha"), px-44,y-34, px-12,y-56, px+30,y-48, px+2,y-30); pg(sombra("rocha"), px+2,y-30, px+30,y-48, px+54,y-18, px+48,y, px+8,y); ctx.restore(); for(const [x,r] of [[1520,9],[1560,6],[1716,8],[1760,6]]) el(x,-44,r*1.4,r*.8,M.concreto); }
  /* gramado do parque; perto do fim, uma prainha de pedrinhas */
  F(M["grama-clara"],"M"+(V0-10)+" 4 V-46 H1400 Q1450 -46 1470 -26 H1830 Q1850 -46 1890 -46 H"+(V1+10)+" V4Z"); if(V1>1440) for(let i=0;i<34;i++) el(1476+i*10.4,-22+((i*7)%5)*4,5+(i%3),3,[M.concreto,M.rocha,M.areia][i%3]);
  capim(Math.floor(V0/9)*9,Math.min(V1,1430),-40,12,[M["folha-viva"],M.grama],9);
  for(const [x,h] of [[250,300],[930,330],[1300,280]]) palmeira(x,-10,h); for(const [x,s] of [[590,3.2],[1390,2.6]]) arv(x,-8,s,true);
  quiosque(400); quiosque(740);
  /* a cruz clara da Praça do Encontro, sobre uma base redonda */
  el(CRUZ_X,-6,92,14,sombra("cal")); el(CRUZ_X,-12,92,14,M.cal); rect(CRUZ_X-11,-212,22,200,M.cal); rect(CRUZ_X+5,-212,6,200,sombra("cal")); rect(CRUZ_X-56,-164,112,22,M.cal); rect(CRUZ_X-56,-146,112,4,sombra("cal"));
  rect(V0,0,V1-V0,70,M.cal); rect(V0,0,V1-V0,4,sombra("cal")); cada(V0,V1,96,(x,r)=>{ rect(x,6,2,62,sombra("cal")); rect(x+r*.6,36,50,2,sombra("cal")); }); rect(V0,70,V1-V0,900,M["grama-clara"]); capim(Math.floor(V0/10)*10,V1,78,24,[M["folha-viva"],M.grama],10);
}

/* ===== missão 2: Cabe todo mundo? · 0 quem chegou, em ordem · 1 receber quatro grupos · 2 no Mosteiro, quem veio para ficar ===== */
const gente = (p,roupa,cabelo,corte,o)=>Object.assign({ skin:M["pele-"+p], shirt:M[roupa], hair:M[cabelo], hairStyle:corte, pack:false }, o);
/* pessoa de hoje, inventada e sem nome */
const ACOLHE = gente(4,"roupa-turquesa","castanho-escuro","coque",{ acc:"chapeu", hat:M.palha }), ACOLHE_X = 800, GRUPOS_X = 1060;
/* cavalo visto de lado, com quem monta. x, y é o chão entre as patas */
function cavalo(c, x, y, k, cor, a){
  c.save(); c.translate(x,y); c.scale(k,k); if(a) jogo.drawPerson(-2,-33,a,1,0,c);
  const f = (d,q)=>{ c.fillStyle = q; c.fill(new Path2D(d)); }, som = tom(cor,.78);
  f("M-22 -30 L-24 0 H-19 L-15 -26Z M14 -28 L15 0 H20 L21 -30Z",som); f("M-27 -40 Q-38 -34 -34 -12 Q-29 -20 -25 -32Z",M["castanho-escuro"]);
  f("M-28 -36 Q-26 -46 -10 -44 Q6 -42 18 -45 L30 -64 Q33 -69 38 -66 L48 -56 Q50 -51 45 -50 L36 -52 Q31 -40 26 -30 Q14 -22 -8 -23 Q-24 -22 -28 -36Z",cor);
  f("M-14 -28 L-16 0 H-10 L-6 -26Z M20 -30 L23 0 H28 L27 -34Z",cor); f("M17 -45 L30 -65 L34 -70 L36 -65 Q28 -54 24 -42Z",M["castanho-escuro"]); f("M-17 -0 H-9 V3 H-17Z M22 0 H29 V3 H22Z",M.grafite);
  if(a){ f("M-13 -46 H10 L8 -39 H-11Z",M.telha); f("M-5 -46 H3 L4 -28 H-3Z",M.jeans); f("M-3 -29 H5 Q9 -28 8 -25 H-3Z",M["castanho-escuro"]); } c.fillStyle = TINTA; c.beginPath(); c.arc(39,-60,1.5,0,7); c.fill(); c.restore();
}
/* os quatro grupos de hoje. Ninguém aparece de carro nem de ônibus: o texto diz como vieram. Pessoas inventadas */
const pe = (x,a)=>c=>jogo.drawPerson(x,0,a,1,0,c), CAJADO = x=>c=>{ c.strokeStyle = M.madeira; c.lineWidth = 2; c.beginPath(); c.moveTo(x,0); c.lineTo(x+2,-36); c.stroke(); };
const GRUPOS = [
  { t:"Romeiros de Jundiaí", v:"Eles chegam a pé.", rot:"Três romeiros de chapéu, com cajado", d:[pe(-34,gente(5,"roupa-azul","carvao","curto",{ acc:"chapeu", hat:M.palha })),CAJADO(-18),pe(0,gente(3,"roupa-laranja","castanho","coque",{ acc:"chapeu", hat:M.areia })),pe(32,gente(6,"mata","cinza","crespo",{ acc:"chapeu", hat:M.palha }))],
    w:"Eles andaram muito. Pense em quem está com o corpo cansado.", ok:"Quem anda tanto precisa parar um pouco." },
  { t:"Cavaleiros", v:"Eles chegam a cavalo.", rot:"Duas pessoas montadas a cavalo", s:3.4, d:[c=>cavalo(c,-42,0,.8,M.madeira,gente(4,"roupa-roxa","carvao","curto",{ acc:"chapeu", hat:M["madeira-escura"] })),c=>cavalo(c,34,0,.8,M.palha,gente(6,"roupa-laranja","carvao","longo",{ acc:"chapeu", hat:M.areia }))],
    w:"Neste grupo, não é só gente que chega. Pense nos animais.", ok:"Cavalo também sente sede e cansaço." },
  { t:"Família com avó em cadeira de rodas", v:"Eles vieram de carro.", rot:"Uma avó em cadeira de rodas, uma pessoa adulta e uma criança", d:[pe(-32,gente(5,"roupa-turquesa","carvao","coque")),pe(0,gente(5,"roupa-roxa","cinza-claro","curto",{ mob:"cadeira", acc:"oculos" })),pe(34,gente(5,"roupa-laranja","carvao","crespo",{ kid:true }))],
    w:"A cadeira de rodas não sobe degrau. Pense no caminho.", ok:"Sem degrau, a família toda passa junto." },
  { t:"Turma da escola", v:"Eles vieram de ônibus.", rot:"Quatro alunos e uma professora", d:[pe(-44,gente(2,"roupa-azul","castanho","coque",{ acc:"oculos" })),pe(-20,gente(5,"branco","carvao","crespo",{ kid:true })),pe(2,gente(3,"branco","castanho-escuro","longo",{ kid:true })),pe(24,gente(6,"branco","carvao","curto",{ kid:true })),pe(46,gente(1,"branco","ruivo","curto",{ kid:true }))],
    w:"É muita gente junta e com hora para voltar. Pense no que combinar antes.", ok:"Com guia e sombra, a turma ouve a história do lugar e ninguém se perde." } ];
/* depois de recebidos, os grupos ficam na calçada do Portal */
function chegaram(){ GRUPOS.forEach((v,i)=>{ ctx.save(); ctx.translate(GRUPOS_X+[-30,215,420,615][i],4); ctx.scale(1.75,1.75); v.d.forEach(f=>f(ctx)); ctx.restore(); }); }
/* ===== Mosteiro: a rua, a escadaria e o prédio no alto do morro. Composto de fotos; medidas aproximadas ===== */
const MOST_W = 1760, ESC0 = 520, ESC1 = 1060, ALTO = 210, MX = 800, ME = 2.4, LIVRO_XY = [1160,-ALTO-26], TORRE = [MX+184*ME,-ALTO-108*ME], SINO_MS = 4200;
const subida = x=>x<ESC0 ? 0 : x>ESC1 ? ALTO : (x-ESC0)/(ESC1-ESC0)*ALTO; let SINO = null;
function drawMosteiro(V0, V1, a){
  nuvens([[250,-700,1.2],[760,-980,1],[1500,-1000,1.1]]); hillBand(120,-250,90,M.serra,.25); hillBand(40,-170,60,M["mata-escura"],.35);
  /* o gramado do morro, com os muros claros */
  F(M["grama-clara"],"M"+(V0-10)+" 0 V-40 Q360 -60 620 -"+(ALTO-10)+" L780 -"+(ALTO+8)+" H"+(V1+10)+" V0Z"); F(M.cal,"M330 -44 Q520 -80 720 -"+(ALTO-22)+" L724 -"+(ALTO-46)+" Q540 -64 330 -20Z");
  for(const [x,y,h] of [[470,-90,230],[620,-150,200]]) arvore(x,y,h);
  ctx.save(); ctx.translate(MX,-ALTO); ctx.scale(ME,ME); cola(guarda("mosteiroPerto",-10,-215,350,220,a*ME,()=>mosteiro(0,0),4), ctx); ctx.restore();
  /* a porta do prédio, embaixo do frontão */
  { const x = TORRE[0], y = -ALTO; pg(M["tijolo-vivo"], x-62,y, x-62,y-104, x+62,y-104, x+62,y); F(M.cal,"M"+(x-36)+" "+y+" V"+(y-74)+" A36 36 0 0 1 "+(x+36)+" "+(y-74)+" V"+y+"Z"); F(M["madeira-escura"],"M"+(x-27)+" "+y+" V"+(y-72)+" A27 27 0 0 1 "+(x+27)+" "+(y-72)+" V"+y+"Z"); rect(x-1,y-99,2,99,M.madeira); el(x+7,y-44,3,3,M.palha); }
  palmeira(MX-30,-ALTO,300); arvore(MX+820,-ALTO,240);
  if(SINO){ const q = Math.min(1,(performance.now()-SINO.t)/SINO_MS); ctx.save(); ctx.lineWidth = 6; ctx.strokeStyle = M.ouro; for(let k=0;k<4;k++){ const r = jogo.reduced ? 70+k*90 : ((q*3+k/4)%1)*460+40; ctx.globalAlpha = jogo.reduced ? .9-k*.18 : Math.max(0,1-r/520); ctx.beginPath(); ctx.arc(TORRE[0],TORRE[1],r,0,Math.PI*2); ctx.stroke(); } ctx.restore(); }
  /* embaixo, as casas da rua */
  [[96,56,2,"fachada-creme",0,0],[158,50,1,"fachada-menta",0,0]].forEach(([x,w,n,c,v,t])=>em(110+(x-96)*2.2,-4,2.2,()=>casa(0,0,w,n,c,v,t)));
  /* chão, degraus e a mureta da escada */
  rect(V0,0,V1-V0,960,M.grama); F(M.grama,"M"+ESC0+" 60 L"+ESC1+" "+(60-ALTO)+" H"+(V1+10)+" V960 H"+ESC0+"Z");
  rect(V0,0,ESC0-V0,64,M.concreto); rect(V0,0,ESC0-V0,4,luz("concreto")); rect(ESC1,-ALTO,Math.max(0,V1-ESC1),64,M.concreto); rect(ESC1,-ALTO,Math.max(0,V1-ESC1),4,luz("concreto"));
  const N = 18, dx = (ESC1-ESC0)/N, dy = ALTO/N; for(let i=0;i<N;i++){ const x = ESC0+i*dx, y = -(i+1)*dy; rect(x,y,dx+.6,72,M.concreto); rect(x,y,dx+.6,4,luz("concreto")); rect(x,y,3,dy,sombra("concreto")); rect(x,y+72,dx+.6,22,M.cal); rect(x,y+72,dx+.6,4,sombra("cal")); }
  cada(V0,ESC0-90,90,x=>rect(x,4,2.5,60,sombra("concreto"))); cada(Math.max(V0,ESC1+60),V1,90,x=>{ if(x>ESC1) rect(x,-ALTO+4,2.5,60,sombra("concreto")); });
  /* placa e banco */
  rect(424,-96,8,96,M.madeira); rect(368,-132,120,38,M.castanho); txt("Mosteiro",428,-113,19,M.branco,"center",800);
  rect(1100,-ALTO-26,130,9,M.madeira); rect(1100,-ALTO-19,130,3,escuro("madeira")); for(const x of [1112,1210]) rect(x,-ALTO-17,9,26,M["madeira-escura"]); rect(1100,-ALTO-54,130,8,M.madeira); for(const x of [1112,1210]) rect(x,-ALTO-54,6,30,M["madeira-escura"]);
  if(!sumiu("livro")){ const [x,y] = LIVRO_XY; pg(M["fachada-rosa"], x-15,y-2, x-11,y-12, x+13,y-12, x+15,y-2); rect(x-15,y-2,30,4,M.creme); ln(M.creme,1.6,x-6,y-7,x+7,y-7); }
}
/* achado da Estrada dos Romeiros, antes do Portal */
const FERRADURA_XY = [150,22];
function ferradura(x, y){ ctx.save(); ctx.translate(x-18,y-22); ctx.scale(1,.72); ctx.fillStyle = M.cinza; ctx.fill(new Path2D(FERRA_D)); ctx.fillStyle = M.grafite; for(const [a,b] of [[8.5,14],[14,28],[22,28],[27.5,14]]){ ctx.beginPath(); ctx.arc(a,b,1.3,0,7); ctx.fill(); } ctx.restore(); }

/* ===== Morro da Capuava: capim dourado, sem árvore no alto, e o Tietê em curva lá embaixo. Composto de fotos; medidas aproximadas ===== */
const MORRO_W = 2060, MO0 = 240, MO1 = 940, MO_ALTO = 120, SALTO_MS = 5200, ESCAMA_XY = [1330,26]; let SALTO = null;
const RIO_D = "M3400 -428 Q1900 -438 1460 -406 Q1180 -374 1290 -338 Q1420 -304 1660 -290 Q1830 -276 1760 -250 Q1600 -222 1100 -222 Q500 -224 -900 -246 L-900 -166 Q700 -146 1300 -158 Q2020 -170 2060 -266 Q2060 -322 1700 -336 Q1500 -348 1480 -364 Q1500 -396 1760 -406 Q2200 -416 3400 -412Z";
const subidaM = x=>{ const q = Math.max(0,Math.min(1,(x-MO0)/(MO1-MO0))); return q*q*(3-2*q)*MO_ALTO; };
/* a cidade vista do alto, bem pequena */
function cidadeLonge(){
  F(M["mata-escura"],"M-190 0 Q-120 -70 40 -92 T360 -66 Q440 -40 470 0Z"); em(60,-74,.7,()=>mosteiro(0,0)); for(let i=0;i<16;i++) arv(-150+i*36,-14-(i*17%30),1.5,i%3===0);
  [[-150,54,2,"fachada-creme",0,0],[-88,60,2,"fachada-rosa",0,0],[176,56,2,"fachada-agua",0,1],[240,60,3,"fachada-menta",1,0],[308,52,2,"fachada-lilas",0,1],[366,56,2,"fachada-creme",0,0]].forEach(([x,w,n,c,v,r])=>casa(x,4,w,n,c,v,r)); santuario(-16,4);
}
function peixeSep(x, y, k, giro){ ctx.save(); ctx.translate(x,y); ctx.rotate(giro); ctx.scale(-k,k); ctx.fillStyle = SEP.tr; ctx.fill(new Path2D(PEIXE_D)); ctx.fillStyle = SEP.cal; ctx.beginPath(); ctx.arc(-22,-2,2.6,0,7); ctx.fill(); ctx.restore(); }
function drawMorro(V0, V1, a){
  nuvens([[260,-900,1.2],[860,-1060,1],[1420,-880,1.1],[1960,-1040,1.1]]); hillBand(70,-452,80,M.serra,.12); hillBand(20,-424,54,M["mata-escura"],.2);
  rect(V0,-430,V1-V0,440,M.grama); cada(V0,V1,130,(x,q)=>el(x+q,-400+q*3,120,20,q%2?M["grama-clara"]:M["folha-viva"]));
  /* o rio em curva; a margem de barro aparece por baixo */
  for(const [c,d] of [[M.trilha,8],[M.rio,0]]){ ctx.save(); ctx.translate(0,d); F(c,RIO_D); ctx.restore(); }
  cada(V0,V1,120,(x,q)=>{ if(x<1700) for(let j=0;j<3;j++) rect(x+((q*5+j*47)%100),-210+j*17,34+q*.5,2.2,j%2?sombra("rio"):luz("ceu")); });
  for(const [x,y,s] of [[-60,-330,1.1],[0,-322,1.3],[60,-334,1.1],[210,-296,1.5],[262,-306,1.2],[340,-352,1],[390,-346,1.1],[450,-272,1.6],[1010,-296,1.5],[1070,-306,1.3],[1130,-290,1.6],[1560,-372,1.1],[1620,-368,1.2],[1690,-362,1],[1900,-352,1.4],[1960,-360,1.2],[2120,-300,1.8],[2200,-310,1.6],[1390,-262,1.7],[1450,-256,1.5]]) arv(x,y,s,s>1.4);
  if(V0<1010 && V1>420){ ctx.save(); ctx.translate(690,-236); ctx.scale(.48,.48); cola(guarda("cidadeLonge",-200,-270,700,290,a*.48,cidadeLonge), ctx); ctx.restore(); }
  cada(V0,V1,96,(x,q)=>copa(x+q,-118-q*.3,30+q*.2,q%2?M["mata-escura"]:M.mata,q%2?M.mata:M["folha-viva"]));
  /* o segredo: por um instante o rio volta a 1925, em sépia, e o cardume salta */
  if(SALTO){ const q = Math.min(1,(performance.now()-SALTO.t)/SALTO_MS); ctx.save(); ctx.globalAlpha = .55; rect(V0,-2400,V1-V0,2340,SEP.serra); ctx.restore();
    for(let i=0;i<7;i++){ const f = jogo.reduced ? .3+(i%3)*.2 : (q*2.2+i*.16)%1, x = 960+i*96+(f-.5)*110; peixeSep(x,-196-Math.sin(f*Math.PI)*110,.8,(f-.5)*1.5); if(!jogo.reduced && f<.18) el(960+i*96-55,-190,26*f/.18,6,SEP.cal); } }
  /* o alto do morro: capim dourado e a trilha */
  const x0 = Math.floor(V0/20)*20, pts = (dy,vem)=>{ const o = []; for(let x=x0;x<=V1+20;x+=20) o.push([x,-subidaM(x)+dy]); return vem ? o.reverse() : o; }, faixa = (c,a1,b1)=>pg(c,...pts(a1).flat(),...pts(b1,true).flat());
  const alto = (dy,h,cs,p)=>{ for(let x=Math.floor(V0/p)*p,i=Math.floor(V0/p);x<V1;x+=p,i++){ const r = ((x*9301+49297)%233280+233280)%233280/233280, hh = h*(.55+r*.45), y = -subidaM(x)+dy; pg(cs[((i%cs.length)+cs.length)%cs.length], x-3,y, x+(r-.5)*h*.4,y-hh, x+3,y); } };
  faixa(M.capim,-24,960); alto(-20,44,[M.capim,luz("capim"),sombra("capim")],8); faixa(M.trilha,0,58); faixa(sombra("trilha"),0,4); alto(66,30,[luz("capim"),M.capim,sombra("capim")],9); alto(150,34,[sombra("capim"),luz("capim")],23);
  if(V0<560){ const y = -subidaM(470); rect(466,y-100,8,100,M.madeira); rect(382,y-134,176,36,M.castanho); txt("Morro da Capuava",470,y-116,18,M.branco,"center",800); }
  /* pedras na beira: dali não se passa */
  if(V1>1000) for(const [x,k] of [[1010,1.6],[1330,1.2],[1390,1.8],[1700,1.5],[1960,1.7]]){ const y = -subidaM(x)-4; pg(M.rocha, x-15*k,y, x-12*k,y-11*k, x-3*k,y-17*k, x+9*k,y-14*k, x+16*k,y-5*k, x+14*k,y); pg(luz("rocha"), x-12*k,y-11*k, x-3*k,y-17*k, x+9*k,y-14*k, x+1*k,y-8*k); }
}
function escamaNoChao(x, y){ ctx.save(); ctx.translate(x-14,y-20); ctx.scale(.8,.6); ctx.fillStyle = M.prata; ctx.fill(new Path2D(ESCAMA_D)); ctx.strokeStyle = escuro("prata"); ctx.lineWidth = 2.4; ctx.stroke(new Path2D(ESCAMA_D)); ctx.strokeStyle = ALVO; ctx.lineWidth = 2; ctx.stroke(new Path2D("M11 19 Q18 25 25 19 M10 13 Q18 19 26 13")); ctx.restore(); }

/* ===== missão 5: O que o rio precisa? · 0 montar a paisagem de 1925 · 1 comparar com 2011 · 2 quem cuida de quê, o cuidado e o carimbo =====
   O livro põe orquídeas numa cachoeira perto de Parnaíba, não no Salto de Pirapora: por isso elas são a resposta errada */
const arvSep = (x,y,k)=>sR(x-1.5*k,y-8*k,3*k,9*k,SEP.esc)+sE(x,y-14*k,8*k,8*k,tom(SEP.serra,.62))+sE(x-2*k,y-17*k,4*k,3.500*k,tom(SEP.serra,.78)), peixeS = (x,y,r,k)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale(-'+k+' '+k+')">'+forma(PEIXE_D,SEP.tr)+sE(-22,-2,2.6,2.6,SEP.cal)+'</g>';
const LIVRO25 = [
  ["Montanhas com mata", ()=>forma("M0 128 V34 Q40 22 74 60 Q100 92 118 128Z",tom(SEP.serra,.8))+forma("M320 128 V28 Q276 20 244 58 Q218 92 204 128Z",tom(SEP.serra,.74))+[[14,62,1],[34,58,1.1],[54,74,1],[74,92,1],[24,92,1.2],[50,108,1.1],[304,56,1],[284,54,1.1],[264,72,1],[246,92,1],[294,92,1.2],[268,110,1.1]].map(q=>arvSep(...q)).join("")],
  ["O salto nas pedras", ()=>forma("M112 128 L116 92 L132 84 L146 90 L160 80 L180 88 L198 84 L208 128Z",SEP.forno)+forma("M112 128 L116 92 L132 84 L128 128Z",SEP.esc)+[[134,86,12],[162,83,14],[186,87,9]].map(([x,y,w])=>forma("M"+x+" "+y+" h"+w+" q4 20 5 46 h-"+(w+8)+" q0 -26 3 -46Z",SEP.cal)).join("")+[128,150,172,194].map(x=>sE(x,130,16,5,SEP.cal)).join("")],
  ["Pássaros", ()=>traco("M120 30 q6 -8 12 0 q6 -8 12 0 M160 20 q5 -7 10 0 q5 -7 10 0 M186 40 q5 -7 10 0 q5 -7 10 0",SEP.esc,2.6)],
  ["Ilhotas", ()=>[[62,170,34],[246,178,42]].map(([x,y,w])=>sE(x,y,w,8,SEP.esc)+sE(x,y-3,w-3,7,SEP.forno)+arvSep(x-w*.35,y-6,1.1)+arvSep(x+w*.1,y-8,1.3)+arvSep(x+w*.45,y-5,1)).join("")],
  ["Cardumes", ()=>[[126,140,-38,.42],[152,124,-52,.4],[184,136,-34,.42],[166,158,-14,.38],[206,152,-24,.36]].map(q=>peixeS(...q)).join("")] ];
const base1925 = ()=>sR(0,0,320,200,SEP.ceu)+forma("M0 74 Q80 44 160 62 T320 52 V130 H0z",SEP.serra)+sR(0,126,320,74,tom(SEP.serra,.88))+traco("M20 150 q12 -5 24 0 t24 0 M120 186 q12 -5 24 0 t24 0 M230 150 q12 -5 24 0 t24 0 M20 192 q12 -5 24 0",SEP.cal,2.2);
const luz25 = (k,on)=>'<g data-r25="'+k+'"'+(on ? '' : ' style="opacity:0'+(jogo.reduced ? '' : ';transition:opacity .5s')+'"')+'>'+LIVRO25[k][1]()+'</g>', ORD25 = [2,0,1,3,4];
/* as artes de figurinha têm 200 x 118: a mesma cena, reduzida */
function cena1925(w, h){ return '<g transform="scale('+w/320+') translate(0 -6)">'+base1925()+ORD25.map(k=>luz25(k,true)).join("")+'</g>'; }
const NAO25 = [["Orquídeas","O livro conta orquídeas em outra cachoeira, perto de Parnaíba."],["Barcos","Este trecho não fala de barcos."]];
/* a beira da cidade em 14/05/2011, com espuma, redesenhada a partir de foto datada. O ano aparece sempre na tela */
function vista2011(){
  const cv = document.createElement("canvas"), antes = g; cv.width = 960; cv.height = 600; g = cv.getContext("2d"); g.scale(3,3); const r = rng(11);
  R(M.ceu,0,0,320,200); F(M.serra,"M0 62 Q90 34 180 50 T320 44 V130 H0Z"); F(M.grama,"M0 82 Q80 50 170 58 T320 72 V140 H0Z"); F(M["mata-escura"],"M0 112 Q90 84 190 88 T320 96 V140 H0Z"); em(138,92,.3,()=>mosteiro(0,0)); for(let i=0;i<22;i++) arv(6+i*15,108+r()*8,.7,r()>.5);
  em(34,128,.34,()=>santuario(0,0)); [[2,54,2,"fachada-creme",0,0],[104,56,1,"fachada-agua",0,0],[140,50,2,"fachada-creme",0,0],[172,62,3,"fachada-rosa",1,0],[218,56,3,"fachada-menta",1,1],[256,54,2,"fachada-lilas",0,0],[290,58,2,"fachada-agua",0,1]].forEach(([x,w,n,c,v,q])=>em(x,130,.56,()=>casa(0,0,w,n,c,v,q)));
  R(M.concreto,0,129,320,4); R(sombra("rocha"),0,133,320,4); R(M.rio,0,137,320,63); R(sombra("rio"),0,137,320,8);
  for(let i=0;i<26;i++){ const x = r()*330-5, y = 147+r()*30, bs = Array.from({length:7},()=>[x+(r()-.5)*30,y+(r()-.5)*4,2.5+r()*4]); for(const [a,b,k] of bs) E(M["cinza-claro"],a,b+1.6,k*1.5,k*.6); for(const [a,b,k] of bs) E(M.branco,a,b,k*1.4,k*.55); }
  for(let i=0;i<8;i++) R(luz("ceu"),r()*300,184+r()*12,16+r()*14,1); g = antes; return cv;
}
/* ===== o palco de Pirapora: a atividade acontece no lugar =====
   DES desenha o que só existe durante a atividade; CENA_G são as pessoas que entram com ela */
const { palcoFecha, olhares, anima, suave, sepia, aoLado } = jogo, palcoNovo = c=>jogo.palcoNovo(Object.assign({ limpo:true }, c));
/* dá uns passos até caber tudo na cena, e só então começa */
function ate(x, fim){ const de = L.x, fn = ()=>{ L.x = x; L.dir = 1; L.fx = x-70; fim(); }; if(Math.abs(de-x)<4) return fn(); jogo.locked = true; L.dir = x>de?1:-1; anima(Math.min(500,Math.abs(de-x)*3), t=>{ L.x = de+(x-de)*t; }, fn); }
let DES = null, CENA_G = [];
const balaoM = (t,bt,ao)=>({ quem:"Pirá", t, x:()=>jogo.cabecaMasc()[0], y:()=>jogo.cabecaMasc()[1], w:86, alto:96, bt, ao });
const chaoDe = x=>PLACES[L.place].ground(x), balaoP = (x,t,bt,ao)=>({ t, x, y:-98-chaoDe(x), w:62, alto:120, bt, ao });
const perto = (d,alto)=>({ x0:L.x-d, x1:L.x+d, alto:alto||320 });
function fala(foco, t, bt, ao, x, mais){ palcoNovo(Object.assign({ foco, baloes:[x==null ? balaoM(t,bt,ao) : balaoP(x,t,bt,ao)], toca:ao, limpo:x==null }, mais)); }
const opcoes = (os,c)=>'<div class="pal-ops '+(c||"pal-duo")+'">'+os.map((o,i)=>'<button type="button" class="pal-o" data-k="'+i+'">'+o+'</button>').join("")+'</div>';
const liga = (f,fn)=>f.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>fn(+b.dataset.k));
const fecha = ()=>{ DES = null; CENA_G = []; palcoFecha(); };
/* fim de missão: uma fala que deixa uma pergunta, e o carimbo */
const gancho = (t,bt,n)=>fala(perto(230), t, bt, ()=>{ fecha(); jogo.stamp(n, ()=>voltaDaEstrada() || jogo.sceneDone()); });
/* quem vem pela estrada de Cajamar joga só os fornos e segue viagem. S.desvio guarda para onde voltar e a missão que estava aberta.
   A abertura de Pirapora continua esperando: nada do que falta é pulado */
const noDesvio = ()=>!!(jogo.S.desvio && !jogo.S.desvio.fim);
function DESVIA(volta){
  jogo.S.desvio = { volta, foco:jogo.S.foco||null, fim:false }; jogo.S.foco = "fornos"; jogo.save(); jogo.beginPlace("fornos", 760); jogo.setGoal();
  const vai = ()=>{ fecha(); jogo.setGoal(); }, oi = ()=>fala(perto(230), "Oi, {n}! Eu sou o Pirá, de Pirapora. Estes são os fornos de cal. Me ajude a descobrir como pedra vira cal!".replace("{n}",jogo.S.apelido||""), "Vamos", ()=>{ if(!jogo.S.pre.length && ORDEM.every(q=>!passoDe(q))) jogo.palpites(vai); else vai(); });
  setTimeout(oi, 500);
}
function voltaDaEstrada(){
  if(!noDesvio() || L.place!=="fornos") return false; jogo.S.steps.fornos = PASSOS_F.length; jogo.save();
  fala(perto(230), "Missão dos fornos concluída! A estrada continua, e eu te espero no Portal.", "Voltar para a estrada", ()=>{ const d = jogo.S.desvio; d.fim = true; jogo.S.foco = d.foco; jogo.save(); fecha(); location.href = jogo.endereco(d.volta); }); return true;
}
const verV = ()=>{ const m = ctx.getTransform(); return [-m.e/m.a-20,(ctx.canvas.width-m.e)/m.a+20]; };
/* desenhos em SVG usados dentro da cena */
const IMGS = {}; const imgSVG = (k,f,w,h)=>IMGS[k] || (IMGS[k] = Object.assign(new Image(), { src:"data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w*3+'" height="'+h*3+'" viewBox="0 0 '+w+' '+h+'">'+f()+'</svg>') }));
const poeImg = (q,x,y,w,h)=>{ if(q.tagName!=="IMG" || (q.complete && q.naturalWidth)) ctx.drawImage(q,x,y,w,h); };
function moldura(x, y, w, h){ rect(x-12,y-12,w+24,h+24,M["madeira-escura"]); rect(x-7,y-7,w+14,h+14,M.creme); }
/* pôr em ordem: os objetos ficam no chão, e o aluno toca no que veio primeiro */
function emOrdem(o){
  const N = o.itens.length; let ord; do ord = jogo.shuffled(N); while(ord.every((k,i)=>k===i)); const x0 = L.x+92, P = o.passo||146, xs = ord.map((_,i)=>x0+i*P), foco = { x0:L.x-128, x1:x0+(N-1)*P+68, alto:o.alto||330, pe:96 }; let n = 0;
  DES = now=>{ if(o.fundo) o.fundo(now, n, x0+(N-1)*P/2); ord.forEach((k,i)=>{ el(xs[i],58,50,9,o.fundo?tom(SEP.tr,1.1):"rgba(74,63,60,.28)"); ctx.save(); ctx.translate(xs[i],56-(k<n?6:0)); o.itens[k].d(ctx); ctx.restore(); if(k<n){ circB(xs[i]+44,-30,17,M.mata); txt(String(k+1),xs[i]+44,-29,19,M.branco,"center",800); } }); };
  const tela = t=>palcoNovo({ foco, limpo:true, semFoco:!!t, evita:()=>[[x0-70,-50,x0+(N-1)*P+70,110]], baloes:[balaoM(t||o.q)], alvos:ord.map((k,i)=>({ id:"i"+k, x:xs[i], y:28, w:118, h:120, cls:"quieto", feito:k<n, lb:k<n?(o.itens[k].ano||o.itens[k].n):o.itens[k].n, rot:o.itens[k].rot||o.itens[k].n, ao:()=>{
    if(k!==n){ SFX.erro(); return tela(o.itens[k].er); } SFX.item(); n++; if(n<N) return tela(o.itens[k].ok); fala(foco, o.itens[k].ok, o.bt||"Pronto", ()=>{ fecha(); o.fim(); }); } })) });
  tela();
}
const circB = (x,y,r,c)=>{ ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill(); };
const PF = (c,cor,d)=>{ c.fillStyle = cor; c.fill(new Path2D(d)); }, PT = (c,cor,w,d)=>{ c.strokeStyle = cor; c.lineWidth = w; c.lineCap = c.lineJoin = "round"; c.stroke(new Path2D(d)); };
const pedra1 = (c,x,y,k,cor)=>{ c.save(); c.translate(x,y); c.scale(k,k); PF(c,cor,"M-15 0 L-13 -11 L-3 -18 L9 -15 L16 -5 L13 0Z"); PF(c,tom(cor,1.12),"M-13 -11 L-3 -18 L9 -15 L1 -9Z"); PF(c,tom(cor,.8),"M1 -9 L9 -15 L16 -5 L13 0 H3Z"); c.restore(); };
const chapeu1 = (c,x,y,k,cor)=>{ c.save(); c.translate(x,y); c.scale(k,k); PF(c,cor,"M-22 0 Q0 9 22 0 Q14 -5 12 -5 Q12 -20 0 -20 Q-12 -20 -12 -5 Q-14 -5 -22 0Z"); PF(c,tom(cor,.6),"M-12.500 -6 Q0 0 12.500 -6 L12 -10 Q0 -4 -12 -10Z"); c.restore(); };
/* três cestos no chão: o papel vai para a que combina. Arrastar ou tocar no cesto */
function separar(o){
  const xs = [L.x+130,L.x+320,L.x+510], foco = { x0:L.x-80, x1:L.x+600, alto:330, pe:86 }, casa0 = [xs[1],-190], dentro = [[],[],[]]; let i = 0, p = casa0.slice();
  DES = ()=>{ xs.forEach((x,c)=>{ const k = ["palha","fachada-rosa","cinza-claro"][c]; el(x,60,84,10,"rgba(74,63,60,.28)"); dentro[c].forEach((_,j)=>{ ctx.save(); ctx.translate(x-26+j*24,-20); ctx.rotate(-.1+j*.13); rect(-20,-26,42,52,M.branco); rect(-13,-17,28,3,M.chumbo); rect(-13,-9,20,3,M.chumbo); ctx.restore(); }); pg(M[k],x-78,-8,x+78,-8,x+66,58,x-66,58); pg(sombra(k),x+40,-8,x+78,-8,x+66,58,x+34,58); rect(x-82,-14,164,9,escuro(k)); });
    if(i<o.frases.length){ ctx.save(); ctx.translate(p[0],p[1]); ctx.rotate(-.04); rect(-54,-36,112,78,"rgba(74,63,60,.28)"); rect(-58,-40,112,78,M.branco); for(const [j,w] of [[0,84],[1,92],[2,70],[3,52]]) rect(-46,-26+j*14,w,5,M.chumbo); ctx.restore(); } };
  const poe = c=>{ const [,certo,diz] = o.frases[i]; if(c!==certo){ SFX.erro(); p = casa0.slice(); return tela(["Tem papel da época sobre isso?","Isso é só o que se conta?","Será que não se sabe mesmo?"][c]); }
    const de = p.slice(); SFX.act(); anima(300, t=>{ p = [de[0]+(xs[c]-de[0])*suave(t),de[1]+(10-de[1])*suave(t)]; }, ()=>{ dentro[c].push(i); i++; p = casa0.slice(); if(i<o.frases.length) return tela(diz); fala(foco, diz, "Pronto", ()=>{ fecha(); o.fim(); }); }); };
  const pertoDe = x=>xs.reduce((b,q,k)=>Math.abs(q-x)<Math.abs(xs[b]-x)?k:b,0);
  const tela = t=>palcoNovo({ foco, semFoco:!!t, evita:()=>[[xs[0]-90,-30,xs[2]+90,90],[xs[1]-70,-240,xs[1]+70,-140]], baloes:t?[balaoM(t)]:[], faixa:'<p class="pal-n">Papel '+(i+1)+' de '+o.frases.length+'</p><p class="pal-t">'+o.frases[i][0]+'</p>', sr:(t?t+" ":"")+o.frases[i][0]+" Em que cesto vai?",
    alvos:xs.map((x,c)=>({ id:"cx"+c, x, y:26, w:166, h:92, cls:"quieto", lb:o.caixas[c], rot:"Pôr no cesto: "+o.caixas[c], ao:()=>poe(c) })).concat([{ id:"papel", x:()=>p[0], y:()=>p[1], w:130, h:90, rot:"Papel. Arraste até um cesto ou toque no cesto", ao:()=>tela("Arraste o papel ou toque num cesto."), arrasta:{ move:(x,y)=>{ p = [x,y]; }, solta:(x,y)=>{ if(y>-90) poe(pertoDe(x)); else p = casa0.slice(); } } }]) });
  tela(o.t);
}

/* --- abertura: os três lugares, na própria paisagem --- */
function olharACidade(){
  const vistos = new Set(), foco = { x0:995, x1:1790, alto:440 }, Z = [[1072,-296,124,160],[1252,-276,196,176],[1681,-150,190,180]];
  const tela = t=>palcoNovo({ foco, limpo:true, semFoco:!!t, evita:()=>[[1000,-380,1360,-190],[1586,-240,1780,-60]], baloes:[balaoM(t||"Olhe a cidade do outro lado do rio! Toque em três lugares.")], alvos:LUGARES.map((o,k)=>({ id:"v"+k, x:Z[k][0], y:Z[k][1], w:Z[k][2], h:Z[k][3], cls:"vz", feito:vistos.has(k), lb:vistos.has(k)?o.n:"", rot:vistos.has(k)?o.n+", já visto":o.lb, ao:()=>{
    vistos.add(k); SFX.item(); if(vistos.size<3) return tela(o.n+". "+o.d); fala(foco, o.n+". "+o.d+" Vamos atravessar?", "Vamos", ()=>{ fecha(); jogo.advance(); }); } })) });
  tela();
}
/* --- base: quem cuida da memória entrega a caixa; os palpites vêm logo depois --- */
function escolheCaixa(){
  const cs = naMesa().filter(falta1), foco = { x0:Math.min(905,L.x)-190, x1:Math.max(905,L.x)+190, alto:320 }; if(cs.length<2) return abrirCaixa(cs[0]||"cabe", foco);
  palcoNovo({ foco, baloes:[balaoP(905,"Tenho "+["duas","três","quatro"][cs.length-2]+" caixas. Qual você quer abrir primeiro?")], faixa:opcoes(cs.map(m=>"A caixa "+daCaixa(m))), pronto:f=>liga(f,i=>abrirCaixa(cs[i], foco)) });
}
function abrirCaixa(m, foco){ const c = CAIXAS[m]; fala(foco, c.diz+" "+c.pergunta, "Vamos", ()=>{ palcoFecha(); const vai = ()=>comeca(m); if(!jogo.S.pre.length && ORDEM.every(q=>!passoDe(q))) jogo.palpites(vai); else vai(); }, 905); }

/* --- Quem achou?: a cena no cavalete, quatro pessoas que contam, os cestos --- */
function veACena(){
  const x = L.x+70, y = -352, K = 1.5, foco = { x0:L.x-90, x1:x+500, alto:384 }, q = imgSVG("achado", cenaAchadoG, 320, 200); let segunda = false, viu = null;
  DES = ()=>{ for(const a of [60,420]) rect(x+a,y+296,10,86,M["madeira-escura"]); moldura(x,y,480,300); poeImg(q,x,y,480,300); if(viu!=null){ const z = NA_CENA[viu][1]; ctx.strokeStyle = M.ouro; ctx.lineWidth = 6; ctx.strokeRect(x+z[0]*K,y+z[1]*K,z[2]*K,z[3]*K); } };
  const alvos = fn=>NA_CENA.map(([lb,z],k)=>({ id:"p"+k, x:x+(z[0]+z[2]/2)*K, y:y+(z[1]+z[3]/2)*K, w:z[2]*K-18, h:z[3]*K, cls:"vz", rot:lb, ao:()=>{ viu = k; fn(k); } }));
  const tela = t=>palcoNovo({ foco, evita:()=>[[x,y,x+480,y+300]], semFoco:segunda, faixa:'<p class="pal-t">'+t+'</p><p class="pal-n">Cena inventada pelo jogo. Não há desenho daquele dia.</p>', alvos:alvos(k=>{
    if(!segunda){ SFX.item(); segunda = true; return tela((k<2 ? "Quem fica na frente aparece maior." : "Nem todo mundo repara nessa pessoa.")+" E quem quase não aparece?"); }
    if(k<2){ SFX.erro(); return tela("Esta pessoa está na frente e aparece grande. Procure mais longe."); }
    SFX.item(); fala(foco, "Isso! Um relato diz que pessoas escravizadas estavam lá. Será que todos contam isso?", "Vou perguntar", ()=>{ fecha(); jogo.advance(); }, null, { evita:()=>[[x,y,x+480,y+300]] }); }) });
  tela("A tradição conta que a imagem do Bom Jesus apareceu no rio. Quem você viu primeiro?");
}
/* quatro pessoas de hoje, inventadas. O que cada uma conta está nas fontes */
const CONTAM = [
  { x:470, t:"Li no IBGE: José de Almeida Naves achou a imagem, com pessoas escravizadas.", n:"Quem lê", get a(){ return gente(2,"roupa-azul","carvao","curto",{ acc:"oculos" }); } },
  { x:660, t:"Um projeto de lei do Estado diz outra coisa: foram pescadores.", n:"Quem estuda", get a(){ return gente(6,"fachada-amarela","carvao","coque"); } },
  { x:880, t:"Lá em casa contam que foram tropeiros. Eles levavam cargas com animais.", n:"Quem ouviu em casa", get a(){ return gente(4,"mata","cinza-claro","curto",{ acc:"chapeu", hat:M.palha }); } },
  { x:1290, t:"Eu sempre ouvi que foram mineradores, à procura de ouro.", n:"Quem mora perto", get a(){ return gente(5,"roupa-roxa","cinza","crespo"); } } ];
const ouviu = ()=>jogo.S.rel || [], faltaOuvir = ()=>CONTAM.map((_,i)=>i).filter(i=>!ouviu().includes(i)), maisPerto = ()=>faltaOuvir().reduce((b,i)=>b<0 || Math.abs(CONTAM[i].x-L.x)<Math.abs(CONTAM[b].x-L.x) ? i : b,-1);
function relatos(){
  const i = maisPerto(), c = CONTAM[i]; if(!c) return oQueDescobriu();
  aoLado(c.x, ()=>fala({ x0:Math.min(c.x,L.x)-190, x1:Math.max(c.x,L.x)+190, alto:320 }, c.t, ouviu().length ? "Ouvi" : "Quem achou, então?", ()=>{ jogo.S.rel = ouviu().concat(i); jogo.save(); SFX.item(); if(!faltaOuvir().length) return oQueDescobriu(); palcoFecha(); jogo.setGoal(); }, c.x));
}
function oQueDescobriu(){
  const O = [["Os relatos não combinam",""],["Todos contam igual","Um falou de pescadores. Outro, de tropeiros."],["Um documento já provou","Ainda não achamos um documento daquele dia que diga quem foi."]];
  const tela = t=>palcoNovo({ foco:perto(230), semFoco:!!t, baloes:[balaoM(t||"Quatro pessoas, quatro respostas. O que você descobriu?")], faixa:opcoes(O.map(o=>o[0]),"pal-tri"), pronto:f=>liga(f,i=>{ if(i){ SFX.erro(); return tela(O[i][1]); } SFX.item(); fecha(); jogo.unlockCard("achado1825", ()=>{ jogo.advance(); jogo.tipShow("caderno"); }); }) });
  tela();
}
function oQueSeSabe(){
  separar({ t:"Como a gente sabe? Ponha cada papel no cesto que combina.", caixas:["Documento","Tradição","Não se sabe"], frases:[
    ["Em 1725, a Igreja autorizou uma capela em Pirapora.",0,"Um livro de 1925 copiou os registros da igreja."],
    ["A imagem foi achada no rio, apoiada numa pedra.",1,"A cidade conta assim há muito tempo."],
    ["Em 1825, o vigário de Parnaíba escreveu sobre o achado.",0,"É documento, mas veio cerca de cem anos depois."],
    ["O nome de todas as pessoas que estavam lá.",2,"Ainda não achamos esses nomes."] ], fim:()=>jogo.unlockCard("licenca1725", olharDaPraca) });
}
const CRIANCA = { get a(){ return gente(5,"roupa-turquesa","carvao","crespo",{ kid:true }); } };
function papelNaCena(x, y, q, a, b){ ctx.save(); ctx.translate(x,y-20*suave(q)); ctx.globalAlpha = q; rect(-84,-118,176,150,"rgba(74,63,60,.28)"); rect(-90,-124,176,150,M.creme); txt(a,0,-92,30,M.grafite,"center",800); [[-62,130],[-44,112],[-26,130],[-8,84]].forEach(([yy,w])=>rect(-68,yy,w,5,sombra("creme"))); txt(b,0,12,15,M.grafite,"center",700); ctx.restore(); }
function olharDaPraca(){
  const x = L.x; olhares({ id:"achou", foco:{ x0:x-300, x1:x+300, alto:360 }, olhares:{
    historia:{ t:"Em 1725, José de Almeida Naves pediu licença para uma capela aqui. Ele também deu a terra.", desenha:(n,k)=>papelNaCena(x+190,-60,k,"1725","licença") },
    cultura:{ t:"Pescador, tropeiro, minerador: a cidade conta de vários jeitos. Quem conta de novo mantém a história viva.", gente:[{ x:x+130, a:CONTAM[2].a },{ x:x+200, a:CONTAM[3].a },{ x:x+255, a:CRIANCA.a }] },
    turismo:{ t:"Tem gente rezando na praça. A visita faz silêncio e pergunta antes de tirar foto.", gente:[{ x:x-210, a:CONTAM[1].a },{ x:x+150, a:gente(3,"roupa-laranja","castanho","longo") },{ x:x+215, a:gente(1,"roupa-azul","ruivo","curto") }] } } },
    ()=>jogo.unlockCard("encontro", ()=>gancho("Cada um conta de um jeito. E quem ficou de fora da história? Pergunte sempre.", "Boa pergunta", N_PRACA)));
}
/* extra da beira do rio: o passeio de barco de 1961, em sépia. O estudo dá o número; por onde os barcos passavam, não */
const BARCOS = 17, LUG_B = Array.from({ length:BARCOS-1 }, (_,k)=>{ const i = (k*5)%16, q = i%8; return i<8 ? [q*92-322+(q%3)*8, -188-(q%2)*7, .5, k] : [(q<4?q-5:q-2)*84+(q%2)*10, -86-(q%2)*12, .56, k]; });
function barco(x, y, k, i, meu){ const c = ["fachada-rosa","palha","fachada-menta","fachada-amarela"][i%4]; ctx.save(); ctx.translate(x,y+(jogo.reduced?0:Math.sin(performance.now()/520+i)*2)); ctx.scale(k,k);
  [[-26,1],[2,4],[28,2]].slice(0,meu?3:2+i%2).forEach(([q,p])=>{ rect(q-8,-26,16,22,M[["roupa-azul","roupa-laranja","mata"][(p+i)%3]]); el(q,-34,8,9,M["pele-"+p]); el(q,-41,12,4,M.palha); }); for(const q of [-46,44]) rect(q,-62,4,58,M["madeira-escura"]); pg(M[c],-60,-60,60,-60,50,-72,-50,-72); pg(M.madeira,-72,-8,72,-8,54,18,-54,18); rect(-72,-8,144,6,M.creme); rect(-60,20,120,3,luz("ceu")); ctx.restore(); }
function deBarco(){
  const x = L.x, foco = { x0:x-330, x1:x+330, alto:330 }; let p = 0, s = 0; const conta = ()=>Math.min(BARCOS, 1+Math.floor(p*(BARCOS-1)+.001)), meuX = ()=>x-250+p*500;
  const passeio = ()=>{ CENA_G = []; const t0 = performance.now(); DES = now=>{ s = jogo.reduced ? 1 : Math.min(1,(now-t0)/700); ctx.save(); ctx.globalAlpha = s; const n = conta()-1; LUG_B.slice(0,n).sort((a,b)=>a[1]-b[1]).forEach(b=>barco(x+b[0],b[1],b[2],b[3])); barco(meuX(),-132,.86,5,true); txt("1961",x,-250,40,M.branco,"center",800); ctx.restore(); jogo.sepia(s); }; tela(); };
  const rema = q=>{ p = Math.max(0,Math.min(1,q)); const n = palN(); if(n) n.textContent = conta()+" de "+BARCOS; if(p>=1) setTimeout(volta, jogo.reduced?50:700); }, palN = ()=>document.getElementById("bcN");
  const tela = ()=>palcoNovo({ foco, limpo:true, faixa:'<p class="pal-t">Leve o barco pelo rio. Quantos barcos de passeio você vê? <b id="bcN" aria-live="polite">'+conta()+' de '+BARCOS+'</b></p><p class="pal-n">Não sabemos por onde eles passavam. O desenho é do jogo.</p><div class="pal-ops"><button type="button" class="pal-o vai" id="bcR">Remar</button></div>',
    alvos:[{ id:"bc", x:meuX, y:-148, w:140, h:96, cls:"vz", rot:"Barco. Arraste para a direita ou toque para remar", ao:()=>{ SFX.item(); rema(p+.2); }, arrasta:{ move:q=>{ const v = (q-x+250)/500; if(p<1 && v>p) rema(Math.min(v,p+.12)); }, solta:()=>{} } }], pronto:f=>{ f.querySelector("#bcR").onclick = ()=>{ if(p<1){ SFX.item(); rema(p+.2); } }; } });
  let foi = false; const volta = ()=>{ if(foi) return; foi = true; fecha(); jogo.S.barco1961 = true; jogo.save(); const pode = rioAbre() && falta1("rio");
    fala(foco, "Eram 17 barcos! E hoje, o que o rio precisa para isso acontecer de novo?", pode ? "Descobrir" : falta1("rio") ? "Vou guardar a pergunta" : "Eu já sei: cuidado", ()=>{ fecha(); if(pode){ comeca("rio"); jogo.beginPlace("morro", 200); } jogo.setGoal(); }); };
  fala(foco, "De barco até aqui? Hoje não dá: a barragem fecha o rio. Mas, em 1961, havia barcos de passeio em Pirapora.", "Quero ver", passeio);
}
/* extra do largo: as três vistas do Santuário, desenhadas a partir de fotos datadas */
function asCores(){
  const V = [0,1,2].map(k=>{ const cv = document.createElement("canvas"), antes = g; cv.width = 216; cv.height = 240; g = cv.getContext("2d"); g.fillStyle = M.ceu; g.fillRect(0,0,216,240); g.fillStyle = M["piso-barro"]; g.fillRect(0,222,216,18); g.setTransform(.92,0,0,.92,14,224); santuarioEm(0,0,k); g = antes; return cv; }), d = k=>c=>{ c.fillStyle = M.branco; c.fillRect(-58,-118,116,122); c.drawImage(V[k],-53,-113,106,112); };
  emOrdem({ q:"O Santuário já teve outra cor. Qual destas vistas é a mais antiga?", itens:[{ n:"Rosa", ano:"2005", d:d(0), ok:"Em 2005 ele era rosa. E depois?", er:"" },{ n:"Em obra", ano:"2009", d:d(1), ok:"Em 2009, a obra. E por último?", er:"A obra troca uma cor por outra. Qual veio antes dela?" },{ n:"Amarelo", ano:"2011", d:d(2), ok:"Em seis anos a cor mudou. Cor é pista, mas não prova a idade de um prédio.", er:"Esta é a mais nova das três." }], fim:()=>{ jogo.findSecret("cores"); jogo.setGoal(); } });
}

/* --- Cabe todo mundo?: quem chegou, o largo com quatro espaços e a porta do Mosteiro --- */
const VIERAM = [
  { n:"Minério", ano:"1820", rot:"Pedras de minério de ferro", d:c=>{ pedra1(c,-16,0,1.7,M.rocha); pedra1(c,22,2,1.2,M["madeira-escura"]); pedra1(c,6,-18,1,M.rocha); }, ok:"1820: José Bonifácio passou pela capela e achou minério de ferro. E depois?", er:"Alguém veio antes." },
  { n:"Colégio", ano:"1897", rot:"Um livro de escola", d:c=>{ PF(c,M["fachada-rosa"],"M-38 0 L-28 -26 H34 L42 0Z"); PF(c,M.creme,"M-38 0 H42 V8 H-38Z"); PF(c,sombra("fachada-rosa"),"M-34 -10 L-28 -26 H-18 L-26 0 H-38Z"); PT(c,M.creme,4,"M-6 -18 H24 M-8 -10 H16"); }, ok:"1897: cônegos vieram da Bélgica e abriram um colégio. E depois?", er:"Alguém veio antes." },
  { n:"Romaria", ano:"1914", rot:"Um cajado e um chapéu", d:c=>{ PT(c,M.madeira,6,"M-24 2 L20 -86"); chapeu1(c,10,-8,1.5,M.palha); }, ok:"1914: começou a romaria de Jundiaí. E por último?", er:"Alguém veio antes." },
  { n:"Multidão", ano:"1925", rot:"Muitos chapéus", d:c=>{ [[-34,-40,.9],[0,-46,.9],[34,-40,.9],[-20,-20,1.1],[20,-20,1.1],[-38,2,1.2],[2,4,1.3],[42,2,1.2]].forEach(([x,y,k],i)=>chapeu1(c,x,y,k,[M.palha,M.trilha,M.areia][i%3])); }, ok:"1925: dezenas de milhares de romeiros por ano. Faz mais de duzentos anos que chega gente aqui!", er:"Esta é a data mais nova." } ];
function quemChegou(){ aoLado(ACOLHE_X, ()=>fala({ x0:L.x-200, x1:L.x+260, alto:320 }, "Oi! Eu recebo quem chega ao Portal. Muita gente já deixou coisas por este caminho.", "Posso ver?", ()=>{ palcoFecha(); L.x = Math.max(L.x,ACOLHE_X+66); emOrdem({ q:"Quem chegou primeiro?", itens:VIERAM, bt:"E hoje?", fim:()=>jogo.unlockCard("bonifacio1820", ()=>{ jogo.advance(); jogo.tipShow("caderno"); }) }); }, ACOLHE_X)); }
/* seis pedidos e quatro espaços */
const PEDIDOS = [["Água","água"],["Sombra","sombra"],["Guia","guia"],["Pasto","pasto"],["Rampa","rampa"],["Descanso","descanso"]], PEDE = [[0,5],[3,0],[4,5],[2,1]], LUGAR_X = [1010,1190,1370,1550];
const GUIA_L = gente(3,"mata","carvao","curto",{ acc:"chapeu", hat:M.areia });
const P_DES = [
  c=>{ c.fillStyle = M.cal; c.fillRect(-34,-54,68,54); c.fillStyle = sombra("cal"); c.fillRect(14,-54,20,54); c.fillStyle = M.rio; c.fillRect(-40,-62,80,10); PT(c,M.cinza,6,"M-16 -62 V-86 H4 V-76"); PT(c,M.rio,5,"M4 -72 V-62"); },
  c=>{ PT(c,M["madeira-escura"],6,"M-56 0 V-104 M56 0 V-104"); PF(c,M["fachada-amarela"],"M-72 -98 L0 -150 L72 -98Z"); PF(c,sombra("fachada-amarela"),"M0 -150 L72 -98 H26Z"); },
  c=>{ PT(c,M["madeira-escura"],5,"M34 2 V-118"); PF(c,M.ouro,"M36 -118 H76 L64 -103 L76 -88 H36Z"); jogo.drawPerson(-6,-2,GUIA_L,1.9,0,c); },
  c=>{ PF(c,M["folha-viva"],"M-70 0 Q-60 -26 -48 -4 Q-40 -34 -26 -4 Q-16 -30 -4 -4 Q8 -36 20 -4 Q32 -28 42 -4 Q56 -30 70 0Z"); PT(c,M.madeira,6,"M-70 2 V-58 M0 2 V-58 M70 2 V-58"); PT(c,M.madeira,5,"M-70 -48 H70 M-70 -28 H70"); },
  c=>{ PF(c,M["cinza-claro"],"M-72 2 L44 -40 H72 V2Z"); PF(c,M.cal,"M-72 2 L44 -40 H72 L72 -34 H46 L-56 2Z"); PT(c,M["esquadria-verde"],5,"M-50 -8 V-40 L46 -76 H70 V-40 M0 -26 V-58"); },
  c=>{ c.fillStyle = M.madeira; c.fillRect(-62,-34,124,10); c.fillRect(-62,-66,124,8); c.fillRect(-62,-52,124,8); c.fillStyle = M["madeira-escura"]; for(const x of [-52,44]) c.fillRect(x,-66,8,66); } ];
let LARGO = null;
const largoDe = ()=>LARGO ? LARGO.p : noCabe()>=2 && Array.isArray(jogo.S.largo) ? jogo.S.largo : null;
function desenhaLargo(){
  const p = largoDe(); if(LARGO && !LARGO.abriu) LUGAR_X.forEach((x,i)=>{ if(p[i]==null){ ctx.save(); ctx.setLineDash([12,9]); ctx.strokeStyle = M["mata-funda"]||TINTA; ctx.lineWidth = 4; ctx.strokeRect(x-74,-104,148,108); ctx.restore(); txt(String(i+1),x,-50,32,M.mata,"center",800); } });
  if(p) p.forEach((k,i)=>{ if(P_DES[k]){ ctx.save(); ctx.translate(LUGAR_X[i],2); P_DES[k](ctx); ctx.restore(); } });
  if(LARGO ? LARGO.abriu : noCabe()>=2) chegaram();
}
const comoFicou = (i,p)=>{ const f = PEDE[i].filter(k=>!p.includes(k)), n = f.map(k=>PEDIDOS[k][1]).join(" e "); return { f:f.length, t:!f.length ? GRUPOS[i].ok : f.includes(4) ? "Sem rampa, minha avó ficou do lado de fora."+(f.length>1 ? " E não achou onde descansar." : "") : "Faltou "+n+". "+(f.length>1 ? "Não deu para ficar." : "Deu, mas ficou apertado.") }; };
const GX = [1030,1275,1480,1675];
function receber(){ ate(930, arrumaLargo); }
function arrumaLargo(){
  LARGO = { p:[null,null,null,null], abriu:false }; const foco = { x0:900, x1:1740, alto:330 }, n = ()=>LARGO.p.filter(k=>k!=null).length;
  const arruma = t=>{ LARGO.abriu = false; palcoNovo({ foco, limpo:true, semFoco:!!t, evita:()=>[[930,-110,1630,10]], baloes:[t===undefined ? balaoM("Quatro grupos vêm aí: a pé, a cavalo, com a avó e com a escola. São seis pedidos e só quatro espaços!") : null], faixa:'<p class="pal-t">'+(n()<4 ? "O que vai no largo? "+n()+" de 4" : "Largo cheio. Abrimos assim?")+'</p><div class="pal-ops pal-tri">'+PEDIDOS.map((q,k)=>'<button type="button" class="pal-o'+(LARGO.p.includes(k)?' on':'')+'" data-k="'+k+'" aria-pressed="'+LARGO.p.includes(k)+'">'+q[0]+'</button>').join("")+'</div>'+(n()===4?'<div class="pal-ops"><button type="button" class="pal-o vai" id="lgA">Abrir o largo</button></div>':''),
    alvos:LUGAR_X.map((x,i)=>LARGO.p[i]==null ? null : ({ id:"e"+i, x, y:-54, w:146, h:112, cls:"quieto", rot:"Tirar "+PEDIDOS[LARGO.p[i]][1]+" do espaço "+(i+1), ao:()=>{ LARGO.p[i] = null; SFX.vira(); arruma("x"); } })),
    pronto:f=>{ liga(f,k=>{ const j = LARGO.p.indexOf(k), v = LARGO.p.indexOf(null); if(j>=0){ LARGO.p[j] = null; SFX.vira(); } else if(v<0) SFX.erro(); else { LARGO.p[v] = k; SFX.item(); } arruma("x"); const b = document.querySelector('#palF [data-k="'+k+'"]'); if(b) b.focus({ preventScroll:true }); }); const a = f.querySelector("#lgA"); if(a) a.onclick = ()=>{ SFX.sino(); abre(); }; } }); };
  const abre = q=>{ LARGO.abriu = true; const R = GX.map((_,i)=>comoFicou(i,LARGO.p)), mal = R.filter(r=>r.f).length;
    DES = ()=>GX.forEach((x,i)=>{ const f = R[i].f; circB(x,-142,19,f?M.ouro:M.mata); if(f) rect(x-9,-145,18,5,M.grafite); else { ctx.strokeStyle = M.branco; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x-9,-142); ctx.lineTo(x-2,-135); ctx.lineTo(x+10,-150); ctx.stroke(); } });
    palcoNovo({ foco, limpo:true, semFoco:q!=null, evita:()=>[[960,-165,1740,40]], baloes:[q==null ? null : Object.assign(balaoP(GX[q],R[q].t),{ y:-165 })], faixa:'<p class="pal-t">'+(mal ? (4-mal)+' de 4 grupos ficaram bem. Toque em cada grupo para ouvir.' : 'Todos ficaram bem.')+'</p>'+'<div class="pal-ops pal-duo"><button type="button" class="pal-o" id="lgR">Arrumar de novo</button><button type="button" class="pal-o vai" id="lgF">Fica assim</button></div>',
      alvos:GX.map((x,i)=>({ id:"g"+i, x, y:-46, w:i?150:170, h:150, cls:"quieto", rot:"Ouvir: "+GRUPOS[i].t, ao:()=>{ SFX.talk(); abre(i); } })),
      pronto:f=>{ f.querySelector("#lgR").onclick = ()=>{ DES = null; SFX.vira(); arruma("x"); }; f.querySelector("#lgF").onclick = ()=>{ jogo.S.largo = LARGO.p.slice(); jogo.save(); SFX.item(); DES = null; fala({ x0:L.x-200, x1:L.x+260, alto:320 }, "Não cabe tudo de uma vez. Quem recebe escolhe, e avisa quem vem.", "Entendi", ()=>{ fecha(); jogo.unlockCard("romaria1914", ()=>{ LARGO = null; jogo.advance(); }); }); }; } }); };
  arruma();
}
/* no alto: qual destas coisas é de quem ficou? Depois, a porta abre */
function quemFicou(){ ate(1330, deQuemFicou); }
function deQuemFicou(){
  const IT = [VIERAM[0],VIERAM[2],VIERAM[1]], ER = ["José Bonifácio estava em viagem e seguiu caminho.","Quem faz romaria visita e volta para casa."], xs = [L.x+100,L.x+230,L.x+360], foco = { x0:TORRE[0]-90, x1:L.x+425, alto:330, pe:70 }, Y = -ALTO; let abre = 0;
  DES = ()=>{ if(!abre) IT.forEach((q,i)=>{ el(xs[i],Y+34,48,8,"rgba(74,63,60,.28)"); ctx.save(); ctx.translate(xs[i],Y+32); q.d(ctx); ctx.restore(); }); if(abre) salaDoColegio(abre); };
  const porta = ()=>palcoNovo({ foco, limpo:true, baloes:[balaoM("Isso! Quem funda uma escola fica para cuidar dela. Bata na porta.")], evita:()=>[[TORRE[0]-80,Y-140,TORRE[0]+80,Y+10]], alvos:[{ id:"porta", x:TORRE[0], y:Y-52, w:110, h:120, rot:"Bater na porta do Mosteiro", ao:()=>{ SFX.act(); abre = .01; palcoNovo({ foco }); anima(800, t=>{ abre = Math.max(.01,suave(t)); }, ()=>fala(foco, "Em 1897, cônegos da Bélgica abriram aqui um colégio. Depois, a casa foi seminário.", "E hoje?", ()=>{ fecha(); jogo.unlockCard("mosteiro1897", olharDoMosteiro); }, null, { evita:()=>[[TORRE[0]-90,Y-150,TORRE[0]+90,Y]] })); } }] });
  const tela = t=>palcoNovo({ foco, limpo:true, semFoco:!!t, evita:()=>[[xs[0]-66,Y-60,xs[2]+66,Y+60]], baloes:[balaoM(t||"Que subida! Quase todo mundo vem e volta. Mas uma destas coisas é de quem ficou.")], alvos:IT.map((q,i)=>({ id:"f"+i, x:xs[i], y:Y+4, w:116, h:116, cls:"quieto", lb:q.n, rot:q.rot, ao:()=>{ if(i<2){ SFX.erro(); return tela(ER[i]); } SFX.item(); porta(); } })) });
  tela();
}
function salaDoColegio(q){ const x = TORRE[0], y = -ALTO; ctx.save(); ctx.beginPath(); ctx.rect(x-27*q,y-100,54*q,100); ctx.clip(); F(SEP.ceu,"M"+(x-27)+" "+y+" V"+(y-72)+" A27 27 0 0 1 "+(x+27)+" "+(y-72)+" V"+y+"Z"); rect(x-27,y-16,54,16,SEP.chao); rect(x-20,y-66,40,24,SEP.tr); for(const [a,b] of [[-20,-26],[4,-26],[-16,-12],[6,-12]]){ rect(x+a,y+b,16,4,SEP.esc); rect(x+a+2,y+b+4,2.5,8,SEP.esc); rect(x+a+11,y+b+4,2.5,8,SEP.esc); } ctx.restore(); }
function lixinho(x, y){ rect(x-20,y-8,12,8,M.branco); pg(M["fachada-rosa"],x+2,y,x+6,y-14,x+18,y-12,x+16,y); el(x+34,y-3,8,3,M.palha); }
function olharDoMosteiro(){
  const x = L.x, b = -ALTO+30; olhares({ id:"cabe", foco:{ x0:x-290, x1:x+290, alto:400 }, olhares:{
    historia:{ t:"Em 1897 nascia aqui o Collegio São Norberto. Ainda não sabemos quem levantou estas paredes.", desenha:()=>salaDoColegio(1) },
    cultura:{ t:"A romaria de Jundiaí começou em 1914. Em 2014, ia gente a pé, a cavalo, de charrete e de bicicleta.", gente:[{ x:x+90, a:gente(5,"roupa-azul","carvao","curto",{ acc:"chapeu", hat:M.palha }) },{ x:x+160, a:gente(3,"roupa-laranja","castanho","coque",{ acc:"chapeu", hat:M.areia }) }], desenha:()=>cavalo(ctx,x-170,b,2,M.madeira,gente(4,"roupa-roxa","carvao","curto",{ acc:"chapeu", hat:M["madeira-escura"] })) },
    turismo:{ t:"Romeiro chega a pé, a cavalo, de charrete e de bicicleta. Cada um precisa de um lugar para parar.", gente:[{ x:x+120, a:ACOLHE },{ x:x+200, a:CRIANCA.a }] } } },
    ()=>gancho("Receber dá trabalho, e quem é bem recebido volta. Mas com o que se erguiam pontes e igrejas?", "Quero saber", N_PORTAL));
}

/* --- Como pedra vira cal?: o forno acende na cena, em sépia --- */
function fornoVivo(now, x, p, branco, po){
  const [a,b] = verV(); sepia(1); rect(a,-1600,b-a,1602,SEP.ceu); F(SEP.serra,"M"+a+" 0 V-190 Q"+(x-420)+" -300 "+(x-60)+" -220 T"+(x+640)+" -250 L"+b+" -230 V0Z"); F(tom(SEP.serra,.8),"M"+a+" 0 V-90 Q"+(x-200)+" -150 "+(x+160)+" -96 T"+b+" -110 V0Z"); rect(a,-6,b-a,8,tom(SEP.chao,.9));
  forno(x+230,-14,96,190,0); forno(x,6,190,330,0);
  F(M.tronco,"M"+(x-58)+" 12 V-62 Q"+x+" -128 "+(x+58)+" -62 V12Z");
  if(p>0){ const f = jogo.reduced ? 0 : Math.sin(now/90)*5, k = .5+.5*p; ctx.save(); ctx.translate(x,10); ctx.scale(k,k); F(M.telha,"M-50 0 Q-54 -40 -34 -54 Q-32 -34 -18 "+(-78+f)+" Q-8 -48 4 "+(-90-f)+" Q12 -50 24 "+(-72+f)+" Q32 -40 42 -56 Q58 -34 50 0Z"); F(M.ouro,"M-30 0 Q-32 -24 -18 -34 Q-12 -22 -2 "+(-46+f)+" Q8 -24 18 -36 Q32 -20 28 0Z"); ctx.restore(); for(let i=0;i<4;i++){ const q = jogo.reduced ? .3+i*.2 : (now/2600+i/4)%1; ctx.globalAlpha = (1-q)*.4*p; el(x+Math.sin(q*6+i)*14,-330-q*170,22+q*36,16+q*22,SEP.tr); ctx.globalAlpha = 1; } }
  if(!po) [[-34,10,1.5],[0,12,1.8],[36,10,1.5],[-16,-8,1.3],[18,-8,1.3]].forEach(([dx,y,k])=>{ pedra1(ctx,x+dx,y,k,M.cinza); if(branco>0){ ctx.globalAlpha = branco; pedra1(ctx,x+dx,y,k,M.branco); ctx.globalAlpha = 1; } });
  else { F(M.branco,"M"+(x-70)+" 16 Q"+(x-24)+" 4 "+x+" -40 Q"+(x+26)+" 4 "+(x+70)+" 16Z"); F(sombra("branco"),"M"+x+" -40 Q"+(x+26)+" 4 "+(x+70)+" 16 H"+(x+18)+"Z"); }
}
const balde = c=>{ PF(c,SEP.esc,"M-26 -44 H26 L20 0 H-20Z"); PF(c,M.rio,"M-26 -44 Q0 -52 26 -44 Q0 -36 -26 -44Z"); PT(c,M.grafite,3,"M-26 -44 Q0 -86 26 -44"); };
const fogo1 = c=>{ PT(c,SEP.esc,10,"M-34 0 L30 -10 M-30 -10 L34 0"); PF(c,M.telha,"M-24 -8 Q-28 -34 -10 -44 Q-8 -30 2 -64 Q14 -36 18 -46 Q32 -26 22 -8Z"); PF(c,M.ouro,"M-12 -8 Q-12 -24 0 -36 Q12 -22 10 -8Z"); };
const TRAB = [
  { n:"Tirar", rot:"Picareta e pedra: tirar a pedra", d:c=>{ pedra1(c,14,2,1.8,M.cinza); PT(c,SEP.esc,7,"M-36 0 L2 -62"); PF(c,M.grafite,"M-26 -72 Q8 -74 34 -44 L28 -40 Q4 -60 -24 -64Z"); }, ok:"A pedra saiu do morro. O nome dela é calcário. E agora?", er:"" },
  { n:"Encher", rot:"Um monte de pedras: encher o forno", d:c=>{ [[-30,2,1.4],[4,4,1.6],[34,2,1.3],[-14,-18,1.3],[18,-18,1.3],[2,-36,1.1]].forEach(q=>pedra1(c,...q,M.cinza)); }, ok:"As pedras estão no forno. E agora?", er:"Encher com o quê? Falta tirar a pedra." },
  { n:"Acender", rot:"Lenha e fogo: acender", d:fogo1, ok:"O fogo pegou! O que falta?", er:"Acender um forno vazio? Falta uma coisa antes." },
  { n:"Molhar", rot:"Um balde de água: molhar", d:balde, ok:"Pedra, forno, fogo e água. Quer acender você?", er:"A água vem quando a pedra já virou cal." } ];
function comecaFornos(){ emOrdem({ q:"Aqui, pedra virava cal, usada em pontes e outras obras. O que se fazia primeiro?", itens:TRAB, alto:350, bt:"Quero", fundo:(now,n,x)=>fornoVivo(now,x,n>2?1:0,0), fim:()=>jogo.unlockCard("calcario", ()=>{ jogo.advance(); jogo.tipShow("caderno"); }) }); }
/* segurar aquece; soltar só para de aquecer, não perde nada. O botão de um toque está sempre ali e faz o mesmo */
function acender(){
  const DUR = 3500, r = jogo.reduced, X = L.x+250, foco = { x0:L.x-90, x1:X+240, alto:360, pe:70 }; let p = 0, segura = false, ult = 0, fim = false, po = false;
  DES = now=>{ fornoVivo(now, X, p>0?Math.max(.25,p):0, p, po); if(fim && !po){ ctx.save(); ctx.translate(X+150,46); balde(ctx); ctx.restore(); } };
  const ev = [["pointerup",()=>solta()],["pointercancel",()=>solta()],["blur",()=>solta()]], larga = ()=>ev.forEach(([n,f])=>removeEventListener(n,f));
  const pronto = ()=>{ if(fim) return; fim = true; segura = false; p = 1; larga(); SFX.item();
    palcoNovo({ foco, evita:()=>[[X-90,-140,X+190,60]], baloes:[balaoM("A pedra clareou: virou cal! Agora molhe, para ela virar pó.")], alvos:[{ id:"balde", x:X+150, y:20, w:100, h:110, rot:"Balde: molhar a cal", ao:()=>{ po = true; SFX.carimbo(); fala(foco, "Virou pó branco, o da caixa! Num forno vizinho, a lenha queimava e a cal saía toda manhã.", "Quem trabalhava aqui?", ()=>{ fecha(); jogo.advance(); }, null, { evita:()=>[[X-90,-140,X+90,60]] }); } }] }); };
  const solta = ()=>{ segura = false; };
  const anda = t=>{ if(!segura || fim || !DES) return; p = Math.min(1,p+(t-ult)/DUR); ult = t; const b = document.getElementById("fgP"); if(b){ b.firstChild.style.width = p*100+"%"; b.setAttribute("aria-valuenow",Math.round(p*100)); } if(p>=1) return pronto(); requestAnimationFrame(anda); };
  const pega = ()=>{ if(segura || fim) return; segura = true; SFX.act(); requestAnimationFrame(t=>{ ult = t; anda(t); }); };
  palcoNovo({ foco, evita:()=>[[X-100,-140,X+100,30]], faixa:'<p class="pal-t">'+(r?"Acenda o forno e veja a pedra clarear.":"Segure o botão até a pedra clarear.")+'</p><div role="progressbar" id="fgP" aria-label="Calor do forno" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" style="height:14px;border-radius:7px;margin:6px 0 10px;overflow:hidden;border:2px solid var(--borda-campo)"><i style="display:block;height:100%;width:0;background:'+M.telha+'"></i></div><div class="pal-ops '+(r?"":"pal-duo")+'">'+(r?"":'<button type="button" class="pal-o vai" id="fgH" style="touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none">Segure para aquecer</button>')+'<button type="button" class="pal-o" id="fgT">'+(r?"Acender o forno":"Acender com um toque")+'</button></div>',
    pronto:f=>{ f.querySelector("#fgT").onclick = ()=>{ if(fim) return; if(r) return pronto(); segura = false; const de = p; anima(900, t=>{ if(!fim) p = Math.max(p,de+(1-de)*t); }, pronto); }; const H = f.querySelector("#fgH"); if(!H) return; const tecla = e=>e.key===" " || e.key==="Enter";
      H.onpointerdown = e=>{ if(e.button) return; pega(); }; H.oncontextmenu = e=>e.preventDefault(); H.onkeydown = e=>{ if(tecla(e)){ e.preventDefault(); e.stopPropagation(); if(!e.repeat) pega(); } }; H.onkeyup = e=>{ if(tecla(e)){ e.preventDefault(); solta(); } }; H.onblur = solta; ev.forEach(([n,q])=>addEventListener(n,q)); } });
}
function comoAGenteSabe(){ ate(Math.min(L.x,1730), separaFornos); }
function separaFornos(){
  separar({ t:"Como a gente sabe? Ponha cada papel no cesto que combina.", caixas:["Documento","Família","Não se sabe"], frases:[
    ["Em 1944, o governo autorizou tirar calcário no Cacupé.",0,"Está num decreto. Decreto é documento."],
    ["Os dois primeiros fornos ficaram prontos em 1951.",1,"Quem conta é uma neta de Flávio Beneduce. Um livro de 1950 já fala de um forno aqui!"],
    ["Em 1949, um morador do Vau Novo se disse forneiro.",0,"Está no registro. Ele não diz em que forno a pessoa trabalhava."],
    ["O nome de cada pessoa que trabalhou aqui.",2,"Ainda não achamos esses nomes."] ], fim:()=>jogo.unlockCard("familia", olharDosFornos) });
}
function olharDosFornos(){
  const x = L.x; olhares({ id:"fornos", foco:{ x0:x-290, x1:x+290, alto:400 }, olhares:{
    historia:{ semSepia:true, desenha:now=>fornoVivo(now,x+130,1,1), t:"Decretos de 1944 e de 1956 autorizaram Flávio Beneduce a tirar calcário aqui." },
    cultura:{ t:"A família conta que umas 20 famílias moravam no sítio. A casa de férias virou escola para os filhos delas.", gente:[{ x:x+110, a:gente(3,"roupa-roxa","cinza-claro","coque",{ acc:"oculos" }) },{ x:x+190, a:CRIANCA.a },{ x:x+250, a:gente(4,"roupa-laranja","carvao","curto",{ kid:true }) }] },
    turismo:{ t:"A ruína é particular e pode cair: ninguém entra. A visita olha de fora, e você conta da cal.", gente:[{ x:x+120, a:gente(5,"roupa-turquesa","carvao","coque") },{ x:x+200, a:gente(2,"roupa-azul","castanho","curto") }] } } },
    ()=>jogo.unlockCard("verdefora", ()=>gancho("Quem trabalhou aqui quase não aparece nos papéis. Será que alguém da sua família conta uma história assim?", "Vou perguntar", N_FORNOS)));
}

/* --- O que o rio precisa?: 1925 montado na cena, 2011, a medida e os quatro cuidados --- */
const JAN = { get x(){ return L.x-20; }, get y(){ return -chaoDe(L.x)-486; }, w:512, h:320 };
const camada = k=>imgSVG("r25_"+k, k<0 ? base1925 : LIVRO25[k][1], 320, 200);
function monta1925(){
  const x = L.x-20, y = -chaoDe(L.x)-486, foco = { x0:L.x-100, x1:x+530, alto:570 }, todas = LIVRO25.map(q=>q[0]).concat(NAO25.map(q=>q[0])), ord = jogo.shuffled(todas.length), T = {}, ruim = new Set(); camada(-1); LIVRO25.forEach((_,k)=>camada(k));
  DES = now=>{ moldura(x,y,JAN.w,JAN.h); poeImg(camada(-1),x,y,JAN.w,JAN.h); ORD25.forEach(k=>{ if(!T[k]) return; ctx.save(); ctx.globalAlpha = jogo.reduced ? 1 : Math.min(1,(now-T[k])/500); poeImg(camada(k),x,y,JAN.w,JAN.h); ctx.restore(); }); txt("1925",x+48,y+26,26,SEP.tr,"center",800); };
  const n = ()=>Object.keys(T).length, tela = (t,k0)=>palcoNovo({ foco, semFoco:k0!=null, evita:()=>[[x,y,x+JAN.w,y+JAN.h]], faixa:'<p class="pal-t">'+(t||"Um livro de 1925 diz: o rio passa entre montanhas com mata e pássaros, pula as pedras do salto e rodeia ilhotas, levando cardumes.")+'</p><div class="pal-ops pal-tri">'+ord.map(k=>'<button type="button" class="pal-o'+(T[k]?' on':'')+'" data-k="'+k+'"'+(T[k]||ruim.has(k)?' disabled':'')+'>'+todas[k]+'</button>').join("")+'</div>',
    pronto:f=>{ liga(f,k=>{ if(k>=LIVRO25.length){ SFX.erro(); ruim.add(k); return tela(NAO25[k-LIVRO25.length][1],k); } T[k] = performance.now(); SFX.item(); if(n()<LIVRO25.length) return tela("Está no livro! "+(LIVRO25.length-n()>1 ? "Faltam "+(LIVRO25.length-n())+"." : "Falta 1."),k);
      fala(foco, "Era assim que o livro contava. O desenho segue as palavras: não é uma foto.", "Que rio!", ()=>{ fecha(); jogo.unlockCard("peixes1925", ()=>{ jogo.advance(); jogo.tipShow("caderno"); }); }, null, { evita:()=>[[x,y,x+JAN.w,y+JAN.h]] }); }); if(k0!=null) setTimeout(()=>{ const b = f.querySelector("button:not([disabled])"); if(b) b.focus({ preventScroll:true }); },30); } });
  tela();
}
let V2011 = null;
function compara(){
  const x = L.x-20, y = -chaoDe(L.x)-486, foco = { x0:L.x-100, x1:x+530, alto:570 }, ev = ()=>[[x,y,x+JAN.w,y+JAN.h]]; V2011 = V2011||vista2011(); let mede = 0;
  DES = ()=>{ moldura(x,y,JAN.w,JAN.h); poeImg(V2011,x,y,JAN.w,JAN.h); rect(x+8,y+8,92,38,M.branco); txt("2011",x+54,y+28,26,M.grafite,"center",800);
    if(mede>0){ ctx.save(); ctx.globalAlpha = mede; rect(x+70,y+64,372,190,M.branco); txt("2025, medido pela CETESB",x+256,y+92,19,M.grafite,"center",800); [["ruim",0],["ruim",0],["péssima",1]].forEach(([t,k],i)=>{ const X = x+136+i*120; pg(k?M["madeira-escura"]:M.trilha,X-20,y+130,X+20,y+130,X+16,y+196,X-16,y+196); rect(X-24,y+122,48,9,M.cinza); txt(t,X,y+222,20,M.grafite,"center",800); }); ctx.restore(); } };
  const mostra = ()=>{ SFX.act(); palcoNovo({ foco, evita:ev }); anima(600, t=>{ mede = Math.max(.01,t); }, ()=>fala(foco, "Dois pontos em Pirapora tiveram nota ruim. O da represa, nota péssima. Quem pode cuidar deste rio?", "Vamos descobrir", ()=>{ fecha(); jogo.unlockCard("riohoje", jogo.advance); }, null, { evita:ev })); };
  const hoje = t=>palcoNovo({ foco, evita:ev, semFoco:!!t, faixa:'<p class="pal-t">'+(t||"Espuma! A foto que virou este desenho é daquele dia. E hoje, como a gente sabe?")+'</p>'+opcoes(["Olhar a foto de novo","Medir a água"]), pronto:f=>liga(f,i=>{ if(!i){ SFX.vira(); return hoje("A foto continua em 2011. Um rio muda."); } mostra(); }) });
  const tela = t=>palcoNovo({ foco, evita:ev, semFoco:!!t, faixa:'<p class="pal-t">'+(t||"Outro ponto do rio, na beira da cidade, em 14 de maio de 2011. Toque no que mudou na água.")+'</p>', alvos:[{ id:"morro", x:x+256, y:y+76, w:300, h:84, cls:"quieto", rot:"Os morros", ao:()=>{ SFX.erro(); tela("Os morros também estavam em 1925. Procure na água."); } },{ id:"espuma", x:x+256, y:y+268, w:480, h:86, cls:"quieto", rot:"A água do rio, com manchas brancas", ao:()=>{ SFX.item(); hoje(); } }] });
  tela();
}
/* os quatro cuidados: cada um limpa um pouco do rio lá embaixo. É uma simulação, e a tela diz isso */
const AJUDA = [["Óleo longe do ralo","O que cai no ralo pode chegar ao rio. Quem mais ajuda: quem mora na casa."],["Estudar o rio","Quem conhece o rio ajuda os outros a cuidar. Quem mais ajuda: a escola."],["Ruas limpas","Lixo na rua vai para o rio quando chove. Quem mais ajuda: a prefeitura."],["Esgoto tratado","Tratar é limpar a água usada antes de devolver. Quem mais ajuda: o governo e as empresas."]];
let RIO = null;
const MANCHAS = (()=>{ const r = rng(23); return Array.from({ length:48 },(_,i)=>[r(),r(),7+r()*11,i%4]); })();
function rioSujo(now){
  if(!RIO) return; const [a,b] = verV(), n = RIO.q.reduce((s,v)=>s+v,0)/4; ctx.save(); ctx.clip(new Path2D(RIO_D)); ctx.globalAlpha = .62*(1-n); rect(a,-440,b-a,300,M["madeira-escura"]);
  MANCHAS.forEach(([u,v,k,c])=>{ const q = 1-RIO.q[c]; if(q<=0) return; ctx.globalAlpha = q; const x = 1180+u*760+(jogo.reduced?0:Math.sin(now/1600+u*9)*8), y = -400+v*220; el(x,y+3,k*1.6,k*.5,M["cinza-claro"]); el(x,y,k*1.5,k*.46,M.branco); }); ctx.restore();
}
function quemCuida(){
  RIO = { q:[0,0,0,0], on:new Set() }; const foco = { x0:L.x-330, x1:L.x+330, alto:380 };
  const tela = (t,k0)=>palcoNovo({ foco, semFoco:k0!=null, evita:()=>[[L.x-300,-430,L.x+330,-300]], faixa:'<p class="pal-n">Simulação feita pelo jogo</p><p class="pal-t">'+(t||"Quatro cuidados podem ajudar este rio. Experimente cada um e olhe a água.")+'</p>'+opcoes(AJUDA.map(q=>q[0])).replace(/data-k="(\d)"/g,(m,k)=>m+' aria-pressed="'+RIO.on.has(+k)+'"')+(RIO.on.size>3?'<div class="pal-ops"><button type="button" class="pal-o vai" id="rOk">Continuar</button></div>':''),
    pronto:f=>{ liga(f,k=>{ const novo = !RIO.on.has(k); RIO.on.add(k); SFX.item(); if(novo) anima(900, u=>{ if(RIO) RIO.q[k] = suave(u); }); tela((RIO.on.size===1 && novo ? "Mudou só um pouco. " : "")+AJUDA[k][1],k); }); const ok = f.querySelector("#rOk"); if(ok) ok.onclick = ()=>fala(foco, "Cada um faz uma parte. Sozinho, ninguém limpa um rio.", "Eu faço a minha", ()=>{ fecha(); jogo.unlockCard("municipio1958", olharDoRio); }); if(k0!=null) setTimeout(()=>{ const b = f.querySelector("#rOk")||f.querySelector('[data-k="'+k0+'"]'); if(b) b.focus({ preventScroll:true }); },30); } });
  tela();
}
function olharDoRio(){
  const x = L.x; olhares({ id:"rio", foco:{ x0:x-310, x1:x+310, alto:400 }, olhares:{
    historia:{ t:"Um livro de 1925 conta que cardumes tentavam subir o Salto de Pirapora.", desenha:(now)=>{ for(let i=0;i<5;i++){ const f = jogo.reduced ? .3+(i%3)*.2 : (now/2400+i*.2)%1; peixeSep(x-200+i*96+(f-.5)*110,-250-Math.sin(f*Math.PI)*110,.8,(f-.5)*1.5); } } },
    cultura:{ t:"Pirapora vem do tupi e lembra os peixes que pulavam. Quem diz o nome da cidade conta essa história.", gente:[{ x:x+110, a:CONTAM[3].a },{ x:x+190, a:CRIANCA.a }] },
    turismo:{ t:"A margem escorrega. A visita olha o Tietê daqui do alto, sem chegar perto da água.", gente:[{ x:x+120, a:gente(1,"roupa-azul","ruivo","curto") },{ x:x+195, a:gente(3,"roupa-laranja","castanho","longo") }] } } },
    ()=>{ RIO = null; gancho("Este rio me deu nome. Se ele melhorar, eu tenho para onde voltar. E você, volta?", "Eu volto", N_RIO); });
}
/* por cima da cena, atrás do aluno */
function sobreLugar(id, now){ g = ctx; if(id==="morro") rioSujo(now); if(DES) DES(now); CENA_G.forEach(p=>jogo.drawPerson(p.x,30-chaoDe(p.x),p.a,2.3,0)); }
/* a cidade responde: gente que só aparece depois da missão, e que chama o aluno pelo apelido */
const depois = (m,x,a,oi)=>({ a, oi, get x(){ return falta1(m) ? -9999 : x; } });
const AMB_CIDADE = {
  largo:[{ x:560, a:gente(5,"roupa-azul","carvao","crespo") },{ x:1210, a:gente(3,"mata","cinza","curto",{ acc:"chapeu", hat:M.palha }) },depois("cabe",1745,CONTAM[1].a,"Oi, {n}! Cabe mais um aqui!")],
  beirario:[{ x:330, a:gente(6,"roupa-roxa","carvao","coque") }].concat(CONTAM.map((c,i)=>({ x:c.x, a:c.a, get oi(){ return falta1("achou") ? "" : i===2 ? "Oi, {n}! Agora conto os quatro jeitos." : "Oi, {n}!"; } }))),
  base:[{ x:905, a:MEMORIA, oi:"Oi, {n}!" }],
  acolhida:[{ x:ACOLHE_X, a:ACOLHE, oi:"Bem-vindo ao Portal, {n}!" }],
  mosteiro:[depois("cabe",1330,gente(3,"roupa-laranja","castanho","coque",{ acc:"chapeu", hat:M.areia }),"Oi, {n}! Que vista!")],
  fornos:[depois("fornos",1330,gente(3,"roupa-roxa","cinza-claro","coque",{ acc:"oculos" }),"Oi, {n}! Contei dos fornos hoje."),depois("fornos",1400,CRIANCA.a)],
  morro:[depois("rio",1650,CONTAM[3].a,"Oi, {n}! O rio agradece."),depois("rio",1720,CRIANCA.a)] };

function passo(cena, i){ ({ portal:[olharACidade, ()=>{ jogo.advance(); jogo.beginPlace("ponte", 120); }, chegou, ()=>{ jogo.advance(); jogo.goBase(); }, escolheCaixa], cabe:[quemChegou, receber, quemFicou, olharDoMosteiro], fornos:[comecaFornos, acender, comoAGenteSabe, olharDosFornos], achou:[veACena, relatos, oQueSeSabe, olharDaPraca], rio:[monta1925, compara, quemCuida, olharDoRio] })[cena][i](); }
/* quem vem pelo quadro escolheu a missão. Quem só passa a pé continua na missão que já tinha; sem nenhuma aberta, começa a do lugar */
let ANTES = null;
function daVez(){
  const m = { largo:"achou", beirario:"achou", acolhida:"cabe", mosteiro:"cabe", fornos:"fornos", morro:"rio" }[L.place], c = emCurso(), quadro = ANTES!==L.place && (ANTES==="base" || L.x===PLACES[L.place].start);
  ANTES = L.place; if(m && falta1(m) && (m!=="rio" || rioAbre()) && c!==m && (quadro || !c)) comeca(m);
}
function parado(){
  if(jogo.PALCO.on) return;
  /* chegar ao fim da ponte já conta, e entrar na base pelo menu também: não precisa apertar nada */
  if(L.place==="ponte" && L.x>=CHEGADA) chegou(); if(L.place==="base" && etapa()===3) jogo.advance();
  if(L.place==="portal" && etapa()>=5) return jogo.beginPlace("acolhida", L.x);
  daVez();
  if(L.place!=="beirario") BAIXA = null;
  if(L.place==="beirario" && !sumiu("pedradorio")){
    if(!BAIXA){ if(L.idle>5000 && L.x>1430 && L.x<1880) BAIXA = { t:performance.now() }; return; }
    if(performance.now()-BAIXA.t>BAIXA_MS){ BAIXA = null; SFX.chave(); jogo.findSecret("pedradorio", "Você viu? A água baixou e apareceu uma pedra."); jogo.setGoal(); }
    return;
  }
  if(L.place!=="morro") SALTO = null; else if(devendoRio()) return jogo.unlockCard("riohoje", ()=>jogo.setGoal());
  if(L.place==="morro" && !sumiu("salto")){
    if(!SALTO){ if(L.idle>5000 && L.x>MO1 && L.x<1720) SALTO = { t:performance.now() }; return; }
    if(performance.now()-SALTO.t>SALTO_MS){ SALTO = null; SFX.chave(); jogo.findSecret("salto", "Você viu? Um cardume saltou, como em 1925."); jogo.setGoal(); }
    return;
  }
  if(L.place!=="mosteiro") SINO = null; if(L.place!=="fornos") BICHO = null;
  if(L.place==="mosteiro" && !sumiu("sino")){
    if(!SINO){ if(L.idle>5000 && L.x>ESC0+160 && L.x<ESC1-40){ SINO = { t:performance.now() }; SFX.sino(); } return; }
    if(performance.now()-SINO.t>SINO_MS){ SINO = null; jogo.findSecret("sino", "Você ouviu? O sino tocou no alto do morro."); jogo.setGoal(); }
    return;
  }
  if(L.place!=="fornos" || sumiu("pedreira")) return;
  if(!BICHO){ if(L.idle>7000 && L.x>FX+420 && L.x<FX+1400) BICHO = { t:performance.now() }; return; }
  if(performance.now()-BICHO.t>BICHO_MS){ BICHO = null; SFX.chave(); jogo.findSecret("pedreira", "Você viu? Passou um bicho da mata entre as ruínas."); jogo.setGoal(); }
}
function runExtra(k){
  if(ITEMS[k]) return jogo.giveItem(k, jogo.setGoal);
  if(k==="cores") return asCores();
  if(k==="barco1961") return deBarco();
  if(k==="trem1910" && ROTA.aberta()){ if(visto(k)) return noCoreto(); jogo.findSecret(k); return jogo.unlockCard(k, ()=>{ jogo.setGoal(); if(!(jogo.S.guia && jogo.S.guia.feito)) noCoreto(); }); }
  jogo.findSecret(k); jogo.unlockCard(k, jogo.setGoal);
}
const OCULTO_META = n=>L.place==="mosteiro" && sumiu("livro") ? (n>1 ? "Faltam "+n+" coisas escondidas" : "Falta 1 coisa escondida")+", perto do Portal" : L.place==="acolhida" && sumiu("ferradura") && sumiu("escama") ? "Falta 1 coisa escondida, no Mosteiro" : L.place==="beirario" ? (n>1 ? "Faltam "+n+" coisas escondidas" : "Falta 1 coisa escondida")+", no largo" : "Ache "+n+(n>1 ? " coisas escondidas" : " coisa escondida")+": siga o olhar do Pirá";
const OCULTO_FALA = ()=>L.place==="fornos" ? "Há uma coisa escondida na estrada. Veja para onde eu olho." : L.place==="beirario" ? "Há coisas escondidas lá no largo. Aqui, olhe bem para o rio." : "Há coisas escondidas no caminho. Veja para onde eu olho.";

const PLACES = {
  portal:{ name:"A outra margem", mission:"portal", W:PORTAL_W, start:900, ground:()=>0, entrada:[800,-70], hot:[{ x:1180, step:0 }, { x:PONTE_X, step:1 }, { x:PONTE_X, vai:"ponte", vx:120, lb:"Ponte Velha" }] },
  /* a mesma margem, depois da travessia: aqui começa a missão 2 */
  acolhida:{ name:"Portal dos Romeiros", mission:"cabe", W:PORTAL_W, start:640, ground:()=>0, hot:[{ x:ACOLHE_X, step:0 }, { x:GRUPOS_X, step:1 }, { x:300, fala:"milhares1925", lb:"Estrada dos Romeiros" }, { x:1500, fala:"ponte1854", lb:"Olhar o rio" }, { x:PONTE_X, vai:"ponte", vx:120, lb:"Ponte Velha" }, { x:FERRADURA_XY[0], y:FERRADURA_XY[1], extra:"ferradura", quieto:true }, { x:ESCAMA_XY[0], y:ESCAMA_XY[1], extra:"escama", quieto:true }] },
  mosteiro:{ name:"Mosteiro", mission:"cabe", W:MOST_W, start:240, ground:subida, hot:[{ x:1400, step:2 }, { x:60, vai:"largo", vx:SOBE_X, lb:"Largo do Santuário" }, { x:LIVRO_XY[0], y:LIVRO_XY[1], extra:"livro", quieto:true }] },
  largo:{ name:"Largo do Santuário", mission:"achou", W:LG_W, start:660, ground:()=>0, hot:[{ x:860, step:0 }, { x:60, vai:"ponte", vx:LARGO_X, lb:"Ponte Velha" }, { x:1060, fala:"cores", lb:"Cores do Santuário" }, { x:SOBE_X, vai:"mosteiro", vx:200, lb:"Mosteiro" }, { x:CORETO_X, fala:"trem1910", lb:"Coreto" }, { x:2080, vai:"beirario", vx:140, lb:"Beira do rio" }, { x:TINTA_XY[0], y:TINTA_XY[1], extra:"tinta", quieto:true }, { x:BILHETE_XY[0], y:BILHETE_XY[1], extra:"bilhete", quieto:true }] },
  beirario:{ name:"Praça do Encontro", mission:"achou", W:BR_W, start:520, ground:()=>0, hot:[{ get x(){ const c = CONTAM[maisPerto()]; return c ? c.x : 880; }, step:1, pessoa:true, gente:()=>faltaOuvir().map(i=>CONTAM[i].x) }, { x:CRUZ_X, step:2 }, { x:60, vai:"largo", vx:1980, lb:"Largo do Santuário" }, { x:1360, fala:"pulo", lb:"Olhar a água" }, { x:1640, fala:"barco1961", fora:true, lb:"E de barco?" }] },
  /* na ponte vale a missão que passa por ela */
  ponte:{ name:"Ponte Velha", get mission(){ const c = emCurso(); return c==="cabe" || c==="achou" ? c : "portal"; }, W:PONTE_W, start:120, ground:()=>0, hot:[{ x:CHEGADA, get step(){ return abriu() ? -1 : 2; } }, { x:PORTA_X, get step(){ return abriu() ? -1 : 3; } }, { x:PORTA_X, vai:"base", lb:"Base" }, { get x(){ return abriu() ? LARGO_X : -9999; }, vai:"largo", vx:160, lb:"Largo do Santuário" }, { x:60, get vai(){ return etapa()>=5 ? "acolhida" : "portal"; }, vx:PONTE_X-90, lb:"Portal" }] },
  fornos:{ name:"Fornos do Cacupé", mission:"fornos", W:FORNOS_W, start:160, ground:()=>0, hot:[{ x:1230, step:0 }, { x:1470, step:1 }, { x:1750, step:2 }, { x:60, vai:"base", lb:"Base" }, { x:PEDRA_XY[0], y:PEDRA_XY[1], extra:"pedra", quieto:true }] },
  morro:{ name:"Morro da Capuava", mission:"rio", W:MORRO_W, start:200, ground:subidaM, hot:[{ x:800, step:0 }, { x:1180, step:1 }, { x:1540, step:2 }, { x:60, vai:"base", lb:"Base" }, { x:1860, fala:"rasgao1925", lb:"Olhar rio abaixo" }] }
};
const cena = (id, name, fim, steps)=>({ id, name, fim, W:2, H:2, T:grid(2,2,rng(1)), start:[0,0], labels:[], npcs:[], ambient:[], steps });

return {
  /* quem é a cidade, onde o jogo começa e o nome da partida salva */
  NOME, TITULO, CHAMADA, ABERTURA, CHAVE, INICIO, SO_LATERAL:true,
  /* personagem */
  PERSONAGEM, mascote,
  /* lugares; a cena vista de cima não existe em Pirapora, só o registro que o motor usa para contar os passos */
  SCENES:{ portal:cena("portal","A outra margem","Travessia concluída",PASSOS), achou:cena("achou","Praça do Encontro","Missão do achado concluída",PASSOS_A), cabe:cena("cabe","Portal dos Romeiros","Missão do Portal concluída",PASSOS_C), fornos:cena("fornos","Fornos do Cacupé","Missão dos fornos concluída",PASSOS_F), rio:cena("rio","Morro da Capuava","Missão do rio concluída",PASSOS_R) },
  PLACES, MISSION_SCENES:["achou","cabe","fornos","rio"], emCurso, DESVIA,
  DADOS:{ barco1961:{ ok:()=>!!jogo.S.barco1961, tag:"Dado de um estudo", tit:"17 barcos de passeio, 1961", dl:[["O que o documento diz","Em 1961 havia 17 barcos de passeio em Pirapora, e ainda se pescava ali."],["O que ele não prova","Não achamos por onde os barcos passavam, nem imagem deles."],["Onde consultar","Maria Cecília França, Boletim Paulista de Geografia, n.º 41, 1964, p. 50 e 58."],["Imagem","Desenho do jogo. Não é foto."]] } },
  SOM_LUGAR:{ portal:["rio","ave"], acolhida:["gente","ave"], mosteiro:["ave","sino"], largo:["sino","gente"], beirario:["rio","ave"], ponte:["rio"], fornos:["ave"], morro:["vento","ave"] },
  FIRST_PLACE:{ portal:"portal", achou:"largo", cabe:"acolhida", fornos:"fornos", rio:"morro" }, GROUND_BOTTOM:{ portal:900, largo:900, beirario:900, acolhida:900, mosteiro:900, ponte:900, fornos:900, morro:900 }, drawPlace, passo, parado, runExtra, sobreLugar, AMB_P:AMB_CIDADE,
  /* base */
  BASE, MESA, MESA_NOME:"Caixas das missões", janelaBaseL, logosBaseL, mesaL, pendenteNaBase, CONTORNO, MURAL, PINS, OCULTO_META, OCULTO_FALA,
  DICAS:{ objetivo:{ say:"Toque em Ir até lá para seguir.", hl:"#goBtn" }, desk:"Na mesa ficam as caixas das missões.", board:"Toque no quadro para ver as missões." },
  /* missão, álbum, segredo, estante e carimbo. */
  FIM_CENA:"Missão concluída!", ROTA, QUIZ, QUIZ_T, FICHA, BNCC, CARD_BNCC, FIM, CAPS, CARDS, ART, ALB_ICO, SEC_CAP, SECRET_INFO, SEC_DICA, DICA_NO_ALBUM:true, ITEMS, ESTANTE_ITENS, PRATELEIRAS, ICO_CIDADE, STAMPS
};
};
/* o cartão de Pirapora. chegouDepois: quem já tinha terminado outra cidade recebe uma vez o convite para esta */
window.MUNICIPIOS["pirapora-do-bom-jesus"].cartao = { chegouDepois:true, nome:"Pirapora do Bom Jesus", chave:"pira-pirapora-do-bom-jesus-v1", mae:["santana-de-parnaiba"], filhas:[], irmas:["cajamar"],
  frase:"O caminho dos romeiros, o rio Tietê e os fornos de cal.",
  convites:{ "santana-de-parnaiba":"Pirapora já foi parte de Santana de Parnaíba. Quer voltar pelo caminho? O Taperá te mostra.",
    cajamar:"Atrás do morro fica Cajamar, nossa cidade-irmã. O Araçazinho te espera do outro lado da divisa.",
    todas:"Pirapora tem uma cidade-mãe e uma cidade-irmã. Qual você quer conhecer agora?" } };
