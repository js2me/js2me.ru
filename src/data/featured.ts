import type { ImageMetadata } from 'astro';
import type { Translate } from '../i18n';
import { getPaseoPlugins, swagger } from './projects';
import swaggerLogo from '../assets/swagger-typescript-api.png';
import gitHomeLogo from '../assets/githome.svg';
import mobxLogo from '../assets/mobx-web-api.png';
import gitHomeReview from '../assets/githome-code-review.webp';
import pulseLogo from '../assets/paseo-pulse.svg';
import volKinoLogo from '../assets/volkino.png';
import volKinoHome from '../assets/volkino-home.webp';

interface Project {
  id: string;
  name: string;
  logo?: ImageMetadata;
  shape: 'knot' | 'cube' | 'orbit' | 'globe' | 'loop' | 'layers';
  tags: string[];
  description: string;
  example: string;
  repo: string;
  action: { name: string; url: string };
}

type Featured = Project & (
  | { kind: 'api' | 'browser' }
  | { kind: 'screenshot'; screenshot: ImageMetadata; alt: string }
);

export function getFeatured(t: Translate): Featured[] {
  const docs = t('Docs', 'Документация');
  const download = t('Download', 'Скачать');
  return [
    {
      id: swagger.name,
      name: swagger.name,
      logo: swaggerLogo,
      shape: 'knot',
      tags: ['TypeScript', 'OpenAPI', 'CLI'],
      kind: 'api',
      description: t(
        'I wrote a generator that turns OpenAPI specs into readable TypeScript clients for Fetch and Axios.',
        'Написал генератор, который по схеме OpenAPI собирает читаемый TypeScript-клиент для Fetch и Axios.',
      ),
      example: t(
        'Change the HTTP method or the type of id to see how the client changes.',
        'Поменяй HTTP-метод или тип id и посмотри, как изменится код клиента.',
      ),
      repo: swagger.site,
      action: { name: docs, url: 'https://acacode.github.io/swagger-typescript-api/' },
    },
    {
      id: 'githome',
      name: 'GitHome',
      logo: gitHomeLogo,
      shape: 'cube',
      tags: ['SolidJS', 'MobX', 'Electron'],
      kind: 'screenshot',
      screenshot: gitHomeReview,
      alt: t('GitHome with a file tree, diff and reviewer panel', 'Ревью в GitHome с деревом файлов, изменениями кода и панелью ревьюера'),
      description: t(
        'I built a desktop app for reviewing code on GitLab and GitHub. Each review opens in its own tab, with a file tree and a diff like in my editor.',
        'Сделал себе клиент для ревью в GitLab и GitHub. Мерж-реквесты открываются во вкладках, как файлы в IDE.',
      ),
      example: t(
        'I can compare revisions, comment on individual lines and check failed GitLab jobs right in the merge request. Diffs I’ve already opened work offline, too.',
        'Можно сравнить две версии файла, оставить коммент к строчке или глянуть лог упавшей джобы прямо в MR. Уже загруженные диффы можно читать и без интернета.',
      ),
      repo: 'https://github.com/js2me/githome',
      action: { name: download, url: 'https://github.com/js2me/githome/releases/latest' },
    },
    {
      id: 'mobx-web-api',
      name: 'mobx-web-api',
      logo: mobxLogo,
      shape: 'orbit',
      tags: ['MobX', 'Web API'],
      kind: 'browser',
      description: t(
        'I wrapped a few browser APIs in MobX so a reaction can track the window size, your location or network status.',
        'Обернул в MobX несколько браузерных API. Теперь на изменение ширины окна, геолокации или статуса сети можно повесить обычный reaction.',
      ),
      example: t('Resize your window or turn your phone sideways. These numbers come from your browser.', 'Измени размер окна или поверни телефон. Цифры в примере приходят из твоего браузера.'),
      repo: 'https://github.com/js2me/mobx-web-api',
      action: { name: docs, url: 'https://js2me.github.io/mobx-web-api/' },
    },
    ...getPaseoPlugins(t).map((plugin): Featured => ({
      ...plugin,
      id: 'paseo-' + plugin.slug,
      kind: 'screenshot',
      logo: plugin.slug === 'pulse' ? pulseLogo : undefined,
      shape: plugin.slug === 'pulse' ? 'loop' : 'globe',
      repo: 'https://github.com/js2me/paseo-' + plugin.slug,
      action: { name: t('Paseo catalog', 'Каталог Paseo'), url: 'https://paseo.sh/plugins/js2me/' + plugin.slug },
    })),
    {
      id: 'volkino',
      name: 'VolKino',
      logo: volKinoLogo,
      shape: 'layers',
      tags: ['SolidJS', 'MobX', 'Node.js'],
      kind: 'screenshot',
      screenshot: volKinoHome,
      alt: t('VolKino home screen with sample movie collections and ratings', 'Главный экран VolKino с демонстрационными подборками фильмов и рейтингами'),
      description: t(
        'Apparently even my TV needs MobX 😁 I wrote an app for watching films and TV shows via TorrServer or Filmix.',
        'Ну вот, теперь у меня и в телевизоре MobX 😁 Написал приложение для просмотра фильмов и сериалов через TorrServer или Filmix.',
      ),
      example: t(
        'It runs on Android TV, Android tablets and rooted LG webOS TVs. You can use a remote, download an episode and carry on watching offline right where you left off.',
        'Работает на Android TV, Android-планшетах и телевизорах LG с webOS (для LG нужен root). Всё управляется с пульта. Можно скачать серию и досмотреть её без интернета с того места, где остановился.',
      ),
      repo: 'https://github.com/js2me/Volkino',
      action: { name: download, url: 'https://github.com/js2me/Volkino/releases/latest' },
    },
  ];
}
