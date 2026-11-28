/* Scroll motion for the landing and marketing pages, modelled on the reference site:
   headings fade up a little, cards rise one after another as they come into view,
   the hero preview starts tilted back and flattens as you scroll, and example panels drift up into place.
   Nothing moves for people who ask for reduced motion. */
(function(){
 const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 // [container, children inside it, rise distance in px, delay between items in s]
 const groups=[
  ['.v-heading',':scope > *',20,.08],
  ['.v-compare-grid',':scope > article',96,.1],
  ['.v-feature-grid',':scope > *',96,.1],
  ['.v-audiences',':scope > article',50,.08],
  ['.v-steps',':scope > button',50,.1],
  ['.v-result-grid',':scope > *',96,.12],
  ['.v-result-tiles',':scope > article',60,.08],
  ['.v-example-grid',':scope > *',96,.1],
  ['.v-plan-grid',':scope > *',96,.1],
  ['.v-faq-grid',':scope > *',50,.05],
  ['.v-page .subhero',':scope > *',20,.08],
  ['.v-page .hero',':scope > *',40,.12],
  ['.v-page .sectionhead',':scope > *',20,.08],
  ['.v-page .grid3',':scope > *',96,.1],
  ['.v-page .grid2',':scope > *',96,.1],
  ['.v-page .section',':scope > .feature-detail, :scope > .split-feature',60,.1]
 ];
 let io;
 function setup(){
  if(reduce()||!document.querySelector('.v-site'))return;setup.n=(setup.n||0)+1;
  // When one item of a row comes into view the whole row reveals, so items in a sideways-scrolling row (pricing on phones) are never left hidden.
  io=io||new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const g=e.target.dataset.mgroup;document.querySelectorAll('[data-mgroup="'+g+'"]').forEach(x=>{x.classList.add('m-in');io.unobserve(x)})}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  let gid=0;groups.forEach(([sel,child,dist,stag])=>document.querySelectorAll(sel).forEach(g=>{gid++;
   [...g.querySelectorAll(child)].forEach((el,i)=>{
    if(el.dataset.motion)return;el.dataset.motion='1';
    // Anything already on screen when the page opens is shown straight away, so nothing flashes.
    const r=el.getBoundingClientRect();if(r.top<innerHeight*.9&&r.bottom>0&&scrollY<10&&!el.closest('.v-heading')){return}
    el.style.setProperty('--m-d',dist+'px');el.style.setProperty('--m-delay',(i*stag).toFixed(2)+'s');
    el.dataset.mgroup=(setup.n=(setup.n||0))+'-'+gid;el.classList.add('m-rise');io.observe(el);
   });
  }));
  onScroll();
 }
 // The hero preview flattens from a backward tilt over the first stretch of scrolling; example panels drift up as their card enters.
 // A fast scroll or a jump from the menu can skip past items; anything above the bottom of the screen is revealed, so nothing stays hidden.
 function revealPassed(){document.querySelectorAll('.m-rise:not(.m-in)').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight*.94){el.classList.add('m-in');io&&io.unobserve(el)}})}
 let ticking=false;
 function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(()=>{ticking=false;
  if(reduce())return;
  const ws=document.querySelector('.v-hero .v-workspace');
  if(ws&&getComputedStyle(ws).display!=='none'){const p=Math.min(1,Math.max(0,scrollY/520));const e=1-Math.pow(1-p,2);
   ws.style.transform='perspective(1000px) translateY('+(-48*(1-e)).toFixed(1)+'px) scale('+(.88+.12*e).toFixed(3)+') rotateX('+(26*(1-e)).toFixed(2)+'deg)';ws.style.transformOrigin='50% 0'}
  // Workflow: on wide screens the stage stays in place while the page scrolls; the scroll position picks the step and moves the clouds.
  const track=document.querySelector('.v-workflow-track'),stage=document.querySelector('.v-workflow-stage');
  if(track&&stage){const r=track.getBoundingClientRect();const top=parseFloat(getComputedStyle(stage).top)||90;const span=Math.max(1,r.height-stage.offsetHeight);const p=Math.min(1,Math.max(0,(top-r.top)/span));
   stage.style.setProperty('--sky-y',(-140*p).toFixed(1)+'px');
   if(innerWidth>900&&typeof verseState!=='undefined'){const s=Math.min(2,Math.floor(Math.min(p,.999)*3));if(s!==verseState.step){verseState.step=s;const pv=document.querySelector('#v-step-preview');if(pv)pv.innerHTML=vStepVisual();document.querySelectorAll('[data-v-step]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.vStep)===s)))}}}
  document.querySelectorAll('.v-example-panel').forEach(pn=>{const r=pn.closest('.v-example').getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight*.7)));pn.style.transform='translateY('+(44*(1-p)).toFixed(1)+'px)'});
 })}
 addEventListener('scroll',()=>{revealPassed();onScroll()},{passive:true});
 addEventListener('resize',onScroll);
 addEventListener('hashchange',()=>setTimeout(setup,40));
 // The use-case rows are rebuilt when one opens; the new rows simply appear.
 setTimeout(setup,40);
})();
