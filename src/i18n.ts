// The optional route prefix generates both /… and /ru/… at build time.
export const getStaticPaths = () => [
  { params: { lang: undefined } },
  { params: { lang: 'ru' } },
];

export type Translate = (english: string, russian: string) => string;

export function i18n(lang?: string) {
  const t: Translate = (en, ru) => lang === 'ru' ? ru : en;
  return {
    t,
    lang: t('en', 'ru'),
    home: t('/', '/ru/'),
    name: t('Sergey Volkov', 'Сергей Волков'),
    city: t('Nizhny Novgorod', 'Нижний Новгород'),
    resume: t('Résumé', 'Резюме'),
    resumeTitle: t('Résumé (PDF, in Russian)', 'Резюме (PDF)'),
  };
}
