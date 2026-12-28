// Home: count-up numbers for the recent gifts.
(function(){
  var els=[].slice.call(document.querySelectorAll('[data-count]'));if(!els.length)return;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fmt(n,sep){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,sep)}
  function run(e){var to=+e.dataset.count,sep=e.dataset.sep||',',t0=null;
    if(reduce){e.textContent=fmt(to,sep);return}
    function f(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/1800),k=1-Math.pow(1-p,3);e.textContent=fmt(to*k,sep);if(p<1)requestAnimationFrame(f)}
    requestAnimationFrame(f)}
  if(!('IntersectionObserver' in window)){els.forEach(run);return}
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){run(x.target);io.unobserve(x.target)}})},{threshold:.4});
  els.forEach(function(e){e.textContent='0';io.observe(e)});
})();
