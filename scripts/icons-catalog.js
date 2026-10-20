// Генерирует HTML-каталог всех иконок Tabler.
// Запуск: node scripts/icons-catalog.js
// Результат: public/icons-catalog.html — открывается в браузере, без интернета.

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const iconsJson = JSON.parse(readFileSync(join(__dirname, '../node_modules/@iconify-json/tabler/icons.json'), 'utf-8'));

const icons = iconsJson.icons;
const prefix = iconsJson.prefix;
const total = Object.keys(icons).length;

// Собираем пары [имя, SVG-тело]
const entries = Object.entries(icons).map(([name, val]) => {
  const body = typeof val === 'string' ? val : val.body;
  return { name, body };
});

// Группируем по первой букве для навигации
const groups = {};
entries.forEach(e => {
  const first = e.name.charAt(0).toLowerCase();
  if (!groups[first]) groups[first] = [];
  groups[first].push(e);
});

// Генерируем HTML
const allEntries = entries.map(e => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:28px;height:28px">${e.body}</svg>`;
  const id = `${prefix}:${e.name}`;
  return `<div class="icon-card" data-name="${e.name}">
    <div class="icon-preview">${svg}</div>
    <div class="icon-name">${e.name}</div>
    <code class="icon-id">${id}</code>
    <button class="copy-btn" onclick="copyText('${id}')">Копировать</button>
  </div>`;
}).join('\n');

// Навигация по буквам
const nav = Object.keys(groups).sort().map(b =>
  `<a href="#${b}" class="nav-letter">${b.toUpperCase()}</a>`
).join('');

// Группы
const htmlGroups = Object.keys(groups).sort().map(b => {
  const cards = groups[b].sort().map(e => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:28px;height:28px">${e.body}</svg>`;
    const id = `${prefix}:${e.name}`;
    return `<div class="icon-card" data-name="${e.name}">
      <div class="icon-preview">${svg}</div>
      <div class="icon-name">${e.name}</div>
      <code class="icon-id">${id}</code>
      <button class="copy-btn" onclick="copyText('${id}')">Копировать</button>
    </div>`;
  }).join('\n');
  return `<h2 id="${b}" class="group-heading">${b.toUpperCase()} <span class="count">(${groups[b].length})</span></h2>\n<div class="grid">${cards}</div>`;
}).join('\n\n');

const html = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Каталог иконок Tabler — ${total} иконок</title>
<style>
  :root { --bg: #fafafa; --card: #fff; --text: #333; --border: #e2e2e2; --accent: #2563eb; --code: #555; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: var(--bg); color: var(--text); }
  .header { position: sticky; top: 0; z-index: 10; background: var(--card); border-bottom: 1px solid var(--border); padding: 12px 20px; }
  .header h1 { font-size: 18px; margin-bottom: 8px; }
  .search { width: 100%; padding: 8px 12px; font-size: 15px; border: 1px solid var(--border); border-radius: 6px; outline: none; }
  .search:focus { border-color: var(--accent); box-shadow: 0 0 0 2px rgba(37,99,235,.15); }
  .nav { display: flex; flex-wrap: wrap; gap: 4px; padding: 10px 20px; border-bottom: 1px solid var(--border); background: #f5f5f5; }
  .nav a { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; font-size: 13px; font-weight: 600; color: var(--text); text-decoration: none; border-radius: 4px; background: var(--card); border: 1px solid var(--border); }
  .nav a:hover { background: var(--accent); color: #fff; }
  .container { max-width: 1200px; margin: 0 auto; padding: 16px 20px 60px; }
  .group-heading { font-size: 16px; font-weight: 700; margin: 24px 0 12px; padding-bottom: 6px; border-bottom: 2px solid var(--accent); }
  .count { font-weight: 400; font-size: 13px; color: #888; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 10px; }
  .icon-card { background: var(--card); border: 1px solid var(--border); border-radius: 8px; padding: 12px; text-align: center; transition: box-shadow .15s; }
  .icon-card:hover { box-shadow: 0 2px 12px rgba(0,0,0,.08); }
  .icon-card.hidden { display: none; }
  .icon-preview { display: flex; align-items: center; justify-content: center; height: 48px; margin-bottom: 6px; }
  .icon-name { font-size: 12px; font-weight: 600; margin-bottom: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .icon-id { display: block; font-size: 11px; color: var(--code); background: #f0f0f0; padding: 3px 6px; border-radius: 3px; margin-bottom: 6px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .copy-btn { font-size: 12px; padding: 3px 10px; border: 1px solid var(--border); border-radius: 4px; background: var(--card); cursor: pointer; color: var(--text); transition: .15s; }
  .copy-btn:hover { background: var(--accent); color: #fff; border-color: var(--accent); }
  .stats { font-size: 13px; color: #888; margin-top: 4px; }
  .no-results { text-align: center; padding: 40px; color: #999; display: none; }
  .no-results.show { display: block; }
</style>
</head>
<body>
  <div class="header">
    <h1>Каталог иконок Tabler <span class="stats">(${total} иконок)</span></h1>
    <input type="text" class="search" id="search" placeholder="Поиск по имени, например barcode, printer, box..." autocomplete="off">
  </div>
  <div class="nav">${nav}</div>
  <div class="container">
    <div class="no-results" id="noResults">Ничего не найдено</div>
    ${htmlGroups}
  </div>
<script>
const search = document.getElementById('search');
const noResults = document.getElementById('noResults');
const cards = document.querySelectorAll('.icon-card');
const groups = document.querySelectorAll('.group-heading');

search.addEventListener('input', () => {
  const q = search.value.toLowerCase().trim();
  let visible = 0;
  cards.forEach(c => {
    const match = !q || c.dataset.name.includes(q);
    c.classList.toggle('hidden', !match);
    if (match) visible++;
  });
  groups.forEach(g => {
    const grid = g.nextElementSibling;
    g.style.display = grid.querySelector('.icon-card:not(.hidden)') ? '' : 'none';
  });
  noResults.classList.toggle('show', visible === 0);
});

function copyText(id) {
  navigator.clipboard.writeText(id).then(() => {
    const btn = event.target;
    btn.textContent = 'Скопировано!';
    setTimeout(() => btn.textContent = 'Копировать', 1500);
  });
}
</script>
</body>
</html>`;

writeFileSync(join(__dirname, '../public/icons-catalog.html'), html, 'utf-8');
console.log(`Готово: ${total} иконок → public/icons-catalog.html`);
console.log('Откройте в браузере: http://localhost:4321/icons-catalog.html');
