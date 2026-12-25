
const M=[
["Aston Villa – Leeds","26/12 19:30",1.50,1.18,1,[44.5,27.1,28.4],[5.8,4.2],4.3,[-.25,1.88,2.02],[2.5,1.86,2.02],[2.18,3.50,3.25],"Villa bất bại 12 trận giải; João Gomes treo giò. Leeds có 2/8 trận sân khách trên 2,5 bàn.","Chấp 1,83 / 1,95; tài xỉu 2,5: 1,86 / 1,95"],
["Everton – Sunderland","26/12 22:00",1.54,.94,1,[51.3,27.1,21.6],[5.9,3.9],4.4,[-.5,1.90,2.00],[2.25,1.90,1.98],[1.89,3.45,4.30],"Everton không thắng 5 trận gần nhất, sân nhà thua 1/7. Sunderland thủng 15 bàn sau 8 trận sân khách.","Chấp 1,86 / 1,95; tài xỉu 2,5: 2,09 / 1,75"],
["Fulham – Brighton","26/12 22:00",1.10,1.70,1,[23.5,25.7,50.8],[4.5,5.3],4.7,[.5,1.99,1.91],[2.5,1.83,2.05],[4.00,3.70,1.89],"Fulham không thắng 5 trận. Brighton thủng 11 bàn sau 16 trận.","Chấp 1,90 / 1,91; tài xỉu 2,5: 1,78 / 2,05"],
["Tottenham – Bournemouth","26/12 22:00",1.46,1.22,0,[41.9,26.7,31.4],[6.0,4.7],4.3,[-.25,1.99,1.91],[2.75,1.97,1.91],[2.28,3.55,3.05],"Bournemouth: 10/11 trận sân khách có cả hai đội ghi bàn và trên 2,5 bàn.",""],
["Ipswich – Brentford","26/12 22:00",1.06,1.94,0,[20.3,22.5,57.2],[4.2,5.6],4.1,[.75,2.05,1.85],[3,1.95,1.93],[4.60,0,1.69],"Ipswich sa thải HLV ngày 20/12.","Tài xỉu 2,5: 1,60 / 2,25"],
["Hull – Liverpool","27/12 00:30",1.02,2.18,1,[16.6,20.3,63.1],[3.5,6.6],5.6,[1,1.95,1.95],[3,1.95,1.93],[5.40,4.50,1.56],"Hull chưa thua trận sân nhà nào mùa này.",""],
["Newcastle – Man City","27/12 03:00",1.34,1.94,1,[25.3,23.8,50.9],[4.4,5.8],4.8,[.5,1.99,1.91],[3,1.88,2.00],[3.70,3.95,1.90],"Newcastle vừa thắng Brentford 4-1; City thắng Hull 2-1.",""],
["Coventry – Chelsea","27/12 21:00",.98,1.90,0,[19.7,21.6,58.7],[4.0,5.8],3.6,[1,1.83,2.07],[3,1.90,1.98],[4.80,4.30,1.64],"Chelsea vừa thua Villa 0-2.","Chấp 1,81 / 2,01"],
["Man United – Nottingham Forest","27/12 23:30",1.58,1.18,0,[46.5,25.3,28.2],[5.8,4.3],4.3,[-.5,2.01,1.89],[3,2.02,1.86],[2.02,3.80,3.40],"Man United thủng 35 bàn sau 16 trận. Forest bất bại 5 trận gần nhất.",""],
["Crystal Palace – Arsenal","28/12 02:00",.78,2.14,0,[13,18.3,68.7],[3.4,6.1],3.9,[1.25,1.94,1.85],[3,0,0],[0,0,0],"Arsenal đầu bảng. Hệ số lấy từ bài nhận định, chưa có ảnh chụp.",""]];

const $=s=>document.querySelector(s),P=(l,k)=>{let r=Math.exp(-l);for(let i=1;i<=k;i++)r*=l/i;return r};
let S={bal:100,bets:[]},sel=null,arm=false,par={};const legs=b=>b.legs||[{match:b.match,o:b.o}];
try{const x=JSON.parse(localStorage.getItem("ao"));if(x&&Array.isArray(x.bets))S=x}catch(e){}
const save=()=>{try{localStorage.setItem("ao",JSON.stringify(S))}catch(e){}};
const corner=o=>o.k[0]=="c";
function cornerOpts(n){const [h,a]=M[n][0].split(" – "),[ch,ca]=M[n][6],L=Math.floor(ca-ch)+.5,T=Math.floor(ch+ca)+.5,f=v=>v>0?"+"+v:v;
return [["Góc: "+h+" "+f(L),"ch",L],["Góc: "+a+" "+f(-L),"ca",-L],["Góc: Tài "+T,"co",T],["Góc: Xỉu "+T,"cu",T]].map(([name,k,line])=>{const o={name,k,line,price:2};let w=0;for(let x=0;x<25;x++)for(let y=0;y<25;y++)if(result(o,x,y)>1)w+=P(ch,x)*P(ca,y);o.price=+(.95/w).toFixed(2);return o})}
function estimate(n,o){let A=0,B=0;for(let x=0;x<13;x++)for(let y=0;y<13;y++){const p=P(M[n][2],x)*P(M[n][3],y),b=result({...o,price:0},x,y);B+=p*b;A+=p*(result({...o,price:1},x,y)-b)}return{...o,price:+((.95-B)/A).toFixed(2),est:true}}
function opts(n){const m=M[n],[h,a]=m[0].split(" – "),L=m[8][0],T=m[9][0],f=v=>v>0?"+"+v:v;
return [[h+" "+f(L),"h",L,m[8][1]],[a+" "+f(-L),"a",-L,m[8][2]],["Tài "+T,"o",T,m[9][1]],["Xỉu "+T,"u",T,m[9][2]],[h+" thắng","1",0,m[10][0]],["Hòa","x",0,m[10][1]],[a+" thắng","2",0,m[10][2]]].map(([name,k,line,price])=>({name,k,line,price})).concat(cornerOpts(n)).map(o=>o.price>1?o:estimate(n,o))}
function result(o,x,y){const l=o.line,ls=l*4%2?[l-.25,l+.25]:[l];let r=0;const k=corner(o)?o.k[1]:o.k;for(const q of ls){const v=k=="h"?x-y+q:k=="a"?y-x+q:k=="o"?x+y-q:k=="u"?q-x-y:(k=="1"?x>y:k=="2"?x<y:x==y)?1:-1;r+=(v>0?o.price:v<0?0:1)/ls.length}return r}
function stats(n,o){let w=0,ev=0;const [lh,la]=corner(o)?M[n][6]:[M[n][2],M[n][3]];for(let x=0;x<25;x++)for(let y=0;y<25;y++){const p=P(lh,x)*P(la,y),r=result(o,x,y);if(r>1)w+=p;ev+=p*(r-1)}return{w:Math.round(w*100),ev:(ev*100).toFixed(1)}}
function draw(){$("#bal").textContent=S.bal.toFixed(0);
$("#board").innerHTML="<tr>"+["Trận","Chấp chủ","Chấp khách","Tài","Xỉu","Chủ","Hòa","Khách","Góc chấp chủ","Góc chấp khách","Góc tài","Góc xỉu"].map(t=>`<th>${t}</th>`).join("")+"</tr>"+M.map((m,n)=>`<tr><td>${m[0]}<br><small>${m[1]}</small></td>${opts(n).map((o,i)=>o.price>1?`<td><button data-p="${n},${i}" aria-pressed="${par[n]===i}" aria-label="${o.name} ${o.price}"><small style="color:inherit">${i<4||i>6?(i<2||i==7||i==8?(o.line>0?"+":"")+o.line:o.line):""}</small> <b>${o.price.toFixed(2)}${o.est?"*":""}</b></button></td>`:"<td><button disabled>thiếu</button></td>").join("")}</tr>`).join("");
$("#hist").innerHTML=S.bets.length?"<tr><th>Trận</th><th>Cửa</th><th>Điểm</th><th>Kết quả</th></tr>"+S.bets.map((b,i)=>{const L=legs(b),open=b.back===undefined;return `<tr><td>${L.map(l=>l.match).join("<br>")}</td><td>${b.legs?"<b>Xiên "+L.length+"</b><br>":""}${L.map(l=>l.o.name+" @"+l.o.price).join("<br>")}</td><td>${b.stake}</td><td>${open?L.map((l,j)=>`<input class="s${i}" placeholder="${corner(l.o)?"góc 6-4":"2-1"}" aria-label="${corner(l.o)?"Số góc":"Tỷ số"} ${l.match}">`).join("<br>")+` <button data-s="${i}">Chấm</button>`:`${b.score}<br><b style="color:${b.back<b.stake?"#b3261e":"#0b6b35"}">${b.back>b.stake?"Thắng +":b.back<b.stake?"Thua ":"Hòa "}${(b.back-b.stake).toFixed(1)}</b>`}</td></tr>`}).join(""):"<tr><td>Chưa có phiếu nào.</td></tr>";
$("#sel").innerHTML=sel?(()=>{const o=opts(sel[0])[sel[1]];return `${M[sel[0]][0]}<br><b>${o.name} @${o.price}</b><br><small>Kỳ vọng ${stats(sel[0],o).ev}%</small>`})():"<small>Bấm một hệ số trong bảng.</small>";
const keys=Object.keys(par),tot=keys.reduce((t,n)=>t*opts(+n)[par[n]].price,1);
$("#par").innerHTML=keys.length?keys.map(n=>`<div>${M[n][0]}: <b>${opts(+n)[par[n]].name}</b> @${opts(+n)[par[n]].price} <button data-x="${n}" aria-label="Bỏ ${M[n][0]}">×</button></div>`).join("")+`<p>${keys.length} trận, hệ số gộp <b>${tot.toFixed(2)}</b>${keys.length<2?"<br><small>Chọn thêm ít nhất 1 trận khác.</small>":`<br><small>Xác suất cả ${keys.length} trận đều có lời: ${(keys.reduce((t,n)=>t*stats(+n,opts(+n)[par[n]]).w/100,1)*100).toFixed(1)}%</small>`}</p>`:"<small>Chọn từ 2 trận, mỗi trận một cửa.</small>";
document.querySelectorAll("[data-p]").forEach(e=>e.onclick=()=>{const[n,i]=e.dataset.p.split(",").map(Number);if(par[n]===i){delete par[n];if(sel&&sel[0]===n)sel=null}else{par[n]=i;sel=[n,i]}$("#msg").textContent="";draw()});
document.querySelectorAll("[data-x]").forEach(e=>e.onclick=()=>{const n=+e.dataset.x;delete par[n];if(sel&&sel[0]===n)sel=null;draw()});
document.querySelectorAll("[data-s]").forEach(e=>e.onclick=()=>{const i=+e.dataset.s,b=S.bets[i],sc=[...document.querySelectorAll(".s"+i)].map(x=>x.value.match(/^\s*(\d+)\s*-\s*(\d+)\s*$/));if(sc.some(x=>!x)){$("#msg").textContent="Nhập đủ tỷ số dạng 2-1.";return}b.back=legs(b).reduce((t,l,j)=>t*result(l.o,+sc[j][1],+sc[j][2]),b.stake);b.score=sc.map((x,j)=>(corner(legs(b)[j].o)?"góc ":"")+x[1]+"-"+x[2]).join(", ");S.bal+=b.back;save();draw()})}
function place(sid,bet){const v=+$(sid).value;if(!(v>=1)||v>S.bal){$("#msg").textContent="Số điểm phải từ 1 đến số dư.";return}S.bal-=v;S.bets.push({...bet,stake:v});sel=null;par={};pad.hidden=true;save();$("#msg").textContent="Đã đặt.";draw();if($("#autorun").checked)run()}
$("#go").onclick=()=>{if(!sel){$("#msg").textContent="Chưa chọn cửa.";return}place("#st",{match:M[sel[0]][0],o:opts(sel[0])[sel[1]]})};
$("#pgo").onclick=()=>{const k=Object.keys(par);if(k.length<2){$("#msg").textContent="Cược xiên cần ít nhất 2 trận.";return}place("#pst",{legs:k.map(n=>({match:M[n][0],o:opts(+n)[par[n]]}))})};
$("#reset").onclick=e=>{if(!arm){arm=true;e.target.textContent="Bấm lần nữa để xóa hết";return}arm=false;e.target.textContent="Chơi lại từ đầu";S={bal:100,bets:[]};save();draw()};
const rnd=l=>{const L=Math.exp(-l);let k=0,p=Math.random();while(p>L){k++;p*=Math.random()}return k};
$("#auto").onclick=()=>{const picks=[[5,6],[7,6],[4,6],[0,1],[8,1],[2,2],[1,0],[6,1],[3,3]];if(S.bal<90){$("#msg").textContent="Cần ít nhất 90 điểm. Bấm Chơi lại từ đầu.";return}for(const[n,i]of picks){S.bal-=10;S.bets.push({match:M[n][0],o:opts(n)[i],stake:10})}save();$("#msg").textContent="Đã đặt 9 phiếu.";draw();if($("#autorun").checked)run()};
let timer=null;
function path(g){const ev=[];g.slice(0,4).forEach((list,i)=>list.forEach(x=>{const home=i%2==0,X=v=>home?v:100-v;
if(i<2)ev.push([x-1.1,X(70),10+Math.random()*40],[x-.5,X(86),18+Math.random()*24],[x,X(99),30],[x+1,X(99),30]);
else{const y=Math.random()<.5?1:59;ev.push([x-.7,X(99),y],[x+.2,X(99),y],[x+.7,X(91),30])}}));
const p=[[0,50,30]];for(let m=.6;m<90;m+=.6)if(!ev.some(e=>Math.abs(e[0]-m)<.7))p.push([m,8+Math.random()*84,5+Math.random()*50]);
return p.concat(ev.filter(e=>e[0]>0&&e[0]<90),[[90,50,30]]).sort((a,b)=>a[0]-b[0])}
const F=[[5,30],[20,9],[18,23],[18,37],[20,51],[36,9],[33,23],[33,37],[36,51],[47,22],[47,38]];
function pitch(p,g,t,h,aw){let j=1;while(j<p.length-1&&p[j][0]<t)j++;const a=p[j-1],b=p[j],f=Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0]||1))),x=a[1]+(b[1]-a[1])*f,y=a[2]+(b[2]-a[2])*f;
const lim=(v,m)=>Math.max(2,Math.min(m,v));
let cm,ci=[2,3].find(i=>(cm=g[i].find(m=>t>m-.9&&t<m+.4))!==undefined);
const homeAtt=ci!==undefined?ci==2:x>50,gx=homeAtt?100:0,dist=Math.abs(gx-x),push=ci!==undefined?1:Math.min(1,Math.max(0,(45-dist)/20));
const ATT=[[92,30],[48,14],[40,24],[40,36],[48,46],[20,9],[17,23],[24,36],[18,51],[8,25],[10,37]],DEF=[[2,30],[13,15],[9,24],[9,36],[13,45],[20,12],[17,26],[17,34],[20,48],[45,22],[40,40]];
const CA=[[92,30],[46,20],[9,27],[11,35],[46,40],[1,0],[7,22],[10,31],[18,30],[5,34],[6,27]],CD=[[2,30],[7,26],[6,31],[5,37],[8,21],[9,24],[9,36],[13,30],[16,20],[18,38],[42,30]];
const team=(away,color)=>{const att=homeAtt!=away,q=F.map(([px,py],i)=>{const bx=away?100-px:px,k=i?1:.08;
let cx=bx+(x-50)*.45*k,cy=py+(y-30)*.3*k;const [d,ty]=(ci!==undefined?(att?CA:CD):(att?ATT:DEF))[i];
cx+=(Math.abs(gx-d)-cx)*push;cy+=(ty-cy)*push;
if(ci!==undefined&&att&&i==5){cx=x;cy=y}
return [lim(cx+Math.sin(t*3+i*2+away)*1.5,98),lim(cy+Math.cos(t*4+i+away)*1.5,58)]});
if(ci===undefined){let n=1;for(let i=2;i<11;i++)if(Math.hypot(q[i][0]-x,q[i][1]-y)<Math.hypot(q[n][0]-x,q[n][1]-y))n=i;q[n]=[q[n][0]+(x-q[n][0])*.85,q[n][1]+(y-q[n][1])*.85]}
return q.map(c=>`<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="1.8" fill="${color}" stroke="#000" stroke-width=".3"/>`).join("")};
const has=(i,w)=>g[i].some(m=>t>=m&&t-m<w),who=i=>i%2?aw:h;
let text="Bóng an toàn: "+(x<50?h:aw),bg="#0b1f3a",fg="#fff",i;
if(push>.6){text="Tấn công nguy hiểm: "+(homeAtt?h:aw);bg="#e8590c"}
if(ci!==undefined){text="Phạt góc: "+who(ci);bg="#1864ab"}
if((i=[4,5].find(k=>has(k,1.5)))!==undefined){text="Thẻ vàng: "+who(i);bg="#ffd23f";fg="#000"}
if((i=[6,7].find(k=>has(k,2)))!==undefined){text="Thẻ đỏ: "+who(i);bg="#c8102e";fg="#fff"}
if((i=[0,1].find(k=>has(k,1.2)))!==undefined){text="VÀO! "+who(i);bg="#ffd23f";fg="#000"}
if(t>=90){text="Hết giờ";bg="#000";fg="#fff"}
return `<svg viewBox="-2 -2 104 64" role="img" aria-label="Sân bóng 2D giả lập"><rect x="-2" y="-2" width="104" height="64" fill="#1b8a45"/><g fill="none" stroke="#fff" stroke-width=".5"><rect width="100" height="60"/><path d="M50 0V60M0 14H16V46H0M100 14H84V46H100"/><circle cx="50" cy="30" r="9"/><path d="M0 25H-2V35H0M100 25H102V35H100"/></g>${team(0,"#e3242b")}${team(1,"#1e63ff")}<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.2" fill="#fff" stroke="#000" stroke-width=".4"/></svg><div class="status" style="background:${bg};color:${fg}">${text}</div>`}
function run(){if(timer)return;const open=S.bets.filter(b=>b.back===undefined);if(!open.length){$("#msg").textContent="Không có phiếu nào đang mở.";return}
const times=n=>Array.from({length:n},()=>1+Math.floor(Math.random()*90)),g={};
for(const b of open)for(const l of legs(b)){if(g[l.match])continue;const m=M.find(x=>x[0]===l.match);g[l.match]=[m[2],m[3],m[6][0],m[6][1],m[7]/2,m[7]/2,.1,.1].map(v=>times(rnd(v)))}
const paths={};for(const k in g)paths[k]=path(g[k]);
let t=0;const at=(k,i)=>g[k][i].filter(x=>x<=t).length;
const keys=Object.keys(g),last=open[open.length-1];let view=keys.length===1?keys[0]:last.legs?null:last.match;
$("#live").innerHTML=`<h2 id="clock"></h2><div id="tabs">${keys.length>1?keys.map((k,i)=>`<button type="button" data-m="${i}">${k}</button>`).join(""):""}</div><div id="games"></div>`;
const show=()=>{$("#clock").textContent="Trận giả lập, "+(t<90?Math.floor(t)+":"+String(Math.floor(t*60)%60).padStart(2,"0"):"hết giờ 90:00");
$("#games").innerHTML=view===null?'<p class="pick">Bấm vào trận bạn muốn xem.</p>':[view].map(k=>{const [h,a]=k.split(" – ");return `<div class="game"><em>Ngoại hạng Anh 2026/27, vòng 17</em><span>${h}</span><b>${at(k,0)} – ${at(k,1)}</b><span>${a}</span><small>Phạt góc ${at(k,2)} – ${at(k,3)}</small><small>Thẻ vàng ${at(k,4)} – ${at(k,5)}, thẻ đỏ ${at(k,6)} – ${at(k,7)}</small>${pitch(paths[k],g[k],t,h,a)}<small>Đỏ: ${h}. Xanh: ${a}.</small></div>`}).join("")};
$("#tabs").onclick=e=>{const i=e.target.dataset.m;if(i===undefined)return;view=keys[i];show()};
show();$("#live").scrollIntoView&&$("#live").scrollIntoView({block:"nearest"});
const start=Date.now();timer=setInterval(()=>{t=Math.min(90,(Date.now()-start)*90/240000);show();if(t<90)return;clearInterval(timer);timer=null;let c=0,net=0;
for(const b of open){if(b.back!==undefined||!S.bets.includes(b))continue;let back=b.stake;const sc=[];for(const l of legs(b)){const i=corner(l.o)?2:0,x=at(l.match,i),y=at(l.match,i+1);back*=result(l.o,x,y);sc.push((i?"góc ":"")+x+"-"+y)}b.back=back;b.score="giả lập "+sc.join(", ");S.bal+=back;net+=back-b.stake;c++}
save();$("#msg").textContent="Đã chấm "+c+" phiếu.";draw();$("#live").insertAdjacentHTML("beforeend",`<p style="background:${net<0?"#b3261e":"#0b1f3a"};color:#fff;padding:10px;border-radius:6px;text-align:center;font-weight:700">${net>0?"Thắng +"+net.toFixed(1):net<0?"Thua "+net.toFixed(1):"Hòa, hoàn"} điểm (${c} phiếu)</p>`);if($("#autorun").checked&&S.bets.some(b=>b.back===undefined))run()},100)}
$("#sim").onclick=run;
const pad=document.createElement("div");pad.id="pad";pad.hidden=true;
pad.innerHTML=["1","2","3","4","5","6","7","8","9","Xóa","0","⌫","Xong"].map(k=>`<button type="button" data-k="${k}"${k=="Xong"?' class="ok"':""}>${k}</button>`).join("");
let box=null,fresh=true;
function win(){const show=(id,inp,odd)=>{const v=+$(inp).value;$(id).textContent=odd&&v>=1?`Nếu thắng: nhận ${(v*odd).toFixed(1)} điểm (lãi +${(v*odd-v).toFixed(1)})`:""};
const k=Object.keys(par);
show("#w1","#st",sel?opts(sel[0])[sel[1]].price:0);
show("#w2","#pst",k.length>1?k.reduce((t,n)=>t*opts(+n)[par[n]].price,1):0)}
for(const i of [$("#st"),$("#pst")]){i.onfocus=i.onclick=()=>{box=i;fresh=true;i.parentNode.append(pad);pad.hidden=false};i.oninput=win}
pad.onclick=e=>{const k=e.target.dataset.k;if(!k||!box)return;if(k=="Xong"){pad.hidden=true;return}
if(k=="Xóa")box.value="";else if(k=="⌫")box.value=box.value.slice(0,-1);else box.value=((fresh?"":box.value)+k).slice(0,7);
fresh=false;win()};
const base=draw;draw=()=>{base();win()};
const V=[0,100,250,500,1000,2000,3500,5000,7500,10000,15000],G=[["Fan cứng",500],["Chuyên gia",1500],["Huyền thoại",3000],["Triệu phú điểm ảo",10000]];
function extra(){const own=S.owned||[];
const best=G.filter(g=>own.includes(g[0])).pop();
const lai=S.bets.reduce((t,b)=>b.back===undefined?t:t+b.back-b.stake,0);
let i=0;while(i<10&&lai>=V[i+1])i++;
const ten=i?"⭐ VIP "+i:"Thường";
$("#vip").textContent=ten+(best?", "+best[0]:"")+" |";
$("#vipnext").textContent=`Cấp tài khoản: ${ten}. `+(i<10?`Lãi thêm ${Math.ceil(V[i+1]-lai)} điểm nữa để lên VIP ${i+1}.`:"Bạn đang ở cấp cao nhất.");
$("#shop").innerHTML=G.map(([t,c])=>`<button data-g="${t}" ${own.includes(t)||S.bal<c?"disabled":""}>${t}: ${own.includes(t)?"đã có":c+" điểm"}</button> `).join("")}
$("#shop").onclick=e=>{const g=G.find(x=>x[0]===e.target.dataset.g);if(!g||S.bal<g[1])return;S.bal-=g[1];S.owned=[...(S.owned||[]),g[0]];save();draw()};
$("#topup").onclick=()=>{S.bal+=500;save();draw()};
function history(){const d=S.bets.filter(b=>b.back!==undefined).map(b=>b.back-b.stake),w=d.filter(x=>x>0),l=d.filter(x=>x<0),sum=a=>a.reduce((t,x)=>t+x,0),net=sum(d);
$("#sum").style.cssText="background:#fff;border-radius:6px;padding:8px 12px;font-weight:700";
$("#sum").textContent=`Đã chấm ${d.length} phiếu: thắng ${w.length} (+${sum(w).toFixed(1)}), thua ${l.length} (${sum(l).toFixed(1)}), hòa ${d.length-w.length-l.length}. Tổng ${net>0?"lãi +":net<0?"lỗ ":""}${net.toFixed(1)} điểm.`;
$("#slip").hidden=!sel&&!Object.keys(par).length}
const base2=draw;draw=()=>{base2();extra();history()};
draw();

;

(()=>{const g=id=>document.getElementById(id),open=()=>{g("login").style.display="none";document.querySelector("main").hidden=false};
const hash=async t=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,"0")).join("");
const accounts=()=>{try{return JSON.parse(localStorage.getItem("acc"))||{}}catch(e){return{}}};
const enter=()=>{try{sessionStorage.setItem("in","1")}catch(e){}open()};
const go=async()=>{const u=g("user").value.trim(),p=g("pass").value,a=accounts();if((u==="admin"&&p==="123456")||(Object.hasOwn(a,u)&&a[u]===await hash(p)))enter();else g("err").textContent="Sai tên đăng nhập hoặc mật khẩu."};
g("reg").onclick=async()=>{const u=g("user").value.trim(),p=g("pass").value,a=accounts(),say=t=>g("err").textContent=t;
if(u.length<3||p.length<6)return say("Nhập tên từ 3 ký tự, mật khẩu từ 6 ký tự rồi bấm Đăng ký.");
if(u==="admin"||Object.hasOwn(a,u))return say("Tên này đã có người dùng.");
a[u]=await hash(p);try{localStorage.setItem("acc",JSON.stringify(a))}catch(e){return say("Trình duyệt không cho lưu tài khoản.")}enter()};
g("enter").onclick=go;g("pass").onkeydown=e=>{if(e.key==="Enter")go()};
try{if(sessionStorage.getItem("in"))open()}catch(e){}})();
