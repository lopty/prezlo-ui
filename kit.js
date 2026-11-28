/* Screen kit: the shared building blocks every feature screen is made from, so they all look like one product.
   Each function returns HTML. Sample data only. Load order: app.js, experience.js, features.js, kit.js, screens-*.js, landing.js. */
const SCREENS={}; // key -> function returning the inner page HTML (the shell, breadcrumb and title are added for you)
const K={
 // Page header: group label, title, one-line description, up to two actions (primary first). actions: [[label, actionKey]]
 head(group,title,desc,actions=[]){return '<div class="k-head"><div><span class="k-eyebrow">'+group+'</span><h1>'+title+'</h1>'+(desc?'<p>'+desc+'</p>':'')+'</div>'+(actions.length?'<div class="k-head-actions">'+actions.map((x,i)=>'<button type="button" class="k-btn '+(i===0?'primary':'')+'" data-k-action="'+(x[1]||x[0])+'">'+x[0]+'</button>').join('')+'</div>':'')+'</div>'},
 // Row of numbers. items: [[label, value, note, tone]] tone: ''|'good'|'warn'|'bad'
 stats(items){return '<div class="k-stats">'+items.map(x=>'<div class="k-stat"><span>'+x[0]+'</span><strong>'+x[1]+'</strong>'+(x[2]?'<small class="'+(x[3]||'')+'">'+x[2]+'</small>':'')+'</div>').join('')+'</div>'},
 // A white card with an optional title, optional right-side action and body HTML.
 card(title,body,opts={}){return '<section class="k-card '+(opts.cls||'')+'">'+(title?'<div class="k-card-head"><h2>'+title+'</h2>'+(opts.sub?'<span class="k-card-sub">'+opts.sub+'</span>':'')+(opts.action?'<button type="button" class="k-link" data-k-action="'+opts.action+'">'+opts.action+'</button>':'')+'</div>':'')+body+'</section>'},
 // Columns: K.grid([html, html], '2fr 1fr')
 grid(parts,cols){return '<div class="k-grid" style="--cols:'+(cols||'repeat('+parts.length+',minmax(0,1fr))')+'">'+parts.join('')+'</div>'},
 // Table. cols: [header...]; rows: [[cell...]] ; cells may be HTML (use K.pill etc.)
 table(cols,rows,opts={}){return '<div class="k-table-wrap"><table class="k-table"><thead><tr>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((c,i)=>'<td'+(i===0?' class="k-first"':'')+'>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'},
 // Status pill. tone: good|warn|bad|info|neutral
 pill(text,tone='neutral'){return '<span class="k-pill '+tone+'">'+text+'</span>'},
 // Tabs (visual only, first active unless active given)
 tabs(items,active=0){return '<div class="k-tabs" role="tablist">'+items.map((x,i)=>'<button type="button" role="tab" aria-selected="'+(i===active)+'" class="'+(i===active?'on':'')+'" data-k-tab>'+x+'</button>').join('')+'</div>'},
 // Filter chips
 chips(items,active=0){return '<div class="k-chips">'+items.map((x,i)=>'<button type="button" class="'+(i===active?'on':'')+'" data-k-chip>'+x+'</button>').join('')+'</div>'},
 // Simple bar chart. bars: [[label, value(0-100), note]]
 bars(bars,opts={}){return '<div class="k-bars">'+bars.map(b=>'<div class="k-bar"><span class="k-bar-label">'+b[0]+'</span><span class="k-bar-track"><i style="width:'+b[1]+'%"></i></span><span class="k-bar-val">'+(b[2]!==undefined?b[2]:b[1]+'%')+'</span></div>').join('')+'</div>'},
 // Small trend line from numbers (0-100)
 spark(nums){const w=240,h=56,step=w/(nums.length-1);const pts=nums.map((n,i)=>(i*step).toFixed(1)+','+(h-(n/100)*h).toFixed(1)).join(' ');return '<svg class="k-spark" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+pts+'"/></svg>'},
 // Ring score 0-100
 ring(value,label){const c=2*Math.PI*34;return '<div class="k-ring"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" class="bg"/><circle cx="40" cy="40" r="34" class="fg" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+(c*(1-value/100)).toFixed(1)+'"/></svg><div><strong>'+value+'</strong><span>'+label+'</span></div></div>'},
 // Checklist. items: [[text, done(bool), note]]
 checklist(items){return '<ul class="k-check">'+items.map(x=>'<li class="'+(x[1]?'k-done':'')+'"><span class="k-check-box">'+(x[1]?icon('check'):'')+'</span><span><strong>'+x[0]+'</strong>'+(x[2]?'<small>'+x[2]+'</small>':'')+'</span></li>').join('')+'</ul>'},
 // Vertical timeline. items: [[time, title, detail, tone]]
 timeline(items){return '<ol class="k-timeline">'+items.map(x=>'<li class="'+(x[3]||'')+'"><span class="k-time">'+x[0]+'</span><strong>'+x[1]+'</strong>'+(x[2]?'<p>'+x[2]+'</p>':'')+'</li>').join('')+'</ol>'},
 // List of rows with icon, title, detail, right side (pill or text). items: [[iconName, title, detail, rightHTML]]
 list(items){return '<div class="k-list">'+items.map(x=>'<div class="k-row"><span class="k-row-icon">'+icon(x[0])+'</span><span class="k-row-text"><strong>'+x[1]+'</strong>'+(x[2]?'<small>'+x[2]+'</small>':'')+'</span>'+(x[3]?'<span class="k-row-right">'+x[3]+'</span>':'')+'</div>').join('')+'</div>'},
 // Key/value pairs (form-like read view). items: [[label, value]]
 kv(items){return '<dl class="k-kv">'+items.map(x=>'<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>').join('')+'</dl>'},
 // Editable fields (staged). items: [[label, value, type]] type: text|textarea|select
 form(items){return '<div class="k-form">'+items.map(x=>'<label><span>'+x[0]+'</span>'+(x[2]==='textarea'?'<textarea rows="3">'+x[1]+'</textarea>':x[2]==='select'?'<select><option>'+x[1]+'</option></select>':'<input type="text" value="'+String(x[1]).replace(/"/g,'&quot;')+'">')+'</label>').join('')+'</div>'},
 // Tag cloud / tokens
 tags(items){return '<div class="k-tags">'+items.map(x=>'<span>'+x+'</span>').join('')+'</div>'},
 // Small empty or info note
 note(text,tone='info'){return '<p class="k-note '+tone+'">'+icon(tone==='warn'?'bell':'help')+'<span>'+text+'</span></p>'},
 // Kanban columns. cols: [[title, [card titles]]]
 board(cols){return '<div class="k-board">'+cols.map(c=>'<div class="k-col"><h3>'+c[0]+' <span>'+c[1].length+'</span></h3>'+c[1].map(t=>'<div class="k-col-card">'+t+'</div>').join('')+'</div>').join('')+'</div>'},
 // Code / file preview
 code(text){return '<pre class="k-code"><code>'+text.replace(/</g,'&lt;')+'</code></pre>'},
 // Platform/connection tiles. items: [[name, statusText, tone]]
 tiles(items){return '<div class="k-tiles">'+items.map(x=>{const p=(typeof V_PLATFORMS!=='undefined'?V_PLATFORMS:[]).find(v=>v[0].toLowerCase()===x[0].toLowerCase());return '<div class="k-tile">'+(p?'<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="'+p[1]+'" d="'+p[2]+'"/></svg>':'<span class="k-tile-mono">'+x[0].slice(0,1)+'</span>')+'<strong>'+x[0]+'</strong>'+K.pill(x[1],x[2]||'neutral')+'</div>'}).join('')+'</div>'},
 // Answer quote block from an AI assistant
 answer(engine,text,named){return '<div class="k-answer"><div class="k-answer-head"><strong>'+engine+'</strong>'+K.pill(named?'Named':'Not named',named?'good':'warn')+'</div><p>'+text+'</p></div>'},
 // Calendar week. days: [[day, [items]]]
 week(days){return '<div class="k-week">'+days.map(d=>'<div class="k-day"><h3>'+d[0]+'</h3>'+d[1].map(t=>'<div class="k-day-item">'+t+'</div>').join('')+'</div>').join('')+'</div>'}
};
// Clicking a staged action opens a short preview dialog. Nothing is saved or sent.
document.addEventListener('click',e=>{const b=e.target.closest('[data-k-action]');if(!b)return;const real=window.K_ACTIONS&&(K_ACTIONS[b.dataset.kAction]||K_ACTIONS[b.textContent.trim()]);if(real){e.preventDefault();e.stopImmediatePropagation();real(b,e);return}modal(b.textContent.trim(),'<p>This is a staged preview of the action. In Prezlo it would run on your real data; here nothing is saved, sent or published.</p>',  '<button type="button" class="btn orange" data-action="close-dialog">Got it</button>')});
document.addEventListener('click',e=>{const t=e.target.closest('[data-k-tab],[data-k-chip]');if(!t)return;const wrap=t.parentElement;wrap.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===t);if(x.hasAttribute('data-k-tab'))x.setAttribute('aria-selected',String(x===t))})});
// Feature screens use their designed screen when one exists; otherwise the generic staged page.
(function(){if(typeof featurePage!=='function')return;const base=featurePage;featurePage=function(k){const f=FEATURES.find(x=>x.k===k);if(!f||!SCREENS[k])return base(k);return appShell(a('/app/features','All features','breadcrumb')+'<div class="k-page">'+SCREENS[k](f)+'</div>')};
 FEATURES.filter(f=>!f.to).forEach(f=>views['/app/f/'+f.k]=()=>featurePage(f.k));})();
