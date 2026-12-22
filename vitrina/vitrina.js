/* Vitrina: una pieza grande a la vez, flechas, deslizar, miniaturas y color por pieza */
function Vitrina(op){
  var $=function(s){return document.querySelector(s)},v=$('.vitrina'),items=op.items,n=items.length,i=0,reloj=null,tecleo=null;
  var flota=$('.flota'),img=flota.querySelector('img'),tira=$('.tira'),pieza=$('.pieza'),burbuja=$('.burbuja');
  var quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  tira.innerHTML=items.map(function(x,k){return '<button type="button" data-i="'+k+'" aria-label="'+x.nombre+'"><img src="'+x.mini+'" alt="" loading="lazy"></button>'}).join('');
  function dos(x){return (x<10?'0':'')+x}
  function re(el,cl){el.classList.remove(cl);void el.offsetWidth;el.classList.add(cl)}
  function ir(k,dir){
    k=(k+n)%n;if(dir===undefined)dir=k>i?1:-1;i=k;var x=items[k];
    v.style.setProperty('--c',x.color);document.documentElement.style.setProperty('--c',x.color);
    $('.cuenta').textContent=dos(k+1)+' / '+dos(n);
    $('.fantasma').textContent=x.fantasma||dos(k+1);
    img.alt=x.alt||x.nombre;
    var src=quieto&&x.quieta?x.quieta:x.media,full=new Image();img.src=x.mini;
    full.onload=function(){if(i===k)img.src=src};full.src=src;
    flota.classList.remove('entraD','entraI');void flota.offsetWidth;flota.classList.add(dir<0?'entraI':'entraD');
    $('.titulo').innerHTML='<span>'+x.titulo+'</span>';re($('.titulo span'),'sube');
    $('.desc').innerHTML=x.desc;re($('.desc'),'sube');
    [].forEach.call(tira.children,function(b,j){b.setAttribute('aria-current',j===k)});
    var a=tira.children[k];tira.scrollTo({left:a.offsetLeft-tira.offsetLeft-tira.clientWidth/2+23,behavior:'smooth'});
    var s=items[(k+1)%n];$('.siguiente img').src=s.mini;
    if(burbuja){var b=burbuja.querySelector('b'),t=x.escribe,c=0;clearInterval(tecleo);b.textContent=quieto?t:'';
      burbuja.querySelector('span').textContent=x.recibe;
      if(!quieto)tecleo=setInterval(function(){b.textContent=t.slice(0,++c);if(c>=t.length)clearInterval(tecleo)},55)}
    if(op.alCambiar)op.alCambiar(x,k);
    new Image().src=s.media;new Image().src=items[(k-1+n)%n].media;
  }
  function parar(){clearInterval(reloj);reloj=null}
  function mover(d){parar();ir(i+d,d)}
  $('.flecha.ant').onclick=function(){mover(-1)};$('.flecha.sig').onclick=function(){mover(1)};
  $('.siguiente').onclick=function(){mover(1)};
  tira.onclick=function(e){var b=e.target.closest('[data-i]');if(b){parar();ir(+b.dataset.i)}};
  var x0=null,y0=null;
  pieza.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  pieza.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
    if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))mover(dx<0?1:-1)},{passive:true});
  document.addEventListener('keydown',function(e){if($('.velo:not([hidden])'))return;var r=v.getBoundingClientRect();if(r.bottom<innerHeight*.4)return;
    if(e.key==='ArrowRight')mover(1);if(e.key==='ArrowLeft')mover(-1)});
  if(!quieto)v.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var r=v.getBoundingClientRect(),el=$('.inclina');
    el.style.setProperty('--px',((e.clientX-r.left)/r.width-.5)*-22+'px');el.style.setProperty('--py',((e.clientY-r.top)/r.height-.5)*-14+'px')});
  v.addEventListener('pointerdown',parar);
  ir(op.inicio||0,1);
  if(!quieto&&op.auto!==false)reloj=setInterval(function(){if(!document.hidden&&v.getBoundingClientRect().bottom>innerHeight*.5)ir(i+1,1)},6500);
  return {ir:function(k){parar();ir(k)},actual:function(){return items[i]},pintar:function(){if(op.alCambiar)op.alCambiar(items[i],i)},parar:parar};
}
/* video del Studio: los amigos solo se cargan cuando se acercan */
(function(){var a=[].slice.call(document.querySelectorAll('img[data-src]'));if(!a.length)return;
  function pon(x){x.src=x.dataset.src}
  if(!('IntersectionObserver'in window))return a.forEach(pon);
  var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){pon(e.target);o.unobserve(e.target)}})},{rootMargin:'400px'});
  a.forEach(function(x){o.observe(x)})})();
