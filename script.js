const $=s=>document.querySelectorAll(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,dlg=document.getElementById('case');
const categoryLabels={motion:'Motion',branding:'Branding',infographics:'Infographics','web-banner':'Web banner',social:'Social',sports:'Sports'};
const setCaseCategory=category=>{document.getElementById('case-category').textContent=categoryLabels[category]||category};
const themeToggle=document.getElementById('theme-toggle'),themeIcon=document.getElementById('theme-icon'),themeLabel=document.getElementById('theme-label');
const setTheme=theme=>{const light=theme==='light';document.documentElement.dataset.theme=theme;themeIcon.textContent=light?'☾':'☀';themeLabel.textContent=light?'Dark mode':'Light mode';themeToggle.setAttribute('aria-label',`Switch to ${light?'dark':'light'} mode`);localStorage.setItem('portfolio-theme',theme)};
setTheme(localStorage.getItem('portfolio-theme')==='light'?'light':'dark');
themeToggle.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
const updateScrollProgress=()=>{const maxScroll=document.documentElement.scrollHeight-innerHeight,progress=maxScroll>0?Math.max(0,Math.min(scrollY/maxScroll,1)):0;document.documentElement.style.setProperty('--scroll-progress',progress);if(!calm)document.body.style.setProperty('--s',scrollY*.15+'px')};
addEventListener('scroll',updateScrollProgress,{passive:true});updateScrollProgress();
const sliderText=document.getElementById('text-slider-copy');
if(!calm&&sliderText){
const phrases=['Brand identities with a point of view.','Motion that brings stories to life.','Visuals made to connect with audiences.'];
let phraseIndex=0;
setInterval(()=>{
sliderText.classList.add('is-leaving');
setTimeout(()=>{
phraseIndex=(phraseIndex+1)%phrases.length;sliderText.textContent=phrases[phraseIndex];sliderText.classList.remove('is-leaving');sliderText.classList.add('is-entering');
setTimeout(()=>sliderText.classList.remove('is-entering'),400);
},200);
},3600);
}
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
[ ['YouTube end screen','motion','#ff6f91','#ffc53d',null,null,null,'videos/You tube END New.mp4'],['Onlinekhabar logo animation','motion','#7b2ff7','#22c1c3',null,null,null,'videos/logo Onlinekhabar Master .mp4'],['Nepal NPL Logo Intro','motion','#00b7ff','#ff6f91',null,null,null,'videos/intro npl without s bak.mp4'],['Trinity Final','motion','#ff8a3d','#ffc53d',null,null,null,'videos/TrinityFinal.mp4'],['40 Under 40 Logo Reveal','motion','#7b2ff7','#22c1c3',null,null,null,'videos/Logo animation motion Square 1-1.mp4'],['40 Under 40 2081','motion','#00b7ff','#ff6f91',null,null,null,'videos/ForPortfolio.mp4'],['Final Logo Intro','motion','#ff6f91','#ffc53d',null,null,null,'videos/final logo intro.mp4'],["50 Women's Intro Logo",'motion','#ff3d77','#4655ff',null,null,null,'videos/50 womens intro logo.mp4'],['40 Under 40 — Surya Karki','motion','#4655ff','#22c1c3',null,null,null,'videos/40 uder 40 सूर्य कार्की.mp4'],['7 Days to Go — Social Media','motion','#00b7ff','#ff6f91',null,null,null,'videos/7 days to go Socail media.mp4'],['Onlinekhabar book banner','web-banner','#ffc53d','#4655ff','web banner/work 1 (4).jpg','1280/578','Onlinekhabar web banner featuring a Nepali book and a quote'],['Political analysis banner','web-banner','#7b2ff7','#22c1c3','web banner/work 1 (8).jpg','2/1','Web banner comparing political ideologies with a portrait'],['Political timeline banner','web-banner','#00b7ff','#ff6f91','web banner/work 1 (9).jpg','2/1','Web banner showing a political timeline'],['Development plan infographic','web-banner','#ff8a3d','#ffc53d','web banner/work 1 (12).jpg','2/1','Web banner summarizing development plan goals and results'],['Gold smuggling data banner','web-banner','#4655ff','#22c1c3','web banner/work 1 (13).jpg','2/1','Web banner charting illegal gold smuggling data'],['Chobhar transport banner','web-banner','#ff3d77','#ffc53d','web banner/work 1 (14).jpg','2/1','Web banner showing transport routes around Chobhar'],['Women Ward Candidates by Party','infographics','#4655ff','#22c1c3','infographics/work 1 (2).jpg','1/1','Pie chart of women ward member candidates by political party'],['Life Insurance Agent Commissions','infographics','#00b7ff','#ff6f91','infographics/work 1 (6).jpg','1080/1515','Table comparing life insurance agent commissions'],['Life Insurance Premium Collection','infographics','#ff8a3d','#ffc53d','infographics/work 1 (7).jpg','1080/2129','Bar chart of life insurance premium collection by company'],['Coalition Government Common Programme','infographics','#7b2ff7','#22c1c3','infographics/work 1 (10).jpg','1080/1152','Infographic summarizing the coalition government common programme'],['Branding','branding','#7b2ff7','#22c1c3','branding/work 1 (18).jpg','1/1','50 empowered women campaign artwork featuring Nepal Police leader Basundhara Khadka'],['Dil Nai Khola Ra','branding','#dc202c','#4c111b','branding/dil nai khola ra.png','1/1','Red Nepali artwork for Dil Nai Khola Ra'],['Nepal vs UAE Cricket Graphic','sports','#00b7ff','#ffc53d','sports/work 1 (17).jpg','1100/1181','Cricket match graphic showing Nepal vs UAE score and wicket details'],['Asian Games Medal Standings','sports','#ff8a3d','#ffc53d','sports/work 1 (20).jpg','1080/1386','Asian Games medal standings graphic highlighting Nepal'],['Belgium vs Senegal Match Stats','sports','#7b2ff7','#22c1c3','sports/work 1 (21).jpg','1080/1267','Match statistics graphic for Belgium vs Senegal'],['Senegal Lineup','sports','#00b7ff','#ff6f91','sports/work 1 (22).jpg','1080/1267','Senegal team lineup graphic showing the on-field formation'],['Neymar Retirement News','sports','#ff3d77','#4655ff','sports/work 1 (23).jpg','1000/1191','Sports news graphic about Neymar announcing international retirement'],['Spain vs England Final Poster','sports','#dc202c','#ffc53d','sports/work 1 (24).jpg','1224/1407','World Cup final poster featuring Spain and England'],['England Into the Semis','sports','#4655ff','#22c1c3','sports/work 1 (25).jpg','1224/1407','World Cup semifinal graphic featuring England players'],['Ripped Jeans Fashion Trend','social','#ff6f91','#ffc53d','social/work 1 (1).jpg','1224/1407','Onlinekhabar graphic explaining the rise of ripped jeans as a fashion trend'],['Doti Power Outage Schedule','social','#4655ff','#22c1c3','social/work 1 (5).jpg','1080/1152','Electricity outage schedule for Doti municipalities'],['Team KP Oli Cabinet','social','#7b2ff7','#22c1c3','social/work 1 (11).jpg','1904/2504','Infographic listing the KP Oli cabinet and political team'],['Breast Cancer Awareness','social','#ff3d77','#ffc53d','social/work 1 (15).jpg','2184/2301','Breast cancer awareness infographic with prevention guidance'],['Gen Z Movement Leaders','social','#dc202c','#4c111b','social/work 1 (16).jpg','1/1','Infographic featuring leaders associated with Nepal’s Gen Z movement'],['Cleavage: Fashion or Rebellion?','social','#ff3d77','#4655ff','social/work 1 (26).jpg','1/1','Fashion graphic discussing cleavage as fashion or rebellion?']].forEach(([t,c,a,b,image,ratio,alt,video,link])=>{
const d=document.createElement('div');d.className='r';d.dataset.c=c;
const displayTitle=t==='Final Logo Intro'?'Ok Delicious Logo Intro':t;
const preview=video?`<video src="${video}" ${calm?'':'autoplay'} muted loop playsinline preload="metadata" aria-hidden="true"></video>`:image?`<img src="${image}" alt="${alt}">`:'<i></i>';
const content=`<div class="shot${image?' image-shot':''}" style="--c1:${a};--c2:${b};${image?`--shot-ratio:${ratio}`:''}">${preview}</div><strong>${displayTitle}</strong><span>${link?'Watch on YouTube ↗':video?'Play video':'View case study'}</span>`;
d.innerHTML=link?`<a class="card" href="${link}" target="_blank" rel="noopener noreferrer">${content}</a>`:`<button class="card">${content}</button>`;
if(!link)d.firstChild.onclick=()=>{setCaseCategory(c);document.getElementById('ct').textContent=displayTitle;const details=caseDetails[t];document.getElementById('case-brief').textContent=details.brief;document.getElementById('case-role').textContent=details.role;document.getElementById('case-tools').textContent=details.tools;document.getElementById('case-result').textContent=details.result;const s=dlg.querySelector('.shot');s.style.setProperty('--c1',a);s.style.setProperty('--c2',b);s.classList.toggle('image-shot',!!image);if(image)s.style.setProperty('--shot-ratio',ratio);else s.style.removeProperty('--shot-ratio');s.innerHTML=video?`<video src="${video}" controls playsinline preload="metadata"></video>`:image?`<img src="${image}" alt="${alt}">`:'<i></i>';dlg.showModal()};
document.getElementById('grid').append(d)});
[
['Bijay Baral — 40 Under 40','#ff6f91','#ffc53d','branding/Bijay Baral copy.jpg','9/5','40 Under 40 2082 feature artwork for Bijay Baral'],
['40 Under 40 2082 — Campaign Artwork','#dc202c','#4c111b','branding/40 under 40 2082.jpg','1/1','40 Under 40 2082 campaign artwork with partner logos']
].forEach(([t,a,b,image,ratio,alt])=>{
const d=document.createElement('div');d.className='r';d.dataset.c='branding';
const content=`<div class="shot image-shot" style="--c1:${a};--c2:${b};--shot-ratio:${ratio}"><img src="${image}" alt="${alt}"></div><strong>${t}</strong><span>View case study</span>`;
d.innerHTML=`<button class="card">${content}</button>`;
d.firstChild.onclick=()=>{setCaseCategory(d.dataset.c);document.getElementById('ct').textContent=t;const details=caseDetails[t];document.getElementById('case-brief').textContent=details.brief;document.getElementById('case-role').textContent=details.role;document.getElementById('case-tools').textContent=details.tools;document.getElementById('case-result').textContent=details.result;const s=dlg.querySelector('.shot');s.style.setProperty('--c1',a);s.style.setProperty('--c2',b);s.classList.add('image-shot');s.style.setProperty('--shot-ratio',ratio);s.innerHTML=`<img src="${image}" alt="${alt}">`;dlg.showModal()};
document.getElementById('grid').insertBefore(d,document.querySelector('#grid [data-c="branding"]'))
});
const caseDetails={
'YouTube end screen':{brief:'Create an outro that directs viewers to more videos.',role:'Designed and animated the end screen.',tools:'Adobe After Effects, Premiere Pro.',result:'A clear, branded closing screen for YouTube.'},
'Onlinekhabar logo animation':{brief:'Animate the Onlinekhabar logo for video use.',role:'Created the logo animation and refined its timing.',tools:'Adobe After Effects, Premiere Pro.',result:'A polished brand intro for Onlinekhabar videos.'},
'Nepal NPL Logo Intro':{brief:'Create a bold video intro featuring the NPL logo.',role:'Designed and animated the logo reveal.',tools:'Adobe After Effects, Premiere Pro.',result:'A short, energetic opener for the video.'},
'Trinity Final':{brief:'Motion design project for Trinity.',role:'Created and edited the video.',tools:'Video editing and motion graphics.',result:'A finished motion video.'},
'40 Under 40 Logo Reveal':{brief:'Create a logo reveal for the 40 Under 40 project.',role:'Designed and animated the logo reveal.',tools:'Motion graphics and video editing.',result:'A branded logo reveal for the 40 Under 40 project.'},
'40 Under 40 2081':{brief:'Create a motion logo reveal for the 40 Under 40 2081 project.',role:'Created and edited the logo reveal.',tools:'Motion graphics and video editing.',result:'A branded motion reveal for the 40 Under 40 2081 project.'},
'Final Logo Intro':{brief:'Create a logo intro for video use.',role:'Designed and animated the logo reveal.',tools:'Motion graphics and video editing.',result:'A finished logo intro.'},
"50 Women's Intro Logo":{brief:'Create an intro logo for the 50 Women project.',role:'Designed and animated the logo intro.',tools:'Motion graphics and video editing.',result:'A branded intro for the project.'},
'40 Under 40 — Surya Karki':{brief:'Create a motion piece featuring Surya Karki for the 40 Under 40 project.',role:'Created and edited the video.',tools:'Video editing and motion graphics.',result:'A finished 40 Under 40 feature.'},
'7 Days to Go — Social Media':{brief:'Create a social media countdown video for the 7 Days to Go campaign.',role:'Created and edited the countdown video.',tools:'Video editing and motion graphics.',result:'A countdown video for social media.'},
'Bijay Baral — 40 Under 40':{brief:'Create a feature graphic celebrating Bijay Baral as part of 40 Under 40 2082.',role:'Designed the portrait-led campaign artwork.',tools:'Adobe Photoshop, Illustrator.',result:'A branded profile graphic for the 40 Under 40 campaign.'},
'40 Under 40 2082 — Campaign Artwork':{brief:'Create campaign artwork for the 40 Under 40 2082 project.',role:'Designed the campaign graphic and arranged sponsor branding.',tools:'Adobe Photoshop, Illustrator.',result:'A campaign visual presenting the 40 Under 40 identity.'},
'Onlinekhabar book banner':{brief:'Promote a Nepali book with a web banner.',role:'Designed the banner and arranged its key visuals.',tools:'Adobe Photoshop, Illustrator.',result:'A concise banner for online promotion.'},
'Political analysis banner':{brief:'Compare political ideologies in one banner.',role:'Designed the comparison layout and graphics.',tools:'Adobe Photoshop, Illustrator.',result:'A scannable visual for political analysis.'},
'Political timeline banner':{brief:'Show key events along a political timeline.',role:'Organized the timeline and designed its visuals.',tools:'Adobe Photoshop, Illustrator.',result:'A clear sequence readers can follow.'},
'Development plan infographic':{brief:'Summarize development plan priorities visually.',role:'Designed and organized the infographic.',tools:'Adobe Photoshop, Illustrator.',result:'A concise overview for digital audiences.'},
'Gold smuggling data banner':{brief:'Present gold-smuggling figures in a readable banner.',role:'Organized the data and designed its graphics.',tools:'Adobe Photoshop, Illustrator.',result:'Key information made easier to scan.'},
'Chobhar transport banner':{brief:'Explain transport routes around Chobhar.',role:'Designed the route-focused banner.',tools:'Adobe Photoshop, Illustrator.',result:'A simple visual guide to the route information.'},
'Women Ward Candidates by Party':{brief:'Show the distribution of women ward member candidates by political party.',role:'Organized the data and designed the pie-chart infographic.',tools:'Adobe Photoshop, Illustrator.',result:'Candidate counts are presented in a clear visual comparison.'},
'Life Insurance Agent Commissions':{brief:'Compare life insurance agent commission figures.',role:'Designed the comparison table and information layout.',tools:'Adobe Photoshop, Illustrator.',result:'Commission figures are easy to scan across companies.'},
'Life Insurance Premium Collection':{brief:'Compare life insurance premium collection by company.',role:'Designed the bar chart and data layout.',tools:'Adobe Photoshop, Illustrator.',result:'Premium collection figures are presented as a clear ranking.'},
'Coalition Government Common Programme':{brief:'Summarize the coalition government common programme.',role:'Organized the policy points and designed the infographic.',tools:'Adobe Photoshop, Illustrator.',result:'The programme priorities are presented in an accessible visual.'},
'Branding':{brief:'Create campaign artwork for 50 empowered women.',role:'Designed the campaign layout and visual treatment.',tools:'Adobe Photoshop, Illustrator.',result:'A campaign visual featuring Nepal Police leadership.'},
'Dil Nai Khola Ra':{brief:'Create promotional artwork for Dil Nai Khola Ra.',role:'Designed the branded visual artwork.',tools:'Adobe Photoshop, Illustrator.',result:'A bold red graphic for promotion.'},
'Nepal vs UAE Cricket Graphic':{brief:'Highlight key moments in the Nepal vs UAE match.',role:'Designed the score graphic and match layout.',tools:'Adobe Photoshop, Illustrator.',result:'A quick, readable update for cricket fans.'},
'Asian Games Medal Standings':{brief:'Share the latest Asian Games medal standings.',role:'Organized the rankings and designed the standings card.',tools:'Adobe Photoshop, Illustrator.',result:'Nepal’s medal count is easy to spot.'},
'Belgium vs Senegal Match Stats':{brief:'Present the final score and match statistics.',role:'Designed the match statistics graphic.',tools:'Adobe Photoshop, Illustrator.',result:'A clear, scannable match recap.'},
'Senegal Lineup':{brief:'Show Senegal’s starting lineup and formation.',role:'Arranged the lineup in a pitch-side graphic.',tools:'Adobe Photoshop, Illustrator.',result:'A clear view of the team formation.'},
'Neymar Retirement News':{brief:'Share a sports news update about Neymar.',role:'Designed an editorial sports-news graphic.',tools:'Adobe Photoshop, Illustrator.',result:'A bold visual for the retirement announcement.'},
'Spain vs England Final Poster':{brief:'Promote the Spain vs England World Cup final.',role:'Designed the match-up poster and visual composition.',tools:'Adobe Photoshop, Illustrator.',result:'A high-impact fixture announcement for social media.'},
'England Into the Semis':{brief:'Announce England’s place in the semifinals.',role:'Designed the tournament update graphic.',tools:'Adobe Photoshop, Illustrator.',result:'An energetic update for sports fans.'},
'Ripped Jeans Fashion Trend':{brief:'Explain how ripped jeans became a popular fashion trend.',role:'Designed the editorial graphic and visual layout.',tools:'Adobe Photoshop, Illustrator.',result:'A concise fashion story for social media.'},
'Doti Power Outage Schedule':{brief:'Present the scheduled electricity outage in Doti.',role:'Designed the information layout and schedule graphic.',tools:'Adobe Photoshop, Illustrator.',result:'A readable schedule for local audiences.'},
'Team KP Oli Cabinet':{brief:'Show the ministers and members of the KP Oli cabinet.',role:'Organized the names and designed the infographic.',tools:'Adobe Photoshop, Illustrator.',result:'A structured visual reference for social media.'},
'Breast Cancer Awareness':{brief:'Share breast cancer prevention and awareness information.',role:'Designed the awareness graphic and information layout.',tools:'Adobe Photoshop, Illustrator.',result:'Health guidance presented in an accessible social graphic.'},
'Gen Z Movement Leaders':{brief:'Introduce key figures associated with the Gen Z movement.',role:'Designed the editorial infographic and portrait layout.',tools:'Adobe Photoshop, Illustrator.',result:'A visual overview for social media audiences.'},
'Cleavage: Fashion or Rebellion?':{brief:'Explore the question of cleavage as fashion or rebellion.',role:'Designed the fashion commentary graphic.',tools:'Adobe Photoshop, Illustrator.',result:'A discussion prompt presented as a social graphic.'},
'Kanxa Banner':{brief:'Create a promotional web banner for Kanxa.',role:'Designed the banner composition and typography.',tools:'Adobe Photoshop, Illustrator.',result:'A cinematic banner for online promotion.'},
'Kun Geet Suna Hota Banner':{brief:'Promote Kun Geet Suna Hota with a story-focused banner.',role:'Designed the collage and arranged the featured scenes.',tools:'Adobe Photoshop, Illustrator.',result:'A multi-image banner for the production.'},
'Natak Banner':{brief:'Present a family story in a theatre banner.',role:'Designed the visual composition and headline treatment.',tools:'Adobe Photoshop, Illustrator.',result:'A dramatic promotional banner.'},
'Cinema Banner':{brief:'Create a cinema banner featuring a dramatic portrait.',role:'Designed the portrait-led layout and title graphics.',tools:'Adobe Photoshop, Illustrator.',result:'A cinematic banner for digital promotion.'},
'Jaar Banner':{brief:'Promote the film Jaar with a cinema banner.',role:'Designed the image and text composition.',tools:'Adobe Photoshop, Illustrator.',result:'A film banner for online audiences.'},
'Jaari 2 Banner':{brief:'Promote Jaari 2 with a feature and interview banner.',role:'Arranged the portraits and designed the headline.',tools:'Adobe Photoshop, Illustrator.',result:'A promotional banner highlighting Jaari 2.'},
'Public Debt Banner':{brief:'Visualize public debt figures in a banner.',role:'Organized the figures and designed the infographic layout.',tools:'Adobe Photoshop, Illustrator.',result:'Public debt data presented as a clear visual.'},
'Prasant Banner':{brief:'Create a portrait-led banner featuring Prasant.',role:'Designed the portrait composition and title treatment.',tools:'Adobe Photoshop, Illustrator.',result:'A bold editorial banner for online use.'},
'Dil Nai Khola Ra Banner':{brief:'Promote Dil Nai Khola Ra with a sub-banner.',role:'Designed the portrait-led layout and headline.',tools:'Adobe Photoshop, Illustrator.',result:'A dramatic banner for the production.'},
'Health Awareness Banner':{brief:'Create a health-awareness banner about urinary leakage and available treatment.',role:'Designed the health information layout and visuals.',tools:'Adobe Photoshop, Illustrator.',result:'A clear, approachable health-awareness banner.'},
'Five Habits That Can Harm Health':{brief:'Present five habits that may affect health in a social infographic.',role:'Organized the tips and designed the illustrated layout.',tools:'Adobe Photoshop, Illustrator.',result:'Health information presented as a scannable social post.'},
'Breathing Difficulty Social Post':{brief:'Create a portrait-led social post about breathing difficulty.',role:'Designed the portrait and quote layout.',tools:'Adobe Photoshop, Illustrator.',result:'A personal health story presented for social media.'},
'Buddha Awareness Post':{brief:'Share a message about Buddha and opposition to animal sacrifice.',role:'Designed the illustrated post and arranged its text.',tools:'Adobe Photoshop, Illustrator.',result:'A social graphic presenting a message of non-violence.'},
'Cinema Commentary Post':{brief:'Present a cinema-related commentary as a social post.',role:'Designed the portrait-led layout and text treatment.',tools:'Adobe Photoshop, Illustrator.',result:'A dramatic social post for cinema audiences.'},
'Film Review Discussion':{brief:'Create a social post about film reviews and media.',role:'Designed the interview-style visual and text layout.',tools:'Adobe Photoshop, Illustrator.',result:'A film discussion presented as a social graphic.'},
'Snake Safety Tips':{brief:'Present snake-safety and response tips in an infographic.',role:'Organized the guidance and designed the illustrated layout.',tools:'Adobe Photoshop, Illustrator.',result:'Snake-safety information presented in a scannable format.'},
'Jasbire Tea Packaging':{brief:'Create product artwork for Jasbire tea.',role:'Designed the tea packaging and promotional composition.',tools:'Adobe Photoshop, Illustrator.',result:'A branded product visual for tea.'},
'Niti Shah Social Feature':{brief:'Create a portrait-led social feature for Niti Shah.',role:'Designed the portrait and quote composition.',tools:'Adobe Photoshop, Illustrator.',result:'A personality-focused social graphic.'},
'Luna Luintel Miss Nepal Feature':{brief:'Create a social feature about Luna Luintel and Miss Nepal World 2025.',role:'Designed the pageant-themed portrait and editorial layout.',tools:'Adobe Photoshop, Illustrator.',result:'A profile feature for social media.'}
};
[
['Kanxa Banner','#ffc53d','#4655ff','web banner/BANNER KANXA.jpg','2/1','Promotional web banner for Kanxa'],
['Kun Geet Suna Hota Banner','#7b2ff7','#22c1c3','web banner/BANNER KUN GEET SUNA HOTA.jpg','2/1','Promotional collage banner for Kun Geet Suna Hota'],
['Natak Banner','#ff8a3d','#ffc53d','web banner/banner natak.jpg','2/1','Theatre banner about a family story'],
['Cinema Banner','#4655ff','#22c1c3','web banner/cenima banner.jpg','2/1','Cinema banner featuring a dramatic portrait'],
['Jaar Banner','#00b7ff','#ff6f91','web banner/jaar.jpg','2/1','Cinema banner for Jaar'],
['Jaari 2 Banner','#ff3d77','#ffc53d','web banner/jaari 2.jpg','2/1','Promotional banner for Jaari 2'],
['Public Debt Banner','#dc202c','#4c111b','web banner/loan_1248.jpg','2/1','Infographic banner showing public debt figures'],
['Prasant Banner','#4655ff','#22c1c3','web banner/prasant_.jpg','1365/768','Portrait banner featuring Prasant'],
['Dil Nai Khola Ra Banner','#7b2ff7','#22c1c3','web banner/sap dil nai khola ra 01 sub banner.jpg','9/5','Promotional banner for Dil Nai Khola Ra'],
['Health Awareness Banner','#ff8a3d','#ffc53d','web banner/हाँस्दा र खोक्दा पिसाब चुहिन्छ  main banner.jpg','2/1','Health-awareness banner about urine leakage when laughing or coughing']
].forEach(([t,a,b,image,ratio,alt])=>{
const d=document.createElement('div');d.className='r';d.dataset.c='web-banner';
const content=`<div class="shot image-shot" style="--c1:${a};--c2:${b};--shot-ratio:${ratio}"><img src="${image}" alt="${alt}"></div><strong>${t}</strong><span>View case study</span>`;
d.innerHTML=`<button class="card">${content}</button>`;
d.firstChild.onclick=()=>{setCaseCategory(d.dataset.c);document.getElementById('ct').textContent=t;const details=caseDetails[t];document.getElementById('case-brief').textContent=details.brief;document.getElementById('case-role').textContent=details.role;document.getElementById('case-tools').textContent=details.tools;document.getElementById('case-result').textContent=details.result;const s=dlg.querySelector('.shot');s.style.setProperty('--c1',a);s.style.setProperty('--c2',b);s.classList.add('image-shot');s.style.setProperty('--shot-ratio',ratio);s.innerHTML=`<img src="${image}" alt="${alt}">`;dlg.showModal()};
document.getElementById('grid').insertBefore(d,document.querySelector('#grid [data-c="infographics"]'))
});
[
['Five Habits That Can Harm Health','#4655ff','#22c1c3','social/५ बानी,  जसले शरीरलाई बिमार पार्न सक्छ.jpg','1224/1407','Infographic listing five habits that may affect health'],
['Breathing Difficulty Social Post','#7b2ff7','#22c1c3','social/bikash stha.jpg','1224/1407','Portrait-led social post about breathing difficulty'],
['Buddha Awareness Post','#ff8a3d','#ffc53d','social/buddha.jpg','1224/1407','Social post featuring Buddha and a message of non-violence'],
['Cinema Commentary Post','#ff3d77','#4655ff',"social/cenima post FB'.jpg",'1224/1407','Cinema-themed social post with a portrait and commentary'],
['Film Review Discussion','#00b7ff','#ff6f91','social/film review_.jpg','1224/1407','Social post about film reviews and media'],
['Snake Safety Tips','#00b7ff','#ffc53d','social/snake (2).jpg','1224/1407','Infographic with snake-safety tips'],
['Jasbire Tea Packaging','#4655ff','#22c1c3','social/tea packing.jpg','1224/1407','Jasbire tea product and packaging design'],
['Niti Shah Social Feature','#ff6f91','#ffc53d','social/नीति शाह.jpg','1224/1407','Portrait-led social feature about Niti Shah'],
['Luna Luintel Miss Nepal Feature','#dc202c','#4c111b','social/लुना लुइँटेल miss nepal.jpg','1224/1407','Social feature about Luna Luintel and Miss Nepal World 2025']
].forEach(([t,a,b,image,ratio,alt])=>{
const d=document.createElement('div');d.className='r';d.dataset.c='social';
const content=`<div class="shot image-shot" style="--c1:${a};--c2:${b};--shot-ratio:${ratio}"><img src="${image}" alt="${alt}"></div><strong>${t}</strong><span>View case study</span>`;
d.innerHTML=`<button class="card">${content}</button>`;
d.firstChild.onclick=()=>{setCaseCategory(d.dataset.c);document.getElementById('ct').textContent=t;const details=caseDetails[t];document.getElementById('case-brief').textContent=details.brief;document.getElementById('case-role').textContent=details.role;document.getElementById('case-tools').textContent=details.tools;document.getElementById('case-result').textContent=details.result;const s=dlg.querySelector('.shot');s.style.setProperty('--c1',a);s.style.setProperty('--c2',b);s.classList.add('image-shot');s.style.setProperty('--shot-ratio',ratio);s.innerHTML=`<img src="${image}" alt="${alt}">`;dlg.showModal()};
document.getElementById('grid').append(d)
});
$('[data-f]').forEach(b=>b.onclick=()=>{$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('[data-c]').forEach(c=>c.hidden=b.dataset.f!=='all'&&!c.dataset.c.split(/\s+/).includes(b.dataset.f))});
if(!calm&&'IntersectionObserver'in window){
document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));
$('.r').forEach(e=>io.observe(e));
const l=document.createElement('div');l.id='load';document.body.append(l);let n=0;
const t=setInterval(()=>{n=Math.min(n+4,100);l.textContent=n+'%';if(n===100){clearInterval(t);l.style.translate='0 -100%';setTimeout(()=>l.remove(),800)}},30);
if(matchMedia('(pointer:fine)').matches){
const c=document.getElementById('cur');
addEventListener('pointermove',e=>{c.style.opacity=1;c.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;c.classList.toggle('big',!!e.target.closest('a,button'))});
const move=(el,fn,off)=>{el.onpointermove=e=>{const r=el.getBoundingClientRect();fn((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)};el.onpointerleave=off};
$('.mag').forEach(el=>move(el,(x,y)=>el.style.translate=`${x*16}px ${y*12}px`,()=>el.style.translate=''));
$('.card').forEach(el=>move(el,(x,y)=>{el.style.setProperty('--ry',x*10+'deg');el.style.setProperty('--rx',-y*10+'deg')},()=>{el.style.removeProperty('--rx');el.style.removeProperty('--ry')}));
}}
