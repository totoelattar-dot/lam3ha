const form=document.querySelector('#bookingForm');
form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const lines=['مرحبًا، أريد حجز موعد في لمعها Car Care.','الاسم: '+d.get('name'),'رقم الهاتف: '+d.get('phone'),'نوع السيارة: '+d.get('car'),'الخدمة: '+d.get('service'),'التاريخ: '+(d.get('date')||'أرجو التنسيق'),'الوقت: '+(d.get('time')||'مرن')];window.open('https://wa.me/201110030069?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');});
const menuButton=document.querySelector('.menu-toggle');
const menu=document.querySelector('.nav nav');
menuButton.addEventListener('click',()=>{const isOpen=menu.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(isOpen));});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
document.querySelector('#year').textContent=new Date().getFullYear();

// Reveal each content group once as it enters the viewport; stagger siblings lightly.
const revealTargets=document.querySelectorAll('.intro-label,.intro>div:not(.intro-label),.section-head,.service-card,.protection-copy,.protection-list>div,.why-title,.why-items>div,.booking-intro,.booking-form>*,.location>div');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver' in window&&!reducedMotion){
  revealTargets.forEach((el,index)=>{el.classList.add('reveal');el.style.setProperty('--reveal-delay',`${(index%4)*75}ms`);});
  document.documentElement.classList.add('reveal-ready');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.14,rootMargin:'0px 0px -48px 0px'});
  revealTargets.forEach(el=>observer.observe(el));
}
const nav=document.querySelector('.nav');
const progress=document.querySelector('.scroll-progress span');
let ticking=false;
function updateScroll(){const max=document.documentElement.scrollHeight-window.innerHeight;const ratio=max>0?Math.min(1,window.scrollY/max):0;progress.style.width=`${ratio*100}%`;nav.classList.toggle('scrolled',window.scrollY>30);ticking=false;}
window.addEventListener('scroll',()=>{if(!ticking){window.requestAnimationFrame(updateScroll);ticking=true;}},{passive:true});
updateScroll();
// Subtle pointer tilt is limited to hover-capable desktop devices.
if(window.matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion: no-preference)').matches){
  document.querySelectorAll('.service-card').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(750px) rotateY(${x*4}deg) rotateX(${-y*4}deg) translateY(-3px)`;});card.addEventListener('pointerleave',()=>{card.style.transform='';});});
}
