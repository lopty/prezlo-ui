/* Loads responsive-pass.css after every style the other layers inject, so the phone fixes win. */
loadCss('responsive-pass.css');
/* Buttons that had no behaviour: removing a chip takes it out of the list, as in Prezlo. Nothing is saved. */
document.addEventListener('click',e=>{const b=e.target.closest('.rs-chip>button');if(!b)return;e.preventDefault();const chip=b.parentElement,list=chip.parentElement;chip.remove();if(list&&!list.children.length){const p=document.createElement('p');p.className='p-muted small';p.textContent='None selected.';list.append(p)}});
