/* Command Centre, "Your journey" (v3, 2026-11-28): the first thing an owner sees, built as a hero.
   Left: greeting, where they are, the stage's next step and one strong action. Right: a living mockup of the page being improved.
   Bottom: the five stages as a track. Content (titles, text, links, focus) is read from the stage views cozy-workspace renders,
   so nothing is invented; their layout is hidden and this card is shown in its place. Clicking a stage switches the hero. */
(function () {
  loadCss('cc-journey.css');
  const OWNER = 'Amira';
  const hello = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; };
  const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // What the mockup shows at each stage: the page being worked on and two honest status chips.
  const SCENES = [
    { url: 'northstar.studio', tag: 'Your offer', a: 'Positioning saved', b: 'Buyer search: brand strategy studio' },
    { url: 'northstar.studio/work', tag: 'Proof', a: '6 approved statements', b: 'Evidence linked' },
    { url: 'northstar.studio/services', tag: 'Buyer page', a: 'Answer the buyer question', b: 'Check unsupported claims' },
    { url: 'northstar.studio/blog', tag: 'New article', a: 'Draft ready to review', b: 'Publishing to your site' },
    { url: 'AI answers', tag: 'What changed', a: '12 checks this month', b: 'Compare answers and citations' }
  ];
  function read(layout) {
    const views = [...layout.querySelectorAll('.cz-entry-action .p-view')];
    const lis = [...layout.querySelectorAll('.cz-entry-rail .rc-path li')];
    const stages = lis.map((li, i) => {
      const v = views[i] || document.createElement('div'), a = v.querySelector('a.k-btn, .rc-actions a');
      const em = li.querySelector('em');
      return {
        num: li.querySelector('.rc-num')?.textContent.trim() || String(i + 1).padStart(2, '0'),
        name: li.querySelector('strong')?.textContent.trim() || '',
        status: em?.getAttribute('data-f-original') || em?.textContent.trim() || '',
        label: v.querySelector('.rc-lbl')?.textContent.trim() || '',
        title: v.querySelector('.rc-h3')?.textContent.trim() || '',
        text: v.querySelector('.rc-p')?.textContent.trim() || '',
        cta: a ? a.textContent.replace(/→/g, '').trim() : '',
        href: a ? a.getAttribute('href') : '',
        focusTitle: v.querySelector('.cw-detail-body strong')?.textContent.trim() || '',
        focusText: v.querySelector('.cw-detail-body p')?.textContent.trim() || ''
      };
    });
    const cur = Math.max(0, stages.findIndex(s => /Next step/i.test(s.status)));
    return { stages, cur };
  }
  const ART = ['understand','prove','improve','publish','learn'];
  const COPY = [
    ['Check your positioning','Make your offer and intended audience clear on your profile.','Review positioning'],
    ['Connect your supporting evidence','Review the sources behind your work, experience and claims.','Review evidence'],
    ['Review an important buying page','Check that your offer is clear and your claims are supported.','Review your website'],
    ['Review your next article','Check the content and its sources before choosing where to publish.','Open publishing'],
    ['Review your recent AI answers','Compare saved descriptions and citations to see what changed.','Explore AI answers']
  ];
  function scene(i) { return '<figure class="jh-art jh-photo"><img src="assets/journey-'+ART[i]+'-v1.jpg" alt="'+['Editorial portrait in a plum and lilac website concept','Portrait-led evidence concept in teal and ivory','Portrait-led website concept in sky blue and coral','Editorial portrait and publishing concept in peach','Portrait-led learning concept in lilac and plum'][i]+'" width="1536" height="1024" decoding="async"></figure>'; }
  function card(d, show) {
    const s={...d.stages[show],title:COPY[show][0],text:COPY[show][1],cta:COPY[show][2]};
    const steps=d.stages.map((x,i)=>'<li><button type="button" data-jh-stage="'+i+'" aria-pressed="'+(i===show)+'"><small>'+esc(x.num)+'</small><strong>'+esc(x.name)+'</strong></button></li>').join('');
    return '<section class="jh jh-workspace" aria-label="Your journey"><header class="jh-workspace-head"><h2>Your next move</h2><a href="#/app/p/growth-guide">View roadmap ↗</a></header><nav class="jh-stage-nav" aria-label="Journey stages"><ol>'+steps+'</ol></nav><div class="jh-task"><div class="jh-task-copy"><span class="jh-task-label">'+(show===d.cur?'Recommended next step':esc(s.name))+'</span><h3>'+esc(s.title)+'</h3><p>'+esc(s.text)+'</p><div class="jh-task-actions">'+(s.href?'<a class="jh-cta" href="'+esc(s.href)+'">'+esc(s.cta)+'<span aria-hidden="true">→</span></a>':'')+(s.focusTitle?'<details class="jh-more"><summary>Task guidance</summary><p>'+esc(s.focusTitle)+'</p><p>'+esc(s.focusText)+'</p></details>':'')+'</div></div>'+scene(show)+'</div></section>';
  }
  function build() {
    const layout = document.querySelector('.cz-entry-layout:not([data-jh])');
    if (!layout) return;
    const d = read(layout);
    if (!d.stages.length) return;
    layout.dataset.jh = '1';
    layout.style.display = 'none';
    const host = document.createElement('div');
    host.className = 'jh-host';
    host.innerHTML = card(d, d.cur);
    layout.parentNode.insertBefore(host, layout);
    host.addEventListener('click', e => {
      const b = e.target.closest('[data-jh-stage]');
      if (!b) return;
      host.innerHTML = card(d, +b.dataset.jhStage);
      host.querySelector('.jh').classList.add('jh-switch');
    });
  }
  new MutationObserver(build).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('load', build);
})();
