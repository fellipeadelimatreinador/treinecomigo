/* Menu e FAQ da versão HTML, sem bibliotecas ou instalação. */
const menu = document.getElementById('mobile-menu');
const toggle = document.querySelector('button[aria-controls="mobile-menu"]');
function setMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  document.body.style.overflow = open ? 'hidden' : '';
}
if (menu && toggle) {
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); } });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', event => { if (event.matches) setMenu(false); });
}
document.querySelectorAll('.faq-item').forEach(item => item.addEventListener('toggle', () => {
  if (item.open) document.querySelectorAll('.faq-item').forEach(other => { if (other !== item) other.open = false; });
}));
const header = document.querySelector('header');
function updateHeader() {
  const scrolled = window.scrollY > 24;
  header.style.background = scrolled ? 'rgba(8,8,8,.92)' : '';
  header.style.backdropFilter = scrolled ? 'blur(12px)' : '';
  header.style.borderBottomColor = scrolled ? '#282828' : 'transparent';
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
