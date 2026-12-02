/* Cenas animadas: cada função recebe o tempo local t (s) e a duração d da tomada e devolve o SVG do quadro. */
const lerp=(a,b,t)=>a+(b-a)*t,cl=t=>Math.max(0,Math.min(1,t));
const ease=t=>{t=cl(t);return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2},eout=t=>{t=cl(t);return 1-Math.pow(1-t,3)},seg=(t,a,b)=>cl((t-a)/(b-a));
const blink=(t,ts)=>ts.some(x=>t>=x&&t<x+.09);
const atR=(x,y,s,inner,flip,t)=>G(`translate(${x} ${y}) scale(${flip?-s:s} ${(s*(1+Math.sin((t||0)*2.6)*.008)).toFixed(4)})`,inner);
function maoLado(sx,sy,hx,hy,a,X,Y,sc,flip){const r=-a*Math.PI/180,vx=hx-sx,vy=hy-sy,rx=vx*Math.cos(r)-vy*Math.sin(r),ry=vx*Math.sin(r)+vy*Math.cos(r);return[X+(flip?-1:1)*sc*(sx+rx),Y+sc*(sy+ry)];}
const SALA=o=>semTex(()=>salaCha(o||{}));
const CHECKS=[[-165,-44],[-55,-44],[55,-44],[165,-44],[-190,8],[-65,8],[65,8],[190,8]];
function fundoZenital(){let s=R(0,0,1080,1920,C.papel,0);for(let i=0;i<1920;i+=80)s+=R(0,i,1080,26,C.ardosia,0,'opacity=".12"');for(let i=0;i<1080;i+=80)s+=R(i,0,26,1920,C.ardosia,0,'opacity=".12"');
 return s+P('M160 330 L1020 420 L1000 1300 L200 1240 Z',K,0,'opacity=".18"')+ink(E(540,770,400,560,C.sepia,0))+E(540,770,360,520,C.cha,4);}
function livroAberto(banda){let s=R(0,0,1080,1920,C.sepia,0)+P('M150 470 L1010 450 L1020 1300 L180 1320 Z',K,0,'opacity=".25"');
 s+=ink(P('M110 430 L540 460 L540 1270 L100 1240 Z',C.papel,0)+P('M540 460 L970 430 L980 1240 L540 1270 Z',C.papel,0))+L('M540 460 L540 1270',6);
 s+=T(320,540,40,'TABLE IV',K,'text-anchor="middle" font-weight="800" font-family="Georgia,serif"');
 for(let i=0;i<10;i++)s+=L(`M160 ${600+i*56} L${480-(i%3)*40} ${604+i*56}`,6,K,'opacity=".35"');
 s+=T(320,1200,46,'1925',C.vermelho,'text-anchor="middle" font-weight="800" font-family="Georgia,serif"');
 return s+G('translate(760 1150) scale(1.35)',tabela({carimbo:false}))+R(560,1040,400,44,C.vermelho,0,`opacity="${(.3*banda).toFixed(2)}"`);}
function carimbador(y){return ink(R(500,y-230,80,150,C.sepia,0,'rx="14"')+E(540,y-240,62,36,C.sepia,0)+R(420,y-90,240,60,C.sepia,0)+R(430,y-34,220,30,C.vermelho,0));}
const rastro=(n,seed)=>{let s='',r=seed||3;for(let i=0;i<n;i++){r=r*16807%2147483647;const y=(r%1920),w=200+(r%600);r=r*16807%2147483647;s+=R(r%1080-100,y,w,6+(r%14),K,0,'opacity=".35"');}return s;};

const SC={
1:(t,d)=>{const dx=-70*eout(seg(t,.3,1.6));return cam(lerp(3,3.5,ease(t/d)),760,1370,SALA({mesaVazia:true})+at(730+dx,1414,1,xicara({vf:t*5}))+ink(P(`M1040 1326 L${866+dx} 1370 L${868+dx} 1402 L1046 1384 Z`,C.papel)+E(852+dx,1388,18,16,C.papel,4))+(t>.3&&t<1.6?L(`M${626+dx} 1372 L${588+dx} 1372 M${630+dx} 1396 L${578+dx} 1396 M${634+dx} 1420 L${596+dx} 1420`,4,K,'opacity=".6"'):''));},
2:(t,d)=>cam(lerp(2.2,2.45,ease(t/d)),640,1150,SALA({vf:t*5})+atR(640,1700,1.5,bristol('frente',t<1?'neutro':'confiante',{cabeca:lerp(10,-6,eout(seg(t,0,.6))),olhar:t<.6?[-1.2,0]:[0,0],piscar:blink(t,[2.2])}),false,t)),
3:(t,d)=>cam(1.6,540,lerp(600,1320,ease(t/d)),campo({vento:t*3,nuvem:t*40}).replace(texturaQuadro,'')),
4:(t,d)=>{const fx=lerp(300,620,t/d),ph=t*Math.PI*4,pa=Math.sin(ph)*16,bob=-Math.abs(Math.sin(ph))*8;let fumo='';
 for(let i=0;i<3;i++){const k=(t*.8+i/3)%1;fumo+=E(fx+(84+k*40)*1.25,1640+bob-1.25*(452+k*170),8+k*16,8+k*16,C.papel,3,`opacity="${(1-k).toFixed(2)}"`);}
 return cam(1.4,fx+60,1230,campo({vento:t*3+2,nuvem:90+t*40}).replace(texturaQuadro,'')+atR(fx,1640+bob,1.25,fisher('perfil','pensativo',{bracoE:-pa*.7,passo:pa,piscar:blink(t,[1.4])}),false,t)+fumo);},
5:(t,d)=>{const ang=t*360,r=ang*Math.PI/180,kx=130+50*Math.cos(r)+58*Math.sin(r),ky=-60+50*Math.sin(r)-58*Math.cos(r),dig=String(1407000+Math.floor(t*12)*1373).slice(-8);
 return cam(lerp(2.6,3,ease(t/d)),600,1340,SALA({mesaVazia:true})+at(560,1420,1.1,calculadora({manivela:ang,digitos:dig}))+ink(E(560+kx*1.1,1420+ky*1.1,18,16,C.papel,4)));},
6:(t,d)=>cam(lerp(1.9,2.25,ease(t/d)),540,1150,campo({vento:t*3}).replace(texturaQuadro,'')+atR(540,1860,1.7,fisher('frente','pensativo',{olhar:Math.floor(t/.8)%2?[1.3,0]:[-1.3,0],piscar:blink(t,[1.9])}),false,t)),
7:(t,d)=>{const a=lerp(30,70,eout(seg(t,0,.7))),b=lerp(10,150,eout(seg(t,.5,1.1))),[hx,hy]=maoLado(0,-398,10,-230,a,300,1660,1.45,false);
 return cam(1.35,540,1200,SALA({mesaVazia:true})+atR(300,1660,1.45,fisher('perfil',t>1.5?'surpreso':'satisfeito',{bracoE:a,cachimbo:false}),false,t)+at(hx,hy+22,.8,xicara({vf:t*5}))+atR(800,1660,1.45,bristol('perfil','cetico',{bracoE:b,cabeca:t>1.2?Math.sin(t*28)*5:0}),true,t));},
8:(t,d)=>{const talk=t>.3&&t<1.5&&Math.floor(t*6)%2===0;return cam(lerp(2.1,2.35,ease(t/d)),590,1130,SALA({vf:t*5})+atR(620,1760,1.6,bristol('perfil',talk?'falando':'confiante',{bracoE:lerp(0,120,eout(seg(t,0,.45))),piscar:blink(t,[1.6])}),true,t));},
9:(t,d)=>{const rot=lerp(15,55,eout(seg(t,0,.5))),pour=t>.45,w=Math.sin(t*20)*5,st=pour?L(`M686 1262 Q${690+w} 1300 640 1370`,24)+L(`M686 1262 Q${690+w} 1300 640 1370`,14,'#F7F0DF'):'';
 return cam(2.6,620,lerp(1240,1340,ease(t/d)),SALA({mesaVazia:true})+at(620,1430,1,xicara({vapor:false,leite:t>1.1,vazia:!pour}))+st+G(`translate(560 1290) rotate(${rot})`,leiteira()));},
10:(t,d)=>{const sh=t<.4?Math.sin(t*80)*10*(1-t/.4):0;return cam(lerp(1.6,2.6,eout(seg(t,0,.25))),540+sh,1080,SALA({vf:t*5})+atR(540,1860,1.7,fisher('frente',t<.2?'neutro':'cetico',{cabeca:t>.5?-4:0,piscar:blink(t,[1.3])}),false,t));},
11:(t,d)=>{const pos=[[360,380],[720,380],[360,640],[720,640],[360,900],[720,900],[360,1160],[720,1160]],sw=[[0,.8,0,3],[.8,1.6,4,1],[1.6,2.4,6,2],[2.4,3.2,5,7]];
 const occ=[0,1,2,3,4,5,6,7],mv={};
 for(const[s0,s1,a,b]of sw){if(t>=s1){[occ[a],occ[b]]=[occ[b],occ[a]];}else if(t>=s0){const e=ease((t-s0)/(s1-s0));mv[occ[a]]=[a,b,e];mv[occ[b]]=[b,a,e];}}
 let s=fundoZenital();
 for(let sl=0;sl<8;sl++){const c=occ[sl];let x=pos[sl][0],y=pos[sl][1];
  if(mv[c]){const[f,to,e]=mv[c],dx=pos[to][0]-pos[f][0],dy=pos[to][1]-pos[f][1],n=Math.hypot(dx,dy)||1,k=Math.sin(e*Math.PI)*110*(f<to?1:-1);x=pos[f][0]+dx*e-dy/n*k;y=pos[f][1]+dy*e+dx/n*k;}
  s+=xicaraTopo(x,y,[0,3,4,7].includes(c));}
 return s;},
12:(t,d)=>{const up=eout(seg(t,0,.6)),cy=1176+lerp(90,0,up);return cam(lerp(2.15,2.35,ease(t/d)),590,1130,SALA({vf:t*5})+atR(620,1760,1.6,bristol('perfil',t<1.1?'degustando':'confiante',{bracoE:0,cabeca:-5*up,olhar:[-1,0]}),true,t)+ink(P(`M640 1240 L582 ${cy+10} L600 ${cy-10} L660 1214 Z`,C.papel))+G(`rotate(${-14*up} 540 ${cy-6})`,at(540,cy,.9,xicara({vf:t*5})))+ink(E(584,cy-6,18,20,C.papel,4)));},
13:(t,d)=>{let s=SALA({mesaVazia:true})+at(540,1400,.9,bandeja());const n=Math.max(0,Math.min(8,Math.floor((t-.05)/.11)+1));
 CHECKS.slice(0,n).forEach(([x,y],i)=>{const sc=i===n-1&&t<.9?1.3:1;s+=G(`translate(${540+x*.9} ${1330+y*.9}) scale(${sc})`,check(0,0));});
 const sh=t>.92&&t<1.25?Math.sin(t*90)*10:0;
 s+=atR(230,1700,1.35,fisher('frente','surpreso',{piscar:blink(t,[1.3])}),false,t)+atR(860,1700,1.35,bristol('frente','triunfante',{bracoD:lerp(6,140,eout(seg(t,.2,.6)))}),false,t);
 return cam(1.3,540+sh,1180,s);},
14:(t,d)=>{const k=Math.floor(seg(t,.15,2.3)*41),fim=t>2.5;const LN=[[-200,24,16],[-148,28,11],[-90,30,12]];let r=k,px=-100,py=-200;
 for(const[y,fs,len]of LN){if(r<=len){px=-100+r*fs*.52;py=y;break;}r-=len;px=-100+len*fs*.52;py=y;}
 if(fim){px=90;py=-70;}
 const tx=540+px*3,ty=1250+py*3+Math.sin(t*40)*6;
 let s=R(0,0,1080,1920,C.sepia,0)+tonal('M0 0 L1080 0 L1080 1920 L0 1920 Z')+at(540,1250,3,caderno({k:fim?99:k}));
 s+=G(`translate(${tx} ${ty}) rotate(28)`,ink(R(-17,-370,34,320,C.cha,0)+P('M-17 -50 L17 -50 L0 0 Z',C.papel)+R(-17,-380,34,24,C.vermelho,0)))+ink(E(tx+16,ty-40,24,22,C.papel,4));
 return cam(1.5,540,lerp(760,1150,ease(t/d)),s);},
15:(t,d)=>{const pop=t<.3?0:t<.45?1.25:1+Math.sin(t*5)*.03;let p='';
 if(pop)p=G(`translate(540 690) scale(${pop.toFixed(3)})`,E(0,-30,170,170,C.amarelo,0,'opacity=".25"')+`<text x="0" y="70" text-anchor="middle" font-size="300" font-style="italic" font-weight="900" font-family="Georgia,serif" fill="${C.amarelo}" stroke="${K}" stroke-width="14" paint-order="stroke">p</text>`);
 return cam(lerp(2.1,1.6,ease(t/d)),540,1050,SALA()+R(0,0,1080,1920,K,0,'opacity=".45"')+p+atR(540,1860,1.7,fisher('frente',t<1.3?'surpreso':'satisfeito',{cabeca:Math.sin(t*2)*2}),false,t));},
16:(t,d)=>{const e=ease(seg(t,0,2.6));let s=R(0,0,1080,1920,C.papel,0);
 for(let r=0;r<10;r++)for(let c=0;c<7;c++){const dest=r===5&&c===3,x=150+c*130,y=240+r*100;s+=dest?G(`translate(${x} ${y-20}) scale(${(1+Math.abs(Math.sin(t*5))*.25).toFixed(3)}) translate(${-x} ${-(y-20)})`,miniXicara(x,y,true)):miniXicara(x,y,false);}
 return cam(lerp(3.2,1,e),540,lerp(740,960,e),s);},
17:(t,d)=>{const f=Math.cos(Math.PI*ease(seg(t,0,.6))),z=ease(seg(t,.7,2.7));let s=livroAberto(cl((t-.8)/.3));
 if(t<.6){const xr=540+430*f;s+=ink(P(`M540 460 L${xr} ${445-15*Math.abs(f)} L${xr+(f>0?10:-10)} 1240 L540 1270 Z`,f>0?C.papel:'#E4D6B8',0))+L('M540 460 L540 1270',6);}
 return cam(lerp(1.08,1.9,z),lerp(560,760,z),lerp(880,1050,z),s);},
18:(t,d)=>{const hit=.4,off=t<hit?-700*Math.pow(1-t/hit,2):-200*ease(seg(t,hit+.3,hit+.8)),sh=t>=hit&&t<hit+.3?Math.sin(t*90)*14:0;
 let s=R(0,0,1080,1920,C.sepia,0)+at(540,1150,3,tabela({carimbo:t>=hit}));
 if(t>=hit&&t<hit+.45)for(let i=0;i<10;i++){const a=i*Math.PI/5;s+=L(`M${540+Math.cos(a)*360} ${480+Math.sin(a)*130} L${540+Math.cos(a)*450} ${480+Math.sin(a)*175}`,8);}
 s+=carimbador(470+off);
 return G(`translate(${sh} ${sh*.5})`,s);},
19:(t,d)=>{const ang=t<.9?lerp(0,-60,ease(t/.9)):t<2.2?lerp(-60,60,ease((t-.9)/1.3)):lerp(60,20,ease((t-2.2)/1));
 return cam(1.3,lerp(470,640,ease(t/d)),1170,SALA({vf:t*5})+mostrador(720,760,ang)+atR(330,1700,1.4,fisher('frente',t<2.6?'pensativo':'satisfeito',{bracoD:100+Math.sin(t*3)*4,olhar:[1.2,-.8],piscar:blink(t,[1.5])}),false,t));},
20:(t,d)=>cam(1.3,540,lerp(700,1220,ease(t/d)),reuniao({linha:Math.floor(t*3)%2?1:.2,vf:t*5}).replace(texturaQuadro,'')),
21:(t,d)=>cam(lerp(2,2.3,ease(t/d)),540,1120,semTex(()=>reuniao({vf:t*5}))+atR(540,1880,1.7,gestor('frente','duvida',{olhar:t<1.4?[.6,1.3]:[0,0],cabeca:t<1.4?4:0,piscar:blink(t,[1.6,3])}),false,t)),
22:(t,d)=>cam(lerp(1.7,1.4,ease(seg(t,0,2.5))),540,1230,semTex(()=>reuniao({vf:t*5}))+atR(540,1800,1.45,gestor('frente',t<.7?'duvida':'decidido',{bracoD:lerp(18,-6,eout(seg(t,.2,.9))),piscar:blink(t,[1.8])}),false,t))
};

/* Quadro completo no tempo global t, com transições. */
function quadro(t){
 let i=SHOTS.findIndex(s=>t<s.t1);if(i<0)i=SHOTS.length-1;
 const s=SHOTS[i],d=s.t1-s.t0,lt=Math.min(d,t-s.t0);let g=SC[s.n](lt,d);
 const prev=SHOTS[i-1];
 if(prev&&/Chicote/.test(prev.trans)&&lt<.25){const e=eout(lt/.25);g=G(`translate(${((1-e)*1080).toFixed(0)} 0)`,g)+rastro(14,s.n*7);}
 if(/Chicote/.test(s.trans)&&d-lt<.17){const e=ease(1-(d-lt)/.17);g=G(`translate(${(-e*1080).toFixed(0)} 0)`,g)+rastro(14,s.n*3);}
 if(prev&&/Fusão/.test(prev.trans)&&lt<.34){g+=`<g opacity="${(1-lt/.34).toFixed(2)}">${SC[prev.n](prev.t1-prev.t0,prev.t1-prev.t0)}</g>`;}
 const lg=s.leg.find(l=>t>=l[0]&&t<l[1])||(t>=s.t1-1e-6?s.leg[s.leg.length-1]:null);
 return {g,leg:lg?lg[2]:'',legT:lg?t-lg[0]:0,shot:s.n};
}
