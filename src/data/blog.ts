import type { Translate } from '../i18n';

export interface InternalPost {
  type: 'internal';
  title: string;
  slug: string;
  description: string;
}

export interface ExternalPost {
  type: 'external';
  title: string;
  url: string;
  unavailable?: boolean;
  description: string;
}

export type BlogPost = InternalPost | ExternalPost;

export function getBlogPosts(t: Translate): BlogPost[] {
  return [
    {
      type: 'external',
      title: t('Adding reactivity to JavaScript with MobX', 'MobX или приправа реактивности для JS'),
      url: 'https://habr.com/ru/articles/1043240/',
      description: t(
        'How MobX compares with Redux, Zustand, and Effector, and where it falls short. In Russian.',
        'MobX как стейт-менеджер: плюсы, сравнение с Redux/Zustand/Effector и недостатки.',
      ),
    },
    {
      type: 'external',
      title: 'Simple reactivity in React with MobX',
      url: 'https://dev.to/js2me/simple-reactivity-in-react-with-mobx-17ga',
      description: t('Making React components reactive with MobX.', 'Удобная реактивность в React с MobX.'),
    },
    {
      type: 'external',
      title: 'Diving into MobX',
      url: 'https://dev.to/js2me/diving-into-mobx-35h2',
      description: t('A closer look at how MobX works.', 'Погружение в MobX и его философию.'),
    },
    {
      type: 'external',
      title: 'Why Swagger schemes are needed in frontend development?',
      url: 'https://dev.to/js2me/why-swagger-schemes-are-needed-in-frontend-development-2cb4',
      description: t('How frontend developers can generate API clients from Swagger schemas.', 'Зачем фронтенду схемы Swagger и генерация API.'),
    },
    {
      type: 'external',
      title: 'So what is Effector ☄️?',
      url: 'https://dev.to/js2me/so-what-is-effector--3fl1',
      unavailable: true,
      description: t('An introduction to stores, effects, and events in Effector.', 'Знакомство с Effector — stores, effects, events.'),
    },
    {
      type: 'external',
      title: 'Own state manager in 80 lines',
      url: 'https://dev.to/js2me/own-state-manager-in-80-lines-4mbi',
      description: t('Building a small state manager with Reffect.', 'Свой state manager на базе Reffect.'),
    },
    {
      type: 'external',
      title: 'Make your own custom theme for VS Code',
      url: 'https://dev.to/js2me/make-your-own-custom-theme-for-vs-code-me7',
      description: t('Customizing VS Code themes with CSS.', 'Кастомные темы и CSS в VS Code.'),
    },
    {
      type: 'internal',
      title: t('First post', 'Первый пост'),
      slug: 'blog/hello/',
      description: t('Why I started a blog with Astro.', 'Приветствие и начало ведения блога на Astro.'),
    },
  ];
}
