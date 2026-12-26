const menu = document.querySelector('#menu');
const menuBtn = document.querySelector('.menu-btn');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Theme: saved choice first, then the system setting
const themeBtn = document.querySelector('.theme-btn');
function setTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  themeBtn.textContent = dark ? 'Light mode' : 'Dark mode';
}
let saved = null;
try { saved = localStorage.getItem('theme'); } catch {}
setTheme(saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
themeBtn.addEventListener('click', () => {
  const dark = !document.documentElement.classList.contains('dark');
  setTheme(dark);
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
});

// LED demo
const led = document.querySelector('.led');
led.addEventListener('click', () => {
  const on = led.getAttribute('aria-pressed') !== 'true';
  led.setAttribute('aria-pressed', on);
  document.querySelector('.status').textContent =
    on ? 'LED is on. Hello from IoT!' : 'LED is off. Tap to switch it on.';
});

// Highlight the section being read
const links = menu.querySelectorAll('a');
const observer = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach(e => {
    links.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section').forEach(s => observer.observe(s));

document.querySelector('#year').textContent = new Date().getFullYear();