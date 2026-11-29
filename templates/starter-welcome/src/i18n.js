import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// i18next's default export is the same instance whose methods (use/init/...) are
// individually re-exported by name, so this is a known false positive.
// eslint-disable-next-line import/no-named-as-default-member
i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translations: {
          'YOUR LOGO': 'YOUR LOGO',
        },
      },
      pt: {
        translations: {
          'YOUR LOGO': 'SEU LOGO',
        },
      },
      es: {
        translations: {
          'YOUR LOGO': 'SU LOGO',
        },
      },
      it: {
        translations: {
          'YOUR LOGO': 'IL TUO LOGO',
        },
      },
      de: {
        translations: {
          'YOUR LOGO': 'IHR LOGO',
        },
      },
      nl: {
        translations: {
          'YOUR LOGO': 'UW LOGO',
        },
      },
    },
    lng: 'en',
    fallbackLng: 'en',
    debug: false,

    ns: ['translations'],
    defaultNS: 'translations',

    keySeparator: false, // we use content as keys

    interpolation: {
      escapeValue: false, // not needed for react!!
    },
  });

export default i18n;
