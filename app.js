const search = document.querySelector('#search');
const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.addon-card')];
let activeFilter = 'all';

// Convert text typed with the wrong Russian/English keyboard layout.
const enKeys = "`qwertyuiop[]asdfghjkl;'zxcvbnm,./";
const ruKeys = "ёйцукенгшщзхъфывапролджэячсмитьбю.";
function convertLayout(value, from, to) {
  return [...value].map(char => {
    const lower = char.toLowerCase();
    const index = from.indexOf(lower);
    if (index < 0) return char;
    const converted = to[index];
    return char === lower ? converted : converted.toUpperCase();
  }).join('');
}
function normalize(value) {
  return value.toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();
}
function searchVariants(value) {
  const q = normalize(value);
  return [...new Set([q, normalize(convertLayout(q, enKeys, ruKeys)), normalize(convertLayout(q, ruKeys, enKeys))])].filter(Boolean);
}
function applyFilters() {
  const variants = searchVariants(search?.value || '');
  cards.forEach(card => {
    const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
    const haystack = normalize(card.dataset.search + ' ' + card.innerText);
    const matchesText = !variants.length || variants.some(query => haystack.includes(query));
    card.hidden = !(matchesCategory && matchesText);
  });
}
filters.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  filters.forEach(item => item.classList.toggle('active', item === button));
  applyFilters();
}));
search?.addEventListener('input', applyFilters);
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));
