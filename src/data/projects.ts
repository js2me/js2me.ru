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
        'This plugin embeds Chromium in Paseo Desktop. You and your AI agent share the same tabs and see each other’s changes in real time.',
        'Плагин встраивает Chromium в Paseo Desktop. Вы и AI-агент работаете в одних и тех же вкладках и сразу видите изменения на странице.',
      ),
      example: t(
        'While the agent fills out a form on your computer, you can review and edit the entries from your phone.',
        'Пока агент заполняет форму на компьютере, вы можете проверить и исправить данные с телефона.',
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
        'This plugin groups your Paseo sessions by project. See which AI agents are still working, which need your approval, and where something went wrong.',
        'Плагин группирует сессии Paseo по проектам. Сразу видно, какие AI-агенты ещё работают, какие ждут вашего разрешения и где произошла ошибка.',
      ),
      example: t(
        'Read the first lines of each new reply in the list, then open the conversation with one click.',
        'Первые строки новых ответов можно прочитать прямо в списке, а нужный чат открыть одним кликом.',
      ),
    },
  ];
}

export function getOtherProjects(t: Translate) {
  return [
    {
      name: 'frontend-quiz',
      site: 'https://github.com/js2me/frontend-quiz',
      description: t('A frontend quiz that runs entirely in the browser', 'Квиз по фронтенду без бэкенда'),
    },
    {
      name: 'mobx-tanstack-query',
      site: 'https://js2me.github.io/mobx-tanstack-query/',
      description: t('MobX bindings for TanStack Query Core', 'MobX-обёртки для TanStack Query (Core)'),
    },
    {
      name: 'mobx-view-model',
      site: 'https://js2me.github.io/mobx-view-model',
      description: t('MVVM for React and MobX', 'Чистый MVVM для React + MobX'),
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
      description: t('A collection of MobX utilities', 'Набор утилит с возможностями MobX'),
    },
    {
      name: 'mobx-location-history',
      site: 'https://js2me.github.io/mobx-location-history/',
      description: t('Remix history and MobX utilities for routing', 'Пакет history (как в Remix) и MobX-утилиты для роутинга'),
    },
    {
      name: 'gitlab-activity-analyzer',
      site: 'https://github.com/js2me/gitlab-activity-analyzer',
      description: t('An activity viewer for GitLab', 'Просмотр активностей в GitLab'),
    },
    {
      name: 'yummies',
      site: 'https://github.com/js2me/yummies',
      description: t('JavaScript utilities for async tasks, cookies, dates, and media', 'Набор утилит для JavaScript: async, cookie, date-time, media, text и др.'),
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
      description: t('Fine-grained MobX updates in SolidJS without observer', 'Интеграция MobX с SolidJS: точечные обновления UI без observer-обёрток'),
    },
    {
      name: 'docusite',
      site: 'https://js2me.github.io/docusite',
      description: t('A VitePress documentation site generator with icons, themes, and localization', 'Генератор сайтов документации на базе VitePress: иконки, темы, поиск и i18n из коробки'),
    },
  ];
}
