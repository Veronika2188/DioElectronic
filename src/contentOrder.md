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

| Раздел в этом файле | Список карточек      | Страницы карточек |
| ------------------- | -------------------- | ----------------- |
| usecases            | главная, «Решения»   | /usecases/имя     |
| catalog             | главная, «Каталог»   | /catalog/имя      |
| team                | /team                | /team/имя         |
| projects            | /projects            | /projects/имя     |
| blog                | /blog                | /blog/имя         |
| services            | главная, «Услуги»    | нет страниц       |
| steps               | главная, «Этапы»     | нет страниц       |
| advantages          | главная, «Почему мы» | нет страниц       |

## usecases

- [Нанесение кодов маркировки](content/usecases/labeling.md)
- [Контроль маркировки и отбраковка](content/usecases/verification.md)
- [Сериализация продукции](content/usecases/serialization.md)
- [Агрегация маркированной продукции](content/usecases/aggregation.md)
- [Обмен с базой данных «Честный ЗНАК»](content/usecases/small-batch.md)
- [Линейное дозирование и розлив](content/usecases/dosing.md)

## catalog

- [Комплекс для маркировки/агрегации/сериализации](content/catalog/kompleks-marking.md)
- [Конвейер](content/catalog/pack-g1.md)
- [Автоматическая система агрегации и отбраковки кодов «Честный знак»](content/catalog/reject-b1.md)
- [Устройство нанесения](content/catalog/printer-x1.md)
- [Узел контроля](content/catalog/vision-c1.md)
- [Механизм отбраковки](content/catalog/reject-mechanism.md)
- [Линейные дозаторы](content/catalog/diotrack.md)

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

## services

- [Диагностика и настройка](content/services/diagnostics.md)
- [Плановое обслуживание](content/services/maintenance.md)
- [Поддержка и запчасти](content/services/support.md)

## steps

- [Аудит линии](content/steps/audit.md)
- [Проект и коммерческое предложение](content/steps/offer.md)
- [Производство и настройка](content/steps/production.md)
- [Монтаж и пусконаладка](content/steps/installation.md)
- [Обучение и сервис](content/steps/training.md)

## advantages

- [Сертифицированные инженеры](content/advantages/certified.md)
- [Гарантия и запчасти](content/advantages/warranty.md)
- [Обучаем персонал](content/advantages/training.md)
- [Поддержка после запуска](content/advantages/support.md)

## blog

- [Маркировка на линии: путь кода до ГИС МТ](content/blog/marking-line.md)
- [Агрегация кодов: продукт, коробка, паллета](content/blog/aggregation-hierarchy.md)
- [Как работает автоматическая отбраковка кодов](content/blog/code-rejection.md)
- [Аппликатор АМЭ-1А: скорость и точность нанесения](content/blog/ame-1a-applicator.md)
- [Новый контракт: завод «Молочник»](content/blog/contract-molochnik.md)
- [Новое оборудование: Serie-X2](content/blog/new-printer-x2.md)
- [Новый юзкейс: отбраковка](content/blog/new-usecase-reject.md)
- [Изменения в законодательстве](content/blog/law-change-2026.md)
