document.addEventListener("DOMContentLoaded",()=>{
 const nav=document.querySelector('.main-nav'),toggle=document.querySelector('.menu-toggle');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));document.body.classList.toggle('nav-open',open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');document.body.classList.remove('nav-open')}))}
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const el=document.querySelector(a.getAttribute('href'));if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth'})}}));
 const toast=document.querySelector('.toast');
 document.querySelectorAll('form[data-demo-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();if(toast){toast.textContent=form.dataset.success||'Thank you. Your request has been received.';toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),3200)}form.reset()}));
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
});
