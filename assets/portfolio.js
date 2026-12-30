// The navigation and both examples start visible without JavaScript.
(() => {
  const menu = document.getElementById('toggle');
  const nav = document.getElementById('navigation');
  const mast = document.querySelector('.mast');
  const compact = window.matchMedia('(max-width: 55em)');

  function showMenu(open) {
    menu.hidden = !compact.matches;
    menu.setAttribute('aria-expanded', String(compact.matches && open));
    menu.querySelector('span').textContent = open ? 'Close' : 'Menu';
    nav.hidden = compact.matches && !open;
  }
  function resizeMenu() {
    const wasInside = nav.contains(document.activeElement);
    const wasToggle = document.activeElement === menu;
    showMenu(false);
    if (wasInside && compact.matches) menu.focus();
    if (wasToggle && !compact.matches) nav.querySelector('a').focus();
  }
  menu.addEventListener('click', () => showMenu(nav.hidden));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && compact.matches && !nav.hidden) {
      showMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!compact.matches || nav.hidden) return;
    if (!mast.contains(event.target) || event.target.closest('a')) showMenu(false);
  });
  mast.addEventListener('focusout', event => {
    if (event.relatedTarget && !mast.contains(event.relatedTarget)) showMenu(false);
  });
  if (compact.addEventListener) compact.addEventListener('change', resizeMenu);
  else compact.addListener(resizeMenu);
  resizeMenu();
  mast.classList.add('enhanced');

  const selector = document.querySelector('.selectors');
  const choices = Array.from(selector.querySelectorAll('button'));
  function selectExample(button) {
    choices.forEach(item => {
      const panel = document.getElementById(item.getAttribute('aria-controls'));
      item.setAttribute('aria-pressed', String(item === button));
      panel.hidden = item !== button;
    });
  }
  choices.forEach(item => item.addEventListener('click', () => selectExample(item)));
  selectExample(choices[1]);
  selector.hidden = false;

  function followFragment() {
    const section = document.getElementById(location.hash.slice(1));
    if (!section) return;
    if (section.matches('details')) section.open = true;
    const button = choices.find(item => item.getAttribute('aria-controls') === section.id);
    if (button) {
      selectExample(button);
      section.scrollIntoView({block:'nearest'});
    }
  }
  window.addEventListener('hashchange', followFragment);
  followFragment();

  // Animate only the decorative layers. No sensors or scroll interception.
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const frame = document.querySelector('.headshot');
  const portrait = frame.querySelector('.photo');
  let pending = 0;
  function resetDepth() {
    cancelAnimationFrame(pending);
    pending = 0;
    portrait.classList.remove('is-tilted');
    portrait.style.removeProperty('--rx');
    portrait.style.removeProperty('--ry');
  }
  frame.addEventListener('pointermove', event => {
    if (!motion.matches || event.pointerType !== 'mouse' || pending) return;
    pending = requestAnimationFrame(() => {
      pending = 0;
      const bounds = frame.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      portrait.classList.add('is-tilted');
      portrait.style.setProperty('--rx', (-5 * y).toFixed(2) + 'deg');
      portrait.style.setProperty('--ry', (8 * x).toFixed(2) + 'deg');
    });
  });
  frame.addEventListener('pointerleave', resetDepth);
  frame.addEventListener('pointercancel', resetDepth);
  window.addEventListener('blur', resetDepth);
  if (motion.addEventListener) motion.addEventListener('change', resetDepth);
  else motion.addListener(resetDepth);
  if ('IntersectionObserver' in window) {
    const once = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        if (motion.matches) entry.target.classList.add('in-view');
        once.unobserve(entry.target);
      });
    });
    once.observe(document.querySelector('.track'));
  }
})();
