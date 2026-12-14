(() => {
  'use strict';
  const config = window.portfolioConfig;
  const mediaURL=window.portfolioMediaURL || (src=>src);
  const projects = window.portfolioProjects;
  const isGallery = document.body.classList.contains('gallery-page');
  const visibleProjects = isGallery ? projects : config.homepageHighlights.map(id=>projects.find(p=>p.id===id)).filter(Boolean);
  const grid = document.querySelector('#project-grid');
  const dialog = document.querySelector('#project-dialog');
  const media = document.querySelector('#dialog-media');
  const requestedCategory = new URLSearchParams(location.search).get('category');
  let filter = isGallery && ['Apps','Design','Motion'].includes(requestedCategory) ? requestedCategory : 'All', current, mediaIndex = 0, opener;
  const make = (tag, className, text) => { const e = document.createElement(tag); if(className) e.className = className; if(text) e.textContent = text; return e; };
  // No substitute artwork: enable only after the exact clean layer is supplied.
  if (config.heroArtwork && document.querySelector('#portrait')) {
    const portrait = document.querySelector('#portrait');
    portrait.addEventListener('load', () => { portrait.hidden = false; }, { once: true });
    portrait.src = mediaURL(config.heroArtwork);
  }
  function fallback(p) {
    const box = make('div', 'missing-preview');
    box.append(make('strong', '', p.title), make('span', '', p.category === 'Apps' ? 'APPLICATION / FULL BUILD' : p.kind), make('small', '', 'Interface preview coming soon'));
    return box;
  }
  function preview(p) {
    if(p.category === 'Apps') {
      if(!p.hasScreenshot) return fallback(p);
      const holder = make('div','app-preview');
      const img = make('img'); img.src = mediaURL(p.preview); img.alt = p.title + ' interface'; img.loading = 'lazy';
      img.addEventListener('error', () => holder.replaceChildren(fallback(p)), {once:true}); holder.append(img); return holder;
    }
    if(p.media[0].type === 'video') {
      if(p.updating){const box=make('div','video-preview work-updating');box.append(make('span','updating-mark','Motion'),make('strong','',p.title),make('small','','Updated work coming soon'));return box;}
      const holder = make('div','video-preview');
      const src = videoPoster(p.media[0].src);
      const img = make('img'); img.src = src; img.alt = ''; img.loading = 'lazy'; img.addEventListener('error',()=>img.remove(),{once:true});
      holder.append(img,make('strong','','Watch the work')); return holder;
    }
    const img = make('img'); img.src = mediaURL(p.media[0].src); img.alt = p.title + ' finished work'; img.loading = 'lazy'; img.decoding = 'async'; return img;
  }
  function videoPoster(src) { return src.replace('/video/upload/','/video/upload/so_1,w_900,q_auto,f_jpg/').replace(/\.mp4$/,'.jpg'); }
  function showMedia(index) {
    const items = current.media;
    mediaIndex = (index + items.length) % items.length;
    media.replaceChildren(); document.querySelector('#media-error').hidden = true;
    const item = items[mediaIndex];
    if(current.updating){const box=make('div','missing-preview');box.append(make('strong','',current.title),make('span','','Updated work coming soon'));media.append(box);document.querySelector('#original-media').hidden=true;document.querySelector('#dialog-count').textContent='New work on the way';document.querySelector('#previous-media').hidden=document.querySelector('#next-media').hidden=true;document.querySelector('.project-media-tabs').hidden=true;return;}
    if(current.category === 'Apps' && !current.hasScreenshot) {
      media.append(fallback(current));
      document.querySelector('#original-media').hidden = true;
      document.querySelector('#dialog-count').textContent = 'Application overview';
      document.querySelector('#previous-media').hidden = document.querySelector('#next-media').hidden = true;
      return;
    }
    const element = make(item.type === 'video' ? 'video' : 'img');
    if(item.type === 'video') { element.controls = true; element.playsInline = true; element.preload = 'metadata'; element.poster = videoPoster(item.src); }
    else element.alt = item.title || current.title + ' — finished work';
    if(item.title==='Mobile website'||item.device==='phone')element.classList.add('mobile-project-screen');
    element.addEventListener('error',()=>{ if(current.category === 'Apps')media.replaceChildren(fallback(current)); else document.querySelector('#media-error').hidden = false; });
    element.decoding = 'async'; element.src = mediaURL(item.src,'detail'); media.append(element);
    const original = document.querySelector('#original-media'); original.href = mediaURL(item.src,'original'); original.hidden = current.category === 'Apps' && !current.hasScreenshot;
    document.querySelector('#dialog-count').textContent = `${mediaIndex+1} / ${items.length}`;
    document.querySelector('#previous-media').hidden = document.querySelector('#next-media').hidden = items.length < 2;
    document.querySelectorAll('.project-media-tabs button').forEach((button,i)=>{button.classList.toggle('active',i===mediaIndex);button.setAttribute('aria-pressed',String(i===mediaIndex));});
  }
  function openProject(p, source) {
    current = p; opener = source || document.activeElement;
    document.querySelector('#dialog-title').textContent = p.title;
    document.querySelector('#dialog-kind').textContent = p.kind;
    document.querySelector('#dialog-description').textContent = p.description;
    document.querySelector('#dialog-role').textContent = p.role;
    const live = document.querySelector('#dialog-live'); live.hidden = !p.live; if(p.live)live.href = p.live;
    if(!isGallery){let full=document.querySelector('#dialog-full-project');if(!full){full=make('a','button','View full project ↗');full.id='dialog-full-project';document.querySelector('.project-context').append(full);}full.href='projects.html#project='+p.id;}
    let features=document.querySelector('.project-features');if(!features){features=make('div','project-features');document.querySelector('.project-context').after(features);}features.replaceChildren();features.hidden=!p.features?.length;if(p.features?.length){features.append(make('p','eyebrow','WHAT’S INCLUDED'));const list=make('ul');p.features.forEach(label=>list.append(make('li','',label)));features.append(list);}
    let tabs=document.querySelector('.project-media-tabs');if(!tabs){tabs=make('div','project-media-tabs');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Project views');media.before(tabs);}tabs.replaceChildren();tabs.hidden=p.media.length<2;p.media.forEach((item,i)=>{const button=make('button','',item.title||(item.type==='video'?'Film ':'Artwork ')+(i+1));button.type='button';button.setAttribute('aria-pressed',String(i===0));button.addEventListener('click',()=>showMedia(i));tabs.append(button);});
    showMedia(0); if(!dialog.open)dialog.showModal();
  }
  function renderArchive(apps) {
    const daxon=apps.find(p=>p.id==='daxon'), dodai=apps.find(p=>p.id==='dodai');
    const entries=[];
    if(daxon)entries.push({project:daxon,title:'DAXON',subtitle:'Website & student application',src:'images/daxon-home-desktop.png'});
    if(dodai)entries.push({project:dodai,title:'DODAI',subtitle:'Commercial intelligence system & website',src:'images/dodai-landing.jpg'});
    if(daxon)[['Academy','Learning & course platform','academy'],['Gebeya','Daxon marketplace','gebeya'],['More Apps','Services, events & activity','apps']].forEach(([title,subtitle,key])=>entries.push({project:daxon,title:'Daxon '+title,subtitle,src:'images/daxon-'+key+'-desktop.png'}));
    const archive=make('section','project-archive');archive.setAttribute('aria-label','Websites and applications archive');
    const header=make('div','archive-header');header.append(make('p','eyebrow','WEBSITES & APPLICATIONS'));const back=make('button','archive-toggle','Open archive ↗');back.type='button';back.setAttribute('aria-expanded','false');header.append(back);
    const stage=make('div','archive-stage');stage.setAttribute('role','group');stage.setAttribute('aria-label','Project folders');
    const controls=make('div','archive-controls');const prev=make('button','','←'),next=make('button','','→'),count=make('span');prev.type=next.type='button';prev.setAttribute('aria-label','Previous folder');next.setAttribute('aria-label','Next folder');controls.append(prev,count,next);
    const detail=make('div','archive-details');detail.setAttribute('aria-live','polite');const title=make('h3'),description=make('p'),view=make('button','case-button','View full project ↗');view.type='button';detail.append(title,description,view);
    let selected=0,open=false,touch;const folders=entries.map((entry,index)=>{const folder=make('button','archive-folder');folder.type='button';folder.style.setProperty('--index',index);folder.style.setProperty('--tab-top',[20,10,28,18,8][index]+'%');folder.setAttribute('aria-label','Open '+entry.title+' folder');const cover=make('span','archive-cover'),img=make('img');img.src=mediaURL(entry.src);img.alt=entry.title+' actual interface';img.loading='lazy';const coverTitle=make('span','archive-cover-title',entry.title);const coverIndex=make('span','archive-cover-index','SELECTED WORK / '+String(index+1).padStart(2,'0'));cover.append(img,coverTitle,coverIndex);if(index<2){img.dataset.cover='images/'+(index===0?'daxon':'dodai')+'-devices-v2.png';}img.dataset.screen=entry.src;const tab=make('span','archive-tab');tab.append(make('b','',String(index+1).padStart(2,'0')),make('span','',entry.title.replace(/^Daxon /,'').toUpperCase()));const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 1000 420');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('class','folder-shell');svg.setAttribute('aria-hidden','true');const tabX=[35,640,300,640,90][index];svg.innerHTML='<defs><linearGradient id="shell-'+index+'" x2="0" y2="1"><stop stop-color="var(--shell-top)"/><stop offset="1" stop-color="var(--shell-bottom)"/></linearGradient><filter id="grain-'+index+'"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".055"/></feComponentTransfer><feBlend in="SourceGraphic" mode="soft-light"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs><path d="M 20 38 L '+tabX+' 38 C '+(tabX+22)+' 38 '+(tabX+15)+' 3 '+(tabX+45)+' 3 L '+(tabX+220)+' 3 C '+(tabX+250)+' 3 '+(tabX+240)+' 38 '+(tabX+270)+' 38 L 980 38 Q 997 38 997 57 L 997 400 Q 997 417 980 417 L 20 417 Q 3 417 3 400 L 3 57 Q 3 38 20 38 Z" fill="url(#shell-'+index+')" stroke="#b99572" stroke-width="1.5"/>';const closed=document.createElementNS('http://www.w3.org/2000/svg','svg');closed.setAttribute('viewBox','0 0 400 1000');closed.setAttribute('preserveAspectRatio','none');closed.setAttribute('class','closed-folder-shell');closed.setAttribute('aria-hidden','true');closed.innerHTML='<defs><linearGradient id="closed-'+index+'" x2="1" y2=".4"><stop stop-color="var(--closed-light)"/><stop offset="1" stop-color="var(--closed-dark)"/></linearGradient><filter id="closed-grain-'+index+'"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".035"/></feComponentTransfer><feBlend in="SourceGraphic" mode="soft-light"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs><path d="M 15 3 H 332 Q 350 3 350 21 V 103 C 350 119 356 124 370 130 C 389 138 397 145 397 162 V 309 C 397 326 389 333 370 341 C 356 347 350 352 350 368 V 979 Q 350 997 332 997 H 15 Q 3 997 3 982 V 18 Q 3 3 15 3 Z" fill="url(#closed-'+index+')" stroke="var(--closed-rim)" stroke-width="1.5"/><path d="M 350 103 C 350 119 356 124 370 130 C 389 138 397 145 397 162 V 309 C 397 326 389 333 370 341 C 356 347 350 352 350 368 Z" fill="var(--tab-face)" opacity=".92"/>';folder.append(closed,svg,cover,tab);folder.addEventListener('click',()=>{open=true;show(index);});stage.append(folder);return folder;});
    function show(index){selected=(index+entries.length)%entries.length;archive.classList.toggle('is-open',open);back.textContent=open?'← Back to folders':'Open archive ↗';back.setAttribute('aria-expanded',String(open));folders.forEach((folder,i)=>{const depth=(i-selected+entries.length)%entries.length;folder.style.setProperty('--depth',depth);folder.style.setProperty('--preview-height','80%');folder.style.setProperty('--open-top',(5+i*8+(i>selected?48:0))+'%');folder.dataset.front=String(depth===0);const coverImage=folder.querySelector('img');coverImage.src=mediaURL(coverImage.dataset.screen);folder.setAttribute('aria-pressed',String(i===selected));});const item=entries[selected];title.textContent=item.title;description.textContent=item.subtitle;count.textContent=(selected+1)+' / '+entries.length;}
    back.addEventListener('click',()=>{open=!open;show(selected);});prev.addEventListener('click',()=>{open=true;show(selected-1);});next.addEventListener('click',()=>{open=true;show(selected+1);});view.addEventListener('click',()=>{const entry=entries[selected];const project={...entry.project,media:[...entry.project.media].sort((a,b)=>Number(b.src===entry.src)-Number(a.src===entry.src))};openProject(project,view);});
    stage.addEventListener('keydown',e=>{if(e.key==='Escape'){open=false;show(selected);back.focus();}if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();open=true;show(selected+(e.key==='ArrowRight'?1:-1));folders[selected].focus();}});
    stage.addEventListener('touchstart',e=>{touch=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;},{passive:true});stage.addEventListener('touchend',e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch.x,dy=e.changedTouches[0].clientY-touch.y;touch=null;if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)){open=true;show(selected-Math.sign(dx));}},{passive:true});
    archive.append(header,stage,controls,detail);grid.append(archive);show(0);
  }
  function renderDesignCarousel(){
    const target=document.querySelector('#graphic-project-grid');if(!target)return;
    const artworks=projects.filter(p=>p.category==='Design').map(project=>({project,media:project.media.find(m=>m.src===project.preview)||project.media[0],index:0}));
    const carousel=make('div','design-carousel');carousel.setAttribute('role','region');carousel.setAttribute('aria-label','Graphic design portfolio');carousel.setAttribute('aria-roledescription','carousel');
    const stage=make('div','design-stage');const controls=make('div','design-controls');const previous=make('button','',String.fromCharCode(8592)),next=make('button','',String.fromCharCode(8594)),status=make('span');previous.type=next.type='button';previous.setAttribute('aria-label','Previous collection');next.setAttribute('aria-label','Next collection');status.setAttribute('aria-live','polite');controls.append(previous,status,next);
    const panel=make('section','design-collection');panel.id='design-collection';panel.hidden=true;panel.setAttribute('aria-label','Selected graphic design collection');let expanded=-1;
    function expand(index){if(expanded===index){panel.hidden=true;expanded=-1;cards[index].setAttribute('aria-expanded','false');return;}expanded=index;panel.replaceChildren();const project=artworks[index].project;const heading=make('div','collection-heading');const title=make('h3','',project.title);const close=make('button','collection-close','Close collection');close.type='button';close.addEventListener('click',()=>{expand(index);cards[index].focus({preventScroll:true});});heading.append(title,close);const gallery=make('div','collection-posters');project.media.filter(m=>m.type==='image').forEach((item,i)=>{const button=make('button','collection-poster');button.type='button';button.setAttribute('aria-label','Enlarge '+project.title+' poster '+(i+1));const image=make('img');image.src=mediaURL(item.src);image.alt=item.title||project.title+' poster '+(i+1);image.loading='lazy';image.decoding='async';button.append(image);button.addEventListener('click',()=>openProject({...project,media:[item,...project.media.filter(m=>m!==item)]},button));gallery.append(button);});panel.append(heading,gallery);panel.hidden=false;cards.forEach((card,i)=>card.setAttribute('aria-expanded',String(i===index)));panel.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'nearest'});}
    let active=0,start,swiped=false;stage.addEventListener('click',e=>{if(swiped){e.preventDefault();e.stopImmediatePropagation();swiped=false;}},true);const cards=artworks.map((entry,i)=>{const card=make('button','design-slide');card.type='button';card.setAttribute('aria-label','Explore '+entry.project.title+' collection');card.setAttribute('aria-controls','design-collection');card.setAttribute('aria-expanded','false');const image=make('img');image.dataset.src=entry.media.src;image.decoding='async';image.alt=entry.project.title+' collection cover';image.loading='lazy';const info=make('span','design-slide-info');info.append(make('strong','',entry.project.title),make('span','',entry.project.media.length+' posters'));const action=make('span','collection-open','View full work');action.setAttribute('aria-hidden','true');info.append(action);card.append(image,info);card.addEventListener('click',()=>{if(i!==active){show(i);return;}expand(i);});stage.append(card);return card;});
    function show(index){if(expanded!==-1){panel.hidden=true;expanded=-1;cards.forEach(card=>card.setAttribute('aria-expanded','false'));}active=(index+cards.length)%cards.length;cards.forEach((card,i)=>{let distance=(i-active+cards.length)%cards.length;if(distance>cards.length/2)distance-=cards.length;if(Math.abs(distance)<=2){const image=card.querySelector('img');if(!image.hasAttribute('src'))image.src=mediaURL(image.dataset.src);}
card.dataset.position=distance===0?'center':distance===-1?'left':distance===1?'right':'hidden';card.tabIndex=distance===0?0:-1;card.setAttribute('aria-hidden',String(Math.abs(distance)>1));});status.textContent=String(active+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0');}
    previous.addEventListener('click',()=>show(active-1));next.addEventListener('click',()=>show(active+1));stage.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(active+(e.key==='ArrowRight'?1:-1));cards[active].focus({preventScroll:true});}});stage.addEventListener('pointerdown',e=>{swiped=false;start={x:e.clientX,y:e.clientY};});stage.addEventListener('pointerup',e=>{if(!start)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){swiped=true;show(active+(dx<0?1:-1));setTimeout(()=>{swiped=false;},350);}});
    carousel.append(stage,controls,panel);target.append(carousel);show(0);
  }
  function render() {
    const list = visibleProjects.filter(p=>!isGallery || filter === 'All' || p.category === filter);
    grid.replaceChildren();if(!isGallery){document.querySelector('#graphic-project-grid').replaceChildren();document.querySelector('#motion-project-grid').replaceChildren();}
    document.querySelector('#apps').hidden = filter !== 'Apps' || list.length > 0;
    const apps=list.filter(p=>p.category==='Apps');if(apps.length)renderArchive(apps);
    list.forEach(p=>{
      if(p.category==='Apps'||(!isGallery&&p.category==='Design'))return;
      if(!isGallery){
        const card=make('article','project-card case-study');card.dataset.category=p.category;
        const copy=make('div','case-copy');copy.append(make('p','eyebrow',p.kind),make('h3','',p.id==='daxon'?'DAXON':p.title),make('p','case-summary',p.summary||p.description));
        const actions=make('div','case-actions');const details=make('button','case-button','View project ↗');details.setAttribute('aria-label','View '+p.title+' project');details.addEventListener('click',()=>openProject(p,details));actions.append(details);if(p.live){const live=make('a','case-live','Visit live site ↗');live.href=p.live;live.target='_blank';live.rel='noopener noreferrer';actions.append(live);}copy.append(actions);
        const visual=make('button','case-visual');visual.setAttribute('aria-label','Open '+p.title+' project details');if(p.category==='Apps'){visual.classList.add('device-cutout');const img=make('img');img.src='images/'+(p.id==='daxon'?'daxon':'dodai')+'-devices-v2.png';img.alt=p.title+' laptop and phone mockup';img.loading='lazy';visual.append(img);}else visual.append(preview(p));visual.addEventListener('click',()=>openProject(p,visual));card.append(copy,visual);document.querySelector(p.category==='Design'?'#graphic-project-grid':'#motion-project-grid').append(card);return;
      }
      if(p.category==='Apps' && p.hasScreenshot){
        const card=make('article','project-card website-card');
        const shot=make('button','website-preview');shot.setAttribute('aria-label','Preview '+p.title+' landing page');
        const bar=make('div','browser-bar');bar.append(make('span','browser-dots','● ● ●'),make('span','browser-address',new URL(p.live).hostname));
        const visual=make('div','project-image');visual.append(preview(p));shot.append(bar,visual);shot.addEventListener('click',()=>openProject(p,shot));
        const info=make('div','project-info');info.append(make('h3','',p.title),make('span','',p.kind));
        const actions=make('div','website-actions');const details=make('button','','Preview website ↗');details.addEventListener('click',()=>openProject(p,details));const live=make('a','','Visit live site ↗');live.href=p.live;live.target='_blank';live.rel='noopener noreferrer';actions.append(details,live);
        card.append(shot,info,make('p','project-role','My role: '+p.role),actions);grid.append(card);return;
      }
      const button = make('button','project-card'); button.setAttribute('aria-label',`View ${p.title}`);
      const visual = make('div','project-image'); visual.append(preview(p),make('span','project-open',p.media[0].type === 'video'?'▷':'↗'));
      const info = make('div','project-info'); info.append(make('h3','',p.title),make('span','',p.kind));
      button.append(visual,info,make('p','project-role','My role: '+p.role)); button.addEventListener('click',()=>openProject(p,button)); grid.append(button);
    });
    if(!isGallery)renderDesignCarousel();
    document.querySelector('#project-status').textContent = `${list.length} ${isGallery?'project collections':'selected highlights'}, ${filter === 'All'?'all categories':filter}`;
    const explore=document.querySelector('#explore-projects');if(explore)explore.href='projects.html'+(filter==='All'?'':'?category='+filter);
    document.querySelectorAll('[data-filter]').forEach(b=>{ b.classList.toggle('active',b.dataset.filter===filter);b.setAttribute('aria-pressed',String(b.dataset.filter===filter)); });
  }
  function setFilter(value){filter=value;render();}
  document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>setFilter(b.dataset.filter)));
  document.querySelectorAll('[data-service]').forEach(a=>{a.href={Apps:'#work',Design:'#graphic-work',Motion:'#motion-work'}[a.dataset.service];});
  document.querySelector('#show-all').addEventListener('click',()=>setFilter('All'));
  document.querySelectorAll('[data-project]').forEach(a=>a.addEventListener('click',e=>{ e.preventDefault();openProject(projects.find(p=>p.id===a.dataset.project),a); }));
  if(document.querySelector('#featured-project')){
  const featured = projects.find(p=>p.id===config.featuredApplication) || projects[0];
  const feature = make('article','featured');
  const visual = make('div','feature-visual'); visual.append(preview(featured));
  const copy = make('div','feature-copy'); copy.append(make('p','eyebrow',featured.category==='Apps'?'FEATURED APPLICATION':'FEATURED DESIGN'),make('h3','',featured.title),make('p','',featured.description),make('p','feature-role','My role: '+featured.role));
  const actions = make('div','feature-actions'); const details = make('button','button','Explore project ↗'); details.addEventListener('click',()=>openProject(featured,details));actions.append(details);
  if(featured.live){const live=make('a','','Visit website ↗');live.href=featured.live;live.target='_blank';live.rel='noopener noreferrer';actions.append(live);}copy.append(actions);feature.append(visual,copy);document.querySelector('#featured-project').append(feature);
  }
  document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{media.replaceChildren();opener?.focus();});
  dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
  document.querySelector('#previous-media').addEventListener('click',()=>showMedia(mediaIndex-1));
  document.querySelector('#next-media').addEventListener('click',()=>showMedia(mediaIndex+1));
  dialog.addEventListener('keydown',e=>{if(e.target.tagName==='VIDEO')return;if(e.key==='ArrowRight'){e.preventDefault();showMedia(mediaIndex+1);}if(e.key==='ArrowLeft'){e.preventDefault();showMedia(mediaIndex-1);}});
  const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
  function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
  toggle.addEventListener('click',()=>toggle.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
  document.querySelector('#year').textContent=new Date().getFullYear();
  render();
  function openDeepProject(){const deepProject=projects.find(p=>'#project='+p.id===location.hash);if(deepProject)openProject(deepProject);}
  openDeepProject();window.addEventListener('hashchange',openDeepProject);
})();
