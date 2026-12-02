/* Composições de referência das 22 tomadas. Mundo de 1080 × 1920; a câmera é um grupo transformado. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const cam=(s,cx,cy,inner)=>{cx=clamp(cx,540/s,1080-540/s);cy=clamp(cy,960/s,1920-960/s);return G(`translate(540 960) scale(${s}) translate(${-cx} ${-cy})`,inner);};
const semTex=f=>f().replace(texturaQuadro,'');
const ink=inner=>`<g filter="url(#contorno)">${inner}</g>`;
const at=(x,y,s,inner,flip)=>G(`translate(${x} ${y}) scale(${flip?-s:s} ${s})`,inner);

function legenda(txt){
 const w=txt.split(' ');let lines=[txt];
 if(txt.length>13&&w.length>1){let best=null;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),m=Math.max(a.length,b.length);if(!best||m<best[0])best=[m,a,b];}lines=[best[1],best[2]];}
 const maxLen=Math.max(...lines.map(l=>l.length)),fs=Math.min(118,Math.floor(840/(maxLen*.72))),lh=fs*1.08,y0=1350-(lines.length-1)*lh/2+fs*.35;
 return lines.map((l,i)=>`<text x="540" y="${(y0+i*lh).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="900" font-family="Arial Black,Arial,Helvetica,sans-serif" fill="#F4C543" stroke="#1B1714" stroke-width="${Math.round(fs*.17)}" stroke-linejoin="round" paint-order="stroke">${l.toUpperCase()}</text>`).join('');
}

function xicaraTopo(x,y,leite,dest){
 const liq=dest?C.amarelo:(leite?'#D9AE72':C.cha);
 return P(`M${x+20} ${y+20} L${x+150} ${y+60} L${x+120} ${y+96} Z`,K,0,'opacity=".18"')+E(x,y,92,92,C.papel,6)+R(x+52,y-14,46,28,C.papel,6,'rx="12"')+E(x,y,62,62,C.papel,6)+E(x,y,48,48,liq,4);
}
function miniXicara(x,y,dest){
 const f=dest?C.amarelo:C.papel;
 return E(x,y,40,9,f,4)+P(`M${x-26} ${y-44} L${x+26} ${y-44} Q${x+24} ${y-10} ${x+12} ${y-6} L${x-12} ${y-6} Q${x-24} ${y-10} ${x-26} ${y-44} Z`,f,4)+L(`M${x+24} ${y-36} Q${x+42} ${y-34} ${x+38} ${y-20} Q${x+34} ${y-12} ${x+20} ${y-16}`,5)+E(x,y-44,26,6,dest?C.vermelho:C.cha,3);
}
function check(x,y){return L(`M${x-26} ${y} L${x-6} ${y+22} L${x+30} ${y-26}`,22)+L(`M${x-26} ${y} L${x-6} ${y+22} L${x+30} ${y-26}`,12,C.amarelo);}
function mostrador(cx,cy,ang){
 let s=P(`M${cx-230} ${cy} A230 230 0 0 1 ${cx+230} ${cy} Z`,C.papel,6);
 [[-60,'0,01'],[0,'0,05'],[60,'0,10']].forEach(([a,t])=>{const r=a*Math.PI/180,x1=cx+Math.sin(r)*170,y1=cy-Math.cos(r)*170,x2=cx+Math.sin(r)*210,y2=cy-Math.cos(r)*210;s+=L(`M${x1} ${y1} L${x2} ${y2}`,6)+T(cx+Math.sin(r)*120,cy-Math.cos(r)*120+12,34,t,a===0?C.vermelho:K,'text-anchor="middle" font-weight="800" font-family="Georgia,serif"');});
 const r=ang*Math.PI/180;s+=L(`M${cx} ${cy} L${cx+Math.sin(r)*190} ${cy-Math.cos(r)*190}`,12,C.vermelho)+E(cx,cy,22,22,K,0);
 return ink(s);
}

const FRAMES={
1:()=>cam(3.4,760,1370,semTex(salaCha)+ink(P('M1040 1326 L866 1370 L868 1402 L1046 1384 Z',C.papel)+E(852,1388,18,16,C.papel,4))+L('M626 1372 L588 1372 M630 1396 L578 1396 M634 1420 L596 1420',4,K,'opacity=".6"')),
2:()=>cam(2.3,640,1150,semTex(salaCha)+at(640,1700,1.5,bristol('frente','confiante',{cabeca:-6}))),
3:()=>semTex(campo),
4:()=>cam(1.35,520,1250,semTex(campo)+at(440,1640,1.25,fisher('perfil','pensativo',{bracoE:30}))),
5:()=>cam(2.8,600,1340,semTex(salaCha)+at(560,1420,1.1,calculadora())+ink(E(758,1290,18,16,C.papel,4))+L('M720 1250 Q760 1220 800 1250',4,K,'opacity=".6"')),
6:()=>cam(2,540,1150,semTex(campo)+at(540,1860,1.7,fisher('frente','pensativo'))),
7:()=>cam(1.35,540,1200,semTex(salaCha)+at(300,1660,1.45,fisher('perfil','neutro',{bracoE:70,cachimbo:false}))+at(533,1178,.8,xicara())+at(800,1660,1.45,bristol('perfil','cetico',{bracoE:95}),true)),
8:()=>cam(2.2,590,1130,semTex(salaCha)+at(620,1760,1.6,bristol('perfil','confiante',{bracoE:120}),true)),
9:()=>cam(2.6,620,1320,semTex(salaCha)+at(620,1430,1,xicara({vapor:false}))+L('M686 1262 Q690 1300 640 1370',24)+L('M686 1262 Q690 1300 640 1370',14,'#F7F0DF')+G('translate(560 1290) rotate(55)',leiteira())),
10:()=>cam(2.6,540,1080,semTex(salaCha)+at(540,1860,1.7,fisher('frente','cetico'))),
11:()=>{let s=R(0,0,1080,1920,C.papel,0);for(let i=0;i<1920;i+=80)s+=R(0,i,1080,26,C.ardosia,0,'opacity=".12"');for(let i=0;i<1080;i+=80)s+=R(i,0,26,1920,C.ardosia,0,'opacity=".12"');
 s+=P('M160 330 L1020 420 L1000 1300 L200 1240 Z',K,0,'opacity=".18"')+ink(E(540,770,400,560,C.sepia,0))+E(540,770,360,520,C.cha,4);
 const pos=[[360,380],[720,380],[360,640],[720,640],[360,900],[720,900],[360,1160],[720,1160]];
 pos.forEach(([x,y],i)=>s+=xicaraTopo(x,y,[0,3,4,7].includes(i)));
 s+=L('M450 380 Q540 300 630 380',6,C.vermelho,'stroke-dasharray="16 12"')+L('M360 730 Q280 770 360 810',6,C.vermelho,'stroke-dasharray="16 12"')+L('M720 990 Q800 1030 720 1070',6,C.vermelho,'stroke-dasharray="16 12"');
 return s;},
12:()=>cam(2.2,590,1130,semTex(salaCha)+at(620,1760,1.6,bristol('perfil','degustando',{bracoE:0}),true)+ink(P('M640 1240 L582 1186 L600 1166 L660 1214 Z',C.papel))+G('rotate(-14 540 1170)',at(540,1176,.9,xicara()))+ink(E(584,1170,18,20,C.papel,4))),
13:()=>{let s=semTex(salaCha)+at(540,1400,.9,bandeja());const pos=[[-165,-44],[-55,-44],[55,-44],[165,-44],[-190,8],[-65,8],[65,8],[190,8]];pos.forEach(([x,y])=>s+=check(540+x*.9,1400+y*.9-70));
 s+=at(230,1700,1.35,fisher('frente','surpreso'))+at(860,1700,1.35,bristol('frente','triunfante',{bracoD:140}));return cam(1.3,540,1180,s);},
14:()=>{let s=R(0,0,1080,1920,C.sepia,0)+tonal('M0 0 L1080 0 L1080 1920 L0 1920 Z')+at(540,1250,3,caderno());
 s+=G('rotate(28 860 1000)',ink(R(845,700,34,320,C.cha,0)+P('M845 1020 L879 1020 L862 1070 Z',C.papel)+R(845,690,34,24,C.vermelho,0)))+ink(E(880,1090,22,20,C.papel,4));return s;},
15:()=>cam(1.6,540,1050,semTex(salaCha)+R(0,0,1080,1920,K,0,'opacity=".45"')+E(540,660,170,170,C.amarelo,0,'opacity=".25"')+`<text x="540" y="760" text-anchor="middle" font-size="300" font-style="italic" font-weight="900" font-family="Georgia,serif" fill="${C.amarelo}" stroke="${K}" stroke-width="14" paint-order="stroke">p</text>`+at(540,1860,1.7,fisher('frente','surpreso'))),
16:()=>{let s=R(0,0,1080,1920,C.papel,0);for(let r=0;r<10;r++)for(let c=0;c<7;c++){s+=miniXicara(150+c*130,240+r*100,r===5&&c===3);}return s;},
17:()=>{let s=R(0,0,1080,1920,C.sepia,0)+P('M150 470 L1010 450 L1020 1300 L180 1320 Z',K,0,'opacity=".25"');
 s+=ink(P('M110 430 L540 460 L540 1270 L100 1240 Z',C.papel,0)+P('M540 460 L970 430 L980 1240 L540 1270 Z',C.papel,0))+L('M540 460 L540 1270',6);
 s+=T(320,540,40,'TABLE IV',K,'text-anchor="middle" font-weight="800" font-family="Georgia,serif"');
 for(let i=0;i<10;i++)s+=L(`M160 ${600+i*56} L${480-(i%3)*40} ${604+i*56}`,6,K,'opacity=".35"');
 s+=T(320,1200,46,'1925',C.vermelho,'text-anchor="middle" font-weight="800" font-family="Georgia,serif"');
 s+=G('translate(760 1150) scale(1.35)',tabela({carimbo:false}))+R(600,940,320,70,C.vermelho,0,'opacity=".18"');
 return cam(1.08,560,880,s);},
18:()=>{let s=R(0,0,1080,1920,C.sepia,0)+at(540,1150,3,tabela());
 for(let i=0;i<10;i++){const a=i*Math.PI/5,cx=540,cy=480;s+=L(`M${cx+Math.cos(a)*360} ${cy+Math.sin(a)*130} L${cx+Math.cos(a)*440} ${cy+Math.sin(a)*170}`,8);}
 return s;},
19:()=>cam(1.3,560,1170,semTex(salaCha)+mostrador(720,760,48)+at(330,1700,1.4,fisher('frente','pensativo',{bracoD:100}))),
20:()=>semTex(reuniao),
21:()=>cam(2.1,540,1120,semTex(reuniao)+at(540,1880,1.7,gestor('frente','duvida'))),
22:()=>cam(1.4,540,1230,semTex(reuniao)+at(540,1800,1.45,gestor('frente','decidido',{bracoD:18})))
};
