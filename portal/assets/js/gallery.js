(function () {
  const root = document.getElementById('catalog-gallery');
  if (!root) return;

  const dataUrl = root.getAttribute('data-catalog-url') || '../data/catalog.json';
  const searchInput = document.getElementById('catalog-search');
  const countEl = document.getElementById('catalog-count');
  const tabs = Array.from(document.querySelectorAll('.catalog-tab'));

  let activeKind = 'all';
  let allItems = [];

  function makeEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function formatPlatforms(list) {
    if (!Array.isArray(list) || list.length === 0) return 'Any';
    return list
      .map((p) => {
        if (p === 'win32') return 'Win';
        if (p === 'darwin') return 'macOS';
        if (p === 'linux') return 'Linux';
        return p;
      })
      .join(' · ');
  }

  function renderCard(item) {
    const card = makeEl('article', 'repo-card');
    card.style.display = 'flex';
    card.style.flexDirection = 'column';

    const top = makeEl('div', 'repo-card-top');
    const titleWrap = makeEl('div', '');
    titleWrap.appendChild(makeEl('h3', '', item.name));
    titleWrap.appendChild(makeEl('p', '', item.id));
    top.appendChild(titleWrap);
    card.appendChild(top);

    card.appendChild(makeEl('p', '', item.summary));

    const badges = makeEl('div', 'catalog-badges');
    badges.appendChild(makeEl('span', 'catalog-badge is-category', item.category));
    (item.topics || []).slice(0, 3).forEach((topic) => {
      badges.appendChild(makeEl('span', 'catalog-badge', topic));
    });
    card.appendChild(badges);

    const cli = makeEl('code', 'catalog-cli', item.cli);
    card.appendChild(cli);

    const meta = makeEl('div', 'catalog-card-meta');
    [
      ['TYPE', item.kind.toUpperCase()],
      ['PLATFORMS', formatPlatforms(item.platforms)],
      ['STATUS', (item.status || 'stable').toUpperCase()],
    ].forEach(([label, value]) => {
      const cell = makeEl('div', 'catalog-meta-cell');
      cell.appendChild(makeEl('span', 'catalog-meta-label', label));
      cell.appendChild(makeEl('span', 'catalog-meta-value', value));
      meta.appendChild(cell);
    });
    card.appendChild(meta);

    const actions = makeEl('div', 'catalog-card-actions');
    const sourceLink = makeEl('a', 'btn btn-ghost', 'View Source');
    sourceLink.href = item.sourceUrl;
    sourceLink.target = '_blank';
    sourceLink.rel = 'noopener noreferrer';
    actions.appendChild(sourceLink);
    card.appendChild(actions);

    return card;
  }

  function render() {
    const q = (searchInput && searchInput.value ? searchInput.value : '').trim().toLowerCase();
    const filtered = allItems.filter((item) => {
      if (activeKind !== 'all' && item.kind !== activeKind) return false;
      if (!q) return true;
      const hay = [item.id, item.name, item.summary, item.category, ...(item.topics || [])]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    root.innerHTML = '';
    if (countEl) countEl.textContent = `${filtered.length} of ${allItems.length}`;
    if (filtered.length === 0) {
      root.appendChild(makeEl('p', 'catalog-empty', 'No catalog entries match your filter.'));
      return;
    }
    filtered.forEach((item) => root.appendChild(renderCard(item)));
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeKind = tab.getAttribute('data-kind') || 'all';
      tabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', render);
  }

  fetch(dataUrl)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((payload) => {
      allItems = Array.isArray(payload.items) ? payload.items : [];
      render();
    })
    .catch((err) => {
      root.innerHTML = '';
      root.appendChild(makeEl('p', 'catalog-empty', `Failed to load catalog data (${err.message}).`));
    });
})();
