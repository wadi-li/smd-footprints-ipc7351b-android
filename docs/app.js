const LIB={
R:{name:"Резистор",pfx:"RESC",items:[
["0402","1005",1.00,0.05,0.50,0.05,0.25,0.10,0.40,"Yageo RC0402"],
["0603","1608",1.60,0.10,0.80,0.10,0.25,0.15,0.55,"Yageo RC0603"],
["0805","2012",2.00,0.10,1.25,0.10,0.35,0.20,0.60,"Yageo RC0805"],
["0612","1632",1.60,0.15,3.10,0.15,0.30,0.15,0.50,"Vishay MCW 0612 AT (выводы по длинной стороне)"],
["1206","3216",3.10,0.10,1.60,0.10,0.45,0.20,0.65,"Yageo RC1206"],
["1210","3225",3.10,0.10,2.60,0.15,0.50,0.20,0.65,"Yageo RC1210"],
["2010","5025",5.00,0.10,2.50,0.15,0.55,0.20,0.65,"Yageo RC2010"],
["2512","6332",6.35,0.10,3.10,0.15,0.60,0.20,0.65,"Yageo RC2512"]]},
C:{name:"Конденсатор",pfx:"CAPC",items:[
["0402","1005",1.00,0.05,0.50,0.05,0.30,0.10,0.55,"KEMET"],
["0603","1608",1.60,0.15,0.80,0.15,0.35,0.15,0.95,"KEMET"],
["0805","2012",2.00,0.20,1.25,0.20,0.50,0.25,1.45,"KEMET"],
["1206","3216",3.20,0.20,1.60,0.20,0.50,0.25,1.80,"KEMET"],
["1210","3225",3.20,0.20,2.50,0.20,0.50,0.25,2.75,"KEMET"],
["1808","4520",4.70,0.50,2.00,0.20,0.60,0.35,2.20,"KEMET"],
["1810","4525",4.50,0.30,2.50,0.20,0.60,0.35,2.50,"размеры приняты (нет данных производителя)"],
["1812","4532",4.50,0.30,3.20,0.30,0.60,0.35,2.80,"KEMET"],
["2010","5025",5.00,0.30,2.50,0.20,0.60,0.35,2.50,"размеры приняты (нет данных производителя)"],
["2220","5750",5.70,0.40,5.00,0.40,0.60,0.35,2.80,"KEMET"]]},
L:{name:"Дроссель",pfx:"INDC",items:[
["0402","1005",1.00,0.05,0.50,0.05,0.25,0.10,0.55,"TDK MLZ1005"],
["0603","1608",1.60,0.15,0.80,0.15,0.30,0.20,0.95,"TDK MLZ1608"],
["0805","2012",2.00,0.20,1.25,0.20,0.50,0.30,1.35,"TDK MLZ2012 (вывод принят)"],
["1008","2520",2.50,0.20,2.00,0.20,0.50,0.25,2.05,"типовые размеры (Coilcraft 1008 — сверить с даташитом)"],
["1206","3216",3.20,0.20,1.60,0.20,0.50,0.30,1.20,"типовые размеры — сверить с даташитом"],
["1210","3225",3.20,0.20,2.50,0.20,0.50,0.30,2.00,"типовые размеры — сверить с даташитом"],
["1812","4532",4.50,0.30,3.20,0.20,0.60,0.30,3.20,"типовые размеры — сверить с даташитом"]]},
T:{name:"Танталовый",pfx:"CAPMP",mold:true,items:[
["AVX R","2012-12",2.05,0.20,1.30,0.20,0.50,0.30,1.20,"Kyocera AVX TAJ (W: +0,2/−0,1 → ±0,2; A: +0,3/−0,2 → ±0,3; H — макс.)",1.00,0.10],
["AVX P","2012-15",2.05,0.20,1.35,0.20,0.50,0.30,1.50,"Kyocera AVX TAJ (W: +0,2/−0,1 → ±0,2; A: +0,3/−0,2 → ±0,3; H — макс.)",1.00,0.10],
["AVX K","3216-10",3.20,0.20,1.60,0.20,0.80,0.30,1.00,"Kyocera AVX TAJ (W: +0,2/−0,1 → ±0,2; A: +0,3/−0,2 → ±0,3; H — макс.)",1.20,0.20],
["KEMET S","3216-12",3.20,0.20,1.60,0.20,0.80,0.30,1.20,"KEMET T491 (S: +0,2/−0,3 → ±0,3)",1.20,0.10],
["KEMET A","3216-18",3.20,0.20,1.60,0.20,0.80,0.30,1.80,"KEMET T491 (S: +0,2/−0,3 → ±0,3)",1.20,0.10],
["KEMET T","3528-12",3.50,0.20,2.80,0.20,0.80,0.30,1.20,"KEMET T491 (S: +0,1/−0,3 → ±0,3)",2.20,0.10],
["KEMET M","3528-15",3.50,0.20,2.80,0.20,0.80,0.30,1.50,"KEMET T491 (допуск S не указан — принят ±0,3, как у B и T)",2.20,0.10],
["KEMET B","3528-21",3.50,0.20,2.80,0.20,0.80,0.30,2.10,"KEMET T491 (S: +0,1/−0,3 → ±0,3)",2.20,0.10],
["KEMET U","6032-15",6.00,0.30,3.20,0.20,1.30,0.30,1.50,"KEMET T491",2.20,0.10],
["AVX F","6032-20",6.00,0.20,3.20,0.20,1.30,0.30,2.00,"Kyocera AVX TAJ (W: +0,2/−0,1 → ±0,2; A: +0,3/−0,2 → ±0,3; H — макс.)",2.20,0.20],
["KEMET C","6032-28",6.00,0.30,3.20,0.30,1.30,0.30,2.80,"KEMET T491",2.20,0.10],
["KEMET W","7343-15",7.30,0.30,4.30,0.30,1.30,0.30,1.50,"KEMET T491",2.40,0.10],
["KEMET V","7343-20",7.30,0.30,4.30,0.30,1.30,0.30,2.00,"KEMET T491",2.40,0.10],
["KEMET D","7343-31",7.30,0.30,4.30,0.30,1.30,0.30,3.10,"KEMET T491",2.40,0.10],
["KEMET X","7343-43",7.30,0.30,4.30,0.30,1.30,0.30,4.30,"KEMET T491",2.40,0.10],
["KEMET E","7360-38",7.30,0.30,6.00,0.30,1.30,0.30,3.80,"KEMET T491",4.10,0.10],
["AVX V","7361-38",7.30,0.20,6.10,0.20,1.30,0.30,3.75,"Kyocera AVX TAJ (W: +0,2/−0,1 → ±0,2; A: +0,3/−0,2 → ±0,3; H — макс.)",3.10,0.20],
["AVX U","7361-43",7.30,0.20,6.10,0.20,1.30,0.30,4.30,"Kyocera AVX TAJ (W: +0,2/−0,1 → ±0,2; A: +0,3/−0,2 → ±0,3; H — макс.)",3.10,0.20]]},
P:{name:"Полимерный",pfx:"CAPMP",mold:true,items:[
["T520 A","3216-18",3.20,0.20,1.60,0.20,0.80,0.30,1.80,"KEMET T520 (тантал-полимер)",1.20,0.10],
["T520 T","3528-12",3.50,0.20,2.80,0.20,0.80,0.30,1.20,"KEMET T520 (тантал-полимер)",2.20,0.10],
["T520 M","3528-15",3.50,0.20,2.80,0.20,0.80,0.30,1.50,"KEMET T520 (тантал-полимер)",2.20,0.10],
["T520 B","3528-21",3.50,0.20,2.80,0.20,0.80,0.30,2.00,"KEMET T520 (тантал-полимер)",2.20,0.10],
["POSCAP B1","3528-11",3.50,0.20,2.80,0.20,0.80,0.20,1.20,"Panasonic POSCAP TPC",2.20,0.10],
["POSCAP B15","3528-14",3.50,0.20,2.80,0.20,0.80,0.20,1.50,"Panasonic POSCAP TQC",2.20,0.10],
["POSCAP B2","3528-19",3.50,0.20,2.80,0.20,0.80,0.20,2.00,"Panasonic POSCAP TPE",2.20,0.10],
["POSCAP B2S","3528-19",3.50,0.20,2.80,0.20,0.80,0.30,2.00,"Panasonic POSCAP TPSF",2.20,0.10],
["T520 U","6032-15",6.00,0.30,3.20,0.20,1.30,0.30,1.50,"KEMET T520 (тантал-полимер)",2.20,0.10],
["T520 L","6032-19",6.00,0.30,3.20,0.20,1.30,0.30,1.90,"KEMET T520 (тантал-полимер)",2.20,0.10],
["T520 C","6032-28",6.00,0.30,3.20,0.30,1.30,0.30,2.80,"KEMET T520 (тантал-полимер)",2.20,0.10],
["SP-Cap MC","6032-19",6.00,0.20,3.20,0.20,1.30,0.30,2.10,"Panasonic SP-Cap MC (полимер-алюминий)",1.80,0.10],
["T520 Q","7343-12",7.30,0.30,4.30,0.30,1.30,0.30,1.20,"KEMET T520 (тантал-полимер)",2.40,0.10],
["POSCAP D12","7343-12",7.30,0.20,4.30,0.20,1.30,0.20,1.20,"Panasonic POSCAP TQC (не для новых разработок)",2.40,0.10],
["POSCAP D15","7343-14",7.30,0.20,4.30,0.20,1.30,0.20,1.50,"Panasonic POSCAP TQC",2.40,0.10],
["POSCAP D15E","7343-14",7.30,0.30,4.30,0.20,1.10,0.20,1.50,"Panasonic POSCAP TPE",2.40,0.10],
["T520 W","7343-15",7.30,0.30,4.30,0.30,1.30,0.30,1.50,"KEMET T520 (тантал-полимер)",2.40,0.10],
["POSCAP D2E","7343-18",7.30,0.30,4.30,0.20,1.30,0.20,1.90,"Panasonic POSCAP TPE",2.40,0.10],
["T520 V","7343-19",7.30,0.30,4.30,0.30,1.30,0.30,1.90,"KEMET T520 (тантал-полимер)",2.40,0.10],
["POSCAP D2","7343-19",7.30,0.20,4.30,0.20,1.30,0.20,2.00,"Panasonic POSCAP TQC",2.40,0.10],
["T520 D","7343-31",7.30,0.30,4.30,0.30,1.30,0.30,3.10,"KEMET T520 (тантал-полимер)",2.40,0.10],
["POSCAP D3L","7343-28",7.30,0.30,4.30,0.20,1.30,0.20,3.00,"Panasonic POSCAP TPE",2.40,0.10],
["POSCAP D4","7343-38",7.30,0.30,4.30,0.20,1.30,0.20,4.00,"Panasonic POSCAP TPE",2.40,0.10],
["T520 Y","7343-40",7.30,0.30,4.30,0.30,1.30,0.30,4.00,"KEMET T520 (тантал-полимер)",2.40,0.10],
["T520 X","7343-43",7.30,0.30,4.30,0.30,1.30,0.30,4.30,"KEMET T520 (тантал-полимер)",2.40,0.10],
["SP-Cap SR","7343-10",7.30,0.20,4.30,0.20,1.30,0.30,1.00,"Panasonic SP-Cap SR (полимер-алюминий)",2.40,0.10],
["SP-Cap CS","7343-11",7.30,0.20,4.30,0.20,1.30,0.30,1.20,"Panasonic SP-Cap CS / SS / FD (полимер-алюминий)",2.40,0.10],
["SP-Cap CT","7343-14",7.30,0.20,4.30,0.20,1.30,0.30,1.50,"Panasonic SP-Cap CT / ST (полимер-алюминий)",2.40,0.10],
["SP-Cap CD","7343-18",7.30,0.20,4.30,0.20,1.30,0.30,1.90,"Panasonic SP-Cap CD / SL (полимер-алюминий)",2.40,0.10],
["SP-Cap CX","7343-19",7.30,0.20,4.30,0.20,1.30,0.30,2.00,"Panasonic SP-Cap CX / SX / HX (полимер-алюминий)",2.40,0.10],
["SP-Cap CY","7343-28",7.30,0.20,4.30,0.20,1.30,0.30,3.00,"Panasonic SP-Cap CY / SY / UD (полимер-алюминий)",2.40,0.10],
["SP-Cap UE","7343-42",7.30,0.20,4.30,0.20,1.30,0.30,4.30,"Panasonic SP-Cap UE (полимер-алюминий)",2.40,0.10],
["T520 H","7360-20",7.30,0.30,6.00,0.30,1.30,0.30,2.00,"KEMET T520 (тантал-полимер)",4.10,0.10]]}
};
const J={
big:{A:{t:0.55,h:0.00,s:0.05,c:0.50},B:{t:0.35,h:0.00,s:0.00,c:0.25},C:{t:0.15,h:0.00,s:-0.05,c:0.10}},
small:{A:{t:0.20,h:0.00,s:0.05,c:0.20},B:{t:0.10,h:0.00,s:0.00,c:0.15},C:{t:0.00,h:0.00,s:-0.05,c:0.10}},
mold:{A:{t:0.25,h:0.80,s:0.01,c:0.50},B:{t:0.15,h:0.50,s:-0.05,c:0.25},C:{t:0.07,h:0.20,s:-0.10,c:0.10}}
};
const LV=[["A","Level A — Most","ручной монтаж, макс. галтели"],["B","Level B — Nominal","стандартный автоматический монтаж"],["C","Level C — Least","сверхплотный автоматический монтаж"]];
const SUF={A:"M",B:"N",C:"L"};
const NOTE="* — размер изменён относительно расчётного в бо́льшую сторону: площадка увеличена так, чтобы корпус элемента не выступал за её пределы (В ≥ Wmax, Z ≥ Lmax).";
const E=1e-9;
const r05=v=>Math.round((v+E)/0.05)*0.05;
const c05=v=>Math.ceil((v-E)/0.05)*0.05;
const f2=v=>(Math.abs(v)<5e-4?0:v).toFixed(2);
const f3=v=>{let s=(Math.abs(v)<5e-4?0:v).toFixed(3);return s.endsWith("0")?s.slice(0,-1):s};
const fc=v=>f3(v).replace(".",",");
let type="R";
const $=id=>document.getElementById(id);
function calc(d,lv,F,P){
  const mold=d.W1!=null;
  const jj=(mold?J.mold:d.L<1.5?J.small:J.big)[lv];
  const jz=mold?jj.h:jj.t,jg=mold?jj.t:jj.h;
  const Lmin=d.L-d.Lt,Lmax=d.L+d.Lt,Wmin=d.W-d.Wt,Wmax=d.W+d.Wt,Tmin=d.T-d.Tt,Tmax=d.T+d.Tt;
  const CL=2*d.Lt,CW=2*d.Wt,CT=2*d.Tt;
  const Smin=Lmin-2*Tmax,Smax=Lmax-2*Tmin,CS=Smax-Smin;
  const CSr=Math.sqrt(CL*CL+2*CT*CT),SmaxR=Smax-(CS-CSr)/2;
  const Wpm=mold?d.W1-d.W1t:Wmin,CWp=mold?2*d.W1t:CW;
  const Z=Lmin+2*jz+Math.sqrt(CL*CL+F*F+P*P);
  const G=SmaxR-2*jg-Math.sqrt(CSr*CSr+F*F+P*P);
  const X=Wpm+2*jj.s+Math.sqrt(CWp*CWp+F*F+P*P);
  let Y=r05((Z-G)/2),Xr=r05(X),h=r05((Z+G)/4);
  let gap=2*h-Y,Zt=2*h+Y;
  const raw={Y,X:Xr,h,gap,Z:Zt,Zc:Z,Gc:G,Xc:X};
  const fl={X:false,Y:false,h:false,Z:false};
  if(!mold&&Xr<Wmax-E){Xr=c05(Wmax);fl.X=true;}
  if(Zt<Lmax-E){Y=c05((Lmax-gap)/2);h=(gap+Y)/2;Zt=gap+2*Y;fl.Y=fl.h=fl.Z=true;}
  const cx=c05(Math.max(Zt,Lmax)+2*jj.c),cy=c05(Math.max(Xr,Wmax)+2*jj.c);
  return {Y,X:Xr,h,gap,Z:Zt,cx,cy,fl,raw,jj,jz,jg,mold,Lmax,Wmax,Smin,Smax};
}
function ipcName(pfx,d,lv){const p2=n=>String(n).padStart(2,"0"),k=d.W1!=null?1e-6:0;return pfx+p2(Math.round(d.L*10-k))+p2(Math.round(d.W*10-k))+"X"+p2(Math.round(d.H*100))+SUF[lv];}
function itemToD(it){const d={L:it[2],Lt:it[3],W:it[4],Wt:it[5],T:it[6],Tt:it[7],H:it[8]};if(it.length>10){d.W1=it[10];d.W1t=it[11];}return d;}
function svg(d,r){
  const Wd=330,Hd=200;
  const ext=Math.max(r.cx,d.L+d.Lt)+0.2,eyt=Math.max(r.cy,d.W+d.Wt)+0.2;
  const s=Math.min(Wd/ext,Hd/eyt),cx=Wd/2+10,cy=Hd/2+10;
  const R=(x,y,w,h,st)=>`<rect x="${(cx+x*s).toFixed(1)}" y="${(cy+y*s).toFixed(1)}" width="${(w*s).toFixed(1)}" height="${(h*s).toFixed(1)}" ${st}/>`;
  let o=`<svg class="fp" viewBox="0 0 ${Wd+20} ${Hd+20}" xmlns="http://www.w3.org/2000/svg">`;
  o+=R(-r.cx/2,-r.cy/2,r.cx,r.cy,'fill="none" style="stroke:var(--cys)" stroke-dasharray="4 3" stroke-width="1"');
  const ps='style="fill:var(--padf);stroke:var(--pads)" fill-opacity="0.85"';
  o+=R(-r.h-r.Y/2,-r.X/2,r.Y,r.X,ps);o+=R(r.h-r.Y/2,-r.X/2,r.Y,r.X,ps);
  const Lm=d.L+d.Lt,Wm=d.W+d.Wt,Tm=d.T;
  o+=R(-Lm/2,-Wm/2,Lm,Wm,'fill="none" style="stroke:var(--bodys)" stroke-width="1.6"');
  const Wt1=d.W1!=null?d.W1:Wm;
  o+=R(-Lm/2,-Wt1/2,Tm,Wt1,'style="fill:var(--bodys)" fill-opacity="0.25"');
  o+=R(Lm/2-Tm,-Wt1/2,Tm,Wt1,'style="fill:var(--bodys)" fill-opacity="0.25"');
  if(d.W1!=null){o+=R(-Lm/2+Tm+0.1,-Wm/2,Math.min(0.3,Lm*0.06),Wm,'style="fill:var(--bodys)" fill-opacity="0.6"');
    o+=`<text x="${(cx-r.h*s).toFixed(1)}" y="${(cy-r.X/2*s+16).toFixed(1)}" font-size="16" font-weight="700" text-anchor="middle" style="fill:var(--ink)">+</text>`;}
  o+=`<line x1="${cx-4}" y1="${cy}" x2="${cx+4}" y2="${cy}" style="stroke:var(--cross)"/><line x1="${cx}" y1="${cy-4}" x2="${cx}" y2="${cy+4}" style="stroke:var(--cross)"/>`;
  o+=`<text x="6" y="${Hd+15}" font-size="10" style="fill:var(--mut)">${d.W1!=null?"площадки (+ анод) • корпус max • courtyard (пунктир)":"площадки • корпус Lmax×Wmax • courtyard (пунктир)"}</text></svg>`;
  return o;
}
function readD(){const d={L:+$("L").value,Lt:+$("Lt").value,W:+$("W").value,Wt:+$("Wt").value,T:+$("T").value,Tt:+$("Tt").value,H:+$("H").value};if(LIB[type].mold){d.W1=+$("W1").value;d.W1t=+$("W1t").value;}return d;}
function FP(){return [+$("F").value,+$("P").value];}
function curItem(){return LIB[type].items[+$("size").value];}
function fillSizes(){const sel=$("size");sel.innerHTML="";LIB[type].items.forEach((it,i)=>{const o=document.createElement("option");o.value=i;o.textContent=it[0]+" ("+it[1]+")";sel.appendChild(o);});}
function loadItem(){
  const it=curItem();
  const m=!!LIB[type].mold;$("w1row").hidden=!m;
  $("tlab").textContent=m?"Вывод T (длина вывода под корпусом)":"Вывод T (металлизация снизу)";
  $("wlab").textContent=m?"Ширина корпуса W (для courtyard)":"Ширина W (поперёк оси)";
  [["L",2],["Lt",3],["W",4],["Wt",5],["T",6],["Tt",7],["H",8]].concat(m?[["W1",10],["W1t",11]]:[]).forEach(([k,i])=>$(k).value=it[i].toFixed(2));
  $("src").innerHTML="Источник размеров: <b>"+it[9]+"</b>. Поля можно редактировать под конкретный партномер — расчёт обновится.";
  render();
}
function edited(){const it=curItem(),d=readD();return ["L","Lt","W","Wt","T","Tt","H"].some((k,i)=>Math.abs(d[k]-it[i+2])>1e-6)||(d.W1!=null&&(Math.abs(d.W1-it[10])>1e-6||Math.abs(d.W1t-it[11])>1e-6));}
const st=f=>f?"*":"";
function cell(v,flag,dig){return (dig===3?f3(v):f2(v))+(flag?'<span class="corr">*</span>':'');}
function render(){
  const d=readD(),[F,P]=FP();
  $("Lmin").textContent=f2(d.L-d.Lt);$("Lmax").textContent=f2(d.L+d.Lt);
  $("Wmin").textContent=f2(d.W-d.Wt);$("Wmax").textContent=f2(d.W+d.Wt);
  $("Tmin").textContent=f2(d.T-d.Tt);$("Tmax").textContent=f2(d.T+d.Tt);
  $("Hmax").textContent=f2(d.H);
  if(d.W1!=null){$("W1min").textContent=f2(d.W1-d.W1t);$("W1max").textContent=f2(d.W1+d.W1t);}
  $("Smin").textContent=f2(d.L-d.Lt-2*(d.T+d.Tt));$("Smax").textContent=f2(d.L+d.Lt-2*(d.T-d.Tt));
  let html="",anyC=false;
  LV.forEach(([lv,title,sub])=>{
    const r=calc(d,lv,F,P);const fl=r.fl;if(fl.X||fl.Y)anyC=true;
    const warn=r.gap<0.2?'<div class="warn">Зазор между площадками &lt; 0,20 мм — проверьте технологические нормы производителя ПП.</div>':'';
    html+=`<div class="lvl"><h3>${title}</h3><div class="sub">${sub} • J<sub>T</sub>=${f2(r.jj.t)}, J<sub>H</sub>=${f2(r.jj.h)}, J<sub>S</sub>=${f2(r.jj.s)}, courtyard ${f2(r.jj.c)}${r.mold?" • табл. 3-13 (CAPMP)":""}</div>
    <div style="margin-bottom:6px">Имя: <span class="name">${ipcName(LIB[type].pfx,d,lv)}</span></div>
    <table>
    <tr><th>Параметр</th><th>Итог</th><th>Расчёт</th></tr>
    <tr><td class="l">Площадка Ш × В</td><td>${cell(r.Y,fl.Y)} × ${cell(r.X,fl.X)}</td><td>${f2(r.raw.Y)} × ${f2(r.raw.X)}</td></tr>
    <tr><td class="l">±X центра</td><td>${cell(r.h,fl.h,3)}</td><td>${f2(r.raw.h)}</td></tr>
    <tr><td class="l">Расстояние между центрами</td><td>${cell(2*r.h,fl.h,3)}</td><td>${f2(2*r.raw.h)}</td></tr>
    <tr><td class="l">Зазор G</td><td>${f2(r.gap)}</td><td>${f2(r.raw.gap)}</td></tr>
    <tr><td class="l">Общая длина Z</td><td>${cell(r.Z,fl.Z)}</td><td>${f2(r.raw.Z)}</td></tr>
    <tr><td class="l">Courtyard</td><td>${f2(r.cx)} × ${f2(r.cy)}</td><td>—</td></tr>
    <tr><td class="l small">Z / G / X до округл.</td><td colspan="2" class="small">${f3(r.raw.Zc)} / ${f3(r.raw.Gc)} / ${f3(r.raw.Xc)}</td></tr>
    </table>${warn}${svg(d,r)}</div>`;
  });
  $("levels").innerHTML=html;
  const moldN=d.W1!=null?'<p>Формованный полярный корпус (CAPMP, IPC-7351B табл. 3-13): Z считается с J<sub>H</sub> (пятка, снаружи), G — с J<sub>T</sub> (носок, под корпусом), ширина площадки X — по ширине вывода W1. Площадка 1 — анод (+). Коррекция ширины по Wmax не применяется: вывод уже корпуса.</p>':'';
  $("footnote").innerHTML=moldN+(anyC?'<p class="corr" style="font-weight:600">* Размер изменён относительно расчётного в бо́льшую сторону: площадка увеличена так, чтобы корпус элемента не выступал за её пределы (ширина площадки ≥ Wmax, общая длина Z ≥ Lmax). Удлинение выполнено наружу, зазор между площадками сохранён.</p>':'<p>Для выбранного элемента коррекция не потребовалась.</p>');
  renderSummary(F,P);
}
function renderSummary(F,P){
  let h='<tr><th rowspan="2">Типоразмер</th><th rowspan="2">Корпус L×W</th>';
  LV.forEach(([lv])=>h+=`<th colspan="3">Level ${lv}</th>`);
  h+='</tr><tr>';LV.forEach(()=>h+='<th>Площадка Ш×В</th><th>±X</th><th>Зазор</th>');h+='</tr>';
  LIB[type].items.forEach(it=>{
    const d=itemToD(it);
    h+=`<tr><td>${it[0]} (${it[1]})</td><td>${f2(d.L)}±${f2(d.Lt)} × ${f2(d.W)}±${f2(d.Wt)}${d.W1!=null?` (W1 ${f2(d.W1)})`:""}</td>`;
    LV.forEach(([lv])=>{const r=calc(d,lv,F,P);h+=`<td>${cell(r.Y,r.fl.Y)} × ${cell(r.X,r.fl.X)}</td><td>${cell(r.h,r.fl.h,3)}</td><td>${f2(r.gap)}</td>`;});
    h+='</tr>';
  });
  $("summary").innerHTML=h;
}
function renderJ(){
  let h='<tr><th>Группа</th><th>Level</th><th>J<sub>T</sub> (носок)</th><th>J<sub>H</sub> (пятка)</th><th>J<sub>S</sub> (бок)</th><th>Courtyard</th></tr>';
  [["big","Чип ≥ 0603 (1608)"],["small","Чип < 0603 (1608)"],["mold","Формованные CAPMP (табл. 3-13)"]].forEach(([g,n])=>["A","B","C"].forEach(lv=>{
    h+=`<tr><td>${n}</td><td>${lv}</td>`+["t","h","s","c"].map(k=>`<td><input type="number" step="0.01" data-g="${g}" data-l="${lv}" data-k="${k}" value="${J[g][lv][k].toFixed(2)}"></td>`).join("")+'</tr>';
  }));
  $("jtab").innerHTML=h;
  $("jtab").querySelectorAll("input").forEach(i=>i.addEventListener("input",e=>{const t=e.target;J[t.dataset.g][t.dataset.l][t.dataset.k]=+t.value;render();}));
}
function toast(t){const e=$("toast");e.textContent=t;e.classList.add("show");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("show"),1800);}
function copyText(t,msg){
  if(window.AndroidBridge){try{AndroidBridge.copy(t);toast(msg);}catch(e){toast("Ошибка копирования");}return;}
  const fb=()=>{const ta=document.createElement("textarea");ta.value=t;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();
    let ok=false;try{ok=document.execCommand("copy");}catch(e){}document.body.removeChild(ta);toast(ok?msg:"Не удалось скопировать — браузер запретил доступ к буферу");};
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(()=>toast(msg),fb);}else fb();
}
function download(name,text,mime){
  if(window.AndroidBridge){AndroidBridge.saveFile(name,(mime||"text/plain").split(";")[0],text);return;}
  const b=new Blob([text],{type:mime||"text/plain;charset=utf-8"});const a=document.createElement("a");
  a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);toast("Файл сохранён: "+name);
}
const stamp=()=>{const d=new Date(),p=n=>String(n).padStart(2,"0");return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+"_"+p(d.getHours())+p(d.getMinutes());};
function curLabel(){const it=curItem();return LIB[type].name+" "+it[0]+" ("+it[1]+")";}
function mdCurrent(){
  const d=readD(),[F,P]=FP();let any=false;
  let s=`## ${curLabel()} — IPC-7351B\n\n`;
  s+=`Корпус: L = ${f2(d.L)} ± ${f2(d.Lt)}, W = ${f2(d.W)} ± ${f2(d.Wt)}, T = ${f2(d.T)} ± ${f2(d.Tt)}${d.W1!=null?`, W1 = ${f2(d.W1)} ± ${f2(d.W1t)}`:""}, Hmax = ${f2(d.H)} мм${edited()?" (изменено пользователем)":""}. F = ${F}, P = ${P}.\n\n`;
  s+="| Параметр | Level A | Level B | Level C |\n|---|---|---|---|\n";
  const R={};["A","B","C"].forEach(l=>{R[l]=calc(d,l,F,P);if(R[l].fl.X||R[l].fl.Y)any=true;});
  const row=(n,fn)=>s+=`| ${n} | ${["A","B","C"].map(l=>fn(R[l],l)).join(" | ")} |\n`;
  row("Имя IPC",(r,l)=>ipcName(LIB[type].pfx,d,l));
  row("Площадка Ш × В, мм",r=>f2(r.Y)+st(r.fl.Y)+" × "+f2(r.X)+st(r.fl.X));
  row("±X центра, мм",r=>f3(r.h)+st(r.fl.h));
  row("Между центрами, мм",r=>f3(2*r.h)+st(r.fl.h));
  row("Зазор G, мм",r=>f2(r.gap));
  row("Общая длина Z, мм",r=>f2(r.Z)+st(r.fl.Z));
  row("Courtyard, мм",r=>f2(r.cx)+" × "+f2(r.cy));
  if(d.W1!=null)s+="\nФормованный полярный корпус (CAPMP, IPC-7351B табл. 3-13). Площадка 1 — анод (+).\n";
  if(any)s+="\n"+NOTE.replace("*","\\*")+"\n";
  return s;
}
function rowsFor(t,F,P){const out=[];LIB[t].items.forEach(it=>{const d=itemToD(it);["A","B","C"].forEach(l=>{out.push({t,it,d,l,r:calc(d,l,F,P)});});});return out;}
const HDR=["Тип","Типоразмер EIA","Метрич.","L","±L","W","±W","T","±T","W1 вывода","±W1","Hmax","Level","Имя IPC","Площадка Ш","Площадка В","±X центра","Между центрами","Зазор G","Z","Courtyard X","Courtyard Y","Коррекция","Источник"];
function rowArr(o){
  const {t,it,d,l,r}=o,n=fc;
  return [LIB[t].name,it[0],it[1],n(d.L),n(d.Lt),n(d.W),n(d.Wt),n(d.T),n(d.Tt),d.W1!=null?n(d.W1):"",d.W1!=null?n(d.W1t):"",n(d.H),l,ipcName(LIB[t].pfx,d,l),
    n(r.Y)+st(r.fl.Y),n(r.X)+st(r.fl.X),n(r.h)+st(r.fl.h),n(2*r.h)+st(r.fl.h),n(r.gap),n(r.Z)+st(r.fl.Z),n(r.cx),n(r.cy),(r.fl.X||r.fl.Y)?"да":"",it[9]];
}
function csv(types){
  const [F,P]=FP();const q=v=>/[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;
  let s=HDR.join(";")+"\n";
  types.forEach(t=>rowsFor(t,F,P).forEach(o=>s+=rowArr(o).map(q).join(";")+"\n"));
  s+="\n"+q(NOTE)+"\n"+q(`F = ${F}; P = ${P}; размеры в мм; IPC-7351B`)+"\n";
  return "\ufeff"+s;
}
function tsvSummary(){const [F,P]=FP();let s=HDR.join("\t")+"\n";rowsFor(type,F,P).forEach(o=>s+=rowArr(o).join("\t")+"\n");return s+"\n"+NOTE+"\n";}
function jsonCur(){
  const d=readD(),[F,P]=FP(),it=curItem();
  const lv={};["A","B","C"].forEach(l=>{const r=calc(d,l,F,P);lv[l]={name:ipcName(LIB[type].pfx,d,l),J:r.jj,pad_length:+f3(r.Y),pad_width:+f3(r.X),center_x:+f3(r.h),pitch:+f3(2*r.h),gap:+f3(r.gap),Z:+f3(r.Z),courtyard:[+f3(r.cx),+f3(r.cy)],corrected:r.fl,calculated:{Z:+r.raw.Zc.toFixed(4),G:+r.raw.Gc.toFixed(4),X:+r.raw.Xc.toFixed(4),pad_length:+f3(r.raw.Y),pad_width:+f3(r.raw.X),center_x:+f3(r.raw.h)}};});
  return JSON.stringify({standard:"IPC-7351B",units:"mm",type:LIB[type].name,size:it[0],metric:it[1],source:it[9],edited:edited(),body:d,F,P,levels:lv,note:NOTE},null,2);
}
function kicad(l){
  const d=readD(),[F,P]=FP(),r=calc(d,l,F,P),nm=ipcName(LIB[type].pfx,d,l),it=curItem();
  const n=v=>(+v.toFixed(4)).toString();
  const fy=Math.max(r.cy/2,(d.W+d.Wt)/2)+0.6;
  const corr=(r.fl.X||r.fl.Y)?" Pads enlarged vs calculated (no body overhang).":"";
  const ref={R:"R**",C:"C**",L:"L**",T:"C**",P:"C**"}[type],kind={R:"Resistor SMD",C:"Capacitor SMD",L:"Inductor SMD",T:"Capacitor Molded Polarized (Tantalum)",P:"Capacitor Molded Polarized (Polymer)"}[type];
  const mold=d.W1!=null,sx=-(r.Z/2+0.15),sy=r.X/2;
  const pol=mold?`  (fp_line (start ${n(sx)} ${n(-sy)}) (end ${n(sx)} ${n(sy)})
    (stroke (width 0.12) (type solid)) (layer "F.SilkS"))
  (fp_text user "+" (at ${n(-r.h)} ${n(-(sy+0.6))}) (layer "F.SilkS")
    (effects (font (size 0.8 0.8) (thickness 0.12))))
  (fp_line (start ${n(-d.L/2+0.4)} ${n(-d.W/2)}) (end ${n(-d.L/2+0.4)} ${n(d.W/2)})
    (stroke (width 0.1) (type solid)) (layer "F.Fab"))
`:"";
  return `(footprint "${nm}"
  (version 20221018)
  (generator "ipc7351b_reference")
  (layer "F.Cu")
  (descr "${kind} ${it[0]} (${it[1]} Metric), IPC-7351B Level ${l}, body ${n(d.L)}x${n(d.W)} mm${mold?`, terminal ${n(d.W1)} mm, pad 1 = anode (+)`:""}.${corr}")
  (tags "${it[0]} ${it[1]} IPC-7351B Level${l}")
  (attr smd)
  (fp_text reference "${ref}" (at 0 ${n(-fy)}) (layer "F.SilkS")
    (effects (font (size 1 1) (thickness 0.15))))
  (fp_text value "${nm}" (at 0 ${n(fy)}) (layer "F.Fab")
    (effects (font (size 1 1) (thickness 0.15))))
  (fp_rect (start ${n(-d.L/2)} ${n(-d.W/2)}) (end ${n(d.L/2)} ${n(d.W/2)})
    (stroke (width 0.1) (type solid)) (fill none) (layer "F.Fab"))
  (fp_rect (start ${n(-r.cx/2)} ${n(-r.cy/2)}) (end ${n(r.cx/2)} ${n(r.cy/2)})
    (stroke (width 0.05) (type solid)) (fill none) (layer "F.CrtYd"))
${pol}  (pad "1" smd rect (at ${n(-r.h)} 0) (size ${n(r.Y)} ${n(r.X)}) (layers "F.Cu" "F.Paste" "F.Mask"))
  (pad "2" smd rect (at ${n(r.h)} 0) (size ${n(r.Y)} ${n(r.X)}) (layers "F.Cu" "F.Paste" "F.Mask"))
)
`;
}
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function inl(s){
  s=esc(s);const codes=[];
  s=s.replace(/`([^`]+)`/g,(m,c)=>{codes.push(c);return "\u0000"+(codes.length-1)+"\u0000";});
  s=s.replace(/\\\*/g,"&#42;").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>");
  return s.replace(/\u0000(\d+)\u0000/g,(m,i)=>"<code>"+codes[i]+"</code>");
}
function mdToHtml(md){
  const L=md.replace(/\r/g,"").split("\n");let o="",i=0;
  while(i<L.length){
    let ln=L[i];
    if(/^```/.test(ln)){let b=[];i++;while(i<L.length&&!/^```/.test(L[i]))b.push(L[i++]);i++;o+="<pre><code>"+esc(b.join("\n"))+"</code></pre>";continue;}
    let m=ln.match(/^(#{1,6})\s+(.*)$/);if(m){o+=`<h${m[1].length}>${inl(m[2])}</h${m[1].length}>`;i++;continue;}
    if(/^\s*\|/.test(ln)){let rows=[];while(i<L.length&&/^\s*\|/.test(L[i]))rows.push(L[i++]);
      const cells=r=>r.trim().replace(/^\||\|$/g,"").split("|").map(c=>c.trim());
      o+="<table><tr>"+cells(rows[0]).map(c=>"<th>"+inl(c)+"</th>").join("")+"</tr>";
      rows.slice(2).forEach(r=>o+="<tr>"+cells(r).map(c=>"<td>"+inl(c)+"</td>").join("")+"</tr>");o+="</table>";continue;}
    if(/^\s*-\s+/.test(ln)){o+="<ul>";while(i<L.length&&/^\s*-\s+/.test(L[i]))o+="<li>"+inl(L[i++].replace(/^\s*-\s+/,""))+"</li>";o+="</ul>";continue;}
    if(/^\s*\d+\.\s+/.test(ln)){o+="<ol>";while(i<L.length&&/^\s*\d+\.\s+/.test(L[i]))o+="<li>"+inl(L[i++].replace(/^\s*\d+\.\s+/,""))+"</li>";o+="</ol>";continue;}
    if(!ln.trim()){i++;continue;}
    let p=[];while(i<L.length&&L[i].trim()&&!/^(#|```|\s*\||\s*-\s|\s*\d+\.\s)/.test(L[i]))p.push(L[i++]);
    o+="<p>"+inl(p.join(" "))+"</p>";
  }
  return o;
}
const MD=()=>(window.MD_SRC||"# Инструкция не загружена").trim()+"\n";
function setTheme(t){document.documentElement.setAttribute("data-theme",t);$("themeBtn").textContent=t==="dark"?"☀ Светлая":"☾ Тёмная";if(window.AndroidBridge&&AndroidBridge.setDark)AndroidBridge.setDark(t==="dark");}
window.androidBack=function(){const m=$("modal");if(m.classList.contains("open")){m.classList.remove("open");return true;}return false;};
setTheme("light");
$("themeBtn").onclick=()=>setTheme(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark");
document.querySelectorAll("#typeSeg button").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll("#typeSeg button").forEach(x=>x.classList.remove("on"));b.classList.add("on");type=b.dataset.t;fillSizes();loadItem();}));
$("size").addEventListener("change",loadItem);
["L","Lt","W","Wt","T","Tt","H","W1","W1t","F","P"].forEach(k=>$(k).addEventListener("input",render));
$("reset").addEventListener("click",()=>{$("F").value="0.05";$("P").value="0.025";loadItem();});
$("cpCur").onclick=()=>copyText(mdCurrent(),"Текущий элемент скопирован (Markdown)");
$("cpSum").onclick=()=>copyText(tsvSummary(),"Сводная таблица скопирована (TSV)");
$("dlCsvType").onclick=()=>download(`IPC7351B_${LIB[type].pfx}_${stamp()}.csv`,csv([type]),"text/csv;charset=utf-8");
$("dlCsvAll").onclick=()=>download(`IPC7351B_all_${stamp()}.csv`,csv(["R","C","L","T","P"]),"text/csv;charset=utf-8");
$("dlJson").onclick=()=>download(`${ipcName(LIB[type].pfx,readD(),"B").slice(0,-1)}_${stamp()}.json`,jsonCur(),"application/json");
$("dlKicad").onclick=()=>{const l=$("kLvl").value;download(ipcName(LIB[type].pfx,readD(),l)+".kicad_mod",kicad(l),"application/octet-stream");};
const dlmd=()=>download("IPC7351B_instruction.md",MD(),"text/markdown;charset=utf-8");
$("dlMd").onclick=dlmd;$("mdDl").onclick=dlmd;
$("mdCopy").onclick=()=>copyText(MD(),"Инструкция скопирована (Markdown)");
$("helpBtn").onclick=()=>{$("mdView").innerHTML=mdToHtml(MD());$("modal").classList.add("open");};
$("mClose").onclick=()=>$("modal").classList.remove("open");
$("modal").addEventListener("click",e=>{if(e.target.id==="modal")$("modal").classList.remove("open");});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("modal").classList.remove("open");});
renderJ();fillSizes();loadItem();
if("serviceWorker" in navigator&&/^https?:/.test(location.protocol)&&!window.AndroidBridge){navigator.serviceWorker.register("sw.js").catch(()=>{});}
