import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// i18next's default export is the same instance whose methods (use/init/...) are
// individually re-exported by name, so this is a known false positive.
// eslint-disable-next-line import/no-named-as-default-member
i18n
  .use(LanguageDetector)
  .init({
    // we init with resources
    resources: {
      en: {
        translations: {
          Humidity: 'Humidity',
          Wind: 'Wind',
          Sun: 'Sun',
          'Weather unavailable': 'Weather unavailable',
          Today: 'Today',
          Min: 'Min',
          Max: 'Max',
        },
      },
      pt: {
        translations: {
          Humidity: 'Umidade',
          Wind: 'Vento',
          Sun: 'Sol',
          'Weather unavailable': 'Clima indisponível',
          Today: 'Hoje',
          Min: 'Min',
          Max: 'Máx',
        },
      },
      fr: {
        translations: {
          Humidity: 'Humidité',
          Wind: 'Vent',
          Sun: 'Soleil',
          'Weather unavailable': 'Météo indisponible',
          Today: 'Aujourd\'hui',
          Min: 'Min',
          Max: 'Max',
        },
      },
      es: {
        translations: {
          Humidity: 'Humedad',
          Wind: 'Viento',
          Sun: 'Sol',
          'Weather unavailable': 'Clima no disponible',
          Today: 'Hoy',
          Min: 'Min',
          Max: 'Max',
        },
      },
      de: {
        translations: {
          Humidity: 'Luftfeuchte',
          Wind: 'Wind',
          Sun: 'Sonne',
          'Weather unavailable': 'Wetter nicht verfügbar',
          Today: 'Heute',
          Min: 'Min',
          Max: 'Max',
        },
      },
      nl: {
        translations: {
          Humidity: 'Vochtigheid',
          Wind: 'Wind',
          Sun: 'Zon',
          'Weather unavailable': 'Weer niet beschikbaar',
          Today: 'Vandaag',
          Min: 'Min',
          Max: 'Max',
        },
      },
      it: {
        translations: {
          Humidity: 'Umidità',
          Wind: 'Vento',
          Sun: 'Sole',
          'Weather unavailable': 'Meteo non disponibile',
          Today: 'Oggi',
          Min: 'Min',
          Max: 'Max',
        },
      },
    },
    fallbackLng: {
      default: ['en'],
    },
    debug: false,

    // have a common namespace used around the full app
    ns: ['translations'],
    defaultNS: 'translations',

    keySeparator: false, // we use content as keys

    interpolation: {
      escapeValue: false, // not needed for react!!
      formatSeparator: ',',
    },

    react: {
      wait: true,
    },
  });

export default i18n;
