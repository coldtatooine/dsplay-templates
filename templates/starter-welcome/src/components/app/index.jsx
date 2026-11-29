import { I18nextProvider } from 'react-i18next';
import { Loader, useTemplateVal } from '@dsplay/react-template-utils';
import Slide from '../slide';
import i18n from '../../i18n';
import useLanguage from '../../hooks/use-language';
import { assetUrl } from '../../util/asset-value';

// fonts to preload, one entry per weight the slide draws
// @font-face's come from @fontsource/inter (see src/fonts.js)
const fonts = [400, 500, 600, 700].map((weight) => ({ family: 'Inter', weight }));

function App() {
  const logo = assetUrl(useTemplateVal('logo', ''));
  const language = useLanguage();

  // images to preload: the logo, when one is set
  const images = logo ? [logo] : [];

  i18n.changeLanguage(language);

  return (
    <I18nextProvider i18n={i18n}>
      <Loader reveal fonts={fonts} images={images}>
        <Slide />
      </Loader>
    </I18nextProvider>
  );
}

export default App;
