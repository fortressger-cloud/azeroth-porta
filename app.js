const search = document.querySelector('#search');
const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.addon-card')];
const catalogToggle = document.querySelector('#catalog-toggle');
const pagination = document.querySelector('#catalog-pagination');
const INITIAL_VISIBLE = 8;
const PAGE_SIZE = 20;
let activeFilter = 'all';
let catalogExpanded = false;
let currentPage = 1;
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
function normalize(value) { return value.toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim(); }
function searchVariants(value) {
  const q = normalize(value);
  return [...new Set([q, normalize(convertLayout(q, enKeys, ruKeys)), normalize(convertLayout(q, ruKeys, enKeys))])].filter(Boolean);
}
function renderPagination(pageCount) {
  if (!pagination) return;
  pagination.replaceChildren();
  pagination.hidden = !catalogExpanded || pageCount <= 1;
  if (pagination.hidden) return;
  const addButton = (label, page, disabled = false, active = false, aria = '') => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'page-button' + (active ? ' active' : '');
    button.textContent = label; button.disabled = disabled;
    if (aria) button.setAttribute('aria-label', aria);
    if (active) button.setAttribute('aria-current', 'page');
    button.addEventListener('click', () => { if (button.disabled) return; const grid = document.querySelector('#addon-grid'); const heading = document.querySelector('#addons .section-heading'); if (!grid || !heading || grid.classList.contains('is-transitioning')) return; const oldCards = [...grid.querySelectorAll('.addon-card:not([hidden])')]; grid.classList.add('is-transitioning'); oldCards.forEach(card => card.classList.add('card-leaving')); pagination.querySelectorAll('button').forEach(item => item.disabled = true); heading.scrollIntoView({behavior:'smooth',block:'start'}); window.setTimeout(() => { currentPage = page; applyFilters(); grid.classList.remove('is-transitioning'); }, 180); });
    pagination.append(button);
  };
  addButton('‹', Math.max(1,currentPage-1), currentPage===1, false, 'Предыдущая страница');
  for(let page=1;page<=pageCount;page++) addButton(String(page),page,false,page===currentPage,'Страница '+page);
  addButton('›',Math.min(pageCount,currentPage+1),currentPage===pageCount,false,'Следующая страница');
}
function applyFilters() {
  const variants = searchVariants(search?.value || '');
  const matchingCards = cards.filter(card => {
    const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
    const haystack = normalize(card.dataset.search + ' ' + card.innerText);
    return matchesCategory && (!variants.length || variants.some(query => haystack.includes(query)));
  });
  const pageCount = Math.max(1,Math.ceil(matchingCards.length/PAGE_SIZE));
  currentPage = Math.min(currentPage,pageCount);
  const start = catalogExpanded ? (currentPage-1)*PAGE_SIZE : 0;
  const visible = new Set(matchingCards.slice(start,start+(catalogExpanded?PAGE_SIZE:INITIAL_VISIBLE)));
  cards.forEach(card => { card.hidden = !visible.has(card); });
  renderPagination(pageCount);
  if(catalogToggle){
    catalogToggle.hidden = matchingCards.length<=INITIAL_VISIBLE;
    catalogToggle.textContent = catalogExpanded ? 'Свернуть каталог' : 'Весь каталог';
    catalogToggle.setAttribute('aria-expanded',String(catalogExpanded));
  }
}
filters.forEach(button => button.addEventListener('click',()=>{
  activeFilter=button.dataset.filter; catalogExpanded=false; currentPage=1;
  filters.forEach(item=>item.classList.toggle('active',item===button)); applyFilters();
}));
search?.addEventListener('input',()=>{catalogExpanded=false;currentPage=1;applyFilters();});
catalogToggle?.addEventListener('click',()=>{
  catalogExpanded=!catalogExpanded;currentPage=1;applyFilters();
  if(catalogExpanded) document.querySelector('#addons .section-heading')?.scrollIntoView({behavior:'smooth',block:'start'});
});
function setupAddonCardArtwork() {
  cards.forEach(card => {
    const cover = card.dataset.cover || 'images/addons/demo-cover.jpg';
    const icon = card.dataset.icon || 'images/addons/demo-icon.jpg';
    const layer = document.createElement('div');
    layer.className = 'addon-card-artwork';
    const image = document.createElement('img');
    image.className = 'addon-card-cover';
    image.src = cover;
    image.alt = '';
    image.loading = 'lazy';
    image.onerror = () => image.classList.add('image-missing');
    layer.append(image);
    const body = card.querySelector('.card-body');
    const heading = body?.querySelector('h3');
    if (body && heading) {
      const identity = document.createElement('div');
      identity.className = 'addon-card-heading';
      const iconImage = document.createElement('img');
      iconImage.className = 'addon-card-icon';
      iconImage.src = icon;
      iconImage.alt = '';
      iconImage.loading = 'lazy';
      iconImage.onerror = () => iconImage.classList.add('image-missing');
      heading.parentNode.insertBefore(identity, heading);
      identity.append(iconImage, heading);
    }
    card.prepend(layer);
  });
}
setupAddonCardArtwork();
applyFilters();
const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuToggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');}));
