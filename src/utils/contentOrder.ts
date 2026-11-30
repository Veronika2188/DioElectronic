import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

// ─────────────────────────────────────────────────────────────────────
// Читает порядок карточек из src/contentOrder.md.
// Формат строк: markdown-ссылка на md-файл карточки, например
//   - [Иван Петров](content/team/ivan-petrov.md)
// Имя карточки (slug) берётся из имени файла в ссылке, поэтому опечатки
// в пути видны сразу: VS Code подчёркивает битые ссылки, а здесь они
// логируются предупреждением. Простые строки без ссылки тоже работают.
// ─────────────────────────────────────────────────────────────────────

const ORDER_FILE = 'src/contentOrder.md';

interface SectionConfig {
  /** Папка с md-файлами этой коллекции */
  base: string;
  /** true — карточки без порядка добавляются в КОНЕЦ; false — в НАЧАЛО */
  newAtEnd: boolean;
}

const SECTIONS: Record<string, SectionConfig> = {
  usecases: { base: 'src/content/usecases', newAtEnd: true },
  team: { base: 'src/content/team', newAtEnd: true },
  catalog: { base: 'src/content/catalog', newAtEnd: false },
  projects: { base: 'src/content/projects', newAtEnd: false },
  blog: { base: 'src/content/blog', newAtEnd: false },
  services: { base: 'src/content/services', newAtEnd: true },
  steps: { base: 'src/content/steps', newAtEnd: true },
  advantages: { base: 'src/content/advantages', newAtEnd: true },
};

let cache: Record<string, string[]> | null = null;
let cacheTime = 0;

/** Разбирает contentOrder.md на { раздел: [имена файлов] } */
function parseOrderFile(): Record<string, string[]> {
  const filePath = path.resolve(ORDER_FILE);

  // Кэш действителен, пока файл не менялся (правка без перезапуска сервера)
  if (cache && existsSync(filePath) && statSync(filePath).mtimeMs === cacheTime) {
    return cache;
  }

  const result: Record<string, string[]> = {};
  try {
    const raw = readFileSync(filePath, 'utf-8');
    let current: string | null = null;

    for (const line of raw.split(/\r?\n/)) {
      const heading = line.match(/^##\s+(\S+)/);
      if (heading) {
        current = heading[1].toLowerCase();
        result[current] = [];
        continue;
      }
      // Строка списка: markdown-ссылка [Текст](путь.md) или просто имя
      const item = line.match(/^\s*[-*]\s+(.+?)\s*$/)?.[1];
      if (!item || !current) continue;

      const link = item.match(/\[[^\]]*\]\(([^)]+)\)/);
      if (link) {
        // Путь в ссылке относительный от src/content (или от src: content/...)
        const rel = link[1].trim().replace(/^content[\/]/, '');
        if (!existsSync(path.join('src/content', rel))) {
          console.warn(`[contentOrder] раздел "${current}": ссылка "${link[1]}" не ведёт к файлу — строка пропущена`);
          continue;
        }
        result[current].push(path.basename(rel).replace(/\.mdx?$/i, ''));
      } else {
        result[current].push(item.replace(/\.mdx?$/i, ''));
      }
    }

    cache = result;
    cacheTime = existsSync(filePath) ? statSync(filePath).mtimeMs : 0;
  } catch {
    // Файл не найден — работаем по правилам по умолчанию
    cache = cache ?? {};
  }

  return cache;
}

/** Время изменения md-файла карточки (для «новые в начало/конец») */
function fileTime(base: string, id: string): number {
  for (const ext of ['.md', '.mdx']) {
    const p = path.join(base, id + ext);
    if (existsSync(p)) return statSync(p).mtimeMs;
  }
  return 0;
}

/**
 * Сортирует карточки по contentOrder.md:
 *  1. Перечисленные в списке — первыми, в порядке строк списка.
 *  2. Остальные — после (team/usecases) или перед (catalog/projects/blog)
 *     ними, внутри группы по свежести файла.
 *
 * unlistedCompare — как сортировать НЕперечисленные карточки между собой
 * (по умолчанию — по времени изменения файла).
 */
export function sortByOrder<T extends { id: string }>(
  entries: T[],
  collection: string,
  unlistedCompare?: (a: T, b: T) => number
): T[] {
  const cfg = SECTIONS[collection] ?? { base: `src/content/${collection}`, newAtEnd: true };
  const order = parseOrderFile()[collection] ?? [];

  return [...entries].sort((a, b) => {
    const ia = order.indexOf(a.id);
    const ib = order.indexOf(b.id);

    // Обе карточки в списке — порядок строк списка
    if (ia !== -1 && ib !== -1) return ia - ib;
    // Одна в списке — она идёт раньше, если новые добавляются в конец;
    // иначе неперечисленные (новые) поднимаются в начало
    if (ia !== -1) return cfg.newAtEnd ? -1 : 1;
    if (ib !== -1) return cfg.newAtEnd ? 1 : -1;

    // Обе вне списка
    if (unlistedCompare) return unlistedCompare(a, b);
    const ta = fileTime(cfg.base, a.id);
    const tb = fileTime(cfg.base, b.id);
    if (ta !== tb) return cfg.newAtEnd ? ta - tb : tb - ta;
    return a.id.localeCompare(b.id);
  });
}
