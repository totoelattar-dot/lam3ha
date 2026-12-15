const form=document.querySelector('#bookingForm');
form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const lines=['مرحبًا، أريد حجز موعد في لمعها Car Care.','الاسم: '+d.get('name'),'رقم الهاتف: '+d.get('phone'),'نوع السيارة: '+d.get('car'),'الخدمة: '+d.get('service'),'التاريخ: '+(d.get('date')||'أرجو التنسيق'),'الوقت: '+(d.get('time')||'مرن')];window.open('https://wa.me/201110030069?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');});
document.querySelector('.menu-toggle').addEventListener('click',()=>document.querySelector('.nav nav').classList.toggle('open'));
document.querySelectorAll('.nav nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.nav nav').classList.remove('open')));
document.querySelector('#year').textContent=new Date().getFullYear();
