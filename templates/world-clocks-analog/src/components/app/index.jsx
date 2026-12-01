import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import {
  Loader, useMedia, useTemplateVal, useScreenInfo, useConfig,
} from '@dsplay/react-template-utils';
import Main from '../main';
import i18n from '../../i18n';
import { loadData } from '../../services/time-zones';
import citiesOf from '../../utils/cities-of';
import usableImage from '../../utils/usable-image';
import './style.sass';

// fonts to preload
// @font-face's must be defined in fonts.sass or another in-use style file
const fonts = [
  'Roboto Condensed',
  'Oswald',
];

function useCities(v, i) {
  return useTemplateVal(`city_${i + 1}`);
}

function App() {
  const brand = usableImage(useTemplateVal('brand'));
  const bg = usableImage(useTemplateVal('background'));
  const { locale } = useConfig();

  // images to preload
  const images = [brand, bg];

  // the cities are the media's own (city_01..city_08); a media made before kept them in the template variables (city_1..city_8)
  const templateCities = new Array(8).fill(1).map(useCities);
  const cities = citiesOf(useMedia(), templateCities);

  // other tasks (Promises) to run during template intro
  const tasks = [
    loadData(cities),
  ];

  const { screenFormat } = useScreenInfo();

  const [lng] = (locale || 'en').split('_');

  useEffect(() => {
    i18n.changeLanguage(lng);
  }, [lng]);

  return (
    <I18nextProvider i18n={i18n}>
      <Loader
        reveal
        fonts={fonts}
        images={images}
        tasks={tasks}
      >
        <div className={`app fade-in ${screenFormat}`}>
          <Main />
        </div>
      </Loader>
    </I18nextProvider>
  );
}

export default App;
