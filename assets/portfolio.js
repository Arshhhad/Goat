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
})();
