/* Connects the feature areas built in parallel on 2026-11-27, so one button always opens the fullest version of its screen.
   Loaded after every feature file and before responsive-pass.js. */
(function(){
 // AI interpretation and dock expansion always use the current full Devy workspace.
 document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');if(!b||!window.openDevy)return;
  const label=(b.dataset.kAction||b.textContent||'').trim().replace(/\s+/g,' ');
  const aiLabels=['Interpret signals','Explain my next steps','Explain these results','Explain with Prezlo AI','Discuss with Prezlo'];
  const expand=b.matches('[data-cz-expand],.cz-open-workspace');
  const agentLink=b.matches('a[href="#/app/agent"]');
  if(!expand&&!agentLink&&!aiLabels.includes(label))return;
  if(b.closest('.dv-shell')&&agentLink)return;
  e.preventDefault();e.stopImmediatePropagation();
  const options={};
  if(aiLabels.includes(label)){options.prompt=label==='Interpret signals'?'Explain the signals on this page and suggest my next step.':label==='Discuss with Prezlo'?(document.querySelector('.dz textarea')?.value||'Help me improve this page.'):label;options.diagnose=label==='Interpret signals';}
  window.openDevy(options);
 },true);

 document.addEventListener('click',e=>{
  // Brand settings from the profile menu: the full brand guide and cover designer (dialogs-optimize.js) rather than the short form.
  const brand=e.target.closest('[data-sx="brand"]');
  if(brand&&typeof window.openBrandSettings==='function'){e.preventDefault();e.stopImmediatePropagation();D.closeAll();window.openBrandSettings();return}
  // Add profile from the profile switcher: Prezlo's add-profile step (paid slot, then the setup wizard) from auth-flow.js.
  const add=e.target.closest('a.sx-add,[data-sx="add-profile"]');
  if(add&&window.AF&&typeof AF.addProfile==='function'){e.preventDefault();e.stopImmediatePropagation();document.querySelectorAll('.dz-menu,.sx-pop').forEach(m=>m.remove());D.closeAll();AF.addProfile();return}
 },true);
})();
