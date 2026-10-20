// Скрипт отбирает иконки Tabler, релевантные для сайта DioElectronic.
// Запуск: node scripts/icons-filter.js
// Результат: public/icons-filter.html — каталог по категориям

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const iconsJson = JSON.parse(readFileSync(join(__dirname, '../node_modules/@iconify-json/tabler/icons.json'), 'utf-8'));

const prefix = iconsJson.prefix;
const allIcons = iconsJson.icons;

// Категории с ключевыми словами для поиска
const categories = {
  '📦 Оборудование': [
    'printer', 'camera', 'eye', 'machine', 'tool', 'filter', 'gear', 'cog',
    'scanner', 'scan', 'barcode', 'qr', 'chip', 'cpu', 'sensor', 'device',
    'switch', 'button', 'plug', 'usb', 'cable', 'antenna', 'radar', 'signal',
    'power', 'battery', 'lightning', 'zap', 'flash', 'bulb', 'light', 'lamp',
    'fan', 'water', 'fire', 'drop', 'cloud', 'snow', 'wind', 'sun', 'moon',
  ],
  '🏭 Производство': [
    'factory', 'building', 'industrial', 'assembly', 'production', 'manufacture',
    'wrench', 'hammer', 'screwdriver', 'drill', 'saw', 'knife', 'pliers',
    'lock', 'key', 'unlock', 'security', 'safe', 'vault', 'shield', 'check',
    'verified', 'certified', 'quality', 'grade', 'star', 'award', 'trophy',
    'medal', 'ribbon', 'badge', 'certificate', 'stamp', 'seal', 'tag', 'label',
  ],
  '🚚 Логистика и упаковка': [
    'package', 'box', 'stack', 'gift', 'present', 'pallet', 'cart', 'shopping-cart',
    'truck', 'shipping', 'delivery', 'warehouse', 'store', 'shop', 'market',
    'plane', 'ship', 'train', 'bicycle', 'motorcycle', 'car', 'bus', 'taxi',
    'map', 'location', 'marker', 'pin', 'compass', 'globe', 'world', 'earth',
    'navigation', 'route', 'direction', 'arrow', 'chevron', 'swap', 'transfer',
    'upload', 'download', 'cloud-upload', 'cloud-download', 'folder', 'archive',
  ],
  '💻 Программное обеспечение': [
    'database', 'server', 'cloud', 'code', 'terminal', 'console', 'command',
    'settings', 'cog', 'gear', 'sliders', 'toggles', 'toggle', 'switch',
    'slider', 'range', 'slider', 'dial', 'knob', 'menu', 'hamburger', 'bars',
    'grid', 'list', 'table', 'columns', 'rows', 'layout', 'sidebar', 'panel',
    'window', 'browser', 'tab', 'bookmarks', 'bookmark', 'archive', 'folder',
    'file', 'document', 'pdf', 'text', 'type', 'font', 'code', 'html', 'css',
    'api', 'link', 'chain', 'share', 'network', 'connection', 'wifi', 'signal',
    'bug', 'terminal', 'command', 'script', 'file-code', 'file-text', 'file-plus',
  ],
  '📊 Отчёты и аналитика': [
    'chart', 'graph', 'bar', 'line', 'pie', 'area', 'donut', 'trend', 'up',
    'down', 'stats', 'report', 'data', 'table', 'calendar', 'clock', 'time',
    'hourglass', 'timer', 'stopwatch', 'play', 'pause', 'stop', 'rewind',
    'forward', 'skip', 'repeat', 'shuffle', 'sort', 'filter', 'search', 'find',
    'zoom', 'magnifier', 'list', 'ul', 'ol', 'bullet', 'number', 'alphabet',
    'tag', 'tags', 'category', 'categories', 'label', 'labels', 'note', 'notes',
    'notebook', 'book', 'books', 'library', 'article', 'newspaper', 'magazine',
  ],
  '👥 Люди и команда': [
    'user', 'users', 'team', 'people', 'person', 'man', 'woman', 'child', 'baby',
    'face', 'smile', 'frown', 'sad', 'happy', 'angry', 'surprised', 'neutral',
    'avatar', 'portrait', 'photo', 'camera', 'selfie', 'group', 'circle',
    'heart', 'like', 'thumb', 'hand', 'wave', 'check', 'done', 'tick', 'yes',
    'star', 'favorite', 'liked', 'comment', 'chat', 'message', 'mail', 'envelope',
    'phone', 'call', 'notification', 'bell', 'alert', 'warning', 'error', 'info',
  ],
  '📝 Документы и тексты': [
    'file', 'document', 'text', 'type', 'font', 'paragraph', 'align', 'left',
    'center', 'right', 'justify', 'bold', 'italic', 'underline', 'strikethrough',
    'quote', 'quotes', 'citation', 'comment', 'comments', 'chat', 'message',
    'mail', 'envelope', 'paper', 'sheet', 'page', 'book', 'notebook', 'journal',
    'diary', 'ledger', 'invoice', 'bill', 'receipt', 'check', 'receipt', 'ticket',
    'form', 'input', 'checkbox', 'radio', 'select', 'dropdown', 'switch', 'toggle',
    'button', 'link', 'chain', 'hashtag', 'at', 'mention', 'tag', 'label',
  ],
  '🔒 Безопасность': [
    'shield', 'lock', 'unlock', 'key', 'password', 'security', 'safe', 'vault',
    'verified', 'check', 'verified', 'certificate', 'medal', 'award', 'star',
    'eye', 'eye-off', 'scan', 'barcode', 'qr', 'camera', 'video', 'rec',
    'record', 'microphone', 'mic', 'sound', 'volume', 'mute', 'noise',
    'fingerprint', 'face', 'biometric', 'auth', 'login', 'logout', 'sign',
    'access', 'permission', 'role', 'admin', 'user', 'users', 'team',
  ],
  '🌐 Общие и навигация': [
    'home', 'house', 'building', 'city', 'map', 'location', 'marker', 'pin',
    'search', 'magnifier', 'find', 'filter', 'sort', 'list', 'grid', 'menu',
    'arrow', 'chevron', 'forward', 'back', 'left', 'right', 'up', 'down',
    'swap', 'refresh', 'reload', 'restart', 'undo', 'redo', 'copy', 'paste',
    'cut', 'duplicate', 'clone', 'new', 'plus', 'minus', 'add', 'remove',
    'edit', 'pencil', 'pen', 'write', 'draw', 'paint', 'brush', 'marker',
    'link', 'chain', 'share', 'export', 'import', 'upload', 'download',
    'star', 'heart', 'like', 'favorite', 'bookmark', 'flag', 'pin',
    'bell', 'notification', 'alert', 'warning', 'error', 'info', 'help',
    'question', 'close', 'cross', 'x', 'check', 'tick', 'done', 'yes',
  ],
};

// Собираем все релевантные иконки
const matched = new Map(); // name -> { category, icon }
const usedNames = new Set();

Object.entries(categories).forEach(([category, keywords]) => {
  const lowerKeywords = keywords.map(k => k.toLowerCase());
  
  Object.keys(allIcons).forEach(iconName => {
    if (usedNames.has(iconName)) return;
    
    const lowerName = iconName.toLowerCase();
    const match = lowerKeywords.some(kw => lowerName.includes(kw));
    
    if (match) {
      if (!matched.has(category)) matched.set(category, []);
      matched.get(category).push({ name: iconName, category });
      usedNames.add(iconName);
    }
  });
});

// Сортируем каждую категорию
matched.forEach(list => {
  list.sort((a, b) => a.name.localeCompare(b.name));
});

// Группируем по первой букве
function groupByFirstLetter(list) {
  const groups = {};
  list.forEach(item => {
    const first = item.name.charAt(0).toUpperCase();
    if (!groups[first]) groups[first] = [];
    groups[first].push(item);
  });
  return groups;
}

// Генерируем HTML
function generateIconCard(item) {
  const id = `${prefix}:${item.name}`;
  const iconData = allIcons[item.name];
  const body = typeof iconData === 'string' ? iconData : iconData.body;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:24px;height:24px">${body}</svg>`;
  
  return `<div class="icon-card">
    <div class="icon-preview">${svg}</div>
    <code class="icon-id" onclick="copyText('${id}')" title="Нажми, чтобы скопировать">${id}</code>
    <button class="copy-btn" onclick="copyText('${id}')">Копировать</button>
  </div>`;
}

function generateCategoryHTML(category, items) {
  const grouped = groupByFirstLetter(items);
  const nav = Object.keys(grouped).sort().map(b =>
    `<a href="#${b}" class="nav-letter">${b}</a>`
  ).join('');
  
  const groupsHtml = Object.keys(grouped).sort().map(b => {
    const cards = grouped[b].map(generateIconCard).join('\n');
    return `<h2 id="${b}" class="group-heading">${b} <span class="count">(${grouped[b].length})</span></h2>
    <div class="grid">${cards}</div>`;
  }).join('\n\n');
  
  const navLinks = Object.keys(grouped).sort().map(b =>
    `<a href="#${b}" class="nav-link">${b}</a>`
  ).join('');
  
  return `<div class="category">
    <h1 class="category-title">${category}</h1>
    <div class="category-nav">${navLinks}</div>
    ${groupsHtml}
  </div>`;
}

const totalIcons = Array.from(matched.values()).reduce((sum, list) => sum + list.length, 0);

const categoriesHtml = Array.from(matched.entries())
  .map(([cat, items]) => generateCategoryHTML(cat, items))
  .join('\n\n');

const html = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Иконки Tabler — DioElectronic (${totalIcons} иконок)</title>
<style>
  :root { --bg: #fafafa; --card: #fff; --text: #333; --border: #e2e2e2; --accent: #2563eb; --code: #555; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: var(--bg); color: var(--text); }
  .header { position: sticky; top: 0; z-index: 10; background: var(--card); border-bottom: 1px solid var(--border); padding: 12px 20px; }
  .header h1 { font-size: 18px; margin-bottom: 4px; }
  .header p { font-size: 13px; color: #888; }
  .search { width: 100%; padding: 8px 12px; font-size: 15px; border: 1px solid var(--border); border-radius: 6px; outline: none; margin-top: 8px; }
  .search:focus { border-color: var(--accent); box-shadow: 0 0 0 2px rgba(37,99,235,.15); }
  .container { max-width: 1200px; margin: 0 auto; padding: 16px 20px 60px; }
  .category { margin-bottom: 40px; }
  .category-title { font-size: 22px; font-weight: 700; margin: 24px 0 12px; padding-bottom: 8px; border-bottom: 2px solid var(--accent); }
  .category-nav { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 16px; }
  .category-nav a { font-size: 12px; padding: 4px 8px; background: var(--card); border: 1px solid var(--border); border-radius: 4px; color: var(--text); text-decoration: none; }
  .category-nav a:hover { background: var(--accent); color: #fff; }
  .group-heading { font-size: 16px; font-weight: 700; margin: 24px 0 12px; padding-bottom: 6px; border-bottom: 1px solid var(--border); }
  .count { font-weight: 400; font-size: 13px; color: #888; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 8px; }
  .icon-card { background: var(--card); border: 1px solid var(--border); border-radius: 8px; padding: 10px; text-align: center; transition: box-shadow .15s; }
  .icon-card:hover { box-shadow: 0 2px 12px rgba(0,0,0,.08); }
  .icon-preview { display: flex; align-items: center; justify-content: center; height: 40px; margin-bottom: 6px; }
  .icon-id { display: block; font-size: 11px; color: var(--code); background: #f0f0f0; padding: 3px 6px; border-radius: 3px; margin-bottom: 6px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer; }
  .icon-id:hover { background: var(--accent); color: #fff; }
  .copy-btn { font-size: 11px; padding: 3px 10px; border: 1px solid var(--border); border-radius: 4px; background: var(--card); cursor: pointer; color: var(--text); transition: .15s; }
  .copy-btn:hover { background: var(--accent); color: #fff; border-color: var(--accent); }
  .no-results { text-align: center; padding: 40px; color: #999; display: none; }
  .no-results.show { display: block; }
</style>
</head>
<body>
  <div class="header">
    <h1>Иконки Tabler — DioElectronic</h1>
    <p>Отбор по тематике: оборудование, производство, логистика, ПО, отчёты, безопасность</p>
    <p>Всего: <strong>${totalIcons}</strong> иконок (из ${Object.keys(allIcons).length} доступных)</p>
    <input type="text" class="search" id="search" placeholder="Поиск по имени..." autocomplete="off">
  </div>
  <div class="container">
    <div class="no-results" id="noResults">Ничего не найдено</div>
    ${categoriesHtml}
  </div>
<script>
const search = document.getElementById('search');
const noResults = document.getElementById('noResults');
const cards = document.querySelectorAll('.icon-card');
const categories = document.querySelectorAll('.category');

search.addEventListener('input', () => {
  const q = search.value.toLowerCase().trim();
  let visible = 0;
  
  cards.forEach(c => {
    const match = !q || c.querySelector('.icon-id').textContent.includes(q);
    c.style.display = match ? '' : 'none';
    if (match) visible++;
  });
  
  categories.forEach(cat => {
    const cards = cat.querySelectorAll('.icon-card');
    const hasVisible = Array.from(cards).some(c => c.style.display !== 'none');
    cat.style.display = hasVisible ? '' : 'none';
  });
  
  noResults.classList.toggle('show', visible === 0);
});

function copyText(id) {
  navigator.clipboard.writeText(id).then(() => {
    const btn = event.target;
    const orig = btn.textContent;
    btn.textContent = '✓ Скопировано';
    btn.style.background = '#22c55e';
    btn.style.color = '#fff';
    btn.style.borderColor = '#22c55e';
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.background = '';
      btn.style.color = '';
      btn.style.borderColor = '';
    }, 1500);
  });
}
</script>
</body>
</html>`;

writeFileSync(join(__dirname, '../public/icons-filter.html'), html, 'utf-8');
console.log(`\n✅ Отобрано ${totalIcons} иконок из ${Object.keys(allIcons).length}`);
console.log('📂 Открыть: http://localhost:4321/icons-filter.html');
console.log('\n📊 По категориям:');
matched.forEach((items, cat) => {
  console.log(`  ${cat}: ${items.length}`);
});
