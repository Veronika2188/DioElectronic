import { getCollection } from 'astro:content';

/** Все оборудование, на которое ссылается юзкейс (id = slug файла в catalog) */
export async function getUsecaseEquipment(usecaseId: string) {
  const entries = await getCollection('usecases');
  const uc = entries.find((e) => e.id === usecaseId);
  if (!uc?.data.equipment) return [];

  const catalog = await getCollection('catalog');
  const ids = uc.data.equipment;
  const found: typeof catalog = [];
  const missing: string[] = [];

  for (const id of ids) {
    const item = catalog.find((c) => c.id === id);
    if (item) found.push(item);
    else missing.push(id);
  }

  if (missing.length) {
    console.warn(
      `[relations] usecase "${usecaseId}" ссылается на отсутствующее оборудование: ${missing.join(', ')}`
    );
  }

  return found;
}

/** Все юзкейсы, в которых используется это оборудование */
export async function getCatalogUsecases(catalogId: string) {
  const usecases = await getCollection('usecases');
  return usecases.filter((uc) => uc.data.equipment?.includes(catalogId));
}
