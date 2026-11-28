/* Charts for the workspace screens. Thin marks, recessive grid, one axis, legend when there is more than one series,
   a hover tooltip on every chart. Single series use the brand ink; several series take the validated categorical order. */
const C_SERIES=['#6488d5','#df835f','#8b7dc8','#58a092','#d5ac5d','#bc7fa6','#75aaba','#d27878'];
const C_ONE='#6488d5';
const cEsc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
function cNice(max){if(max<=0)return 1;const p=Math.pow(10,Math.floor(Math.log10(max)));const n=max/p;return (n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*p}
/* Charts are drawn at the width they are shown at, so their text stays 11px on a phone and on a wide screen alike.
   The first drawing uses 640px; a ResizeObserver redraws each chart at its real width as soon as it is on the page. */
const C_REG=new Map();let C_ID=0;
function cFit(kind,o){const id='c'+(++C_ID);C_REG.set(id,{kind,o});return '<figure class="c-chart" data-c-id="'+id+'">'+C[kind](o,640)+'</figure>'}
const C_RO=typeof ResizeObserver!=='undefined'?new ResizeObserver(es=>es.forEach(e=>{const f=e.target,r=C_REG.get(f.dataset.cId);if(!r)return;const w=Math.round(f.clientWidth);if(w<120||w===+f.dataset.cW)return;f.dataset.cW=w;f.innerHTML=C[r.kind](r.o,w)})):null;
if(C_RO){const watch=root=>root.querySelectorAll&&root.querySelectorAll('figure[data-c-id]:not([data-c-on])').forEach(f=>{f.dataset.cOn='1';C_RO.observe(f)});new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.matches&&n.matches('figure[data-c-id]:not([data-c-on])')){n.dataset.cOn='1';C_RO.observe(n)}watch(n)}}))).observe(document.documentElement,{childList:true,subtree:true});addEventListener('load',()=>watch(document))}
const C={
 /* Line chart. opts: {labels:[x...], series:[{name, values:[...]}], max, fmt, height, area, title}
    One series draws an area under the line; several series get a legend and end labels. */
 line(o){return cFit("_line",o)},
 _line(o,W=640){const H=o.height||220,L=40,R=16,T=12,B=28;const pw=W-L-R,ph=H-T-B;
  const all=o.series.flatMap(s=>s.values.filter(v=>v!=null));const raw=Math.max(...all,1);const ints=all.every(v=>Number.isInteger(v));let max=o.max,tkStep;if(!max){tkStep=cNice(raw/4);if(ints&&tkStep<1)tkStep=1;if(ints&&tkStep===2.5)tkStep=2;max=Math.ceil(raw/tkStep)*tkStep;if(max===raw&&raw>0)max+=0}const fmt=o.fmt||(v=>v);
  const n=o.labels.length;const x=i=>L+(n===1?pw/2:i*pw/(n-1));const y=v=>T+ph-(v/max)*ph;
  let g='';const tk=tkStep?Math.round(max/tkStep):(Number.isInteger(max)&&max<=8?max:Number.isInteger(max)?([4,3,5,6,2].find(t=>max%t===0&&Number.isInteger(max/t))||4):4);for(let k=0;k<=tk;k++){const v=max*k/tk;g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(v).toFixed(1)+'" y2="'+y(v).toFixed(1)+'" class="c-grid'+(k===0?' base':'')+'"/><text x="'+(L-8)+'" y="'+(y(v)+4).toFixed(1)+'" class="c-tick" text-anchor="end">'+fmt(+v.toFixed(2))+'</text>'}
  const step=Math.ceil(n/7);o.labels.forEach((l,i)=>{if(i%step===0||i===n-1)g+='<text x="'+x(i).toFixed(1)+'" y="'+(H-8)+'" class="c-tick" text-anchor="middle">'+l+'</text>'});
  const one=o.series.length===1;
  o.series.forEach((s,si)=>{const col=one?C_ONE:C_SERIES[si];const pts=s.values.map((v,i)=>v==null?null:[x(i),y(v)]);
   const segs=[];let cur=[];pts.forEach(p=>{if(p)cur.push(p);else{if(cur.length)segs.push(cur);cur=[]}});if(cur.length)segs.push(cur);
   segs.forEach(sg=>{const d=sg.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join('');
    if(one&&o.area!==false&&sg.length>1)g+='<path d="'+d+'L'+sg[sg.length-1][0].toFixed(1)+','+(T+ph)+'L'+sg[0][0].toFixed(1)+','+(T+ph)+'Z" fill="'+col+'" opacity=".08"/>';
    g+='<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>'});
   const last=pts.map((p,i)=>[p,i]).filter(z=>z[0]).pop();
   if(last){g+='<circle cx="'+last[0][0].toFixed(1)+'" cy="'+last[0][1].toFixed(1)+'" r="4" fill="'+col+'" stroke="#fff" stroke-width="2"/>';
    }});
  // hover columns: one hit area per x position carries every series' value
  o.labels.forEach((l,i)=>{const tip=l+'|'+o.series.map((s,si)=>(one?'':s.name+': ')+(s.values[i]==null?'Not measured':fmt(s.values[i]))+'~'+(one?C_ONE:C_SERIES[si])).join('^');
   g+='<rect x="'+(x(i)-pw/(2*Math.max(1,n-1))).toFixed(1)+'" y="'+T+'" width="'+(pw/Math.max(1,n-1)).toFixed(1)+'" height="'+ph+'" fill="transparent" data-c-tip="'+cEsc(tip)+'" data-c-x="'+x(i).toFixed(1)+'"/>'});
  const legend=one?'':'<div class="c-legend">'+o.series.map((s,si)=>'<span><i style="background:'+C_SERIES[si]+'"></i>'+s.name+'</span>').join('')+'</div>';
  return legend+'<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="'+cEsc(o.title||'Line chart')+'"><line class="c-cross" y1="'+T+'" y2="'+(T+ph)+'" x1="-10" x2="-10"/>'+g+'</svg>'},
 /* Vertical bars. opts: {labels, series:[{name, values}], stacked, fmt, height} */
 bars(o){return cFit("_bars",o)},
 _bars(o,W=640){const H=o.height||220,L=40,R=12,T=12,B=28;const pw=W-L-R,ph=H-T-B;const n=o.labels.length;const sc=o.series.length;const fmt=o.fmt||(v=>v);
  const tot=i=>o.stacked?o.series.reduce((a,s)=>a+(s.values[i]||0),0):Math.max(...o.series.map(s=>s.values[i]||0));
  const raw=Math.max(...o.labels.map((_,i)=>tot(i)),1);let max=o.max,tkStep;if(!max){tkStep=cNice(raw/4);if(tkStep===2.5&&o.series.every(x=>x.values.every(v=>Number.isInteger(v||0))))tkStep=2;if(tkStep<1&&o.series.every(x=>x.values.every(v=>Number.isInteger(v||0))))tkStep=1;max=Math.ceil(raw/tkStep)*tkStep}const y=v=>T+ph-(v/max)*ph;const band=pw/n;const bw=Math.min(34,band*.62);
  let g='';const tk=tkStep?Math.round(max/tkStep):(Number.isInteger(max)&&max<=8?max:Number.isInteger(max)?([4,3,5,6,2].find(t=>max%t===0&&Number.isInteger(max/t))||4):4);for(let k=0;k<=tk;k++){const v=max*k/tk;g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(v).toFixed(1)+'" y2="'+y(v).toFixed(1)+'" class="c-grid'+(k===0?' base':'')+'"/><text x="'+(L-8)+'" y="'+(y(v)+4).toFixed(1)+'" class="c-tick" text-anchor="end">'+fmt(+v.toFixed(2))+'</text>'}
  o.labels.forEach((l,i)=>{const cx=L+band*i+band/2;g+='<text x="'+cx.toFixed(1)+'" y="'+(H-8)+'" class="c-tick" text-anchor="middle">'+l+'</text>';let base=0;
   o.series.forEach((s,si)=>{const v=s.values[i]||0;if(!v)return;const col=sc===1?C_ONE:C_SERIES[si];let bx,bwid,top,h;
    if(o.stacked){bx=cx-bw/2;bwid=bw;top=y(base+v);h=y(base)-y(base+v)-(base?2:0);base+=v}else{bwid=Math.max(4,(bw-(sc-1)*2)/sc);bx=cx-bw/2+si*(bwid+2);top=y(v);h=y(0)-y(v)}
    const r=Math.min(4,bwid/2,h);g+='<path d="M'+bx.toFixed(1)+','+(top+h).toFixed(1)+'V'+(top+r).toFixed(1)+'Q'+bx.toFixed(1)+','+top.toFixed(1)+' '+(bx+r).toFixed(1)+','+top.toFixed(1)+'H'+(bx+bwid-r).toFixed(1)+'Q'+(bx+bwid).toFixed(1)+','+top.toFixed(1)+' '+(bx+bwid).toFixed(1)+','+(top+r).toFixed(1)+'V'+(top+h).toFixed(1)+'Z" fill="'+col+'"/>'});
   g+='<rect x="'+(cx-band/2).toFixed(1)+'" y="'+T+'" width="'+band.toFixed(1)+'" height="'+ph+'" fill="transparent" data-c-tip="'+cEsc(l+'|'+o.series.map((s,si)=>(sc>1?s.name+': ':'')+fmt(s.values[i]||0)+'~'+(sc===1?C_ONE:C_SERIES[si])).join('^'))+'"/>'});
  const legend=sc>1?'<div class="c-legend">'+o.series.map((s,si)=>'<span><i style="background:'+C_SERIES[si]+'"></i>'+s.name+'</span>').join('')+'</div>':'';
  return legend+'<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="'+cEsc(o.title||'Bar chart')+'">'+g+'</svg>'},
 /* Ranked horizontal bars. rows: [[label, value, note]] max optional. You can mark one row as yours with opts.you=label */
 rank(rows,o={}){const max=o.max||Math.max(...rows.map(r=>r[1]),1);const fmt=o.fmt||(v=>v);
  return '<div class="c-rank">'+rows.map(r=>'<div class="c-rank-row'+(o.you===r[0]?' you':'')+'" data-c-tip="'+cEsc(r[0]+'|'+fmt(r[1])+(r[2]?' · '+r[2]:'')+'~'+C_ONE)+'"><span class="c-rank-label">'+r[0]+'</span><span class="c-rank-track"><i style="width:'+(r[1]/max*100).toFixed(1)+'%"></i></span><span class="c-rank-val">'+fmt(r[1])+'</span></div>').join('')+'</div>'},
 /* Donut with the total in the middle and a legend table. segs: [[label, value]] */
 donut(segs,center,sub){const tot=segs.reduce((a,s)=>a+s[1],0)||1;const R=54,r=36;let a0=-Math.PI/2;let g='';
  segs.forEach((s,i)=>{const a1=a0+(s[1]/tot)*Math.PI*2;const gap=segs.length>1?.025:0;const p=(a,rad)=>[70+rad*Math.cos(a),70+rad*Math.sin(a)];const s0=a0+gap,s1=Math.max(s0,a1-gap);const large=s1-s0>Math.PI?1:0;
   const[x1,y1]=p(s0,R),[x2,y2]=p(s1,R),[x3,y3]=p(s1,r),[x4,y4]=p(s0,r);
   g+='<path d="M'+x1+','+y1+'A'+R+','+R+' 0 '+large+' 1 '+x2+','+y2+'L'+x3+','+y3+'A'+r+','+r+' 0 '+large+' 0 '+x4+','+y4+'Z" fill="'+C_SERIES[i]+'" data-c-tip="'+cEsc(s[0]+'|'+s[1]+' ('+Math.round(s[1]/tot*100)+'%)~'+C_SERIES[i])+'"/>';a0=a1});
  return '<figure class="c-donut"><svg viewBox="0 0 140 140" role="img" aria-label="Share chart">'+g+'<text x="70" y="70" class="c-donut-v" text-anchor="middle">'+center+'</text><text x="70" y="88" class="c-donut-s" text-anchor="middle">'+(sub||'')+'</text></svg><ul class="c-donut-legend">'+segs.map((s,i)=>'<li><i style="background:'+C_SERIES[i]+'"></i><span>'+s[0]+'</span><strong>'+s[1]+'</strong><small>'+Math.round(s[1]/tot*100)+'%</small></li>').join('')+'</ul></figure>'},
 /* Score gauge (half ring) 0-100 */
 gauge(v,label){const R=60,c=Math.PI*R;return '<figure class="c-gauge"><svg viewBox="0 0 140 80" role="img" aria-label="'+label+' '+v+' of 100"><path d="M10,72A60,60 0 0 1 130,72" class="c-gauge-bg"/><path d="M10,72A60,60 0 0 1 130,72" class="c-gauge-fg" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+(c*(1-v/100)).toFixed(1)+'"/></svg><div><strong>'+v+'</strong><span>'+label+'</span></div></figure>'},
 /* Month calendar. days: {dayNumber: [[title, tone]]} tone: done|planned|review */
 calendar(title,startWeekday,daysInMonth,days,today){const wd=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];let cells='';for(let i=0;i<startWeekday;i++)cells+='<div class="c-cal-cell empty"></div>';
  for(let d=1;d<=daysInMonth;d++){const ev=days[d]||[];cells+='<div class="c-cal-cell'+(d===today?' today':'')+'"><span class="c-cal-n">'+d+'</span>'+ev.map(e=>'<span class="c-cal-ev '+(e[1]||'planned')+'" title="'+cEsc(e[0])+'">'+e[0]+'</span>').join('')+'</div>'}
  return '<div class="c-cal"><div class="c-cal-head"><strong>'+title+'</strong><span class="c-cal-key"><span><i class="done"></i>Published</span><span><i class="review"></i>Needs review</span><span><i class="planned"></i>Planned</span></span></div><div class="c-cal-grid">'+wd.map(w=>'<span class="c-cal-wd">'+w+'</span>').join('')+cells+'</div></div>'},
 /* Heatmap: rows x cols with values 0-100. Sequential single hue. */
 heat(rowLabels,colLabels,vals,fmt){fmt=fmt||(v=>v+'%');const shade=v=>v==null?'#f1f2ef':'rgba(100,136,213,'+(.08+.82*v/100).toFixed(2)+')';
  return '<div class="c-heat" style="--cols:'+colLabels.length+'"><span></span>'+colLabels.map(c=>'<span class="c-heat-col">'+c+'</span>').join('')+rowLabels.map((r,ri)=>'<span class="c-heat-row">'+r+'</span>'+vals[ri].map((v,ci)=>'<span class="c-heat-cell'+(v!=null&&v>55?' dark':'')+'" style="background:'+shade(v)+'" data-c-tip="'+cEsc(r+' · '+colLabels[ci]+'|'+(v==null?'Not checked':fmt(v))+'~'+C_ONE)+'">'+(v==null?'':fmt(v))+'</span>').join('')).join('')+'</div>'},
 /* Progress meter row */
 meter(label,v,max,note){return '<div class="c-meter"><div><span>'+label+'</span><strong>'+v+(max?' / '+max:'')+'</strong></div><span class="c-meter-track"><i style="width:'+(max?v/max*100:v)+'%"></i></span>'+(note?'<small>'+note+'</small>':'')+'</div>'}
};
// One tooltip for every chart.
(function(){let tip;document.addEventListener('pointerover',e=>{const t=e.target.closest('[data-c-tip]');if(!t){if(tip)tip.hidden=true;return}
 if(!tip){tip=document.createElement('div');tip.className='c-tip';document.body.appendChild(tip)}
 const [head,body]=t.dataset.cTip.split('|');tip.innerHTML='<strong>'+head+'</strong>'+(body||'').split('^').map(x=>{const[v,c]=x.split('~');return '<span>'+(c?'<i style="background:'+c+'"></i>':'')+v+'</span>'}).join('');tip.hidden=false;
 const svg=t.ownerSVGElement;const cross=svg&&svg.querySelector('.c-cross');if(cross&&t.dataset.cX){cross.setAttribute('x1',t.dataset.cX);cross.setAttribute('x2',t.dataset.cX)}});
 document.addEventListener('pointermove',e=>{if(!tip||tip.hidden)return;const w=tip.offsetWidth;let x=e.clientX+14;if(x+w>innerWidth-8)x=e.clientX-w-14;tip.style.left=x+'px';tip.style.top=(e.clientY+14)+'px'});
 document.addEventListener('pointerout',e=>{const t=e.target.closest('[data-c-tip]');if(t&&tip&&!t.contains(e.relatedTarget)){tip.hidden=true;const c=t.ownerSVGElement&&t.ownerSVGElement.querySelector('.c-cross');if(c){c.setAttribute('x1',-10);c.setAttribute('x2',-10)}}});})();
// The tooltip never outlives the pointer: hide it on scroll, page change, click and when the pointer leaves the window.
(function(){const hide=()=>{const t=document.querySelector('.c-tip');if(t)t.hidden=true;document.querySelectorAll('.c-cross').forEach(c=>{c.setAttribute('x1',-10);c.setAttribute('x2',-10)})};
 ['scroll','hashchange','pointerdown','blur'].forEach(ev=>addEventListener(ev,hide,{passive:true,capture:true}));document.addEventListener('pointerleave',hide);document.addEventListener('mouseout',e=>{if(!e.relatedTarget)hide()});})();

