/* One mobile title bar; secondary page actions live behind an accessible tools toggle. */
(function(){
 const base=appShell;let seq=0;
 appShell=function(body){const html=base(body),t=document.createElement('template');t.innerHTML=html;
 t.content.querySelectorAll('main .p-head,main .page-title').forEach(head=>{if(head.closest('.dv-shell'))return;head.classList.add('ui-compact-head');let actions=head.querySelector('.p-head-actions');if(!actions&&head.classList.contains('page-title')&&head.children.length>1){actions=document.createElement('div');actions.className='p-head-actions';[...head.children].slice(1).forEach(n=>actions.append(n));head.append(actions);}if(!actions||!actions.children.length)return;
 actions.id='page-tools-'+(++seq);const b=document.createElement('button');b.type='button';b.className='ui-page-tools';b.dataset.uiPageTools='';b.setAttribute('aria-label','Page tools');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',actions.id);b.innerHTML=icon('more');head.append(b);
 });return t.innerHTML;};
 const close=head=>{head.classList.remove('is-tools-open');head.querySelector('[data-ui-page-tools]')?.setAttribute('aria-expanded','false');};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-ui-page-tools]');if(b){const head=b.closest('.ui-compact-head'),on=!head.classList.contains('is-tools-open');document.querySelectorAll('.ui-compact-head.is-tools-open').forEach(close);head.classList.toggle('is-tools-open',on);b.setAttribute('aria-expanded',String(on));return;}document.querySelectorAll('.ui-compact-head.is-tools-open').forEach(h=>{if(!h.contains(e.target)||e.target.closest('[data-p-find]'))close(h);});});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const head=document.querySelector('.ui-compact-head.is-tools-open');if(head){close(head);head.querySelector('[data-ui-page-tools]')?.focus();}}});
})();
