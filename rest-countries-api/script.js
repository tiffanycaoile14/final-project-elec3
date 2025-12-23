// ===============================
// REST Countries Explorer (Full)
// ===============================

const API_BASE = 'https://restcountries.com/v3.1';

// ✅ /all now expects a fields query; keep <= ~10 fields to avoid 400
const LIST_FIELDS = [
  'name',
  'cca2',
  'capital',
  'region',
  'subregion',
  'flags',
  'population',
  'area',
  'landlocked',
  'independent',
].join(',');

const DETAIL_FIELDS = ['name', 'cca2', 'languages', 'currencies', 'maps'].join(',');

const detailsCache = new Map(); // cca2 -> details object

const state = {
  all: [],
  search: '',
  region: 'all',
  independentOnly: false,
  landlockedOnly: false,
  comparison: [null, null],
};

const els = {
  searchInput: document.getElementById('searchInput'),
  searchBtn: document.getElementById('searchBtn'),
  regionSelect: document.getElementById('regionSelect'),
  independentToggle: document.getElementById('independentToggle'),
  landlockedToggle: document.getElementById('landlockedToggle'),
  results: document.getElementById('results'),
  status: document.getElementById('status'),
  statTotal: document.getElementById('statTotal'),
  statIndependent: document.getElementById('statIndependent'),
  statLandlocked: document.getElementById('statLandlocked'),
  cardTemplate: document.getElementById('cardTemplate'),
  compareBar: document.getElementById('compareBar'),
  compareName1: document.getElementById('compareName1'),
  compareName2: document.getElementById('compareName2'),
  compareFlag1: document.getElementById('compareFlag1'),
  compareFlag2: document.getElementById('compareFlag2'),
  comparisonModal: document.getElementById('comparisonModal'),
  compTableHeader1: document.getElementById('compTableHeader1'),
  compTableHeader2: document.getElementById('compTableHeader2'),
  compTableBody: document.getElementById('compTableBody'),
  themeToggle: document.getElementById('themeToggle'),
};

// ===============================
// DARK MODE FUNCTIONALITY
// ===============================

function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  applyTheme(savedTheme);
}

function applyTheme(theme) {
  if (theme === 'light') {
    document.body.classList.add('light-mode');
    if (els.themeToggle) els.themeToggle.textContent = '☀️';
    localStorage.setItem('theme', 'light');
  } else {
    document.body.classList.remove('light-mode');
    if (els.themeToggle) els.themeToggle.textContent = '🌙';
    localStorage.setItem('theme', 'dark');
  }
}

function toggleTheme() {
  const isLightMode = document.body.classList.contains('light-mode');
  applyTheme(isLightMode ? 'dark' : 'light');
}

// Initialize theme on page load
initTheme();
initCustomSelect();

init();

// ===============================
// CUSTOM SELECT FUNCTIONALITY
// ===============================

function initCustomSelect() {
  const selectWrapper = document.getElementById('regionSelectWrapper');
  const button = document.getElementById('regionSelectBtn');
  const menu = document.getElementById('regionSelectMenu');
  const options = document.querySelectorAll('.custom-select__option');
  const value = document.querySelector('.custom-select__value');

  button?.addEventListener('click', () => {
    const isOpen = menu?.hidden === false;
    menu?.setAttribute('hidden', isOpen ? '' : undefined);
    button?.setAttribute('aria-expanded', !isOpen);
  });

  options.forEach((option) => {
    option.addEventListener('click', () => {
      const selectedValue = option.getAttribute('data-value');
      value.textContent = option.textContent;

      options.forEach((opt) => opt.classList.remove('active'));
      option.classList.add('active');

      menu?.setAttribute('hidden', '');
      button?.setAttribute('aria-expanded', 'false');

      // Trigger change event on hidden select for compatibility
      if (els.regionSelect) {
        els.regionSelect.value = selectedValue;
        state.region = selectedValue;
        render();
      }
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!selectWrapper?.contains(e.target)) {
      menu?.setAttribute('hidden', '');
      button?.setAttribute('aria-expanded', 'false');
    }
  });

  // Set initial active state
  options.forEach((option) => {
    if (option.getAttribute('data-value') === 'all') {
      option.classList.add('active');
    }
  });
}

function init() {
  wireEvents();
  fetchCountries();
}

function wireEvents() {
  els.searchBtn?.addEventListener('click', handleSearch);

  els.searchInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
  });

  els.regionSelect?.addEventListener('change', () => {
    state.region = els.regionSelect.value;
    render();
  });

  els.independentToggle?.addEventListener('change', () => {
    state.independentOnly = els.independentToggle.checked;
    render();
  });

  els.landlockedToggle?.addEventListener('change', () => {
    state.landlockedOnly = els.landlockedToggle.checked;
    render();
  });

  // Theme toggle
  els.themeToggle?.addEventListener('click', toggleTheme);

  // Modal close
  if (els.comparisonModal) {
    const overlay = els.comparisonModal.querySelector('.modal__overlay');
    overlay?.addEventListener('click', closeComparison);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.comparisonModal.hidden) closeComparison();
    });
  }
}

function handleSearch() {
  state.search = els.searchInput?.value.trim() || '';
  render();
}

async function fetchCountries() {
  setStatus('Loading countries...', 'info');
  if (els.results) els.results.innerHTML = '';

  try {
    const url = `${API_BASE}/all?fields=${LIST_FIELDS}`;
    console.log('Fetching from:', url);

    const res = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    console.log('Response status:', res.status);

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`HTTP ${res.status}: ${text || res.statusText}`);
    }

    const data = await res.json();
    console.log('Data received, count:', Array.isArray(data) ? data.length : 'not array');

    state.all = Array.isArray(data) ? data : [];
    if (!state.all.length) {
      setStatus('No countries loaded. API may be unavailable.', 'error');
      return;
    }

    render();
  } catch (err) {
    console.error('Fetch error:', err);
    setStatus(`Error: ${err.message} - Check console for details.`, 'error');
    state.all = [];
  }
}

function render() {
  let list = [...state.all];

  if (state.search) {
    const term = state.search.toLowerCase();
    list = list.filter(
      (c) =>
        c.name?.common?.toLowerCase().includes(term) ||
        (c.capital && c.capital.some((cap) => cap.toLowerCase().includes(term)))
    );
  }

  if (state.region !== 'all') {
    list = list.filter((c) => c.region === state.region);
  }

  if (state.independentOnly) {
    list = list.filter((c) => c.independent === true);
  }

  if (state.landlockedOnly) {
    list = list.filter((c) => c.landlocked === true);
  }

  if (!list.length) {
    setStatus('No countries match these filters.', 'info');
    if (els.results) els.results.innerHTML = '';
    updateStats([]);
    return;
  }

  if (els.results) {
    els.results.innerHTML = '';
    const fragment = document.createDocumentFragment();
    list.forEach((c) => fragment.appendChild(buildCard(c)));
    els.results.appendChild(fragment);
  }

  setStatus(`Showing ${list.length} result${list.length !== 1 ? 's' : ''}`, 'info');
  updateStats(list);
}

function buildCard(country) {
  const tpl = els.cardTemplate.content.cloneNode(true);

  tpl.querySelector('.card__cca').textContent = country.cca2 || '??';
  tpl.querySelector('.card__title').textContent = country.name?.common || 'Unknown';
  tpl.querySelector('.card__auth').textContent = country.capital?.[0]
    ? `Capital: ${country.capital[0]}`
    : 'Capital: —';
  tpl.querySelector('.card__desc').textContent = `${country.region || '—'} • ${country.subregion || '—'}`;

  const flagImg = tpl.querySelector('.flag');
  flagImg.src = country.flags?.png || country.flags?.svg || '';
  flagImg.alt = `${country.name?.common || 'Country'} flag`;

  const pillStatus = tpl.querySelector('.pill--status');
  pillStatus.textContent = country.independent ? 'Independent' : 'Dependent';
  pillStatus.style.background = country.independent
    ? 'rgba(110, 231, 183, 0.15)'
    : 'rgba(250, 204, 21, 0.18)';
  pillStatus.style.color = country.independent ? 'var(--green)' : 'var(--yellow)';

  const pillEnv = tpl.querySelector('.pill--env');
  pillEnv.textContent = country.landlocked ? 'Landlocked' : 'Coastal/Island';

  const compareBtn = tpl.querySelector('.compare-btn');
  compareBtn.addEventListener('click', () => addToComparison(country));

  const mapLink = tpl.querySelector('a');
  mapLink.href =
    country.maps?.googleMaps ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(country.name?.common || '')}`;

  const detailsBtn = tpl.querySelector('.details-btn');
  const detailsEl = tpl.querySelector('.details');

  detailsBtn.addEventListener('click', () => {
    toggleDetails(country, detailsEl, detailsBtn);
  });

  return tpl;
}

async function fetchCountryDetails(cca2) {
  if (!cca2) return null;
  if (detailsCache.has(cca2)) return detailsCache.get(cca2);

  const url = `${API_BASE}/alpha/${encodeURIComponent(cca2)}?fields=${DETAIL_FIELDS}`;
  console.log('Fetching details from:', url);

  try {
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) return null;

    const data = await res.json();
    const details = Array.isArray(data) ? data[0] : data;

    detailsCache.set(cca2, details);
    return details;
  } catch {
    return null;
  }
}

async function toggleDetails(country, container, btn) {
  const opening = container.hidden === true;

  if (opening && container.dataset.loaded !== '1') {
    container.dataset.loaded = '1';
    btn.textContent = 'Loading...';

    const listEl = container.querySelector('.details__list');
    listEl.innerHTML = '';

    const extra = await fetchCountryDetails(country.cca2);
    const merged = { ...country, ...(extra || {}) };

    const facts = buildFacts(merged);
    facts.forEach((fact) => {
      const div = document.createElement('div');
      div.className = 'details__item';
      div.textContent = fact;
      listEl.appendChild(div);
    });
  }

  container.hidden = !container.hidden;
  btn.textContent = container.hidden ? 'Details' : 'Hide details';
}

function buildFacts(country) {
  const facts = [];

  if (country.population) facts.push(`Population: ${country.population.toLocaleString()}`);
  if (country.area) facts.push(`Area: ${country.area.toLocaleString()} km²`);

  if (country.languages && typeof country.languages === 'object') {
    facts.push(`Languages: ${Object.values(country.languages).join(', ')}`);
  }

  if (country.currencies && typeof country.currencies === 'object') {
    const curr = Object.values(country.currencies)
      .map((c) => `${c.name}${c.symbol ? ` (${c.symbol})` : ''}`)
      .join(', ');
    facts.push(`Currencies: ${curr}`);
  }

  facts.push(`Landlocked: ${country.landlocked ? 'Yes' : 'No'}`);
  facts.push(`Independent: ${country.independent ? 'Yes' : 'No'}`);

  return facts;
}

function setStatus(message, type = 'info') {
  if (!els.status) return;

  els.status.textContent = message;
  els.status.className = `status status--${type}`;

  const retryContainer = document.getElementById('retryContainer');
  if (retryContainer) retryContainer.hidden = type !== 'error';
}

function updateStats(list) {
  if (!els.statTotal || !els.statIndependent || !els.statLandlocked) return;

  const total = list.length;
  const independent = list.filter((c) => c.independent).length;
  const landlocked = list.filter((c) => c.landlocked).length;

  els.statTotal.textContent = total || '--';
  els.statIndependent.textContent = independent || '--';
  els.statLandlocked.textContent = landlocked || '--';
}

function addToComparison(country) {
  if (state.comparison[0] && state.comparison[1]) {
    state.comparison[0] = country;
    state.comparison[1] = null;
  } else if (state.comparison[0] && state.comparison[0].cca2 !== country.cca2) {
    state.comparison[1] = country;
  } else if (!state.comparison[0]) {
    state.comparison[0] = country;
  } else {
    state.comparison[0] = null;
    state.comparison[1] = null;
    if (els.compareBar) els.compareBar.hidden = true;
    return;
  }

  updateCompareBar();
}

function removeComparison(index) {
  state.comparison[index - 1] = null;

  if (!state.comparison[0] && !state.comparison[1]) {
    if (els.compareBar) els.compareBar.hidden = true;
  } else {
    updateCompareBar();
  }
}

// expose for onclick in HTML
window.removeComparison = removeComparison;
window.showComparison = showComparison;
window.closeComparison = closeComparison;

function updateCompareBar() {
  const [c1, c2] = state.comparison;

  if (!c1 && !c2) {
    if (els.compareBar) els.compareBar.hidden = true;
    return;
  }

  if (els.compareBar) els.compareBar.hidden = false;

  if (c1) {
    els.compareName1.textContent = c1.name.common;
    els.compareFlag1.src = c1.flags?.png || '';
    els.compareFlag1.alt = `${c1.name.common} flag`;
  } else {
    els.compareName1.textContent = '';
    els.compareFlag1.src = '';
    els.compareFlag1.alt = '';
  }

  if (c2) {
    els.compareName2.textContent = c2.name.common;
    els.compareFlag2.src = c2.flags?.png || '';
    els.compareFlag2.alt = `${c2.name.common} flag`;
  } else {
    els.compareName2.textContent = '';
    els.compareFlag2.src = '';
    els.compareFlag2.alt = '';
  }
}

function showComparison() {
  const [c1, c2] = state.comparison;

  if (!c1 || !c2) {
    alert('Please select 2 countries to compare.');
    return;
  }

  const rows = [
    ['Flag',
      `<img src="${c1.flags?.png || ''}" style="width:50px;height:32px;border-radius:6px;object-fit:cover;">`,
      `<img src="${c2.flags?.png || ''}" style="width:50px;height:32px;border-radius:6px;object-fit:cover;">`
    ],
    ['Capital', c1.capital?.[0] || '—', c2.capital?.[0] || '—'],
    ['Region', c1.region || '—', c2.region || '—'],
    ['Subregion', c1.subregion || '—', c2.subregion || '—'],
    ['Population', c1.population ? c1.population.toLocaleString() : '—', c2.population ? c2.population.toLocaleString() : '—'],
    ['Area (km²)', c1.area ? c1.area.toLocaleString() : '—', c2.area ? c2.area.toLocaleString() : '—'],
    ['Languages',
      c1.languages ? Object.values(c1.languages).join(', ') : '—',
      c2.languages ? Object.values(c2.languages).join(', ') : '—'
    ],
    ['Currencies',
      c1.currencies ? Object.values(c1.currencies).map((c) => `${c.name}${c.symbol ? ` (${c.symbol})` : ''}`).join(', ') : '—',
      c2.currencies ? Object.values(c2.currencies).map((c) => `${c.name}${c.symbol ? ` (${c.symbol})` : ''}`).join(', ') : '—'
    ],
    ['Independent', c1.independent ? 'Yes' : 'No', c2.independent ? 'Yes' : 'No'],
    ['Landlocked', c1.landlocked ? 'Yes' : 'No', c2.landlocked ? 'Yes' : 'No'],
  ];

  els.compTableHeader1.textContent = c1.name.common;
  els.compTableHeader2.textContent = c2.name.common;

  els.compTableBody.innerHTML = rows
    .map(
      (row) => `
      <tr>
        <td>${row[0]}</td>
        <td>${row[1]}</td>
        <td>${row[2]}</td>
      </tr>
    `
    )
    .join('');

  els.comparisonModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeComparison() {
  if (!els.comparisonModal) return;
  els.comparisonModal.hidden = true;
  document.body.style.overflow = 'auto';
}
