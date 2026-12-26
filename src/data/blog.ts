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
        'My first post on Habr. I built a clock that only ticks while somebody’s watching it. In Russian.',
        'Моя первая статья на Хабре. Под конец показываю, как сделать часы, которые тикают, только пока на них кто-то смотрит.',
      ),
    },
    {
      type: 'external',
      title: 'Simple reactivity in React with MobX',
      url: 'https://dev.to/js2me/simple-reactivity-in-react-with-mobx-17ga',
      description: t(
        'I moved the logic for a text input into a MobX view model. Turns out I could drop the useEffect, too.',
        'Взял обычный инпут, вынес логику из React-компонента во вьюмодель на MobX. Заодно избавился от useEffect.',
      ),
    },
    {
      type: 'external',
      title: 'Diving into MobX',
      url: 'https://dev.to/js2me/diving-into-mobx-35h2',
      description: t(
        'One counter, four ways to increment it. I tried Redux Toolkit, Zustand, Jotai and MobX.',
        'Сравниваю, как выглядит обычный счётчик на Redux Toolkit, Zustand, Jotai и MobX.',
      ),
    },
    {
      type: 'external',
      title: 'Why Swagger schemes are needed in frontend development?',
      url: 'https://dev.to/js2me/why-swagger-schemes-are-needed-in-frontend-development-2cb4',
      description: t(
        'We had a code generator at work. I wanted one for my own projects, so I went looking on npm. I ended up writing one.',
        'На работе был свой генератор кода. Для пет-проектов пошёл искать что-нибудь похожее на npm. В итоге написал свой)',
      ),
    },
    {
      type: 'external',
      title: 'So what is Effector ☄️?',
      url: 'https://dev.to/js2me/so-what-is-effector--3fl1',
      unavailable: true,
      description: t('How stores, events and effects fit together in Effector.', 'Как в Effector связаны сторы, события и эффекты.'),
    },
    {
      type: 'external',
      title: 'Own state manager in 80 lines',
      url: 'https://dev.to/js2me/own-state-manager-in-80-lines-4mbi',
      description: t(
        'I wrote Reffect with just three exports. Here’s how I used them to manage a collection of books.',
        'У моего стейт-менеджера Reffect всего три экспорта. Показываю на примере библиотеки (той, в которой книги).',
      ),
    },
    {
      type: 'external',
      title: 'Make your own custom theme for VS Code',
      url: 'https://dev.to/js2me/make-your-own-custom-theme-for-vs-code-me7',
      description: t(
        'Turns out you can load your own CSS into VS Code and tweak an existing theme.',
        'Оказывается, в VS Code можно подключить свой CSS и подкрутить уже установленную тему.',
      ),
    },
    {
      type: 'internal',
      title: t('First post', 'Первый пост'),
      slug: 'blog/hello/',
      description: t('How my face ended up as ASCII on the homepage.', 'Как моя физиономия оказалась на главной в виде ASCII-символов.'),
    },
  ];
}
