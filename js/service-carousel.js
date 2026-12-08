(()=>{
 const grid=document.querySelector('.service-grid');if(!grid)return;
 const cards=[...grid.querySelectorAll('.service-card')];if(cards.length!==3)return;
 const visuals={Apps:['images/service-apps-dodai-mockup.png','Laptop and phone mockup displaying the Dodai Commercial website'],Design:['images/service-design-thumbnail.png','Graphic design service illustration featuring a crimson campaign poster'],Motion:['images/service-motion-thumbnail.png','Motion and product promotion service illustration featuring a cinematic motorcycle']};
 cards.forEach(card=>{const preview=card.querySelector('.service-preview');const [src,alt]=visuals[card.dataset.service];const img=document.createElement('img');img.src=window.portfolioMediaURL?.(src)||src;img.alt=alt;img.loading='lazy';preview.replaceChildren(img);if(card.dataset.service==='Motion'){const play=document.createElement('span');play.className='play-mark';play.textContent='▷';play.setAttribute('aria-hidden','true');preview.append(play);}});
 let active=0,startX=0,startY=0,swiped=false;
 grid.classList.add('service-coverflow');grid.setAttribute('role','region');grid.setAttribute('aria-label','Explore three services');grid.setAttribute('aria-roledescription','carousel');
 const controls=document.createElement('div');controls.className='service-flow-controls';
 controls.innerHTML='<button type="button" aria-label="Previous service">&#8592;</button><span class="service-flow-status" aria-live="polite" aria-atomic="true"></span><button type="button" aria-label="Next service">&#8594;</button>';
 grid.after(controls);const status=controls.querySelector('span');
 function show(index){active=(index+cards.length)%cards.length;cards.forEach((card,i)=>{card.classList.remove('is-active','is-left','is-right');card.classList.add(i===active?'is-active':i===(active+1)%3?'is-right':'is-left');card.tabIndex=i===active?0:-1;card.setAttribute('aria-label',card.querySelector('h2').textContent.replace(/\s+/g,' ').trim()+(i===active?' — explore service':' — bring to front'));});status.textContent=(active+1)+' / '+cards.length;}
 controls.children[0].addEventListener('click',()=>show(active-1));controls.children[2].addEventListener('click',()=>show(active+1));
 grid.addEventListener('click',e=>{const card=e.target.closest('.service-card');if(!card)return;if(swiped){e.preventDefault();e.stopImmediatePropagation();swiped=false;return;}if(cards.indexOf(card)!==active){e.preventDefault();e.stopImmediatePropagation();show(cards.indexOf(card));}},true);
 grid.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(active+(e.key==='ArrowRight'?1:-1));cards[active].focus({preventScroll:true});}});
 grid.addEventListener('pointerdown',e=>{startX=e.clientX;startY=e.clientY;swiped=false;});
 grid.addEventListener('pointerup',e=>{const dx=e.clientX-startX,dy=e.clientY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){swiped=true;show(active+(dx<0?1:-1));setTimeout(()=>{swiped=false;},350);}});
 show(2);
})();
