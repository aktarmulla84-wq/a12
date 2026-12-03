(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
function hm(m){m=((m%1440)+1440)%1440;var h=Math.floor(m/60),mm=m%60,ap=h>=12?'pm':'am',h12=h%12||12;return h12+':'+(mm<10?'0':'')+mm+' '+ap;}
function tl(){var t=+$('tl-t').value;$('tl-tv').textContent=hm(t);var ev=[];
 [].slice.call(document.querySelectorAll('#tl-d input')).forEach(function(c){if(!c.checked)return;var n=c.dataset.n,p=+c.dataset.p,ck=+c.dataset.c,r=+c.dataset.h,end=t-r;
  if(ck>0)ev.push([end-ck-p,'Start '+n.toLowerCase()+(p?' prep ('+p+' min)':'')]);if(p&&ck>0)ev.push([end-ck,n+' goes on to cook']);if(!ck&&p)ev.push([t-p-5,'Make the '+n.toLowerCase()]);if(r)ev.push([end,'Rest the '+n.toLowerCase().replace('roast ','')+' under foil']);});
 ev.push([t-20,'Warm the plates in a low oven']);ev.push([t-30,'Guests arrive: drinks and nibbles']);ev.push([t-5,'Dress salads, slice bread, light candles']);
 ev.sort(function(a,b){return a[0]-b[0];});var h=ev.map(function(e,i){return '<li style="animation-delay:'+(i*50)+'ms"><b>'+hm(e[0]).replace(' ',' ')+'</b><span>'+e[1]+'</span></li>';}).join('');
 h+='<li class="s" style="animation-delay:'+(ev.length*50)+'ms"><b>'+hm(t).replace(' ',' ')+'</b><span>Sit down and serve</span></li>';$('tl-l').innerHTML=h;}
if($('tl-t')){$('tl-t').addEventListener('input',tl);[].slice.call(document.querySelectorAll('#tl-d input')).forEach(function(c){c.addEventListener('change',tl);});tl();}
var A=1,PR='meat';function po(){var g=+$('po-g').value;$('po-gv').textContent=g;var pm=PR==='meat'?['Meat (cooked)',180]:PR==='fish'?['Fish fillet',160]:['Vegetarian main',300];
 var rows=[[pm[0],pm[1],'g'],['Vegetables',150,'g'],['Potatoes, rice or pasta (dry)',80,'g'],['Salad leaves',40,'g'],['Bread',60,'g'],['Dessert',1,'serving']];
 $('po-b').innerHTML=rows.map(function(r){var pp=r[2]==='serving'?1:Math.round(r[1]*A/5)*5,tot=r[2]==='serving'?g+Math.ceil(g/6):pp*g;var ts=r[2]==='serving'?tot+' servings':(tot>=1000?(tot/1000).toFixed(1)+' kg':tot+' g');return '<tr><td>'+r[0]+'</td><td>'+(r[2]==='serving'?'1':pp+' g')+'</td><td>'+ts+'</td></tr>';}).join('');
 $('po-x').textContent=(PR==='meat'?'For a bone-in roast, roughly double the raw weight. ':'')+(g>=10?'For '+g+' guests, consider serving family style on platters.':'A little extra dessert is always welcome.');}
if($('po-g')){$('po-g').addEventListener('input',po);[['po-a',function(v){A=+v;}],['po-p',function(v){PR=v;}]].forEach(function(s){[].slice.call(document.querySelectorAll('#'+s[0]+' button')).forEach(function(b){b.addEventListener('click',function(){s[1](b.dataset.v);[].slice.call(document.querySelectorAll('#'+s[0]+' button')).forEach(function(x){x.classList.toggle('on',x===b);});po();});});});po();}
})();
