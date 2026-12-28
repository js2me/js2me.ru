# js2me.ru

Персональный сайт и блог Сергея Волкова на [Astro](https://astro.build).

## Разработка

```bash
npm ci
npm run dev
```

Сайт откроется на [localhost:4321](http://localhost:4321).

## Языки

Astro собирает каждую страницу на английском (`/`) и русском (`/ru/`). Порядок языков браузера определяет, нужно ли перейти на русскую версию при первом открытии. Переключатель в шапке сохраняет выбор в `localStorage`. При отключённом JavaScript обе версии доступны по прямым ссылкам.

В `src/pages/[...lang]/` каждая страница экспортирует `getStaticPaths` из `src/i18n.ts`. Для перевода строк используйте `t(english, russian)`.

## Содержимое

- Контакты, опыт работы и стек — `src/data/profile.ts`.
- Избранные проекты — `src/data/featured.ts`, остальные — `src/data/projects.ts`. Разметка каталога — `src/components/projects.astro`, синхронизация меню с прокруткой — `src/components/catalog.ts`.
- Примеры для Swagger создаёт `swagger-typescript-api` при сборке в `src/data/api-examples.ts`.
- [Скриншот из репозитория GitHome](https://github.com/js2me/githome/blob/main/docs/screenshots/code-review.webp) хранится в `src/assets/githome-code-review.webp`.
- Скриншоты [Paseo Browser](https://github.com/js2me/paseo-browser/blob/main/assets/native-desktop.png) и [Paseo Pulse](https://github.com/js2me/paseo-pulse/blob/main/assets/desktop.png), а также [значок Pulse](https://github.com/js2me/paseo-pulse/blob/main/assets/icon.svg) хранятся в `src/assets/`. Описания плагинов — в `src/data/projects.ts`.
- Скриншот `src/assets/volkino-home.webp` снят в [VolKino](https://github.com/js2me/Volkino/tree/b0a84cac53baa6064bfcbaf6fce30b4d51186028) на экране «Подборки» в обычной теме. Для съёмки использовались `npm run dev:mock`, встроенный тестовый каталог и окно 1920×1080. Значок взят из `app/icon-large.png`.
- Логотипы взяты из репозиториев [GitHome](https://github.com/js2me/githome/blob/main/resources/githome-mark.svg), [mobx-web-api](https://github.com/js2me/mobx-web-api/blob/master/docs/public/logo.png) и [swagger-typescript-api](https://github.com/acacode/swagger-typescript-api/blob/feat/typescript-fetch-compiler/pages/public/logo.png).
- Список публикаций — `src/data/blog.ts`. Страницы собственных постов — `src/pages/[...lang]/blog/`.
- Резюме — `public/cv.pdf`. Фотографии — `public/me.jpg` и `public/me-small.jpg`.
- Цвета и типографика — `src/styles/global.css`.
- Сборка аватарки из ASCII — `src/components/portrait.ts`. Объёмные фигуры — `src/components/sculpture.ts`.

## Сборка

```bash
npm run build
npm run preview
```

Готовая статика находится в `dist/`.

## Публикация

При пуше в `main` или ручном запуске [GitHub Actions](.github/workflows/deploy.yml) собирает сайт и публикует `dist/` на GitHub Pages. Доступ по SSH для этого не нужен.

В [Settings → Pages](https://github.com/js2me/js2me.ru/settings/pages) источник публикации — **GitHub Actions**, основной домен — `js2me.ru`. Сайт работает в корне домена, поэтому в Astro не нужен префикс `/js2me.ru/` для путей.

В REG.RU для `@` используются [A-записи GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-an-apex-domain), для `www` — CNAME на `js2me.github.io`. После выпуска сертификата включите **Enforce HTTPS** в настройках Pages.
