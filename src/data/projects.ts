import type { Translate } from '../i18n';
import browserScreenshot from '../assets/paseo-browser-desktop.png';
import pulseScreenshot from '../assets/paseo-pulse-desktop.png';

export const swagger = {
  name: 'swagger-typescript-api',
  site: 'https://github.com/acacode/swagger-typescript-api',
};

export function getPaseoPlugins(t: Translate) {
  return [
    {
      slug: 'browser',
      name: 'Paseo Browser',
      tags: ['Chromium', 'Electron', 'MCP'],
      screenshot: browserScreenshot,
      alt: t(
        'Paseo Browser with a shared Chromium tab and a demo form',
        'Paseo Browser с общей вкладкой Chromium и тестовой формой',
      ),
      description: t(
        'I put Chromium inside Paseo Desktop so my AI agent and I can work in the same tab.',
        'Встроил Chromium в Paseo Desktop. Мы с AI-агентом можем работать в одной и той же вкладке.',
      ),
      example: t(
        'Say the agent is working on this site on my computer. I can pull up that very same localhost tab on my phone, see how the page looks and click around.',
        'Допустим, агент верстает мне этот сайт на компе. Я могу с телефона открыть его вкладку с localhost, посмотреть, что он там наверстал, и сам потыкать в кнопки.',
      ),
    },
    {
      slug: 'pulse',
      name: 'Paseo Pulse',
      tags: ['React Native', 'MobX', 'MVVM'],
      screenshot: pulseScreenshot,
      alt: t(
        'Paseo Pulse showing sample sessions by project, with new replies, errors, and a permission request',
        'Paseo Pulse с примерами сессий по проектам, новыми ответами, ошибками и запросом разрешения',
      ),
      description: t(
        'You’re waiting for an agent to finish. Turns out it’s been waiting for you to approve a command.',
        'Сидишь ждёшь, пока агент закончит работу. А он, оказывается, тоже сидит и ждёт, пока ты разрешишь ему выполнить команду)',
      ),
      example: t(
        'So I put all my Paseo sessions in one list, grouped by project. I can see who’s still working, skim replies and jump straight to an error or an approval request.',
        'Собрал все сессии Paseo в один список, сгруппировал по проектам. Видно, кто ещё работает, кто что ответил, у кого вылезла ошибка и кто ждёт разрешения.',
      ),
    },
  ];
}

export function getOtherProjects(t: Translate) {
  return [
    {
      name: 'frontend-quiz',
      site: 'https://github.com/js2me/frontend-quiz',
      description: t('My old frontend quiz, back from the dead and running entirely in the browser', 'Возродил свой старенький квиз по фронтенду. Теперь целиком в браузере'),
    },
    {
      name: 'mobx-tanstack-query',
      site: 'https://js2me.github.io/mobx-tanstack-query/',
      description: t('MobX bindings for TanStack Query Core', 'MobX-обёртки для TanStack Query (Core)'),
    },
    {
      name: 'mobx-view-model',
      site: 'https://js2me.github.io/mobx-view-model',
      description: t('React renders the UI, MobX handles the logic in a view model', 'React рисует интерфейс, логика живёт во вьюмодели на MobX'),
    },
    {
      name: 'mobx-tanstack-query-api',
      site: 'https://js2me.github.io/mobx-tanstack-query-api/',
      description: t('OpenAPI client generation and endpoint bindings for mobx-tanstack-query', 'OpenAPI/Swagger codegen и интеграция эндпоинтов с mobx-tanstack-query'),
    },
    {
      name: 'mobx-view-model-devtools',
      site: 'https://github.com/js2me/mobx-view-model-devtools',
      description: t('Developer tools for mobx-view-model', 'Devtools для пакета mobx-view-model'),
    },
    {
      name: 'react-simple-loadable',
      site: 'https://github.com/js2me/react-simple-loadable',
      description: t('A higher-order component for lazy loading in React', 'Простой React Loadable (HOC) для ленивой загрузки'),
    },
    {
      name: 'mobx-react-hook-form',
      site: 'https://github.com/js2me/mobx-react-hook-form',
      description: t('MobX bindings for React Hook Form', 'Обёртка react-hook-form для MobX'),
    },
    {
      name: 'mobx-swiss-knife',
      site: 'https://js2me.github.io/mobx-swiss-knife/',
      description: t('Little utilities I use with MobX', 'Всякие мелкие утилиты для MobX'),
    },
    {
      name: 'mobx-location-history',
      site: 'https://js2me.github.io/mobx-location-history/',
      description: t('The history package from Remix with MobX reactivity', 'Тот самый history от Remix, только с реактивностью MobX'),
    },
    {
      name: 'gitlab-activity-analyzer',
      site: 'https://github.com/js2me/gitlab-activity-analyzer',
      description: t('An activity viewer for GitLab', 'Просмотр активностей в GitLab'),
    },
    {
      name: 'yummies',
      site: 'https://github.com/js2me/yummies',
      description: t('My JS helpers for async tasks, cookies, dates, text and media', 'Мои JS-утилиты для работы с асинхронщиной, куками, датами, текстом и медиа'),
    },
    {
      name: 'react-simple-error-boundary',
      site: 'https://github.com/js2me/react-simple-error-boundary',
      description: t('A React error boundary with a higher-order component and hooks', 'Простой ErrorBoundary для React (компонент и HOC)'),
    },
    {
      name: 'zod-i18n-better-ru',
      site: 'https://github.com/js2me/zod-i18n-better-ru',
      description: t('Improved Russian translations for Zod 4 errors', 'Улучшенная русская локализация для zod v4'),
    },
    {
      name: 'html-intercetor',
      site: 'https://github.com/js2me/html-intercetor',
      description: t('A Chrome extension for intercepting HTML', 'Chrome-расширение — перехватчик HTML'),
    },
    {
      name: 'http-status-code-types',
      site: 'https://github.com/js2me/http-status-code-types',
      description: t('TypeScript types for HTTP status codes', 'TypeScript-типы для HTTP-кодов ответа'),
    },
    {
      name: 'mobx-wouter',
      site: 'https://github.com/js2me/mobx-wouter',
      description: t('MobX integration for the Wouter router', 'Интеграция MobX с роутером Wouter'),
    },
    {
      name: 'mobx-solid',
      site: 'https://js2me.github.io/mobx-solid',
      description: t('MobX updates in SolidJS without wrapping components in observer', 'Реактивность MobX в SolidJS без обёрток observer'),
    },
    {
      name: 'docusite',
      site: 'https://js2me.github.io/docusite',
      description: t('A VitePress generator for docs with search, themes, icons and translations', 'Генератор доки на VitePress с поиском, темами, иконками и переводами'),
    },
  ];
}
