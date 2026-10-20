import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    { text: 'Usecase', href: '/#usecases' },
    { text: 'Каталог', href: '/#catalog' },
    { text: 'Проекты', href: '/projects' },
    { text: 'Блог', href: '/blog' },
    { text: 'Команда', href: '/team' },
  ],
  actions: [
    { text: 'Связаться с нами', href: '/#contact' }
  ],
};

export const footerData = {
  links: [],
  secondaryLinks: [],
  socialLinks: [],
  footNote: `© ${new Date().getFullYear()} Все права защищены.`,
};