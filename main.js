/* Interaction layer: no external dependencies. */
(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const menu = $('.menu-toggle');
  const nav = $('.main-nav');
  const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Open navigation'); };
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  $$('.main-nav a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', () => { if (innerWidth > 700) closeMenu(); });
  const tiltArea = $('#tilt-area');
  const tiltStage = $('#tilt-stage');
  tiltArea.addEventListener('pointermove', e => {
    if (reduceMotion.matches || e.pointerType !== 'mouse') return;
    const r = tiltArea.getBoundingClientRect();
    tiltStage.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 14}deg`);
    tiltStage.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 18}deg`);
  });
  tiltArea.addEventListener('pointerleave', () => { tiltStage.style.setProperty('--rx', '0deg'); tiltStage.style.setProperty('--ry', '0deg'); });
  const filters = $$('.filter');
  const cards = $$('.work-card');
  filters.forEach(filter => filter.addEventListener('click', () => {
    const category = filter.dataset.filter;
    filters.forEach(button => { const active = button === filter; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
    let count = 0;
    cards.forEach(card => { const show = category === 'all' || card.dataset.category.split(' ').includes(category); card.hidden = !show; if (show) count++; });
    $('.work-count').textContent = `${String(count).padStart(2, '0')} ${count === 1 ? 'CONCEPT' : 'CONCEPTS'}`;
  }));
  const projects = {
    campaign: { kicker: '01 / CAMPAIGN STRATEGY', color: '#d9ef82', title: 'Education campaign concepts', summary: 'An illustrative creative direction for academic campaigns inspired by Kanchan’s résumé-described work on CA, CMA and CS education segments.', objective: 'Communicate upcoming batches, revision sessions, marathon classes and exam updates through an organized, platform-specific content plan.', approach: ['Plan the calendar around academic cycles and promotional priorities.', 'Develop campaign hooks, concise copy and clear CTAs.', 'Adapt design for posts, stories and platform requirements.', 'Coordinate publishing and brand consistency.'] },
    carousel: { kicker: '02 / CONTENT DESIGN', color: '#beb0ec', title: 'Educational carousel storytelling', summary: 'A sample three-slide design system showing how academic ideas can be transformed into visually engaging, digestible social content.', objective: 'Make complex educational topics easier to understand and encourage audiences to engage with useful content.', approach: ['Open with a clear hook or learning promise.', 'Break academic concepts into focused, readable slides.', 'Maintain a consistent typographic and visual hierarchy.', 'End with a purposeful CTA and platform-appropriate caption.'] },
    video: { kicker: '03 / SHORT-FORM VIDEO', color: '#f1a78c', title: 'Short-form storytelling', summary: 'An illustrative 9:16 reel and shorts direction, demonstrating an attention-first concept rather than a published video.', objective: 'Shape an academic or promotional message into a concise, platform-native short-form story.', approach: ['Develop a hook for the opening moments.', 'Present one central takeaway with concise messaging.', 'Use editing, pacing and text overlays appropriate to the platform.', 'Close with a relevant call to action.'] },
    youtube: { kicker: '04 / YOUTUBE CREATIVE', color: '#c1b0f6', title: 'YouTube visual identity', summary: 'A fictional thumbnail direction for educational revision content, inspired by Kanchan’s experience producing YouTube thumbnails and promotional creatives.', objective: 'Make educational video topics identifiable at a glance with clear titles, contrast and consistent branding.', approach: ['Prioritize readable, concise headline text.', 'Build visual contrast and a distinct focal point.', 'Adapt the visual direction to the academic topic.', 'Maintain consistency across educational content formats.'] }
  };
  const dialog = $('#project-dialog');
  let trigger = null;
  $$('[data-project]').forEach(button => button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    if (!project) return;
    trigger = button;
    $('#dialog-kicker').textContent = project.kicker;
    $('#dialog-title').textContent = project.title;
    $('#dialog-summary').textContent = project.summary;
    $('#dialog-objective').textContent = project.objective;
    $('#dialog-accent').style.background = project.color;
    const list = $('#dialog-approach');
    list.replaceChildren(...project.approach.map(item => { const li = document.createElement('li'); li.textContent = item; return li; }));
    if (!dialog.open) { dialog.showModal(); document.body.classList.add('dialog-open'); $('.dialog-close').focus(); }
  }));
  const closeDialog = () => { if (dialog.open) dialog.close(); };
  $('.dialog-close').addEventListener('click', closeDialog);
  $('.dialog-done').addEventListener('click', closeDialog);
  dialog.addEventListener('click', e => { if (e.target === dialog) closeDialog(); });
  dialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); trigger?.focus({ preventScroll: true }); });
  const links = $$('.main-nav a');
  const sections = links.map(link => $(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const active = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (active) links.forEach(link => { const current = link.getAttribute('href') === `#${active.target.id}`; link.classList.toggle('active', current); if (current) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
    }, { rootMargin: '-20% 0px -45% 0px', threshold: 0 });
    sections.forEach(section => observer.observe(section));
  }
  $('#year').textContent = new Date().getFullYear();
})();
