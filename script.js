const $=s=>document.querySelectorAll(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,dlg=document.getElementById('case');
const themeToggle=document.getElementById('theme-toggle'),themeIcon=document.getElementById('theme-icon'),themeLabel=document.getElementById('theme-label');
const setTheme=theme=>{const light=theme==='light';document.documentElement.dataset.theme=theme;themeIcon.textContent=light?'☾':'☀';themeLabel.textContent=light?'Dark mode':'Light mode';themeToggle.setAttribute('aria-label',`Switch to ${light?'dark':'light'} mode`);localStorage.setItem('portfolio-theme',theme)};
setTheme(localStorage.getItem('portfolio-theme')==='light'?'light':'dark');
themeToggle.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
const fullscreenToggle=document.getElementById('case-fullscreen');
fullscreenToggle.addEventListener('click',()=>{const active=dlg.classList.toggle('fullscreen');fullscreenToggle.setAttribute('aria-pressed',String(active));fullscreenToggle.textContent=active?'Exit full screen':'Full screen'});
dlg.addEventListener('close',()=>{dlg.classList.remove('fullscreen');fullscreenToggle.setAttribute('aria-pressed','false');fullscreenToggle.textContent='Full screen'});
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
[['YouTube end screen','motion','#ff6f91','#ffc53d',null,null,null,'videos/You tube END New.mp4'],['Onlinekhabar logo animation','motion','#7b2ff7','#22c1c3',null,null,null,'videos/logo Onlinekhabar Master .mp4'],['Nepal NPL Logo Intro','motion','#00b7ff','#ff6f91',null,null,null,'videos/intro npl without s bak.mp4'],['News graphics','design infographics','#ff8a3d','#ffc53d','photo cv/work 1 (1).jpg','768/884','News graphics poster about ripped jeans'],['Onlinekhabar book banner','web-banner','#ffc53d','#4655ff','web banner/work 1 (4).jpg','1280/578','Onlinekhabar web banner featuring a Nepali book and a quote'],['Political analysis banner','web-banner','#7b2ff7','#22c1c3','web banner/work 1 (8).jpg','2/1','Web banner comparing political ideologies with a portrait'],['Political timeline banner','web-banner','#00b7ff','#ff6f91','web banner/work 1 (9).jpg','2/1','Web banner showing a political timeline'],['Development plan infographic','web-banner','#ff8a3d','#ffc53d','web banner/work 1 (12).jpg','2/1','Web banner summarizing development plan goals and results'],['Gold smuggling data banner','web-banner','#4655ff','#22c1c3','web banner/work 1 (13).jpg','2/1','Web banner charting illegal gold smuggling data'],['Chobhar transport banner','web-banner','#ff3d77','#ffc53d','web banner/work 1 (14).jpg','2/1','Web banner showing transport routes around Chobhar'],['Branding','branding','#7b2ff7','#22c1c3','photo cv/work 1 (18).jpg','1/1','50 empowered women campaign artwork featuring Nepal Police leader Basundhara Khadka'],['Dil Nai Khola Ra','branding','#dc202c','#4c111b','branding/dil nai khola ra.png','1/1','Red Nepali artwork for Dil Nai Khola Ra'],['Nepal vs UAE Cricket Graphic','sports','#00b7ff','#ffc53d','sports/work 1 (17).jpg','1100/1181','Cricket match graphic showing Nepal vs UAE score and wicket details'],['Asian Games Medal Standings','sports','#ff8a3d','#ffc53d','sports/work 1 (20).jpg','1080/1386','Asian Games medal standings graphic highlighting Nepal'],['Belgium vs Senegal Match Stats','sports','#7b2ff7','#22c1c3','sports/work 1 (21).jpg','1080/1267','Match statistics graphic for Belgium vs Senegal'],['Senegal Lineup','sports','#00b7ff','#ff6f91','sports/work 1 (22).jpg','1080/1267','Senegal team lineup graphic showing the on-field formation'],['Neymar Retirement News','sports','#ff3d77','#4655ff','sports/work 1 (23).jpg','1000/1191','Sports news graphic about Neymar announcing international retirement'],['Spain vs England Final Poster','sports','#dc202c','#ffc53d','sports/work 1 (24).jpg','1224/1407','World Cup final poster featuring Spain and England'],['England Into the Semis','sports','#4655ff','#22c1c3','sports/work 1 (25).jpg','1224/1407','World Cup semifinal graphic featuring England players'],['Social media content','social','#ff3d77','#4655ff']].forEach(([t,c,a,b,image,ratio,alt,video,link])=>{
const d=document.createElement('div');d.className='r';d.dataset.c=c;
const preview=video?`<video src="${video}" ${calm?'':'autoplay'} muted loop playsinline preload="metadata" aria-hidden="true"></video>`:image?`<img src="${image}" alt="${alt}">`:'<i></i>';
const content=`<div class="shot${image?' image-shot':''}" style="--c1:${a};--c2:${b};${image?`--shot-ratio:${ratio}`:''}">${preview}</div><strong>${t}</strong><span>${link?'Watch on YouTube ↗':video?'Play video':'View case study'}</span>`;
d.innerHTML=link?`<a class="card" href="${link}" target="_blank" rel="noopener noreferrer">${content}</a>`:`<button class="card">${content}</button>`;
if(!link)d.firstChild.onclick=()=>{document.getElementById('ct').textContent=t;const details=caseDetails[t];document.getElementById('case-brief').textContent=details.brief;document.getElementById('case-role').textContent=details.role;document.getElementById('case-tools').textContent=details.tools;document.getElementById('case-result').textContent=details.result;const s=dlg.querySelector('.shot');s.style.setProperty('--c1',a);s.style.setProperty('--c2',b);s.classList.toggle('image-shot',!!image);if(image)s.style.setProperty('--shot-ratio',ratio);else s.style.removeProperty('--shot-ratio');s.innerHTML=video?`<video src="${video}" controls playsinline preload="metadata"></video>`:image?`<img src="${image}" alt="${alt}">`:'<i></i>';dlg.showModal()};
document.getElementById('grid').append(d)});
const caseDetails={
'YouTube end screen':{brief:'Create an outro that directs viewers to more videos.',role:'Designed and animated the end screen.',tools:'Adobe After Effects, Premiere Pro.',result:'A clear, branded closing screen for YouTube.'},
'Onlinekhabar logo animation':{brief:'Animate the Onlinekhabar logo for video use.',role:'Created the logo animation and refined its timing.',tools:'Adobe After Effects, Premiere Pro.',result:'A polished brand intro for Onlinekhabar videos.'},
'Nepal NPL Logo Intro':{brief:'Create a bold video intro featuring the NPL logo.',role:'Designed and animated the logo reveal.',tools:'Adobe After Effects, Premiere Pro.',result:'A short, energetic opener for the video.'},
'News graphics':{brief:'Present a ripped-jeans topic in a clear visual.',role:'Designed the news graphic and layout.',tools:'Adobe Photoshop, Illustrator.',result:'An easy-to-read graphic for digital sharing.'},
'Onlinekhabar book banner':{brief:'Promote a Nepali book with a web banner.',role:'Designed the banner and arranged its key visuals.',tools:'Adobe Photoshop, Illustrator.',result:'A concise banner for online promotion.'},
'Political analysis banner':{brief:'Compare political ideologies in one banner.',role:'Designed the comparison layout and graphics.',tools:'Adobe Photoshop, Illustrator.',result:'A scannable visual for political analysis.'},
'Political timeline banner':{brief:'Show key events along a political timeline.',role:'Organized the timeline and designed its visuals.',tools:'Adobe Photoshop, Illustrator.',result:'A clear sequence readers can follow.'},
'Development plan infographic':{brief:'Summarize development plan priorities visually.',role:'Designed and organized the infographic.',tools:'Adobe Photoshop, Illustrator.',result:'A concise overview for digital audiences.'},
'Gold smuggling data banner':{brief:'Present gold-smuggling figures in a readable banner.',role:'Organized the data and designed its graphics.',tools:'Adobe Photoshop, Illustrator.',result:'Key information made easier to scan.'},
'Chobhar transport banner':{brief:'Explain transport routes around Chobhar.',role:'Designed the route-focused banner.',tools:'Adobe Photoshop, Illustrator.',result:'A simple visual guide to the route information.'},
'Branding':{brief:'Create campaign artwork for 50 empowered women.',role:'Designed the campaign layout and visual treatment.',tools:'Adobe Photoshop, Illustrator.',result:'A campaign visual featuring Nepal Police leadership.'},
'Dil Nai Khola Ra':{brief:'Create promotional artwork for Dil Nai Khola Ra.',role:'Designed the branded visual artwork.',tools:'Adobe Photoshop, Illustrator.',result:'A bold red graphic for promotion.'},
'Nepal vs UAE Cricket Graphic':{brief:'Highlight key moments in the Nepal vs UAE match.',role:'Designed the score graphic and match layout.',tools:'Adobe Photoshop, Illustrator.',result:'A quick, readable update for cricket fans.'},
'Asian Games Medal Standings':{brief:'Share the latest Asian Games medal standings.',role:'Organized the rankings and designed the standings card.',tools:'Adobe Photoshop, Illustrator.',result:'Nepal’s medal count is easy to spot.'},
'Belgium vs Senegal Match Stats':{brief:'Present the final score and match statistics.',role:'Designed the match statistics graphic.',tools:'Adobe Photoshop, Illustrator.',result:'A clear, scannable match recap.'},
'Senegal Lineup':{brief:'Show Senegal’s starting lineup and formation.',role:'Arranged the lineup in a pitch-side graphic.',tools:'Adobe Photoshop, Illustrator.',result:'A clear view of the team formation.'},
'Neymar Retirement News':{brief:'Share a sports news update about Neymar.',role:'Designed an editorial sports-news graphic.',tools:'Adobe Photoshop, Illustrator.',result:'A bold visual for the retirement announcement.'},
'Spain vs England Final Poster':{brief:'Promote the Spain vs England World Cup final.',role:'Designed the match-up poster and visual composition.',tools:'Adobe Photoshop, Illustrator.',result:'A high-impact fixture announcement for social media.'},
'England Into the Semis':{brief:'Announce England’s place in the semifinals.',role:'Designed the tournament update graphic.',tools:'Adobe Photoshop, Illustrator.',result:'An energetic update for sports fans.'},
'Social media content':{brief:'Create consistent visuals for social platforms.',role:'Designed content for social media channels.',tools:'Adobe Photoshop, Illustrator, Canva.',result:'Ready-to-publish visuals for online audiences.'}
};
$('[data-f]').forEach(b=>b.onclick=()=>{$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('[data-c]').forEach(c=>c.hidden=b.dataset.f!=='all'&&!c.dataset.c.split(/\s+/).includes(b.dataset.f))});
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
