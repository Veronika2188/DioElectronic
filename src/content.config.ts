import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Блок `card:` в шапке md-файла — как карточка выглядит в списке.
// Любое поле здесь перебивает одноимённое поле верхнего уровня.
// Все поля внутри card необязательны: чего нет в блоке, берётся из
// общих полей страницы — дублировать не нужно.
const cardOverride = <T extends z.ZodRawShape>(shape: T) =>
  z
    .object(Object.fromEntries(Object.entries(shape).map(([key, field]) => [key, (field as z.ZodType).optional()])))
    .optional();

const metadataDefinition = () =>
  z
    .object({
      title: z.string().optional(),
      ignoreTitleTemplate: z.boolean().optional(),

      canonical: z.url().optional(),

      robots: z
        .object({
          index: z.boolean().optional(),
          follow: z.boolean().optional(),
        })
        .optional(),

      description: z.string().optional(),

      openGraph: z
        .object({
          url: z.string().optional(),
          siteName: z.string().optional(),
          images: z
            .array(
              z.object({
                url: z.string(),
                width: z.number().optional(),
                height: z.number().optional(),
              })
            )
            .optional(),
          locale: z.string().optional(),
          type: z.string().optional(),
        })
        .optional(),

      twitter: z
        .object({
          handle: z.string().optional(),
          site: z.string().optional(),
          cardType: z.string().optional(),
        })
        .optional(),
    })
    .optional();

const postCollection = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/content/blog' }),
  schema: z.object({
    publishDate: z.date().optional(),
    updateDate: z.date().optional(),
    draft: z.boolean().optional(),

    title: z.string(),
    excerpt: z.string().optional(),
    image: z.string().optional(),
    /** Alternative text for the cover image. Leave empty for decorative stock photos. */
    imageAlt: z.string().optional(),

    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().optional(),

    card: cardOverride({
      title: z.string(),
      excerpt: z.string(),
      image: z.string(),
      imageAlt: z.string(),
      category: z.string(),
    }),

    metadata: metadataDefinition(),
  }),
});

const usecases = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/content/usecases' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string().optional(),
    price: z.string().optional(),
    time: z.string().optional(),
    /** Идентификаторы (id файлов) оборудования из каталога, используемого в решении */
    equipment: z.array(z.string()).optional(),
    catalogDescription: z.string().optional(),
    card: cardOverride({
      title: z.string(),
      description: z.string(),
      icon: z.string(),
    }),
  }),
});

const catalog = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/content/catalog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string().optional(),
    category: z.string().optional(),
    /** Картинка товара: путь в public/images/..., например /images/products/printer-x1.svg */
    image: z.string().optional(),
    card: cardOverride({
      title: z.string(),
      description: z.string(),
      icon: z.string(),
      category: z.string(),
      image: z.string(),
    }),
  }),
});

const team = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/content/team' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    photo: z.string().optional(),
    telegram: z.string().optional(),
    card: cardOverride({
      name: z.string(),
      role: z.string(),
      photo: z.string(),
    }),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.string().optional(),
    partner: z.string().optional(),
    partnerUrl: z.string().optional(),
    icon: z.string().optional(),
    card: cardOverride({
      title: z.string(),
      description: z.string(),
      icon: z.string(),
      image: z.string(),
    }),
  }),
});

// Услуги после запуска — карточки на главной
const services = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/content/services' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string().optional(),
    card: cardOverride({
      title: z.string(),
      description: z.string(),
      icon: z.string(),
    }),
  }),
});

// Этапы работы — нумерованный список на главной
const steps = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/content/steps' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string().optional(),
    card: cardOverride({
      title: z.string(),
      description: z.string(),
      icon: z.string(),
    }),
  }),
});

// Почему нам доверяют — карточки на главной
const advantages = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/content/advantages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string().optional(),
    card: cardOverride({
      title: z.string(),
      description: z.string(),
      icon: z.string(),
    }),
  }),
});

/**
 * Главная собирается из этих Markdown-конфигураций. Тип выбирает готовую
 * компоновку, а источник данных — карточки или элементы соответствующей секции.
 */
const homeSections = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/content/sections' }),
  schema: z.object({
    order: z.number(),
    type: z.enum([
      'main-section',
      'card-section',
      'comparison-section',
      'results-section',
      'contact-section',
      'steps-section',
      'animated-list',
    ]),
    id: z.string().optional(),
    source: z
      .enum(['usecases', 'catalog', 'services', 'projects', 'blog', 'stats', 'advantages', 'steps', 'faq'])
      .optional(),
    tagline: z.string().optional(),
    title: z.string().optional(),
    subtitle: z.string().optional(),
    tone: z.enum(['photo-dark', 'white', 'muted-blue', 'dark', 'contact-blue']).optional(),
    layout: z.enum(['screen', 'spacious', 'narrow', 'centered']).optional(),
    alignHeadline: z.enum(['section', 'card-content']).optional(),
    ctaSurface: z.enum(['soft', 'white', 'transparent']).optional(),
    trustLine: z.string().optional(),
    backgroundImage: z.string().optional(),
    cta: z
      .object({
        text: z.string(),
        href: z.string(),
        variant: z.enum(['primary', 'secondary', 'tertiary']).optional(),
      })
      .optional(),
    secondaryCta: z
      .object({
        text: z.string(),
        href: z.string(),
        variant: z.enum(['primary', 'secondary', 'tertiary']).optional(),
      })
      .optional(),
    items: z
      .array(
        z.object({
          title: z.string(),
          description: z.string().optional(),
          icon: z.string().optional(),
          image: z.string().optional(),
          href: z.string().optional(),
        })
      )
      .optional(),
    stats: z
      .array(
        z.object({
          amount: z.string(),
          title: z.string(),
          icon: z.string().optional(),
        })
      )
      .optional(),
  }),
});

// Факты в цифрах — список показателей в одном файле
const stats = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/content/stats' }),
  schema: z.object({
    items: z.array(
      z.object({
        amount: z.string(),
        title: z.string(),
        icon: z.string().optional(),
      })
    ),
  }),
});

// Частые вопросы — список «вопрос — ответ» в одном файле
const faq = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/content/faq' }),
  schema: z.object({
    items: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
        icon: z.string().optional(),
      })
    ),
  }),
});

export const collections = {
  post: postCollection,
  usecases,
  catalog,
  team,
  projects,
  services,
  steps,
  advantages,
  sections: homeSections,
  stats,
  faq,
};
