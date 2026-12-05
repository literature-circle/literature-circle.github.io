(function(){
window.__rv=1;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* team data: names and roles exactly as in the deck (slides 2, 7, 19) */
var DEF=window.TEAM.defaultRole,TEAM=window.TEAM.members.map(function(m){return [m.name,m.role||DEF]});
var tg=document.getElementById('team'),h='';
TEAM.forEach(function(t,i){h+='<article class="card m reveal" style="--d:'+((i%3)*.08)+'s"><span class="av">'+(i+1).toLocaleString('ar-EG')+'</span><div><h3>'+t[0]+'</h3><span class="role'+(t[1]!==DEF?'':' no')+'">'+t[1]+'</span></div></article>'});
tg.innerHTML=h;
/* reveal block: own scope so its helpers cannot collide with the slide viewer's show()/arm() */
;(function(){
/* reveal: one trigger per section (fires once), then its elements arrive one by one */
var rv=[].slice.call(document.querySelectorAll('.reveal'));
var STEP=260,groups=[],gmap=new Map();
rv.forEach(function(el){
  var sec=el.closest('section,header,footer')||document.body;
  var g=gmap.get(sec);if(!g){g={el:sec,items:[],armed:false,next:0};gmap.set(sec,g);groups.push(g)}
  el.__g=g;el.__i=g.items.length;g.items.push(el);
});
function arm(g){if(!g.armed){g.armed=true;g.next=0}}
function inView(el){var r=el.getBoundingClientRect();return r.top<innerHeight*0.94&&r.bottom>-40}
function show(el,d){if(el.classList.contains('in'))return;el.style.setProperty('--d',(d||0)+'s');el.classList.add('in')}
function ready(el,cb){
  if(!el.classList.contains('ph')){cb();return}
  var im=el.querySelector('img');if(!im||(im.complete&&im.naturalWidth)){cb();return}
  var done=false,t=setTimeout(function(){if(!done){done=true;cb()}},2500);
  im.addEventListener('load',function(){if(!done){done=true;clearTimeout(t);cb()}},{once:true});
  im.addEventListener('error',function(){if(!done){done=true;clearTimeout(t);cb()}},{once:true});
}
function revealList(list,instant){
  list=list.filter(function(el){return !el.__pending});
  list.sort(function(a,b){return a.__i-b.__i});
  var now=performance.now();
  list.forEach(function(el){
    var g=el.__g;arm(g);
    if(instant){el.classList.add('rv-instant');show(el,0);requestAnimationFrame(function(){el.classList.remove('rv-instant')});return}
    var t=Math.max(now,g.next),d=Math.round(t-now)/1000;
    g.next=t+STEP;el.__pending=1;
    ready(el,function(){el.__pending=0;show(el,d)});
  });
}
function tick(instant){
  var out=[],past=[];
  groups.forEach(function(g){g.items.forEach(function(el){
    if(el.classList.contains('in'))return;
    var r=el.getBoundingClientRect();
    if(r.top>=innerHeight*0.94)return;              /* not reached yet: leave it for the scroll */
    if(r.bottom<80){el.classList.add('rv-instant');show(el,0);past.push(el);return} /* already scrolled past: no animation */
    out.push(el);
  })});
  if(out.length)revealList(out,instant);
  if(past.length)requestAnimationFrame(function(){past.forEach(function(el){el.classList.remove('rv-instant')})});
}
/* anything already on screen at load: shown at once, no delay */
tick(true);
if('IntersectionObserver' in window&&!RM){
  var ioS=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var g=gmap.get(e.target);if(g){arm(g);ioS.unobserve(e.target)}}})},{threshold:0,rootMargin:'0px 0px -6% 0px'});
  groups.forEach(function(g){ioS.observe(g.el)});
  var io=new IntersectionObserver(function(es){
    var hit=es.filter(function(e){return e.isIntersecting}).map(function(e){return e.target});
    if(hit.length)revealList(hit,false);
  },{threshold:0,rootMargin:'0px 0px -6% 0px'});
  rv.forEach(function(el){io.observe(el)});
}
/* guaranteed path to visible: poll, scroll, resize, hash, timers */
var tk=0;
function poll(){clearTimeout(tk);tk=setTimeout(function(){tick(false)},120)}
addEventListener('scroll',poll,{passive:true});
addEventListener('resize',function(){setTimeout(function(){tick(false)},150)});
addEventListener('orientationchange',function(){setTimeout(function(){tick(false)},200)});
addEventListener('hashchange',function(){setTimeout(function(){tick(false)},50)});
addEventListener('load',function(){tick(false)});
addEventListener('pageshow',function(){tick(false)});
document.addEventListener('visibilitychange',function(){if(!document.hidden)tick(false)});
setInterval(function(){tick(false)},700);
setTimeout(function(){tick(false)},1200);
setTimeout(function(){tick(false)},3000);
if(RM)rv.forEach(function(el){el.classList.add('in')});

})();
/* load gallery photos ahead of the scroll instead of waiting for the browser's own lazy threshold */
var gi=[].slice.call(document.querySelectorAll('.gal img'));function eager(){gi.forEach(function(m){m.loading='eager'});gi=[]}
addEventListener('load',function(){setTimeout(eager,400)});var ga=document.getElementById('from-show');if('IntersectionObserver' in window&&ga){var ig=new IntersectionObserver(function(es){if(es[0].isIntersecting){eager();ig.disconnect()}},{rootMargin:'0px 0px 1400px 0px'});ig.observe(ga)}
/* pause decorative infinite animations while scrolling */
var bt=0;addEventListener('scroll',function(){var b=document.body;if(!b.classList.contains('busy'))b.classList.add('busy');clearTimeout(bt);bt=setTimeout(function(){b.classList.remove('busy')},160)},{passive:true});
/* progress + active nav */
var bar=document.querySelector('.progress'),links=[].slice.call(document.querySelectorAll('nav.top a')),secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))}),tk=0;
var DH=0,TOPS=[],lastCur=-1,lastP=-1;
function meas(){DH=document.documentElement.scrollHeight;TOPS=secs.map(function(s){return s.offsetTop})}
function upd(){tk=0;var m=DH-innerHeight,p=m>0?scrollY/m:0;if(Math.abs(p-lastP)>.0005){bar.style.transform='scaleX('+p+')';lastP=p}var cur=0,y=scrollY+innerHeight*.35;TOPS.forEach(function(t,i){if(t<=y)cur=i});if(cur!==lastCur){lastCur=cur;links.forEach(function(a,i){a.classList.toggle('on',i===cur)});var on=links[cur],nv=on&&on.parentNode;if(nv&&nv.scrollWidth>nv.clientWidth)nv.scrollLeft=on.offsetLeft-(nv.clientWidth-on.offsetWidth)/2}}
addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(upd)},{passive:true});function re(){meas();upd()}addEventListener('resize',re);addEventListener('load',function(){setTimeout(re,300)});setTimeout(re,1500);meas();upd();
/* slides */
var armed=false,N=25,cur=1,img=document.getElementById('big'),cnt=document.getElementById('cnt'),th=document.getElementById('thumbs'),lb=document.getElementById('lb'),lbi=lb.querySelector('img');
var W=false;try{W=document.createElement('canvas').toDataURL('image/webp').indexOf('data:image/webp')===0}catch(e){}
var NARROW=matchMedia('(max-width:699px)').matches;
var V='?v=35f0f96f',SPRITE='assets/slides/thumbs.webp'+V;
function p2(n){return (n<10?'0':'')+n}
function f(n){return 'assets/slides/s-'+p2(n)+(W?'.webp':'.jpg')+V}
function fs(n){return 'assets/slides/s-'+p2(n)+(W?(NARROW?'-m.webp':'.webp'):'.jpg')+V}
function ft(n){return 'assets/slides/s-'+p2(n)+(W?'-u.webp':'.jpg')+V}
var t='';for(var i=1;i<=N;i++)t+='<button class="th" aria-label="شريحة '+i+'" style="--c:'+((i-1)%5)+';--r:'+(((i-1)/5)|0)+'"></button>';
th.innerHTML=t;var tb=[].slice.call(th.children);
var cache={};
function pre(n){n=(n-1+N)%N+1;var c=cache[n];if(c)return c;c=cache[n]=new Image();c.decoding='async';c.src=fs(n);return c}
function show(n){var c=pre(n);function sw(){if(n===cur){img.src=c.src}}
if(c.complete&&c.naturalWidth){sw()}else{c.addEventListener('load',function(){(c.decode?c.decode().catch(function(){}):Promise.resolve()).then(sw)},{once:true})}}
function warm(){for(var k=-1;k<=3;k++)if(k)pre(cur+k)}
function go(n,scroll){cur=(n+N-1)%N+1;cnt.textContent=cur+' / '+N;tb.forEach(function(b,i){b.classList.toggle('on',i===cur-1)});if(scroll!==false){var b=tb[cur-1];th.scrollTo({left:b.offsetLeft-th.clientWidth/2+b.clientWidth/2-(th.offsetLeft||0),behavior:RM?'auto':'smooth'})}if(armed){show(cur);warm()}}
tb.forEach(function(b,i){b.onclick=function(){go(i+1)}});
document.getElementById('nx').onclick=function(e){e.stopPropagation();go(cur+1)};
document.getElementById('pv').onclick=function(e){e.stopPropagation();go(cur-1)};
document.getElementById('stage').onclick=function(){lbi.src=f(cur);lb.classList.add('open')};
lb.onclick=function(){lb.classList.remove('open')};
addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('open')});
var sx=null;document.getElementById('stage').addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
document.getElementById('stage').addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)go(cur+(d>0?-1:1));sx=null},{passive:true});
go(1,false);
function thumbs(){tb.forEach(function(b){b.classList.add('rd')})}
function arm(){if(armed)return;armed=true;show(cur);var c=cache[cur];(c.complete?Promise.resolve():new Promise(function(r){c.addEventListener('load',r,{once:true});c.addEventListener('error',r,{once:true})})).then(function(){warm();thumbs()})}
var dk=document.getElementById('deck');
if('IntersectionObserver' in window){var io2=new IntersectionObserver(function(es){if(es[0].isIntersecting){arm();io2.disconnect()}},{rootMargin:'900px 0px'});io2.observe(dk)}else arm();

/* background prefetch: after load, pull every gallery photo at the size this device picks,
   the whole thumb sprite, and all 25 slide mediums, so the scroll and swipe paths hit cache */
function mkImg(u,hi){return function(){var i=new Image();i.decoding='async';try{i.fetchPriority=hi?'auto':'low'}catch(e){}i.src=u}}
function mkSet(ss,sz,hi){return function(){var i=new Image();i.decoding='async';try{i.fetchPriority=hi?'auto':'low'}catch(e){}i.sizes=sz;i.srcset=ss}}
function startPrefetch(){
  var jobs=[mkImg(SPRITE,1)];
  [].forEach.call(document.querySelectorAll('#from-show picture source'),function(s){jobs.push(mkSet(s.getAttribute('srcset'),s.getAttribute('sizes')||'92vw',1))});
  for(var i=1;i<=N;i++)jobs.push(mkImg(fs(i),0));
  var ric=window.requestIdleCallback||function(fn){return setTimeout(fn,60)};
  (function step(){var b=jobs.splice(0,5);if(!b.length)return;b.forEach(function(j){try{j()}catch(e){}});ric(step,{timeout:1500})})();
}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',function(){setTimeout(startPrefetch,0)});else setTimeout(startPrefetch,0);

/* gallery lightbox */
var gl=document.getElementById('glb'),gli=gl.querySelector('img'),gp=[].slice.call(document.querySelectorAll('.gal .ph')),gc=0;
function gsrc(i){var s=gp[i].querySelector('source'),l=s.getAttribute('srcset').split(',').map(function(x){return x.trim()}),last=l[l.length-1].split(' ')[0];return last}
function gshow(i){gc=(i+gp.length)%gp.length;gli.src=gsrc(gc);gli.alt=(gp[gc].querySelector('img')||{}).alt||''}
gp.forEach(function(p,i){p.style.cursor='zoom-in';p.addEventListener('click',function(){gshow(i);gl.classList.add('open')})});
gl.addEventListener('click',function(e){if(e.target===gl||e.target.classList.contains('x'))gl.classList.remove('open')});
gl.querySelector('.gp').onclick=function(e){e.stopPropagation();gshow(gc-1)};
gl.querySelector('.gx').onclick=function(e){e.stopPropagation();gshow(gc+1)};
addEventListener('keydown',function(e){if(!gl.classList.contains('open'))return;if(e.key==='Escape')gl.classList.remove('open');else if(e.key==='ArrowRight')gshow(gc-1);else if(e.key==='ArrowLeft')gshow(gc+1)});

if('serviceWorker' in navigator)addEventListener('load',function(){navigator.serviceWorker.register('sw.js?v=35f0f96f',{scope:'./'}).catch(function(){})});
})();
