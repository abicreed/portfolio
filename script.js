const $=s=>document.querySelectorAll(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,dlg=document.getElementById('case');
const themeToggle=document.getElementById('theme-toggle'),themeIcon=document.getElementById('theme-icon'),themeLabel=document.getElementById('theme-label');
const setTheme=theme=>{const light=theme==='light';document.documentElement.dataset.theme=theme;themeIcon.textContent=light?'☾':'☀';themeLabel.textContent=light?'Dark mode':'Light mode';themeToggle.setAttribute('aria-label',`Switch to ${light?'dark':'light'} mode`);localStorage.setItem('portfolio-theme',theme)};
setTheme(localStorage.getItem('portfolio-theme')==='light'?'light':'dark');
themeToggle.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
if(!calm){
const canvas=document.getElementById('embers'),ctx=canvas.getContext('2d'),particles=[];
let w=0,h=0;
const resize=()=>{const dpr=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};
const spawn=()=>({x:Math.random()*w,y:h+12,vx:(Math.random()-.5)*.5,vy:-(.6+Math.random()*1.2),r:1+Math.random()*2.2,life:0,max:100+Math.random()*120,color:Math.random()>.35?'#ff8b38':'#ffd05a'});
resize();
for(let i=0;i<(innerWidth<700?24:48);i++){const p=spawn();p.y=Math.random()*h;p.life=Math.random()*p.max;particles.push(p)}
const animate=()=>{
ctx.clearRect(0,0,w,h);
particles.forEach(p=>{
p.life++;p.x+=p.vx;p.y+=p.vy;
if(p.life>=p.max||p.y<-12)Object.assign(p,spawn());
ctx.globalAlpha=Math.min(1,p.life/16,(p.max-p.life)/28)*.65;
ctx.fillStyle=p.color;ctx.shadowColor=p.color;ctx.shadowBlur=p.r*5;
ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
});
ctx.globalAlpha=1;ctx.shadowBlur=0;requestAnimationFrame(animate)
};
requestAnimationFrame(animate);addEventListener('resize',resize,{passive:true});
}
[['Motion showreel','motion','#00b7ff','#ff6f91'],['News graphics','design','#ff8a3d','#ffc53d'],['Branding','design','#7b2ff7','#22c1c3'],['Social media content','social','#ff3d77','#4655ff']].forEach(([t,c,a,b])=>{
const d=document.createElement('div');d.className='r';d.dataset.c=c;
d.innerHTML=`<button class="card"><div class="shot" style="--c1:${a};--c2:${b}"><i></i></div><strong>${t}</strong><span>View case study</span></button>`;
d.firstChild.onclick=()=>{document.getElementById('ct').textContent=t;const s=dlg.querySelector('.shot');s.style.setProperty('--c1',a);s.style.setProperty('--c2',b);dlg.showModal()};
document.getElementById('grid').append(d)});
$('[data-f]').forEach(b=>b.onclick=()=>{$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('[data-c]').forEach(c=>c.hidden=b.dataset.f!=='all'&&c.dataset.c!==b.dataset.f)});
if(!calm&&'IntersectionObserver'in window){
document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));
$('.r').forEach(e=>io.observe(e));
addEventListener('scroll',()=>document.body.style.setProperty('--s',scrollY*.15+'px'),{passive:true});
const l=document.createElement('div');l.id='load';document.body.append(l);let n=0;
const t=setInterval(()=>{n=Math.min(n+4,100);l.textContent=n+'%';if(n===100){clearInterval(t);l.style.translate='0 -100%';setTimeout(()=>l.remove(),800)}},30);
if(matchMedia('(pointer:fine)').matches){
const c=document.getElementById('cur');
addEventListener('pointermove',e=>{c.style.opacity=1;c.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;c.classList.toggle('big',!!e.target.closest('a,button'))});
const move=(el,fn,off)=>{el.onpointermove=e=>{const r=el.getBoundingClientRect();fn((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)};el.onpointerleave=off};
$('.mag').forEach(el=>move(el,(x,y)=>el.style.translate=`${x*16}px ${y*12}px`,()=>el.style.translate=''));
$('.card').forEach(el=>move(el,(x,y)=>{el.style.setProperty('--ry',x*10+'deg');el.style.setProperty('--rx',-y*10+'deg')},()=>{el.style.removeProperty('--rx');el.style.removeProperty('--ry')}));
}}
