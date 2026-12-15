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


/* Interactive project X-ray: switch between simplified system journeys */
const xrayProjects={
  habesha:{label:'DESKTOP APPLICATION · JAVA',title:'From ceremony discovery to a confirmed booking.',description:'A role-aware booking journey connects the user interface to application logic and persistent records.',challenge:'Keeping booking workflows, user roles and stored records consistent.',stack:['Java','Java Swing','MySQL'],nodes:['User / Admin','Swing UI + logic','MySQL database'],subs:['Chooses an action','Validates the workflow','Persists records'],edges:['USER ACTION','DATA OPERATION']},
  forum:{label:'FULL-STACK Q&A · AI FEATURES',title:'From a question to a useful, searchable answer.',description:'A web experience connects a question or document request to backend services, data storage and AI-assisted features.',challenge:'Bringing question workflows, document retrieval and AI features into one coherent experience.',stack:['React','Node.js','Express','MySQL','AI / RAG'],nodes:['Student / Learner','React + API services','Database + AI services'],subs:['Asks or searches','Routes and processes request','Stores and retrieves context'],edges:['HTTP REQUEST','QUERY / RETRIEVAL']},
  chat:{label:'FULL-STACK CHAT · GENERATIVE AI',title:'From a prompt to a conversation that remembers.',description:'A chat interface sends prompts to backend services, receives generated responses and keeps conversation history available.',challenge:'Connecting prompt handling, generated responses and persistent conversation history.',stack:['React','Vite','Express','TiDB','Gemini API'],nodes:['Person + prompt','React + Express','Gemini + TiDB'],subs:['Writes a message','Handles the conversation','Generates reply + stores history'],edges:['API REQUEST','AI + DATABASE']},
  netflix:{label:'FRONTEND APPLICATION · REACT',title:'From opening the app to discovering something to watch.',description:'A responsive streaming-style interface organizes movie content into a featured title and browsable carousels, with interactive cards for exploring selections.',challenge:'Creating a smooth, responsive browsing experience while keeping movie content and interactions clear.',stack:['React','Vite','Axios','Swiper'],nodes:['Viewer','React interface','Movie data API'],subs:['Browses and selects a title','Renders banners, rows and cards','Supplies movie information'],edges:['USER INTERACTION','DATA FETCH']}
};
const xrayTabs=document.querySelectorAll('.xray-tab');
function showXrayProject(key){
  const project=xrayProjects[key];if(!project)return;
  document.getElementById('xray-label').textContent=project.label;
  document.getElementById('xray-title').textContent=project.title;
  document.getElementById('xray-description').textContent=project.description;
  document.getElementById('xray-challenge').textContent=project.challenge;
  document.getElementById('xray-stack').innerHTML=project.stack.map(item=>'<span>'+item+'</span>').join('');
  ['one','two','three'].forEach((part,index)=>{
    document.getElementById('xray-node-'+part).textContent=project.nodes[index];
    document.getElementById('xray-node-'+part+'-sub').textContent=project.subs[index];
  });
  document.getElementById('xray-edge-one').textContent=project.edges[0];
  document.getElementById('xray-edge-two').textContent=project.edges[1];
  document.getElementById('xray-count').textContent='SYSTEM 0'+(Object.keys(xrayProjects).indexOf(key)+1)+' / 04';
  xrayTabs.forEach(tab=>{const active=tab.dataset.project===key;tab.classList.toggle('active',active);tab.setAttribute('aria-selected',String(active))});
  document.querySelector('.xray-flow').querySelectorAll('.xray-flow-node').forEach(node=>{node.style.animation='none';void node.offsetWidth;node.style.animation=''});
}
xrayTabs.forEach(tab=>tab.addEventListener('click',()=>showXrayProject(tab.dataset.project)));
