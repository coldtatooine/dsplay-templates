import { useEffect, useMemo } from 'react';
import { I18nextProvider } from 'react-i18next';
import { Loader, useConfig, useMedia } from '@dsplay/react-template-utils';
import i18n from '../../i18n';
import ViewContext from '../../hooks/view-context';
import useStage from '../../hooks/use-stage';
import { readWeather } from '../../util/weather';
import Now from '../now';
import Days from '../days';
import BarH from '../bar-h';
import BarV from '../bar-v';
import BarVT from '../bar-vt';
import Unavailable from '../unavailable';
import './style.sass';
import '../../entrance.css';

// fonts to preload (the @font-face's are in fonts.sass)
const fonts = ['Roboto Light', 'Roboto Regular'];

function Body({ format }) {
  switch (format) {
    case 'bar-h':
      return <BarH />;
    case 'bar-v':
      return <BarV />;
    case 'bar-vt':
      return <BarVT />;
    default:
      return (
        <div className="full">
          <Now />
          <Days columns={format === 'square' || format === 'wide'} />
        </div>
      );
  }
}

function Screen() {
  const { locale } = useConfig();
  const media = useMedia();
  const stage = useStage();
  const [lng] = (locale || 'en').split('_');

  useEffect(() => {
    i18n.changeLanguage(lng);
  }, [lng]);

  const weather = useMemo(() => readWeather(media, new Date()), [media]);
  const view = useMemo(() => ({ stage, weather, locale: locale || 'en' }), [stage, weather, locale]);

  return (
    <ViewContext.Provider value={view}>
      <Loader reveal fonts={fonts}>
        <div className={`app format-${stage.format}`}>
          {weather.ok ? <Body format={stage.format} /> : <Unavailable />}
        </div>
      </Loader>
    </ViewContext.Provider>
  );
}

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <Screen />
    </I18nextProvider>
  );
}

export default App;
