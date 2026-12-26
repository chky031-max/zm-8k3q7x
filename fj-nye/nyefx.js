(function(){var tries=0;function findDoc(){var q='section.fjx .bt';if(document.querySelector(q))return document;var ds=[];try{ds.push(parent.document)}catch(e){}for(var i=0;i<ds.length;i++){var d=ds[i];if(d.querySelector(q))return d;var fs=d.querySelectorAll('iframe');for(var j=0;j<fs.length;j++){try{var cd=fs[j].contentDocument;if(cd&&cd.querySelector(q))return cd}catch(e){}}}return null}function go(){var D=findDoc();if(!D){if(tries++<60)setTimeout(go,250);return;}
(function(document){
(function(){
var w=document.querySelector('section.fjx');if(!w||w.querySelector('.fjring'))return;
var bt=w.querySelector('.bt');if(!bt)return;
var hf=getComputedStyle(w.querySelector('h2')).fontFamily;
var st=document.createElement('style');
st.textContent='.fjring{margin-top:22px;max-width:520px;padding:16px 18px;border:1px solid rgba(212,175,95,.55);border-radius:16px;background:linear-gradient(135deg,rgba(8,30,22,.78),rgba(20,48,36,.62));backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);box-shadow:0 10px 30px rgba(0,0,0,.35);color:#f4ead4;position:relative;z-index:4}'
+'.fjring .rk{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#d9b66a;font-weight:700}'
+'.fjring .rh{font-family:'+hf+';font-size:24px;line-height:1.15;margin:4px 0 6px;color:#fff6e2}.fjring .rh i{color:#e2c27a}'
+'.fjring .rp{font-size:14px;line-height:1.45;margin:0 0 12px;color:rgba(244,234,212,.88)}'
+'.fjring .rb{display:flex;flex-wrap:wrap;gap:8px}.fjring .rb a{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;padding:9px 14px;border-radius:999px;border:1px solid #d4af5f;color:#f1dca8}'
+'.fjring .rb a.p{background:linear-gradient(135deg,#f3d98d,#c9a14a);color:#1a2a20;border-color:transparent}.fjring .rb a:hover{filter:brightness(1.1)}'
+'.fjring .rf{margin-top:12px;padding-top:10px;border-top:1px solid rgba(212,175,95,.25);font-size:12.5px;color:rgba(244,234,212,.8)}.fjring .rf b{color:#e2c27a}'
+'@media(max-width:700px){.fjring{margin:18px auto 0}.fjring .rh{font-size:21px}}';
document.head.appendChild(st);
var d=document.createElement('div');d.className='fjring';
d.innerHTML='<div class="rk">\uD83D\uDC8D Popping the question?</div>'
+'<div class="rh">New Year\u2019s Eve is one of the <i>biggest proposal nights</i> of the year.</div>'
+'<p class="rp">Pick a ring in store and take it home today, or design a custom one. Text us what you have in mind and we\u2019ll help you get it before midnight.</p>'
+'<div class="rb"><a class="p" href="sms:+17027210666">Text us now</a><a href="https://foreverjewelerslv.com/shop/ols/categories/ladies-diamond-ring" target="_top">Women\u2019s rings</a><a href="/engagement-ring-builder" target="_top">Build your ring</a></div>'
+'<div class="rf"><b>Ready for NYE:</b> walk out with in-stock pieces \u00B7 drop off repairs, sizing and cleaning early so they\u2019re ready for the party \u00B7 layaway &amp; financing</div>';
bt.parentNode.insertBefore(d,bt.nextSibling);
})();
(function(){
var w=document.querySelector('section.fjx');if(!w||w.dataset.nyefx)return;w.dataset.nyefx='1';
var old=w.querySelector('canvas');if(old)old.style.display='none';
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3';
w.insertBefore(cv,w.firstChild);
var c=cv.getContext('2d'),W=0,H=0,R=1,seq=[],sparks=[],nextBoom=800,last=0,on=true;
function size(){R=Math.min(window.devicePixelRatio||1,2);W=w.offsetWidth;H=w.offsetHeight;cv.width=W*R;cv.height=H*R;c.setTransform(R,0,0,R,0,0);}
function rnd(a,b){return a+Math.random()*(b-a);}
function mkSeq(top){return{x:rnd(0,W),y:top?rnd(-H,0):rnd(0,H),r:rnd(3,6.5),vy:rnd(18,42),sw:rnd(0.6,1.6),ph:rnd(0,6.28),fl:rnd(0,6.28),vf:rnd(2,5),tilt:rnd(0,3.14)};}
function boom(){
  var x=rnd(W*0.42,W*0.95),y=rnd(H*0.12,H*0.5),n=Math.round(rnd(64,90)),sp=rnd(170,260),hue=rnd(38,48);
  for(var i=0;i<n;i++){var a=6.283*i/n+rnd(-0.05,0.05),v=sp*rnd(0.55,1);
    sparks.push({x:x,y:y,px:x,py:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:0,max:rnd(1.1,1.7),h:hue+rnd(-6,6),l:rnd(66,84)});}
  for(var j=0;j<14;j++){sparks.push({x:x,y:y,px:x,py:y,vx:rnd(-40,40),vy:rnd(-40,40),life:0,max:rnd(0.5,0.9),h:50,l:92});}
}
function drawSeq(s,dt){
  s.y+=s.vy*dt;s.ph+=dt*s.sw;s.x+=Math.sin(s.ph)*14*dt;s.fl+=s.vf*dt;
  if(s.y>H+10){var n=mkSeq(true);n.y=-10;Object.assign(s,n);}
  var f=Math.cos(s.fl),rx=s.r*Math.max(Math.abs(f),0.12),br=0.55+0.45*Math.abs(f);
  c.save();c.translate(s.x,s.y);c.rotate(s.tilt);
  var g=c.createLinearGradient(-rx,-s.r,rx,s.r);
  g.addColorStop(0,'hsla(45,95%,'+(70*br)+'%,0.95)');g.addColorStop(0.5,'hsla(40,85%,'+(48*br+10)+'%,0.95)');g.addColorStop(1,'hsla(35,80%,'+(30*br+8)+'%,0.95)');
  c.fillStyle=g;c.beginPath();c.ellipse(0,0,rx,s.r,0,0,6.283);c.fill();
  c.fillStyle='rgba(60,40,10,0.55)';c.beginPath();c.ellipse(0,0,rx*0.22,s.r*0.22,0,0,6.283);c.fill();
  if(Math.abs(f)>0.93){c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,246,210,'+((Math.abs(f)-0.93)*12)+')';c.beginPath();c.arc(0,0,s.r*1.6,0,6.283);c.fill();}
  c.restore();
}
function frame(t){
  if(!on){last=0;return;}
  var dt=last?Math.min((t-last)/1000,0.05):0.016;last=t;
  c.clearRect(0,0,W,H);
  for(var i=0;i<seq.length;i++)drawSeq(seq[i],dt);
  nextBoom-=dt*1000;if(nextBoom<=0){boom();nextBoom=rnd(1800,3400);}
  c.globalCompositeOperation='lighter';c.lineCap='round';
  for(var k=sparks.length-1;k>=0;k--){var p=sparks[k];p.life+=dt;if(p.life>p.max){sparks.splice(k,1);continue;}
    p.px=p.x;p.py=p.y;p.vx*=Math.pow(0.35,dt);p.vy=p.vy*Math.pow(0.35,dt)+70*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    var a=1-p.life/p.max,tw=0.75+0.25*Math.sin(p.life*40+k);
    c.strokeStyle='hsla('+p.h+',95%,'+p.l+'%,'+(a*tw)+')';c.lineWidth=2.6;
    c.beginPath();c.moveTo(p.px-(p.x-p.px)*3.5,p.py-(p.y-p.py)*3.5);c.lineTo(p.x,p.y);c.stroke();
    c.fillStyle='hsla('+p.h+',100%,90%,'+(a*tw)+')';c.beginPath();c.arc(p.x,p.y,1.7,0,6.283);c.fill();}
  c.globalCompositeOperation='source-over';
  requestAnimationFrame(frame);
}
function init(){size();var n=Math.round(Math.min(70,W/26));seq=[];for(var i=0;i<n;i++)seq.push(mkSeq(false));}
init();document.defaultView.addEventListener('resize',function(){size();});
if('IntersectionObserver'in document.defaultView){new document.defaultView.IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!on){on=true;requestAnimationFrame(frame);}on=v;}).observe(w);}
requestAnimationFrame(frame);
})();

})(D);
}go();})();
