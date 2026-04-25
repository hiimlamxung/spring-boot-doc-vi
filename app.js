// Spring Boot VN Docs - Render shell (header/sidebar/page-nav/footer) từ NAV_CONFIG.

// Áp dụng theme sớm để tránh flash khi tải trang
if (localStorage.getItem('theme') === 'dark') {
  document.documentElement.dataset.theme = 'dark';
}

function escapeHtml(s) {
  return String(s).replaceAll(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}

function buildRelativePath(currentPath) {
  const fromParts = currentPath.split('/');
  fromParts.pop();
  return function rel(targetPath) {
    const toParts = targetPath.split('/');
    let i = 0;
    while (i < fromParts.length && i < toParts.length - 1 && fromParts[i] === toParts[i]) i++;
    const up = '../'.repeat(fromParts.length - i);
    const down = toParts.slice(i).join('/');
    return up + down || './';
  };
}

function flattenPages(NAV, currentPath) {
  const flat = [];
  let currentGroupPath = [];
  let currentPage = null;

  const processPage = (p, groupPath) => {
    if (p.subheading && Array.isArray(p.children)) {
      p.children.forEach(c => {
        flat.push({ ...c });
        if (c.path === currentPath) {
          currentGroupPath = groupPath.slice();
          currentPage = c;
        }
      });
      return;
    }
    flat.push({ ...p });
    if (p.path === currentPath) {
      currentGroupPath = groupPath.slice();
      currentPage = p;
    }
  };

  const walk = (groups, path) => {
    groups.forEach((g, i) => {
      const newPath = path.concat(i);
      if (g.path) processPage(g, newPath);
      else if (g.groups) walk(g.groups, newPath);
      else if (g.pages) g.pages.forEach(p => processPage(p, newPath));
    });
  };

  walk(NAV.groups, []);
  return { flat, currentGroupPath, currentPage };
}

function renderHeader(NAV, currentPage, rel) {
  const el = document.getElementById('site-header');
  if (!el) return;
  const originLink = currentPage ? NAV.originBaseUrl + currentPage.originPath : NAV.originBaseUrl;
  el.innerHTML = `
    <a class="brand" href="${rel('overview.html')}">
      <span class="logo">${escapeHtml(NAV.brand.logo)}</span>
      <span>${escapeHtml(NAV.brand.text)}</span>
    </a>
    <span class="version-badge">${escapeHtml(NAV.versionLabel)}</span>
    <nav aria-label="Liên kết tiêu đề">
      <a href="${originLink}" target="_blank" rel="noopener">Bản gốc (EN)</a>
      <a href="https://spring.io" target="_blank" rel="noopener">spring.io</a>
      <button class="theme-toggle" title="Đổi giao diện sáng/tối" aria-label="Đổi theme">◐</button>
    </nav>
  `;
}

function renderSidebarPageItem(p, currentPath, rel, extraClass = '') {
  const isActive = p.path === currentPath;
  const cls = [extraClass, isActive ? 'active' : ''].filter(Boolean).join(' ');
  const clsAttr = cls ? ` class="${cls}"` : '';
  return `<li><a href="${rel(p.path)}"${clsAttr}>${escapeHtml(p.title)}</a></li>`;
}

function renderSidebarLeafGroup(group, isCurrentLeaf, currentPath, rel) {
  const open = isCurrentLeaf ? ' open' : '';
  const items = group.pages.map(p => {
    if (p.subheading && Array.isArray(p.children)) {
      const childItems = p.children
        .map(c => renderSidebarPageItem(c, currentPath, rel, 'nav-subitem'))
        .join('');
      return `<li class="nav-subheading">${escapeHtml(p.subheading)}</li>${childItems}`;
    }
    return renderSidebarPageItem(p, currentPath, rel);
  }).join('');
  return `<details${open}><summary>${escapeHtml(group.title)}</summary><ul>${items}</ul></details>`;
}

function renderSidebarGroups(groups, currentPath, currentGroupPath, rel, depth = 0) {
  return groups.map((g, i) => {
    const isOnPath = currentGroupPath[depth] === i;
    if (g.path) {
      return `<ul class="nav-direct">${renderSidebarPageItem(g, currentPath, rel)}</ul>`;
    }
    if (g.groups) {
      const open = isOnPath ? ' open' : '';
      const inner = renderSidebarGroups(g.groups, currentPath, currentGroupPath, rel, depth + 1);
      return `<details${open} class="nav-parent"><summary>${escapeHtml(g.title)}</summary><div class="nav-nested">${inner}</div></details>`;
    }
    const isCurrentLeaf = isOnPath && currentGroupPath.length === depth + 1;
    return renderSidebarLeafGroup(g, isCurrentLeaf, currentPath, rel);
  }).join('');
}

function renderSidebar(NAV, currentPath, currentGroupPath, rel) {
  const el = document.getElementById('sidebar');
  if (!el) return;
  const groupsHtml = renderSidebarGroups(NAV.groups, currentPath, currentGroupPath, rel);
  const externalItems = NAV.externalLinks
    .map(l => `<li><a href="${NAV.originBaseUrl}${l.url}" target="_blank" rel="noopener">${escapeHtml(l.title)}</a></li>`)
    .join('');
  el.innerHTML = groupsHtml +
    `<details><summary>Liên kết bản gốc (EN)</summary><ul>${externalItems}</ul></details>`;
}

function renderPageNav(flatPages, currentPath, rel) {
  const el = document.getElementById('page-nav');
  if (!el) return;
  const idx = flatPages.findIndex(p => p.path === currentPath);
  if (idx < 0) return;
  const prev = idx > 0 ? flatPages[idx - 1] : null;
  const next = idx < flatPages.length - 1 ? flatPages[idx + 1] : null;
  const prevHtml = prev
    ? `<a class="prev" href="${rel(prev.path)}"><span class="label">← Trang trước</span><strong>${escapeHtml(prev.title)}</strong></a>`
    : '<span></span>';
  const nextHtml = next
    ? `<a class="next" href="${rel(next.path)}"><span class="label">Trang tiếp →</span><strong>${escapeHtml(next.title)}</strong></a>`
    : '<span></span>';
  el.innerHTML = prevHtml + nextHtml;
}

function renderFooter(NAV) {
  const el = document.getElementById('site-footer');
  if (!el || !NAV.footer) return;
  const notes = NAV.footer.notes.map(n => `<p>${n}</p>`).join('');
  const links = NAV.footer.links
    .map(l => `<a href="${l.url}" target="_blank" rel="noopener">${escapeHtml(l.title)}</a>`)
    .join('');
  el.innerHTML = notes + `<p>${links}</p>`;
}

function attachThemeToggle() {
  const btn = document.querySelector('.theme-toggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    if (document.documentElement.dataset.theme === 'dark') {
      delete document.documentElement.dataset.theme;
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.dataset.theme = 'dark';
      localStorage.setItem('theme', 'dark');
    }
  });
}

function attachCodeTab(tabs, contents, tab, index) {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    if (contents[index]) contents[index].classList.add('active');
  });
}

function attachCodeTabs() {
  document.querySelectorAll('.code-block-wrapper').forEach(wrapper => {
    const tabs = wrapper.querySelectorAll('.code-tab');
    const contents = wrapper.querySelectorAll('.code-tab-content');
    tabs.forEach((tab, i) => attachCodeTab(tabs, contents, tab, i));
  });
}

function init() {
  const NAV = globalThis.NAV_CONFIG;
  if (!NAV) {
    console.error('[app.js] Thiếu nav.js — phải load nav.js trước app.js.');
    return;
  }
  const currentPath = (document.body.dataset.page || '').replaceAll('\\', '/');
  if (!currentPath) {
    console.warn('[app.js] body chưa có data-page="<đường dẫn>", bỏ qua render.');
    return;
  }
  const { flat, currentGroupPath, currentPage } = flattenPages(NAV, currentPath);
  const rel = buildRelativePath(currentPath);

  renderHeader(NAV, currentPage, rel);
  renderSidebar(NAV, currentPath, currentGroupPath, rel);
  renderPageNav(flat, currentPath, rel);
  renderFooter(NAV);
  attachThemeToggle();
  attachCodeTabs();
}

document.addEventListener('DOMContentLoaded', init);
