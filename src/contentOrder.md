# Порядок карточек на сайте

Каждый раздел — заголовок `##` (имя раздела менять нельзя).
Карточка — строка со ссылкой на её md-файл: `[Название](путь/к/файлу.md)`

**Порядок строк = порядок карточек на сайте.**

Как пользоваться:

- **Поменять порядок** — перетащи строку выше/ниже
- **Открыть карточку** — зажми Ctrl и кликни по ссылке
- **Новая карточка в нужное место** — скопируй строку, замени ссылку
  (через `Ctrl+Пробел` VS Code сам предложит файлы) и имя
- **Опечатка в пути** — VS Code подчеркнёт битую ссылку, а в терминале
  появится предупреждение; карточка встанет по умолчанию (см. ниже)
- **Карточки нет в списке** — она встанет автоматически:
  в `team` и `usecases` — в конец; в `catalog`, `projects`, `blog` — в начало

Соответствие разделов страницам сайта:

| Раздел в этом файле | Список карточек    | Страницы карточек |
|---------------------|--------------------|-------------------|
| usecases            | главная, «Решения» | /usecases/имя     |
| catalog             | главная, «Каталог» | /catalog/имя      |
| team                | /team              | /team/имя         |
| projects            | /projects          | /projects/имя     |
| blog                | /blog              | /blog/имя         |

## usecases

- [Маркировка и сериализация](content/usecases/serialization.md)
- [Печать и нанесение этикеток](content/usecases/labeling.md)
- [Верификация кодов и контроль качества](content/usecases/verification.md)
- [Групповая упаковка и агрегация](content/usecases/aggregation.md)
- [Маркировка малых партий](content/usecases/small-batch.md)

## catalog

- [Принтер-аппликатор Серия-X](content/catalog/printer-x1.md)
- [Система машинного зрения Vision-C1](content/catalog/vision-c1.md)
- [Отбраковщик Reject-B1](content/catalog/reject-b1.md)
- [Агрегатор групповой упаковки Pack-G1](content/catalog/pack-g1.md)
- [Программное обеспечение DioTrack](content/catalog/diotrack.md)

## team
- [Алексей Резнов](content/team/alex-reznov.md)
- [Анна Смирнова](content/team/anna-smirnova.md)
- [Иван Петров](content/team/ivan-petrov.md)
- [Мария Иванова](content/team/maria-ivanova.md)

## projects

- [Маркировка молочной продукции](content/projects/molochnik.md)
- [Контроль этикеток на фармзаводе](content/projects/pharma.md)
- [Сериализация косметики](content/projects/cosmetics.md)
- [Агрегация напитков «АкваЛайф»](content/projects/beverages.md)
- [Маркировка крафтового пивовара](content/projects/craft.md)

## blog

- [Новый контракт: завод «Молочник»](content/blog/contract-molochnik.md)
- [Новое оборудование: Serie-X2](content/blog/new-printer-x2.md)
- [Новый юзкейс: отбраковка](content/blog/new-usecase-reject.md)
- [Изменения в законодательстве](content/blog/law-change-2026.md)
