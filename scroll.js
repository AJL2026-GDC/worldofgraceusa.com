(function(){
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var main=document.getElementById('main');if(!main)return;
/* Exploded sections that reassemble as you scroll (scrubbed, reversible) */
var SEL='h1,h2,h3,.kick,.lead,.crumb,.tagline,.grid4>div,.tile,.blk,.ticks li,.ctas,figure,video,.faq details,.letter,.empty,.paths>*,.chgrid>a,form,.card,p,.btn';
var secs=[].slice.call(main.children).filter(function(s){return s.tagName==='SECTION'&&!s.classList.contains('xhero')});
var groups=[];
function rnd(i,k){var x=Math.sin(i*12.9898+k*78.233)*43758.5453;return x-Math.floor(x)}
secs.forEach(function(sec,si){
  var picked=[];
  [].slice.call(sec.querySelectorAll(SEL)).forEach(function(e){
    for(var p=e.parentElement;p&&p!==sec;p=p.parentElement){if(p._xp)return}
    e._xp=1;picked.push(e)});
  var ti=0;
  var items=picked.map(function(e,i){
    var n=si*31+i,side=rnd(n,1)<.5?-1:1;
    if(e.classList.contains('tile')){var t=ti++;return {e:e,dx:(t%2?1:-1)*(0.8+rnd(n,2)*.4),dy:.9,r:(t%2?1:-1)*.6,s:.7,d:Math.min(.1+t*.13,.62)}}
    return {e:e,dx:side*(0.4+rnd(n,2)*.6),dy:.35+rnd(n,3)*.65,r:(rnd(n,4)-.5)*2,s:.78+rnd(n,5)*.12,d:Math.min(i*.06,.3)}});
  groups.push({sec:sec,items:items});
});
function ease(t){return 1-Math.pow(1-t,3)}
var HOME=!!document.querySelector('.xhero');
function frame(){
  var vh=innerHeight,W=innerWidth,mob=W<760,AX=HOME?(mob?150:520):0,AY=HOME?(mob?220:320):(mob?36:50),AR=HOME?(mob?14:24):0;
  groups.forEach(function(g){
    var r=g.sec.getBoundingClientRect();
    if(r.bottom<-300||r.top>vh+300)return;
    g.items.forEach(function(it){
      // each piece reassembles on its own as it rises from the bottom of the screen to 30% from the top
      var top=it.e.getBoundingClientRect().top-(it.ty||0);
      var p=HOME?(vh*1.02-top)/(vh*.72):(vh*1.02-top)/(vh*.35);
      var q=Math.max(0,Math.min(1,(p-it.d*.5)/(1-it.d*.5))),e=ease(q),k=1-e,s=it.e.style;
      if(k<.001){if(it.done)return;s.transform='';s.opacity='';s.filter='';it.ty=0;it.done=1;return}
      it.done=0;it.ty=it.dy*AY*k;
      s.transform='translate3d('+(it.dx*AX*k).toFixed(1)+'px,'+it.ty.toFixed(1)+'px,0) rotate('+(it.r*AR*k).toFixed(2)+'deg) scale('+(HOME?1-(1-it.s*.8)*k:1-.03*k).toFixed(3)+')';
      s.opacity=e.toFixed(3);
      s.filter=HOME&&k>.02?'blur('+(k*14).toFixed(1)+'px)':'';
    });
  });
}
var raf=0;function req(){if(!raf)raf=requestAnimationFrame(function(){raf=0;frame()})}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);addEventListener('load',req);
frame();
})();
