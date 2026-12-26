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
        'Lead frontend engineer. I build tools for AI agents and help develop services that support VK’s internal infrastructure. I brought around ten data management systems together using microfrontends, set up build and deployment pipelines, created environments for testing new features, and built a code review bot.',
        'Ведущий фронтенд-разработчик. Создаю инструменты для AI-агентов и участвую в разработке внутренних сервисов для инфраструктурных задач VK. Объединил около десяти систем управления данными с помощью микрофронтендов. Настроил сборку и деплой, сделал стенды для проверки новых функций и написал бота для ревью кода.',
      ),
    },
    {
      years: '2022–2023',
      company: 'Tibbo',
      description: t(
        'I worked on a web app built with React, TypeScript, and MobX and reviewed code for my team.',
        'Разрабатывал веб-приложение на React, TypeScript и MobX. Проводил код-ревью в команде.',
      ),
    },
    {
      years: '2021–2022',
      company: t('Kuper', 'Купер'),
      description: t(
        'I rebuilt the forms in a data management platform, introduced Redux Toolkit, and improved UI performance.',
        'Переписал работу с формами в системе управления данными, внедрил Redux Toolkit и ускорил интерфейс.',
      ),
    },
    {
      years: '2019–2021',
      company: 'Everpoint',
      description: t(
        'I built geographic information systems and interactive maps with React and TypeScript.',
        'Разрабатывал геоинформационные системы. Работал с интерактивными картами на React и TypeScript.',
      ),
    },
    {
      years: '2015–2019',
      company: t('Early projects', 'Первые проекты'),
      description: t(
        'I started with energy monitoring and hotel automation. Later, at Orion Innovation, I worked on a 3D city map that showed real-time data from the district heating network.',
        'Начинал с учёта энергоресурсов и автоматизации отелей. Позже в Orion Innovation работал над 3D-картой города, на которой в реальном времени обновлялись данные теплосетей.',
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
