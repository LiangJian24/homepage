const root = document.documentElement;
for (const link of document.querySelectorAll('.code[href=""]')) {
  link.removeAttribute('href');
  link.setAttribute('role', 'link');
  link.setAttribute('aria-disabled', 'true');
  link.title = 'Project link coming soon';
}
const themes = document.querySelector('.themes');
const buttons = themes.querySelectorAll('button');
function setTheme(mode) {
  root.dataset.theme = mode;
  buttons.forEach(button => button.setAttribute('aria-pressed', button.dataset.mode === mode));
}
setTheme(root.dataset.theme || 'light');
themes.hidden = false;
buttons.forEach(button => button.addEventListener('click', () => {
  setTheme(button.dataset.mode);
  try { localStorage.setItem('jian-theme', button.dataset.mode); } catch {}
}));

const label = document.querySelector('#social-label');
for (const link of document.querySelectorAll('.socials a')) {
  function show() { label.textContent = link.dataset.label || link.getAttribute('aria-label'); }
  function reset() { label.textContent = 'Socials'; }
  link.addEventListener('mouseenter', show);
  link.addEventListener('focus', show);
  link.addEventListener('mouseleave', reset);
  link.addEventListener('blur', reset);
}

const dialog = document.querySelector('dialog');
for (const link of document.querySelectorAll('[data-wechat]')) {
  link.addEventListener('click', event => {
    if (!dialog.showModal || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    dialog.showModal();
  });
}
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

const header = document.querySelector('header');
const links = Array.from(document.querySelectorAll('nav a'));
const sections = links.map(link => document.querySelector(link.hash));
function updateNavigation() {
  header.classList.toggle('scrolled', scrollY > 0);
  let index = sections.findLastIndex(section => section.getBoundingClientRect().top <= header.offsetHeight + 48);
  if (scrollY + innerHeight >= root.scrollHeight - 2) {
    const target = links.findIndex(link => link.hash === location.hash);
    index = target >= index && target > 0 ? target : links.length - 1;
  }
  links.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('hashchange', updateNavigation);
updateNavigation();
