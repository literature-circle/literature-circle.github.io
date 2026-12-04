(function(){
window.__rv=1;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* team data: names and roles exactly as in the deck (slides 2, 7, 19) */
var DEF=window.TEAM.defaultRole,TEAM=window.TEAM.members.map(function(m){return [m.name,m.role||DEF]});
var tg=document.getElementById('team'),h='';
TEAM.forEach(function(t,i){h+='<article class="card m reveal" style="--d:'+((i%3)*.08)+'s"><span class="av">'+(i+1).toLocaleString('ar-EG')+'</span><div><h3>'+t[0]+'</h3><span class="role'+(t[1]!==DEF?'':' no')+'">'+t[1]+'</span></div></article>'});
tg.innerHTML=h;
/* reveal */
var rv=[].slice.call(document.querySelectorAll('.reveal'));
var pend=rv.slice();
function sweep(){var vh=innerHeight*1.02;pend=pend.filter(function(e){if(e.classList.contains('in'))return false;var r=e.getBoundingClientRect();if(r.top<vh&&r.bottom>-200){e.classList.add('in');return false}return true})}
if('IntersectionObserver' in window&&!RM){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px 4% 0px'});rv.forEach(function(e){io.observe(e)});
/* safety net: never leave content blank if observer callbacks are late */
addEventListener('scroll',function(){if(pend.length)requestAnimationFrame(sweep)},{passive:true});addEventListener('load',sweep);setTimeout(sweep,600);setTimeout(sweep,2000)}else rv.forEach(function(e){e.classList.add('in')});
/* progress + active nav */
var bar=document.querySelector('.progress'),links=[].slice.call(document.querySelectorAll('nav.top a')),secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))}),tk=0;
var DH=0,TOPS=[],lastCur=-1,lastP=-1;
function meas(){DH=document.documentElement.scrollHeight;TOPS=secs.map(function(s){return s.offsetTop})}
function upd(){tk=0;var m=DH-innerHeight,p=m>0?scrollY/m:0;if(Math.abs(p-lastP)>.0005){bar.style.transform='scaleX('+p+')';lastP=p}var cur=0,y=scrollY+innerHeight*.35;TOPS.forEach(function(t,i){if(t<=y)cur=i});if(cur!==lastCur){lastCur=cur;links.forEach(function(a,i){a.classList.toggle('on',i===cur)});var on=links[cur],nv=on&&on.parentNode;if(nv&&nv.scrollWidth>nv.clientWidth)nv.scrollLeft=on.offsetLeft-(nv.clientWidth-on.offsetWidth)/2}}
addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(upd)},{passive:true});function re(){meas();upd()}addEventListener('resize',re);addEventListener('load',function(){setTimeout(re,300)});setTimeout(re,1500);meas();upd();
/* slides */
var armed=false,N=25,cur=1,img=document.getElementById('big'),cnt=document.getElementById('cnt'),th=document.getElementById('thumbs'),lb=document.getElementById('lb'),lbi=lb.querySelector('img');
var W=false;try{W=document.createElement('canvas').toDataURL('image/webp').indexOf('data:image/webp')===0}catch(e){}
function f(n){return 'assets/slides/s-'+(n<10?'0':'')+n+(W?'.webp':'.jpg')}
function ft(n){return 'assets/slides/s-'+(n<10?'0':'')+n+(W?'-t.webp':'.jpg')}
var t='';for(var i=1;i<=N;i++)t+='<button class="th" aria-label="شريحة '+i+'"><img loading="lazy" decoding="async" width="128" height="72" alt="" src="'+ft(i)+'"></button>';
th.innerHTML=t;var tb=[].slice.call(th.children);
function go(n,scroll){cur=(n+N-1)%N+1;img.classList.add('sw');setTimeout(function(){if(armed)img.src=f(cur);img.classList.remove('sw')},RM?0:150);cnt.textContent=cur+' / '+N;tb.forEach(function(b,i){b.classList.toggle('on',i===cur-1)});if(scroll!==false){var b=tb[cur-1];th.scrollTo({left:b.offsetLeft-th.clientWidth/2+b.clientWidth/2-(th.offsetLeft||0),behavior:RM?'auto':'smooth'})}if(armed){new Image().src=f(cur%N+1);new Image().src=f((cur+1)%N+1)}}
tb.forEach(function(b,i){b.onclick=function(){go(i+1)}});
document.getElementById('nx').onclick=function(e){e.stopPropagation();go(cur+1)};
document.getElementById('pv').onclick=function(e){e.stopPropagation();go(cur-1)};
document.getElementById('stage').onclick=function(){lbi.src=f(cur).replace('slides/','slides/');lb.classList.add('open')};
lb.onclick=function(){lb.classList.remove('open')};
addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('open')});
var sx=null;document.getElementById('stage').addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
document.getElementById('stage').addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)go(cur+(d>0?-1:1));sx=null},{passive:true});
go(1,false);
function arm(){if(armed)return;armed=true;img.src=f(cur);new Image().src=f(cur%N+1)}
var dk=document.getElementById('deck');
if('IntersectionObserver' in window){var io2=new IntersectionObserver(function(es){if(es[0].isIntersecting){arm();io2.disconnect()}},{rootMargin:'700px 0px'});io2.observe(dk)}else arm();
})();
