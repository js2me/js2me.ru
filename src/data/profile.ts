import type { Translate } from '../i18n';

export const email = 'js2me@outlook.com';
export const profiles = {
  github: 'https://github.com/js2me',
  linkedin: 'https://www.linkedin.com/in/js2me?originalSubdomain=ru',
  telegram: 'https://t.me/js2me',
  boosty: 'https://boosty.to/js2me',
  channel: 'https://t.me/js2me_talks',
  dev: 'https://dev.to/js2me',
  habr: 'https://career.habr.com/js2me',
};

export function getExperience(t: Translate) {
  return [
    {
      years: t('2023–present', 'с 2023'),
      company: 'VK',
      url: t('https://vk.company/en/', 'https://vk.company/ru/'),
      description: t(
        'My team and I built about ten admin apps. I pulled them together using microfrontends, some with iframes, others with Module Federation. I set up builds, deployments and a way to try out each feature before it ships. I also wrote an AI bot that reviews our code.',
        'Вместе с командой пишем внутренние сервисы. Одних только админок для работы с данными сделали с десяток. Я объединил их на микрофронтах (где-то через iframe, где-то через Module Federation), настроил сборку, деплой и стенды под отдельные фичи. Ещё написал AI-бота, который ревьюит наш код.',
      ),
    },
    {
      years: '2022–2023',
      company: 'Tibbo',
      description: t(
        'This is where I fell in love with MobX. We were building a dashboard editor in React. Users picked the components, decided how many to put on screen and wired them up themselves. All of that stayed in sync with the server in real time.',
        'А вот тут я и полюбил MobX. Делали на React конструктор дашбордов. Пользователь сам решал, какие компоненты вывести на экран, сколько их будет и как они будут связаны между собой. И всё это в реальном времени синхронизировалось с сервером.',
      ),
    },
    {
      years: '2021–2022',
      company: t('Kuper', 'Купер'),
      description: t(
        'I rewrote how the admin app handled forms, sped up the UI and introduced Redux Toolkit. Funny enough, one of my jobs later at VK was moving another app from Redux Toolkit to MobX.',
        'С нуля переписал логику работы с формами в админке, ускорил интерфейс и затащил в проект Redux Toolkit. Забавно, что в VK я потом переводил другой проект с Redux Toolkit на MobX)',
      ),
    },
    {
      years: '2019–2021',
      company: 'Everpoint',
      description: t(
        'I spent two years building interactive maps with React and TypeScript. I got to use Redux, Effector and MobX here.',
        'Делал интерактивные карты на React и TypeScript. За два года успел поработать и с Redux, и с Effector, и с MobX.',
      ),
    },
    {
      years: '2015–2019',
      company: t('Early projects', 'Первые проекты'),
      description: t(
        'I started out writing C# to read electricity meters and built a hotel management app in AngularJS. Later, at Orion Innovation, I worked on a 3D city map that showed dispatchers where a heating pipe had burst.',
        'Начинал с C#. Писал софт, который собирал показания со счётчиков «Меркурий» и отправлял их на сервер. Потом делал систему для отелей на AngularJS, а в Orion Innovation работал над 3D-картой города, на которой диспетчеры видели, где прорвало трубу.',
      ),
    },
  ];
}

export function getStack(t: Translate) {
  return [
    [t('Languages', 'Языки'), 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SCSS'],
    [t('UI', 'Интерфейсы'), 'React', 'Astro', 'Tailwind CSS', 'Gravity UI'],
    [t('State', 'Состояние'), 'MobX', 'TanStack Query', 'Redux Toolkit', 'Effector'],
    [t('Architecture', 'Архитектура'), t('Microfrontends', 'Микрофронтенды'), 'Module Federation', 'FSD', 'MVVM'],
    [t('Tools', 'Инструменты'), 'OpenAPI', 'Vite', 'Webpack', 'Git'],
  ];
}
