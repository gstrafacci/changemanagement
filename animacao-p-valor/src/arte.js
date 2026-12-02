const C={tinta:'#1B1714',papel:'#EFE2C4',sepia:'#7A4A2E',cha:'#C98A3D',verde:'#6E8B4E',ardosia:'#3F5468',amarelo:'#F4C543',vermelho:'#D8432E'};
const K=C.tinta;
const st=(w,c)=>`stroke="${c||K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const P=(d,f,w=5,x='')=>`<path d="${d}" fill="${f}" ${w?st(w):''} ${x}/>`;
const L=(d,w=5,c,x='')=>`<path d="${d}" fill="none" ${st(w,c)} ${x}/>`;
const E=(cx,cy,rx,ry,f,w=5,x='')=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${w?st(w):''} ${x}/>`;
const R=(x,y,w,h,f,sw=5,ex='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${sw?st(sw):''} ${ex}/>`;
const T=(x,y,s,t,f,ex='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f||K}" ${ex}>${t}</text>`;
const G=(t,inner,ex='')=>`<g transform="${t}" ${ex}>${inner}</g>`;
const sombra=(w,k=1)=>P(`M${-w} 0 L${w} 0 L${w+200*k} ${50*k} L${-w+160*k} ${56*k} Z`,K,0,'opacity=".2"')+E(0,2,w*1.1,9,K,0,'opacity=".3"');

const EXP={
 neutro:{bl:[0,0],br:[0,0],e:'aberto',m:'neutro',o:[0,0]},
 pensativo:{bl:[2,5],br:[-5,-3],e:'semi',m:'torto',o:[1,-1]},
 cetico:{bl:[-1,6],br:[-12,-6],e:'semi',m:'torto',o:[-1,0]},
 surpreso:{bl:[-14,-3],br:[-14,-3],e:'arregalado',m:'o',o:[0,0]},
 satisfeito:{bl:[-6,-2],br:[-6,-2],e:'feliz',m:'sorriso',o:[0,0]},
 confiante:{bl:[-10,-4],br:[0,4],e:'aberto',m:'smirk',o:[1,0]},
 degustando:{bl:[-6,-4],br:[-6,-4],e:'fechado',m:'bico',o:[0,0]},
 triunfante:{bl:[-10,-3],br:[-10,-3],e:'feliz',m:'riso',o:[0,0]},
 duvida:{bl:[-6,-8],br:[-6,-8],e:'aberto',m:'triste',o:[1,-1]},
 decidido:{bl:[2,6],br:[2,6],e:'aberto',m:'firme',o:[0,0]},
 falando:{bl:[-4,0],br:[-4,0],e:'aberto',m:'o',o:[0,0]}
};

function olho(x,y,r,t,o,pele){
 const px=x+o[0]*r*.35,py=y+o[1]*r*.35;
 if(t==='fechado')return L(`M${x-r} ${y} Q${x} ${y+r*.8} ${x+r} ${y}`,4);
 if(t==='feliz')return L(`M${x-r} ${y+r*.35} Q${x} ${y-r*.9} ${x+r} ${y+r*.35}`,4);
 if(t==='arregalado')return E(x,y,r*1.05,r*1.3,C.papel,3.5)+E(px,py,r*.32,r*.4,K,0);
 let s=E(x,y,r*.85,r*1.1,C.papel,3.5)+E(px,py+r*.1,r*.5,r*.68,K,0)+E(px-r*.16,py-r*.16,r*.15,r*.18,C.papel,0);
 if(t==='semi')s+=P(`M${x-r*1.3} ${y-r*1.7} L${x+r*1.3} ${y-r*1.7} L${x+r*1.3} ${y-r*.2} L${x-r*1.3} ${y} Z`,pele,0)+L(`M${x-r*.95} ${y} L${x+r*.95} ${y-r*.2}`,4);
 return s;
}
function sobr(x,y,s,w,v,th=6){const ix=x-s*w,ox=x+s*w,iy=y+v[0]+v[1],oy=y+v[0]-v[1]*.4;return L(`M${ox} ${oy} Q${x} ${Math.min(iy,oy)-5} ${ix} ${iy}`,th);}
function boca(x,y,w,t,c){c=c||K;const h=w/2;
 switch(t){
  case 'torto':return L(`M${x-h} ${y+3} Q${x} ${y+2} ${x+h} ${y-5}`,5,c);
  case 'sorriso':return L(`M${x-h} ${y-3} Q${x} ${y+w*.5} ${x+h} ${y-3}`,5,c);
  case 'riso':return P(`M${x-h} ${y-4} Q${x} ${y+w*.9} ${x+h} ${y-4} Z`,K,4)+E(x,y+w*.25,w*.18,w*.1,C.vermelho,0);
  case 'o':return E(x,y+2,w*.18,w*.26,K,0);
  case 'bico':return E(x,y,w*.14,w*.12,c,3.5);
  case 'triste':return L(`M${x-h} ${y+4} Q${x} ${y-6} ${x+h} ${y+4}`,5,c);
  case 'smirk':return L(`M${x-h} ${y+1} Q${x-w*.1} ${y+5} ${x+h} ${y-7}`,5,c);
  case 'firme':return L(`M${x-h} ${y} Q${x} ${y+3} ${x+h} ${y-1}`,6,c);
  default:return L(`M${x-h} ${y} L${x+h} ${y+1}`,5,c);
 }}
const tonal=(d)=>P(d,K,0,'opacity=".22"');

const xp=(ex,o)=>Object.assign({},EXP[ex]||EXP.neutro,o.olhar?{o:o.olhar}:{},o.piscar?{e:'fechado'}:{});
/* ---------- FISHER ---------- */
function fisher(v='frente',ex='neutro',o={}){
 const X=xp(ex,o),a=o.bracoE??4,b=o.bracoD??4,h=o.cabeca||0;let s='';
 if(v==='frente'){
  s+=P('M-44 -238 L-4 -238 L-8 -16 L-40 -16 Z',C.ardosia)+P('M4 -238 L44 -238 L40 -16 L8 -16 Z',C.ardosia);
  s+=P('M-46 -20 L-6 -20 Q-2 -6 -4 0 L-54 0 Q-58 -12 -46 -20 Z',K,4)+P('M6 -20 L46 -20 Q58 -12 54 0 L4 0 Q2 -6 6 -20 Z',K,4);
  s+=P('M-66 -412 Q-78 -320 -70 -214 L70 -214 Q78 -320 66 -412 Q0 -430 -66 -412 Z',C.ardosia);
  s+=tonal('M30 -412 L66 -412 Q78 -320 70 -214 L44 -214 Q50 -320 30 -412 Z');
  s+=P('M-26 -414 L0 -330 L26 -414 Z',C.sepia,4)+P('M-14 -418 L0 -382 L14 -418 Z',C.papel,4);
  s+=P('M-5 -406 L5 -406 L8 -366 L0 -352 L-8 -366 Z',C.vermelho,3);
  s+=L('M-30 -414 L-4 -324 L-8 -214 M30 -414 L4 -324',4)+E(-14,-296,4,4,K,0)+E(-14,-258,4,4,K,0)+L('M-58 -262 L-28 -264',3);
  s+=G(`rotate(${a} -64 -400)`,P('M-64 -410 Q-96 -330 -92 -250 L-66 -246 Q-64 -320 -46 -384 Z',C.ardosia)+P('M-94 -254 L-64 -250 L-66 -236 L-94 -240 Z',C.papel,3)+E(-80,-224,14,15,C.papel,4));
  s+=G(`rotate(${-b} 64 -400)`,P('M64 -410 Q96 -330 92 -250 L66 -246 Q64 -320 46 -384 Z',C.ardosia)+P('M94 -254 L64 -250 L66 -236 L94 -240 Z',C.papel,3)+E(80,-224,14,15,C.papel,4));
  let hd=R(-12,-448,24,42,C.papel,4)+E(-48,-492,8,14,C.papel,4)+E(48,-492,8,14,C.papel,4);
  hd+=P('M-40 -548 L40 -548 Q50 -510 46 -470 L26 -432 Q0 -424 -26 -432 L-46 -470 Q-50 -510 -40 -548 Z',C.papel);
  hd+=tonal('M26 -432 L46 -470 Q50 -500 47 -520 Q38 -470 20 -436 Z');
  hd+=P('M-48 -516 Q-54 -576 -8 -584 Q44 -588 52 -536 L49 -512 Q36 -548 2 -552 L-8 -538 Q-26 -548 -48 -516 Z',K,4);
  hd+=E(-19,-500,16,16,C.papel,0)+E(19,-500,16,16,C.papel,0);
  hd+=olho(-19,-500,8,X.e,X.o,C.papel)+olho(19,-500,8,X.e,X.o,C.papel);
  hd+=E(-19,-500,16,16,'none',6)+E(19,-500,16,16,'none',6)+L('M-3 -503 Q0 -507 3 -503 M-35 -503 L-46 -498 M35 -503 L46 -498',4);
  hd+=L('M-28 -508 Q-25 -512 -21 -513 M10 -508 Q13 -512 17 -513',2.5,'#ffffff','opacity=".8"');
  hd+=sobr(-19,-526,-1,14,X.bl)+sobr(19,-526,1,14,X.br);
  hd+=L('M-1 -484 L-7 -464 L4 -462',4)+boca(0,-446,24,X.m);
  s+=G(`rotate(${h} 0 -432)`,hd);
 }else{
  const pa=o.passo||0;
  s+=G(`rotate(${-pa} -6 -238)`,P('M-22 -238 L10 -238 L2 -16 L-26 -16 Z',C.ardosia)+tonal('M-22 -238 L10 -238 L2 -16 L-26 -16 Z')+P('M-28 -20 L2 -20 Q28 -16 30 0 L-30 0 Z',K,4));
  s+=G(`rotate(${pa} 10 -238)`,P('M-6 -238 L28 -238 L24 -16 L-6 -16 Z',C.ardosia)+P('M-8 -20 L24 -20 Q52 -16 54 0 L-10 0 Z',K,4));
  s+=P('M-36 -408 Q-48 -320 -38 -214 L40 -214 Q50 -320 34 -404 Q4 -420 -36 -408 Z',C.ardosia);
  s+=tonal('M-36 -408 Q-48 -320 -38 -214 L-14 -214 Q-24 -320 -10 -410 Z');
  s+=P('M18 -414 L36 -406 L30 -380 Z',C.papel,3)+P('M30 -398 L38 -394 L42 -352 L35 -348 Z',C.vermelho,3)+L('M32 -372 L44 -214',4);
  let hd=P('M-10 -448 L14 -448 L18 -404 L-10 -404 Z',C.papel,4);
  hd+=P('M-32 -540 Q-38 -500 -28 -462 L-6 -434 L22 -430 Q30 -438 32 -446 L40 -448 L38 -460 L44 -468 L62 -478 L46 -494 L42 -514 Q38 -552 2 -554 Q-22 -554 -32 -540 Z',C.papel);
  hd+=P('M-38 -520 Q-40 -584 8 -584 Q48 -582 46 -536 Q24 -552 4 -544 L-4 -520 Q-12 -504 -22 -500 Q-34 -500 -38 -520 Z',K,4);
  hd+=E(-6,-492,9,14,C.papel,4)+L('M-8 -498 Q-2 -492 -8 -484',3);
  hd+=E(30,-500,15,15,C.papel,0)+olho(30,-500,8,X.e,X.o,C.papel)+E(30,-500,15,15,'none',6)+L('M15 -502 L0 -498',4);
  hd+=sobr(30,-524,-1,12,X.br)+boca(33,-447,14,X.m);
  if(o.cachimbo!==false)hd+=L('M38 -446 L68 -438',6)+P('M62 -448 L84 -448 L82 -420 Q73 -411 64 -420 Z',C.sepia,4)+E(73,-448,11,3,K,0);
  s+=G(`rotate(${h} 4 -432)`,hd);
  s+=G(`rotate(${-a} 0 -398)`,P('M-14 -404 Q-22 -320 -4 -252 L20 -258 Q10 -324 14 -398 Z',C.ardosia)+P('M-6 -256 L20 -262 L22 -246 L-2 -240 Z',C.papel,3)+E(10,-230,14,15,C.papel,4));
 }
 return (o.sombra===false?'':sombra(60))+`<g filter="url(#contorno)">${s}</g>`;
}

/* ---------- MURIEL BRISTOL ---------- */
function bristol(v='frente',ex='neutro',o={}){
 const X=xp(ex,o),a=o.bracoE??6,b=o.bracoD??6,h=o.cabeca||0;let s='';
 const cilios=(x,y,sd)=>L(`M${x+sd*7} ${y-6} L${x+sd*13} ${y-11}`,3);
 if(v==='frente'){
  s+=R(-24,-172,14,158,C.ardosia,4)+R(10,-172,14,158,C.ardosia,4);
  s+=P('M-30 -18 L-8 -18 Q-6 -4 -8 0 L-36 0 Q-38 -12 -30 -18 Z',K,4)+P('M8 -18 L30 -18 Q38 -12 36 0 L8 0 Q6 -4 8 -18 Z',K,4);
  s+=P('M-56 -190 L56 -190 L62 -150 L-62 -150 Z',C.vermelho);
  s+=P('M-56 -362 Q-70 -260 -68 -166 L68 -166 Q70 -260 56 -362 Q0 -378 -56 -362 Z',C.papel);
  s+=tonal('M24 -362 L56 -362 Q70 -260 68 -166 L44 -166 Q48 -260 24 -362 Z');
  s+=P('M-24 -364 L0 -322 L24 -364 Z',C.vermelho,4);
  s+=L('M-30 -364 L-2 -306 L-4 -166 M30 -364 L4 -306',4)+E(14,-280,4,4,K,0)+E(14,-236,4,4,K,0)+L('M24 -240 L52 -242 L52 -212',3);
  s+=L('M-42 -322 L-42 -296',5,C.ardosia)+L('M-54 -296 L-30 -296',3);
  s+=G(`rotate(${a} -56 -352)`,P('M-56 -362 Q-88 -290 -86 -212 L-62 -208 Q-60 -280 -40 -336 Z',C.papel)+E(-74,-194,12,13,C.papel,4));
  s+=G(`rotate(${-b} 56 -352)`,P('M56 -362 Q88 -290 86 -212 L62 -208 Q60 -280 40 -336 Z',C.papel)+E(74,-194,12,13,C.papel,4));
  let hd=R(-10,-394,20,36,C.papel,4);
  hd+=P('M-54 -452 Q-60 -516 0 -520 Q60 -516 54 -452 L56 -392 Q46 -386 36 -392 L36 -452 L-36 -452 L-36 -392 Q-46 -386 -56 -392 Z',C.sepia);
  hd+=P('M-34 -482 L34 -482 Q42 -445 38 -415 L18 -382 Q0 -376 -18 -382 L-38 -415 Q-42 -445 -34 -482 Z',C.papel);
  hd+=tonal('M18 -382 L38 -415 Q42 -440 40 -458 Q34 -420 14 -386 Z');
  hd+=P('M-44 -458 Q-48 -506 0 -508 Q48 -506 44 -458 L-44 -458 Z',C.sepia)+L('M-20 -500 Q-10 -480 -14 -460 M10 -504 Q18 -484 14 -460',3,K,'opacity=".6"');
  hd+=olho(-15,-434,8,X.e,X.o,C.papel)+olho(15,-434,8,X.e,X.o,C.papel)+cilios(-15,-434,-1)+cilios(15,-434,1);
  hd+=sobr(-15,-450,-1,11,X.bl,5)+sobr(15,-450,1,11,X.br,5);
  hd+=L('M-1 -426 L-5 -412 L3 -411',3.5)+boca(0,-398,18,X.m,C.vermelho);
  s+=G(`rotate(${h} 0 -372)`,hd);
 }else{
  s+=R(-14,-172,14,158,C.ardosia,4)+tonal('M-14 -172 L0 -172 L0 -14 L-14 -14 Z')+P('M-18 -18 L0 -18 Q20 -10 22 0 L-20 0 Z',K,4);
  s+=P('M-36 -190 L36 -190 L40 -150 L-38 -150 Z',C.vermelho);
  s+=R(2,-172,14,158,C.ardosia,4)+P('M-2 -18 L16 -18 Q36 -10 38 0 L-4 0 Z',K,4);
  s+=P('M-30 -362 Q-44 -260 -40 -166 L42 -166 Q46 -260 28 -362 Q0 -372 -30 -362 Z',C.papel);
  s+=tonal('M-30 -362 Q-44 -260 -40 -166 L-18 -166 Q-24 -260 -10 -366 Z');
  s+=P('M16 -366 L32 -358 L26 -332 Z',C.vermelho,3)+L('M26 -340 L40 -166',4);
  let hd=P('M-8 -394 L12 -394 L14 -356 L-8 -356 Z',C.papel,4);
  hd+=P('M-44 -394 Q-56 -470 -30 -500 Q0 -516 30 -500 Q44 -486 42 -462 L-8 -462 L-12 -394 Q-28 -388 -44 -394 Z',C.sepia);
  hd+=P('M-24 -476 Q-32 -440 -22 -410 L-2 -384 L16 -382 Q22 -390 24 -396 L30 -398 L28 -410 L33 -418 L44 -428 L34 -442 L32 -458 Q28 -488 -2 -490 Q-18 -490 -24 -476 Z',C.papel);
  hd+=P('M-28 -470 L-4 -464 L-6 -402 Q-18 -396 -30 -402 Z',C.sepia,4);
  hd+=P('M-12 -472 Q-10 -508 14 -508 Q42 -504 42 -462 L-12 -462 Z',C.sepia,4);
  hd+=olho(22,-438,7,X.e,X.o,C.papel)+cilios(22,-438,1)+sobr(22,-454,-1,10,X.br,5)+boca(27,-404,12,X.m,C.vermelho);
  s+=G(`rotate(${h} 2 -372)`,hd);
  s+=G(`rotate(${-a} -2 -352)`,P('M-14 -358 Q-22 -280 -6 -212 L16 -216 Q8 -286 12 -352 Z',C.papel)+E(6,-198,12,13,C.papel,4));
 }
 return (o.sombra===false?'':sombra(52))+`<g filter="url(#contorno)">${s}</g>`;
}

/* ---------- GESTOR ---------- */
function tabletMao(x,y){return R(x-38,y-58,76,104,C.amarelo,5,'rx="8"')+R(x-30,y-50,60,82,K,0,'rx="3"')+R(x-22,y-8,10,28,C.papel,0)+R(x-6,y-24,10,44,C.papel,0)+R(x+10,y-14,10,34,C.papel,0)+L(`M${x-26} ${y-30} L${x+26} ${y-30}`,3,C.vermelho);}
function gestor(v='frente',ex='neutro',o={}){
 const X=xp(ex,o),a=o.bracoE??4,b=o.bracoD??4,h=o.cabeca||0;let s='';
 if(v==='frente'){
  s+=P('M-42 -242 L-4 -242 L-8 -16 L-38 -16 Z',K,4)+P('M4 -242 L42 -242 L38 -16 L8 -16 Z',K,4)+L('M-22 -230 L-22 -30 M22 -230 L22 -30',3,C.ardosia);
  s+=P('M-44 -20 L-6 -20 Q-2 -6 -4 0 L-54 0 Q-58 -12 -44 -20 Z',C.sepia,4)+P('M6 -20 L44 -20 Q58 -12 54 0 L4 0 Q2 -6 6 -20 Z',C.sepia,4);
  s+=P('M-80 -424 Q-88 -320 -78 -224 L78 -224 Q88 -320 80 -424 Q0 -444 -80 -424 Z',K);
  s+=P('M-24 -426 L0 -352 L24 -426 Z',C.papel,4)+L('M-14 -426 L-4 -404 M14 -426 L4 -404',3);
  s+=L('M-34 -424 L-4 -340 L-6 -224 M34 -424 L4 -340 M-62 -280 L-30 -282',4,C.ardosia)+E(-12,-300,4,4,C.ardosia,0);
  s+=G(`rotate(${a} -78 -412)`,P('M-80 -424 Q-100 -330 -96 -250 L-72 -246 Q-72 -330 -60 -400 Z',K)+P('M-98 -254 L-70 -250 L-72 -238 L-98 -242 Z',C.papel,3)+E(-84,-226,14,15,C.papel,4));
  s+=G(`rotate(${-b} 78 -412)`,P('M80 -424 Q100 -330 96 -250 L72 -246 Q72 -330 60 -400 Z',K)+P('M98 -254 L70 -250 L72 -238 L98 -242 Z',C.papel,3)+(o.tablet!==false?tabletMao(96,-196):'')+E(84,-226,14,15,C.papel,4));
  let hd=R(-14,-470,28,48,C.papel,4)+E(-48,-512,8,14,C.papel,4)+E(48,-512,8,14,C.papel,4);
  hd+=P('M-44 -566 L44 -566 L48 -494 L32 -458 Q0 -452 -32 -458 L-48 -494 Z',C.papel);
  hd+=tonal('M32 -458 L48 -494 L47 -530 Q40 -490 26 -460 Z');
  hd+=P('M-50 -540 Q-54 -602 -4 -604 Q52 -602 50 -540 L46 -552 Q30 -568 8 -562 L-12 -572 Q-30 -568 -46 -550 Z',K,4);
  hd+=olho(-18,-514,8.5,X.e,X.o,C.papel)+olho(18,-514,8.5,X.e,X.o,C.papel);
  hd+=sobr(-18,-536,-1,13,X.bl,7)+sobr(18,-536,1,13,X.br,7);
  hd+=L('M0 -506 L-6 -486 L6 -484',4)+boca(0,-470,28,X.m);
  s+=G(`rotate(${h} 0 -446)`,hd);
 }else{
  s+=P('M-20 -242 L12 -242 L4 -16 L-24 -16 Z',K,4)+P('M-26 -20 L4 -20 Q30 -16 32 0 L-28 0 Z',C.sepia,4);
  s+=P('M-4 -242 L30 -242 L26 -16 L-4 -16 Z',K,4)+P('M-6 -20 L26 -20 Q54 -16 56 0 L-8 0 Z',C.sepia,4);
  s+=P('M-42 -424 Q-54 -320 -44 -224 L46 -224 Q54 -320 38 -424 Q0 -440 -42 -424 Z',K);
  s+=P('M22 -430 L40 -420 L34 -396 Z',C.papel,3)+L('M36 -400 L46 -226',3,C.ardosia);
  let hd=P('M-12 -470 L14 -470 L18 -420 L-12 -420 Z',C.papel,4);
  hd+=P('M-36 -560 Q-42 -510 -32 -472 L-8 -452 L26 -450 Q34 -458 36 -466 L42 -468 L40 -480 L46 -488 L58 -496 L46 -510 L44 -530 Q40 -566 0 -568 Q-26 -568 -36 -560 Z',C.papel);
  hd+=P('M-42 -530 Q-46 -604 6 -604 Q52 -600 48 -548 Q28 -562 8 -556 L-6 -530 Q-20 -518 -42 -530 Z',K,4);
  hd+=E(-8,-510,9,14,C.papel,4)+olho(30,-514,8,X.e,X.o,C.papel)+sobr(30,-536,-1,12,X.br,7)+boca(36,-470,16,X.m);
  s+=G(`rotate(${h} 2 -446)`,hd);
  s+=G(`rotate(${-a} 0 -414)`,P('M-16 -420 Q-24 -330 -6 -258 L18 -262 Q10 -334 16 -414 Z',K)+P('M-8 -262 L18 -266 L20 -252 L-4 -246 Z',C.papel,3)+(o.tablet!==false?tabletMao(24,-210):'')+E(8,-236,14,15,C.papel,4));
 }
 return (o.sombra===false?'':sombra(62))+`<g filter="url(#contorno)">${s}</g>`;
}

/* ---------- OBJETOS ---------- */
const objSombra=(w)=>P(`M${-w} 0 L${w} 0 L${w+90} 24 L${-w+70} 28 Z`,K,0,'opacity=".2"');
function xicara(o={}){
 const cha=o.vazia?'#E4D6B8':(o.leite?'#D9AE72':C.cha),vf=Math.sin(o.vf||0)*7,vg=Math.cos((o.vf||0)*1.3)*6;
 let s=E(0,-4,58,13,C.papel)+P('M-38 -66 L38 -66 Q36 -16 18 -10 L-18 -10 Q-36 -16 -38 -66 Z',C.papel);
 s+=tonal('M14 -66 L38 -66 Q36 -16 18 -10 L8 -10 Q26 -24 14 -66 Z')+L('M36 -54 Q62 -52 56 -32 Q50 -20 30 -24',7)+E(0,-66,38,9,cha,4)+L('M-37 -50 Q0 -42 37 -50',4,C.ardosia);
 if(o.vapor!==false)s+=L(`M-8 -84 Q${-18+vf} -102 -6 -118 Q${4+vg} -134 ${-6+vf} -152 M14 -86 Q${6-vg} -100 16 -114`,4,K,'opacity=".45"');
 if(o.num)s+=R(-16,-50,32,26,C.papel,3)+T(0,-30,22,o.num,K,'text-anchor="middle" font-weight="800" font-family="Georgia,serif"');
 return objSombra(52)+`<g filter="url(#contorno)">${s}</g>`;
}
function leiteira(){
 let s=P('M-34 -102 L24 -102 L46 -120 L40 -96 Q44 -40 34 -8 L-34 -8 Q-44 -50 -34 -102 Z',C.papel);
 s+=tonal('M14 -102 L24 -102 L40 -96 Q44 -40 34 -8 L20 -8 Q30 -50 14 -102 Z')+L('M-34 -88 Q-64 -82 -58 -52 Q-54 -34 -36 -36',8)+E(-4,-102,30,7,'#F7F0DF',4)+L('M-40 -62 Q0 -56 40 -62',5,C.ardosia);
 return objSombra(40)+`<g filter="url(#contorno)">${s}</g>`;
}
function bule(){
 let s=P('M58 -60 Q96 -70 104 -114 L116 -110 Q106 -56 62 -34 Z',C.sepia)+L('M-62 -94 Q-112 -84 -98 -42 Q-90 -22 -66 -32',11);
 s+=E(0,-60,72,56,C.sepia)+tonal('M30 -110 Q80 -90 70 -40 Q50 -6 10 -4 Q60 -40 30 -110 Z')+E(0,-112,32,10,C.sepia,4)+E(0,-126,10,8,C.sepia,4)+E(0,-8,42,8,C.sepia,4);
 s+=L('M-44 -84 Q-34 -100 -14 -104',6,C.papel,'opacity=".7"');
 return objSombra(70)+`<g filter="url(#contorno)">${s}</g>`;
}
function bandeja(){
 let s=objSombra(250)+`<g filter="url(#contorno)">${E(0,-20,260,64,C.sepia)}${E(0,-26,236,52,C.cha,3)}</g>`;
 const pos=[[-165,-44],[-55,-44],[55,-44],[165,-44],[-190,8],[-65,8],[65,8],[190,8]];
 pos.forEach((p,i)=>{s+=G(`translate(${p[0]} ${p[1]}) scale(.62)`,xicara({vapor:false,num:i+1,leite:[0,3,4,7].includes(i)}));});
 return s;
}
function livro(){
 let s=P('M-86 -230 L86 -230 L86 0 L-86 0 Z',C.ardosia)+P('M-86 -230 L-70 -230 L-70 0 L-86 0 Z',K,4)+R(-54,-206,124,140,'none',3,`stroke="${C.cha}"`);
 const f='font-family="Georgia,serif" font-weight="800" text-anchor="middle"';
 s+=T(8,-176,15,'STATISTICAL',C.papel,f)+T(8,-156,15,'METHODS FOR',C.papel,f)+T(8,-136,15,'RESEARCH',C.papel,f)+T(8,-116,15,'WORKERS',C.papel,f)+T(8,-86,12,'R. A. FISHER',C.cha,f)+T(8,-30,22,'1925',C.amarelo,f);
 return objSombra(86)+`<g filter="url(#tremor)">${s}</g>`;
}
function calculadora(o={}){
 let s=P('M-140 -100 L120 -100 L140 0 L-150 0 Z',C.ardosia)+tonal('M60 -100 L120 -100 L140 0 L80 0 Z')+P('M-130 -100 L110 -100 L100 -130 L-120 -130 Z',C.ardosia,5);
 for(let i=0;i<8;i++){const x=-112+i*28;s+=R(x,-80,20,26,C.papel,3)+T(x+10,-60,18,(o.digitos||'01407000')[i],K,'text-anchor="middle" font-family="Georgia,serif" font-weight="700"');}
 for(let i=0;i<8;i++)s+=E(-102+i*28,-30,8,8,C.cha,3);
 s+=G(`rotate(${o.manivela||0} 130 -60)`,L('M130 -60 L176 -112',9)+E(180,-118,13,13,C.cha,4));
 return objSombra(140)+`<g filter="url(#contorno)">${s}</g>`;
}
function caderno(o={}){
 let s=P('M-120 -260 L120 -250 L114 0 L-126 -6 Z',C.papel);
 for(let i=0;i<9;i++)s+=L(`M-110 ${-222+i*26} L108 ${-214+i*26}`,2,C.ardosia,'opacity=".35"');
 const f='font-family="Georgia,serif" font-style="italic" font-weight="700"';
 const LN=[[-200,24,'8 xícaras, 4 + 4',K],[-148,28,'C(8,4) = 70',K],[-90,30,'1/70 ≈ 0,014',C.vermelho]];let k=o.k??99;
 LN.forEach(([y,fs,tx,c])=>{const n=Math.max(0,Math.min(tx.length,k));k-=tx.length;if(n)s+=T(-100,y,fs,tx.slice(0,n),c,f);});
 if(k>=0)s+=E(-12,-100,104,30,'none',4,`stroke="${C.vermelho}" transform="rotate(-3 -12 -100)"`);
 return objSombra(120)+`<g filter="url(#tremor)">${s}</g>`;
}
function tabela(o={}){
 let s=P('M-130 -180 L130 -180 L130 0 L-130 0 Z',C.papel)+L('M-130 -136 L130 -136 M0 -136 L0 0',3);
 const f='font-family="Georgia,serif" font-weight="800" text-anchor="middle"';
 s+=T(-65,-148,24,'P',K,f)+T(65,-148,24,'x',K,f)+T(-65,-100,22,'0,10',K,f)+T(65,-100,22,'1,645',K,f)+T(-65,-60,26,'0,05',C.vermelho,f)+T(65,-60,26,'1,96',C.vermelho,f)+T(-65,-20,22,'0,01',K,f)+T(65,-20,22,'2,576',K,f);
 if(o.carimbo!==false)s+=G('rotate(-8 0 -222)',R(-104,-250,208,50,C.papel,5,`stroke="${C.vermelho}"`)+T(0,-214,28,'CONVENIENTE',C.vermelho,f));
 return objSombra(130)+`<g filter="url(#tremor)">${s}</g>`;
}
function telaP(){
 let s=R(-150,-230,300,210,C.amarelo,6,'rx="16"')+R(-132,-212,264,174,K,0,'rx="6"');
 [[-110,40],[-70,62],[-30,28],[10,80],[50,56],[90,92]].forEach(([x,h])=>s+=R(x,-48-h,26,h,C.papel,0));
 s+=L('M-124 -112 L124 -112',5,C.vermelho,'stroke-dasharray="14 10"')+T(0,-166,30,'p = 0,05',C.amarelo,'text-anchor="middle" font-weight="900" font-family="Arial Black,Arial,sans-serif"');
 return objSombra(150)+`<g filter="url(#contorno)">${s}</g>`;
}
function cachimbo(){
 const s=L('M-110 -40 Q-40 -30 10 -46',12)+L('M-110 -40 Q-40 -30 10 -46',5,C.sepia)+P('M0 -70 L56 -70 L52 -14 Q30 6 8 -14 Z',C.sepia)+E(28,-70,28,7,K,0)+L('M20 -96 Q10 -116 24 -132 Q36 -148 26 -166',4,K,'opacity=".45"');
 return objSombra(60)+`<g filter="url(#contorno)">${s}</g>`;
}

/* ---------- CENÁRIOS (1080 × 1920) ---------- */
const texturaQuadro='<rect width="1080" height="1920" filter="url(#papel)" style="mix-blend-mode:multiply"/>';
function salaCha(o={}){
 let s=R(0,0,1080,1920,C.cha,0);
 for(let x=0;x<1080;x+=72)s+=R(x,0,30,1180,C.sepia,0,'opacity=".13"');
 s+=R(0,1170,1080,380,C.sepia,0)+tonal('M0 1194 L1080 1194 L1080 1550 L0 1550 Z');
 for(let i=0;i<4;i++)s+=R(40+i*256,1230,220,270,'none',5);
 s+=R(-10,1160,1100,30,C.sepia,6);
 s+=R(0,1550,1080,380,C.sepia,0)+tonal('M0 1550 L1080 1550 L1080 1920 L0 1920 Z');
 for(let i=0;i<9;i++)s+=L(`M${i*140-60} 1550 L${i*180-220} 1920`,3,K,'opacity=".5"');
 s+=P('M282 1550 L738 1550 L1000 1920 L440 1920 Z',C.papel,0,'opacity=".16"');
 s+=`<g filter="url(#contorno)">${R(250,300,520,830,C.sepia,0)}${R(282,332,456,766,C.papel,0)}`;
 s+=P('M282 860 Q420 800 560 840 Q660 820 738 850 L738 1098 L282 1098 Z',C.verde,0)+P('M282 960 L738 930 L738 1098 L282 1098 Z',C.cha,0,'opacity=".6"');
 s+=P('M600 860 L600 780 L630 750 L660 780 L690 750 L720 780 L720 860 Z',C.sepia,3)+R(642,800,14,18,C.papel,0)+R(684,800,14,18,C.papel,0);
 s+=E(380,470,46,46,C.amarelo,0,'opacity=".9"')+R(496,332,28,766,C.sepia,0)+R(282,700,456,22,C.sepia,0)+R(282,930,456,22,C.sepia,0)+'</g>';
 s+=`<g filter="url(#contorno)">${P('M200 260 Q250 700 200 1160 L290 1160 Q260 700 300 260 Z',C.ardosia)}${P('M880 260 Q830 700 880 1160 L790 1160 Q820 700 780 260 Z',C.ardosia)}${R(170,236,740,30,C.sepia,0,'rx="10"')}</g>`;
 s+=L('M540 0 L540 130',5)+E(540,232,190,44,C.amarelo,0,'opacity=".22"')+`<g filter="url(#contorno)">${P('M470 130 L610 130 L652 214 L428 214 Z',C.ardosia)}</g>`;
 s+=P('M200 1420 L880 1420 L1160 1600 L520 1620 Z',K,0,'opacity=".2"');
 s+=`<g filter="url(#contorno)">${R(330,1430,28,250,C.sepia,0)}${R(722,1430,28,250,C.sepia,0)}${P('M150 1400 Q140 1470 170 1520 L910 1520 Q940 1470 930 1400 Z',C.papel,0)}${E(540,1400,392,68,C.papel,0)}</g>`;
 s+=L('M190 1440 Q540 1500 890 1440',4,C.ardosia,'opacity=".6"');
 if(!o.mesaVazia)s+=G('translate(370 1410)',bule())+G('translate(560 1404) scale(.9)',leiteira())+G('translate(730 1414)',xicara({vf:o.vf}));
 return s+texturaQuadro;
}
function campo(o={}){
 let s=R(0,0,1080,1920,C.papel,0);
 s+=`<g filter="url(#contorno)">${E(240,300,112,112,C.amarelo,0)}</g>`;
 for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=L(`M${240+Math.cos(a)*140} ${300+Math.sin(a)*140} L${240+Math.cos(a)*190} ${300+Math.sin(a)*190}`,8,C.cha);}
 s+=`<g filter="url(#contorno)" transform="translate(${o.nuvem||0} 0)">${P('M600 260 Q620 200 690 210 Q720 160 790 190 Q860 170 880 230 Q930 240 920 280 L600 280 Z',C.papel,0)}</g>`;
 s+=`<g filter="url(#contorno)">`;
 [[60,880,90],[170,870,70],[930,860,100],[1040,880,70],[480,890,60]].forEach(([x,y,r])=>s+=E(x,y,r,r*.9,C.ardosia,0));
 s+=P('M600 900 L600 760 L640 710 L680 760 L720 700 L760 760 L800 710 L840 760 L840 900 Z',C.sepia,0)+R(650,640,22,90,C.sepia,0)+R(790,650,22,80,C.sepia,0);
 for(let i=0;i<4;i++)s+=R(616+i*56,790,24,34,C.papel,0);
 s+='</g>';
 const cores=[C.verde,C.cha,C.verde,C.cha,C.verde,C.cha,C.verde,C.cha,C.verde];
 for(let i=0;i<9;i++){const b0=-700+i*276,b1=b0+276,t0=120+i*93,t1=t0+93;s+=P(`M${t0} 920 L${t1} 920 L${b1} 1920 L${b0} 1920 Z`,cores[i],0);if(i%3===1)s+=tonal(`M${t0} 920 L${t1} 920 L${b1} 1920 L${b0} 1920 Z`);}
 for(let i=0;i<=9;i++){const b=-700+i*276,t=120+i*93;s+=L(`M${t} 920 L${b} 1920`,10,C.papel);}
 s+=R(0,900,1080,22,C.verde,0)+L('M0 920 L1080 920',5);
 let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 for(let i=0;i<46;i++){const x=rnd()*1120-20,y=1700+rnd()*240,h=120+rnd()*120,lean=rnd()*30-10+Math.sin((o.vento||0)+x*.012)*10;
  s+=L(`M${x} ${y} L${x+h*.9} ${y+h*.22}`,8,K,'opacity=".15"');
  s+=L(`M${x} ${y} Q${x+lean} ${y-h*.6} ${x+lean*1.4} ${y-h}`,4)+E(x+lean*1.4,y-h-14,9,22,C.cha,3,`transform="rotate(${lean} ${x+lean*1.4} ${y-h-14})"`);}
 s+=P('M806 1610 L822 1610 L1060 1690 L1040 1700 Z',K,0,'opacity=".25"');
 s+=`<g filter="url(#contorno)">${R(800,1360,20,250,C.sepia,0)}${R(712,1290,196,100,C.papel,0)}</g>`+T(810,1352,34,'PARCELA 7',K,'text-anchor="middle" font-weight="900" font-family="Georgia,serif"');
 return s+texturaQuadro;
}
function reuniao(o={}){
 let s=R(0,0,1080,1920,C.ardosia,0);
 for(let x=90;x<1080;x+=180)s+=L(`M${x} 0 L${x} 1480`,4,K,'opacity=".22"');
 s+=P('M0 0 L420 0 L120 1480 L0 1480 Z',C.papel,0,'opacity=".08"');
 s+=`<g filter="url(#contorno)">${R(110,250,860,540,K,0)}${R(140,280,800,480,'#2A2622',0)}</g>`;
 [[200,140],[300,190],[400,110],[500,250],[600,180],[700,300],[800,220]].forEach(([x,h])=>s+=R(x,700-h,64,h,C.papel,0,'opacity=".9"'));
 s+=L('M170 480 L910 480',7,C.vermelho,`stroke-dasharray="26 16" opacity="${o.linha??1}"`)+T(170,360,64,'p = 0,05',C.amarelo,'text-anchor="start" font-weight="900" font-family="Arial Black,Arial,sans-serif"');
 s+=R(0,1480,1080,440,K,0)+L('M0 1560 L1080 1560 M0 1700 L1080 1700',3,C.ardosia,'opacity=".7"');
 s+=`<g filter="url(#contorno)">`;
 [180,540,900].forEach(x=>s+=P(`M${x-90} 1500 L${x-80} 1290 Q${x} 1270 ${x+80} 1290 L${x+90} 1500 Z`,'#2A2622',0));
 s+=P('M40 1440 L1040 1440 L1080 1640 L0 1640 Z',C.sepia,0)+R(0,1636,1080,44,C.sepia,0)+'</g>';
 s+=tonal('M0 1680 L1080 1680 L1080 1760 L0 1760 Z');
 s+=G('rotate(-6 300 1530)',R(220,1490,170,110,C.papel,4))+G('rotate(4 420 1540)',R(340,1500,170,110,C.papel,4))+L('M250 1520 L360 1514 M250 1544 L340 1540 M370 1532 L480 1538',3,C.ardosia);
 s+=G('translate(800 1570) scale(.9)',xicara({vf:o.vf}));
 return s+texturaQuadro;
}

