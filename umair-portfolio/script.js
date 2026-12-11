const $ = id => document.getElementById(id);
const nav = $('nav'), menu = $('menu'), theme = $('theme');

menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
});
nav.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
});

function setDark(on) {
  document.documentElement.classList.toggle('dark', on);
  theme.textContent = on ? 'Light mode' : 'Dark mode';
}
setDark(matchMedia('(prefers-color-scheme: dark)').matches);
theme.addEventListener('click', () =>
  setDark(!document.documentElement.classList.contains('dark')));

// Highlight the section being read
const observer = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach(e => {
    nav.querySelectorAll('a').forEach(a =>
      a.classList.toggle('active', a.hash === '#' + e.target.id));
  });
}, { rootMargin: '-30% 0px -60% 0px' });
document.querySelectorAll('section, footer').forEach(s => observer.observe(s));

$('copy').addEventListener('click', async e => {
  try {
    await navigator.clipboard.writeText('ulashari180@gmail.com');
    e.target.textContent = 'Email copied';
  } catch {
    e.target.textContent = 'Copy failed, select the email above';
  }
});
