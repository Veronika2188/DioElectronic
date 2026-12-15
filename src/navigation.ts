import { getHomePermalink, getBlogPermalink, getAsset } from './utils/permalinks';

// ─────────────────────────────────────────────────────────────────────
// Контакты компании — в одном месте.
// Контактные данные компании сверены с исходным сайтом.
// Отсюда они попадают в футер и в блок «Форма связи» на главной.
// ─────────────────────────────────────────────────────────────────────
export const contactsData = {
  company: 'ООО «ДИО-ЭЛЕКТРОНИК»',
  phone: '+7 (920) 550-48-05',
  email: 'dio-electronik@bk.ru',
  address: 'Россия',
  telegram: 'https://t.me/',
  whatsapp: 'https://wa.me/',
  vk: 'https://vk.com/',
  max: 'https://max.ru/',
};

/** Телефон в формате для ссылки tel: */
export const phoneHref = `tel:${contactsData.phone.replace(/[^\d+]/g, '')}`;

// Меню лендинга: ведёт на секции главной и в блог, не больше пяти пунктов (правило лендинга).
export const headerData = {
  links: [
    { text: 'Решения', href: '/#usecases' },
    { text: 'Оборудование', href: '/#catalog' },
    { text: 'Услуги', href: '/#services' },
    { text: 'Заказчики', href: '/#projects' },
    { text: 'Блог', href: '/blog' },
  ],
  actions: [{ text: 'Связаться с нами', href: '/#contact' }],
};

// Футер: разделы лендинга, страницы сайта, контакты и соцсети.
export const footerData = {
  links: [
    {
      title: 'Разделы',
      links: [
        { text: 'Решения', href: '/#usecases' },
        { text: 'Оборудование', href: '/#catalog' },
        { text: 'Услуги', href: '/#services' },
        { text: 'Заказчики', href: '/#projects' },
      ],
    },
    {
      title: 'Компания',
      links: [
        { text: 'Почему мы', href: '/#advantages' },
        { text: 'Как мы работаем', href: '/#steps' },
        { text: 'Команда', href: '/team' },
        { text: 'Блог', href: '/blog' },
      ],
    },
    {
      title: 'Контакты',
      links: [
        { text: contactsData.phone, href: phoneHref },
        { text: contactsData.email, href: `mailto:${contactsData.email}` },
        { text: contactsData.address, href: '/#contact' },
      ],
    },
  ],
  secondaryLinks: [{ text: 'Политика конфиденциальности', href: '/privacy' }],
  socialLinks: [
    { ariaLabel: 'Telegram', icon: 'tabler:brand-telegram', href: contactsData.telegram },
    { ariaLabel: 'WhatsApp', icon: 'tabler:brand-whatsapp', href: contactsData.whatsapp },
    { ariaLabel: 'ВКонтакте', icon: 'tabler:brand-vk', href: contactsData.vk },
    { ariaLabel: 'MAX', icon: 'tabler:brand-messenger', href: contactsData.max },
  ],
  footNote: `© ${new Date().getFullYear()} ${contactsData.company}. Все права защищены.`,
};
