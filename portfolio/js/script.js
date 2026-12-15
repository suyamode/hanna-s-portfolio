const progress=document.querySelector('.scroll-progress');
const header=document.querySelector('.site-header');
function updateScroll(){const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+'%';header.classList.toggle('scrolled',window.scrollY>20)}
window.addEventListener('scroll',updateScroll,{passive:true});updateScroll();
const menuButton=document.querySelector('.menu-toggle');
const navLinks=document.querySelector('.nav-links');
menuButton.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');menuButton.innerHTML=open?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>'});
navLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navLinks.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation');menuButton.innerHTML='<i class="fa-solid fa-bars"></i>'}));
const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}})},{threshold:.12,rootMargin:'0px 0px -35px 0px'});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
document.querySelectorAll('a[target="_blank"]').forEach(link=>link.setAttribute('rel','noopener noreferrer'));
/* Persistent light/dark theme control */
const themeToggle=document.querySelector('.theme-toggle');
const themeIcon=themeToggle.querySelector('i');
const themeLabel=themeToggle.querySelector('span');
const savedTheme=localStorage.getItem('hana-portfolio-theme');
function applyTheme(theme){
  document.documentElement.dataset.theme=theme;
  const light=theme==='light';
  themeToggle.setAttribute('aria-pressed',String(light));
  themeToggle.setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme');
  themeIcon.className=light?'fa-solid fa-moon':'fa-solid fa-sun';
  themeLabel.textContent=light?'Dark mode':'Light mode';
  document.querySelector('meta[name="theme-color"]').setAttribute('content',light?'#f2efe8':'#090b12');
}
applyTheme(savedTheme==='light'?'light':'dark');
themeToggle.addEventListener('click',()=>{
  const next=document.documentElement.dataset.theme==='light'?'dark':'light';
  localStorage.setItem('hana-portfolio-theme',next);
  applyTheme(next);
});
