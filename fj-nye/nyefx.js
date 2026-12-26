(function(){var tries=0;function findDoc(){var q='section.fjx .bt';if(document.querySelector(q))return document;var ds=[];try{ds.push(parent.document)}catch(e){}for(var i=0;i<ds.length;i++){var d=ds[i];if(d.querySelector(q))return d;var fs=d.querySelectorAll('iframe');for(var j=0;j<fs.length;j++){try{var cd=fs[j].contentDocument;if(cd&&cd.querySelector(q))return cd}catch(e){}}}return null}function go(){var D=findDoc();if(!D){if(tries++<60)setTimeout(go,250);return;}
(function(document){
(function(){
var docs=[document];try{var P=document.defaultView.parent.document;docs.push(P);var fs=P.querySelectorAll('iframe');for(var i=0;i<fs.length;i++){try{if(fs[i].contentDocument)docs.push(fs[i].contentDocument)}catch(e){}}}catch(e){}
var badge=null,bd=null;
for(var a=0;a<docs.length&&!badge;a++){var all=docs[a].querySelectorAll('span,div,b,em,small,p,i,strong');for(var b=0;b<all.length;b++){var el=all[b];if(el.children.length===0&&/^3d ring builder$/i.test(el.textContent.trim())){badge=el;bd=docs[a];break;}}}
if(!badge||bd.querySelector('.fjring'))return;
var row=badge;while(row.parentElement&&!/3d name plate builder/i.test(row.parentElement.textContent))row=row.parentElement;
var card=row;row=row.parentElement;if(!row)return;
var n=bd.createElement('div');n.className='fjring';
n.style.cssText='all:unset;display:block;box-sizing:border-box;width:100%;max-width:'+row.offsetWidth+'px;margin:22px auto 0;text-align:center;font-family:inherit;font-size:15px;line-height:1.5;color:rgba(244,234,212,.85)';
var L='all:unset;cursor:pointer;color:#f3d98d;font-weight:700;text-decoration:underline;text-underline-offset:3px';
n.innerHTML='<span style="all:unset">\uD83D\uDC8D <b style="all:unset;color:#f3d98d;font-weight:700">Popping the question?</b> New Year\u2019s Eve is one of the biggest proposal nights of the year. Take a ring home today or design yours. </span>'
+'<span style="all:unset;white-space:nowrap"><a href="https://foreverjewelerslv.com/shop/ols/categories/ladies-diamond-ring" target="_top" style="'+L+'">Women\u2019s rings \u2192</a> <span style="all:unset;opacity:.5">\u00B7</span> <a href="sms:+17027210666" style="'+L+'">Text us \u2192</a></span>';
row.parentNode.insertBefore(n,row.nextSibling);
})();
(function(){
var w=document.querySelector('section.fjx');if(!w||w.dataset.nyefx)return;w.dataset.nyefx='1';
var old=w.querySelector('canvas');if(old)old.style.display='none';var cds=w.querySelector('.cards');if(cds)cds.style.display='none';var isB=/fj-nye-banner/.test(getComputedStyle(w).backgroundImage);if(isB)w.style.backgroundPosition='85% 40%';
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3';
w.insertBefore(cv,w.firstChild);
var bub=[],bubT=0;var c=cv.getContext('2d'),W=0,H=0,R=1,seq=[],sparks=[],nextBoom=800,last=0,on=true;
function size(){R=Math.min(window.devicePixelRatio||1,2);W=w.offsetWidth;H=w.offsetHeight;cv.width=W*R;cv.height=H*R;c.setTransform(R,0,0,R,0,0);}
function rnd(a,b){return a+Math.random()*(b-a);}
function mkSeq(top){return{x:rnd(0,W),y:top?rnd(-H,0):rnd(0,H),r:rnd(3,6.5),vy:rnd(18,42),sw:rnd(0.6,1.6),ph:rnd(0,6.28),fl:rnd(0,6.28),vf:rnd(2,5),tilt:rnd(0,3.14)};}
function boom(){
  var x=rnd(W*0.4,W*0.97),y=rnd(H*0.07,H*0.3),n=Math.round(rnd(64,90)),sp=rnd(170,260),hue=rnd(38,48);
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
  if(isB){var S=Math.max(W/2200,H/1000),ox=(W-2200*S)*0.85,oy=(H-1000*S)*0.4;
    bubT-=dt;while(bubT<=0){bubT+=0.045;var col=Math.random()<0.35;var bx=col?1290+rnd(-8,8):1290+rnd(-150,150);bub.push({x:bx,y:col?rnd(440,462):rnd(400,455),r:rnd(0.9,2.3),v:rnd(28,60),w:rnd(0,6.28)});}
    for(var bi=bub.length-1;bi>=0;bi--){var u=bub[bi];u.y-=u.v*dt;u.w+=dt*6;var ux=u.x+Math.sin(u.w)*1.2;
      var e=(u.y-380)/95,lim=e<1?205*Math.sqrt(Math.max(0,1-e*e))*0.82:0;
      if(u.y<338||Math.abs(ux-1290)>lim){bub.splice(bi,1);continue;}
      var al=Math.min(1,(u.y-338)/25);var X=ox+ux*S,Y=oy+u.y*S,R=u.r*S;
      c.fillStyle='rgba(255,250,230,'+(0.55*al)+')';c.beginPath();c.arc(X,Y,R,0,6.283);c.fill();
      c.fillStyle='rgba(255,255,255,'+(0.9*al)+')';c.beginPath();c.arc(X-R*0.35,Y-R*0.35,R*0.4,0,6.283);c.fill();}}
  nextBoom-=dt*1000;if(nextBoom<=0){boom();nextBoom=rnd(1100,2300);if(Math.random()<0.3)setTimeout(boom,350);}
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
function init(){size();var n=0;seq=[];for(var i=0;i<n;i++)seq.push(mkSeq(false));}
init();document.defaultView.addEventListener('resize',function(){size();});
if('IntersectionObserver'in document.defaultView){new document.defaultView.IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!on){on=true;requestAnimationFrame(frame);}on=v;}).observe(w);}
requestAnimationFrame(frame);
})();

})(D);
}go();})();
