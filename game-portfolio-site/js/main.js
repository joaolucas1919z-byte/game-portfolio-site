/* ===================================
GameVerse Studio - Main JS
Features:
1) Mobile menu toggle
2) Hero slider (basic)
3) Scroll reveal animations
4) Back-to-top button
=================================== */

// Mobile menu
const menuToggle = document.querySelector('.menu-toggle');
const menuEl = document.querySelector('.menu');
if(menuToggle && menuEl){
  menuToggle.addEventListener('click', ()=> menuEl.classList.toggle('open'));
}

// Hero slider
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let current = 0;
function goTo(i){
  if(slides.length === 0) return;
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (i + slides.length) % slides.length;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}
dots.forEach((d, i)=> d.addEventListener('click', ()=> goTo(i)));
setInterval(()=> goTo(current+1), 5500);

// Scroll reveal
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: .14 });

document.querySelectorAll('.reveal').forEach(el=> observer.observe(el));

// Back to top
const backBtn = document.querySelector('.back-to-top');
window.addEventListener('scroll', ()=>{
  if(window.scrollY > 600){ backBtn?.classList.add('show') } else { backBtn?.classList.remove('show') }
});
backBtn?.addEventListener('click', ()=> window.scrollTo({ top:0, behavior:'smooth'}));
