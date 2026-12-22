const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
function toggle(v){$('nav').classList.toggle('open',v);$('.mobile').setAttribute('aria-expanded',v);$('.mobile').innerHTML=(v?"<svg class=\"ico\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M5 5l14 14M5 19 19 5\"/></svg>":"<svg class=\"ico\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M3 6h18M3 12h18M3 18h18\"/></svg>")}
$('.mobile').onclick=()=>toggle(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('.mobile')&&$('nav').classList.contains('open'))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const svg6=(d,c,w=2,more='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" ${more}/>`;
const text6=(x,y,str,c='#1d365e',size=18)=>`<text x="${x}" y="${y}" fill="${c}" font-weight="600" font-size="${size}">${str}</text>`;
const navy='#18345b',blue='#165ddb',amber='#b04e1e';
function car6(x,y,a,c){
 return `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-24" y="-12" width="48" height="24" rx="7" fill="${c}" stroke="white" stroke-width="1.4"/><rect x="-16" y="-9" width="30" height="18" rx="3" fill="#122846"/><rect x="-10" y="-8" width="17" height="16" rx="2" fill="${c}"/><path d="M20 -8v4m0 8v4" stroke="white" stroke-width="3.5"/></g>`
}
function turnState(T,brake){
 // Integrate each constant-acceleration interval exactly, including partial intervals.
 if(!brake||T<=.5)return [12*T,12];
 if(T<=2.5){const dt=T-.5;return [6+12*dt-1.5*dt*dt,12-3*dt]}
 if(T<=7.5)return [24+6*(T-2.5),6];
 if(T<=9.5){const dt=T-7.5;return [54+6*dt+1.5*dt*dt,6+3*dt]}
 return [72+12*(T-9.5),12]
}
function bends6(t){
 const r=18,L=24,K=r*Math.PI/2,total=2*L+K,T=t*10.2;
 let s=`<rect width="740" height="315" fill="#f1f6fc"/><path d="M370 14V301" stroke="#cfdbec"/>`;
 for(let i=0;i<2;i++){
 const [travel,speed]=turnState(T,i),ended=travel>=total,d=Math.min(travel,total);
 const p=Math.max(0,Math.min(Math.PI/2,(d-L)/r)),x=44+Math.min(d,L)*4+r*4*Math.sin(p),y=224-72*(1-Math.cos(p))-4*Math.max(0,d-L-K);
 const road='M12 224H140A72 72 0 0 0 212 152V45';
 s+=`<g transform="translate(${370*i} 0)">`+text6(18,29,i?'Braking before the turn':'Constant speed',navy,20)+svg6(road,'#c3d0df',60)+svg6(road,'#334c6b',54)+svg6(road,'#e8f3ff',2,'stroke-dasharray="11 9"')+
 text6(20,89,ended?'Finished':speed.toFixed(1)+' m/s',i?blue:amber,22)+text6(20,114,'Speed',navy,16)+
 car6(x,y,-p*180/Math.PI,i?'#1977fc':'#ed7d39')+
 text6(17,290,'Lateral acceleration',navy,17)+text6(217,290,(d>=L&&d<=L+K?speed**2/r:0).toFixed(1)+' m/s²',i?blue:amber,20)+'</g>'
 }
 return s
}
function path6(u,b){
 const h=[0,0,0,0.42,0.42,0.42],j=Math.min(3,1+Math.floor(3*u)),t=1+u*3-j;
 const [a,x,y,z]=h.slice(j-1,j+3);
 const [A,B,C,D]=b?[(a+4*x+y)/6,(y-a)/2,(a-2*x+y)/2,(-a+3*x-3*y+z)/6]:[x,(y-a)/2,(2*a-5*x+4*y-z)/2,(-a+3*x-3*y+z)/2];
 return [A+t*(B+t*(C+t*D)),Math.atan(B+2*C*t+3*D*t*t)*180/Math.PI]
}
function curves6(u){
 const xx=t=>46+648*t,yy=(a,index)=>index?294-a*2.65:130-a*216;
 let s=`<rect width="740" height="358" fill="#f3f7fc"/>`+text6(19,27,'Trajectory')+text6(19,193,'Heading angle')+
 svg6('M46 294H694M46 164H694','#cedbed',1);
 for(let j=1;j<=2;j++)s+=svg6('M'+xx(j/3)+' 45V324','#afbed4',1.2,'stroke-dasharray="6 5"');
 for(let i=0;i<2;i++){
  const c=i?blue:amber,values=path6(u,i);
  s+=text6(i?454:186,27,(i?'C² B-spline   ':'C¹ Catmull–Rom   ')+values[1].toFixed(1)+'°',c,17);
  for(let k=0;k<2;k++){
   let p='';for(let j=0;j<=240;j++){const t=j/240;p+=(j?'L':'M')+xx(t).toFixed(2)+' '+yy(path6(t,i)[k],k).toFixed(2)}
   s+=svg6(p,c,3.4,i?'':'stroke-dasharray="8 4"')+`<circle cx="${xx(u)}" cy="${yy(values[k],k)}" r="6" fill="${c}" stroke="white" stroke-width="1.5"/>`;
  }
 }
 return s+svg6('M'+xx(u)+' 41V324','#1a355c',1.4)+text6(12,299,'0°',navy,15)+text6(45,346,'Start',navy,16)+text6(438,346,'Distance along the road',navy,16)
}
function motion6(fig){
 const slider=fig.querySelector('input'),button=fig.querySelector('button'),bend=fig.dataset.motion==='bend',duration=bend?4900:6000;
 let run=false,tick=0,stamp;
 function draw(){const t=slider.value/1000;fig.querySelector('svg').innerHTML=bend?bends6(t):curves6(t);fig.querySelector('output').textContent=bend?(10.2*t).toFixed(1)+' s':Math.round(t*100)+'%'}
 function stop(){run=false;button.textContent=+slider.value===1000?'Replay':'Play';cancelAnimationFrame(tick)}
 function step(now){if(!run||!fig.isConnected)return;slider.value=Math.min(1000,(now-stamp)*1000/duration);draw();if(+slider.value===1000)stop();else tick=requestAnimationFrame(step)}
 button.onclick=()=>{if(run)return stop();if(+slider.value===1000||button.dataset.initial!=='1')slider.value=0;button.dataset.initial='1';run=true;button.textContent='Pause';stamp=performance.now()-slider.value/1000*duration;tick=requestAnimationFrame(step)};
 slider.oninput=()=>{button.dataset.initial='1';stop();draw()};draw()
}
function ray6(fig){
 const svg=fig.querySelector('svg'),r=fig.querySelector('[data-r]'),tr=fig.querySelector('[data-t]');
 const walls=[[10,10,730,10],[730,10,730,380],[730,380,10,380],[10,380,10,10],[285,10,285,153],[285,224,285,380],[10,270,175,270],[501,10,501,106],[501,162,501,274],[382,274,573,274],[638,274,730,274],[501,162,730,162]];
 let x=176,y=181;
 function draw(){
  let paths=['','',''],colors=['#3d90f2','#d27b36','#4479ae'];
  function send(a,b,dx,dy,depth,type){
   let m=Infinity,wall=-1,vertical;
   for(let j=0;j<walls.length;j++){
    const [x1,y1,x2,y2]=walls[j],v=x1===x2,d=v?(x1-a)/dx:(y1-b)/dy;
    if(!(d>.01&&d<m))continue;
    const cross=v?b+d*dy:a+d*dx;
    if(cross<(v?Math.min(y1,y2):Math.min(x1,x2))||cross>(v?Math.max(y1,y2):Math.max(x1,x2)))continue;
    m=d;wall=j;vertical=v;
   }
   if(wall<0)return;
   const ex=a+dx*m,ey=b+dy*m;
   paths[depth]+=svg6('M'+a.toFixed(1)+' '+b.toFixed(1)+'L'+ex.toFixed(1)+' '+ey.toFixed(1),colors[type],depth?1.05:1.25,'opacity="'+[.78,.48,.22][depth]+'"');
   if(depth===2)return;
   if(r.checked)send(ex,ey,vertical?-dx:dx,vertical?dy:-dy,depth+1,1);
   if(wall>=4&&tr.checked)send(ex,ey,dx,dy,depth+1,2);
  }
  for(let i=0;i<144;i++){const a=(i+.5)*Math.PI/72;send(x,y,Math.cos(a),Math.sin(a),0,0)}
  svg.innerHTML=`<rect width="740" height="390" fill="#edf4fe"/>${paths.reverse().join('')}${walls.map(([l,t,h,b])=>svg6('M'+l+' '+t+'L'+h+' '+b,'#223d5e',7)).join('')}<circle cx="${x}" cy="${y}" r="20" fill="#1258be" stroke="white" stroke-width="3"/>${text6(x-11,y+5,'TX','white',16)}`
 }
 function set(a,b){x=Math.max(33,Math.min(707,a));y=Math.max(33,Math.min(357,b));draw()}
 function move(e){const p=svg.getBoundingClientRect();set((e.clientX-p.left)/p.width*740,(e.clientY-p.top)/p.height*390)}
 svg.tabIndex=0;
 svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);move(e)};
 svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId))move(e)};
 svg.onkeydown=e=>{const key={ArrowUp:[0,-8],ArrowDown:[0,8],ArrowLeft:[-8,0],ArrowRight:[8,0]}[e.key];if(key){e.preventDefault();set(x+key[0],y+key[1])}};
 r.onchange=tr.onchange=draw;fig.querySelector('button').onclick=()=>{tr.checked=r.checked=true;set(176,181)};draw()
}
function mount6(){
 document.querySelectorAll('[data-motion]').forEach(motion6);
 document.querySelectorAll('.ray').forEach(ray6);
 const video=document.querySelector('.replay video');
 if(video){
  const buttons=Array.from(document.querySelectorAll('[data-rate]'));
  buttons.forEach(b=>b.onclick=()=>{video.playbackRate=+b.dataset.rate});
  video.onratechange=()=>buttons.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.rate===video.playbackRate));
 }
 const lesson=document.querySelector('.lesson');
 if(lesson){
  let n=0;const btn=lesson.querySelector('button'),nums=[...lesson.querySelectorAll('i')];
  btn.onclick=()=>{n=(n+1)%5;nums.forEach((el,i)=>el.classList.toggle('at',i===n-1));lesson.querySelector('output').textContent='count = '+[0,0,1,2,2][n];btn.textContent=n===4?'Reset':'Next step'}
 }
 document.querySelectorAll('[data-focus]').forEach(b=>b.onclick=()=>document.querySelectorAll('.story h2')[+b.dataset.focus].scrollIntoView());
 document.querySelectorAll('.experiment input').forEach(input=>input.oninput=()=>{
  const n=+input.value,root=input.closest('.experiment'),out=root.querySelector('output');
  if(input.id==='step'){const x=435*Math.pow(.63,n)+74;root.querySelector('.stepDot').setAttribute('cx',x);root.querySelector('.stepDot').setAttribute('cy',194-154*((x-74)/435)**2);out.textContent='Step '+n}
  if(input.id==='offset'){root.querySelector('.trackBox').setAttribute('transform','translate('+n+' 0)');out.textContent=(Math.max(0,150-n)/(150+Math.min(n,150))).toFixed(2)}
 })
}

function active(group){
 all('nav a').forEach(a=>{
  const match=a.hash==='#'+group;
  a.classList.toggle('active',match);
  if(match)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
 })
}
function update(){
 const group=$('main').dataset.group;
 if(group!=='profile')return active(group);
 if(document.querySelector('#outside') && window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3)return active('outside');
 const sec=all('main section').filter(s=>s.getBoundingClientRect().top<130).pop()||$('#profile');
 if(sec)active(sec.id)
}
document.addEventListener('click',e=>{
 const button=e.target.closest('.zoom');
 if(!button)return;
 const frame=button.parentElement,rect=button.getBoundingClientRect();
 const x=e.detail?(e.clientX-rect.left)/rect.width:.5,y=e.detail?(e.clientY-rect.top)/rect.height:.5;
 const on=button.classList.toggle('enlarged');
 button.setAttribute('aria-pressed',on);
 frame.scrollTo(on?x*button.offsetWidth-frame.clientWidth/2:0,on?y*button.offsetHeight-frame.clientHeight/2:0)
});
addEventListener('scroll',update,{passive:true});
if(typeof pages!=='undefined'){
 const main=$('main');
 let current='',saved=0;
 if('scrollRestoration' in history)history.scrollRestoration='manual';
 function render(){
  const id=location.hash.slice(2);
  const key=location.hash.startsWith('#/')&&Object.hasOwn(pages,id)?id:'index';
  const page=pages[key];
  const changed=current!==key;
  if(changed){
   document.title=page.title;
   main.dataset.group=page.group;
   main.innerHTML=page.html.replace(/src="(assets\/[^"]+)"/g,(_,url)=>'src="'+media[url]+'"');
   main.tabIndex=-1;
   if(current)main.focus({preventScroll:true});
   current=key;
   mount6();
  }
  if(key==='index'&&location.hash){
   document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:changed?'instant':'auto'})
  }else scrollTo({top:key==='index'?saved:0,behavior:'instant'});
  update()
 }
 document.addEventListener('click',e=>{if(current==='index'&&e.target.closest('a[href^="#/"]'))saved=scrollY});
 window.addEventListener('hashchange',render);
 render()
}else {update();mount6()}
