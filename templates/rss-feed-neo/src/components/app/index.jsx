import { useEffect, useMemo } from 'react';
import { I18nextProvider, useTranslation } from 'react-i18next';
import { Loader, useConfig, useMedia } from '@dsplay/react-template-utils';
import News from '../news';
import ShowProgress from '../show-progress';
import i18n from '../../i18n';
import ViewContext from '../../hooks/view-context';
import useSettings from '../../hooks/use-settings';
import useStage from '../../hooks/use-stage';
import useLogo from '../../hooks/use-logo';
import { validLogoUrl } from '../../util/logo-url';
import { feedStories } from '../../util/feed';
import './style.sass';
import '../../entrance.css';

// @font-face's are in fonts.sass: one face (regular) of each family, the only ones drawn
const fonts = [
  { family: 'Oswald', weight: 400 },
  { family: 'Roboto Condensed', weight: 400 },
];

function Screen() {
  const config = useConfig();
  const { i18n: i18nInstance } = useTranslation();
  const settings = useSettings();
  const stage = useStage();
  const [lng] = String((config && config.locale) || 'en').split('_');

  // In an effect, not while rendering: changing the language re-renders every component that uses useTranslation.
  useEffect(() => {
    i18nInstance.changeLanguage(lng);
  }, [i18nInstance, lng]);

  // the logo is resolved by useLogo (8 s timeout, never blocks the screen), so the Loader does not wait for it
  const logo = useLogo(settings.logoSources);
  const media = useMedia();
  // the feed's circle: the operator's logo, then the channel's own (the gateway body carries it), else the default RSS icon
  const channelLogo = validLogoUrl(media && media.result && media.result.data && media.result.data.logo);
  const feedSources = useMemo(
    () => [...settings.feedLogoSources, channelLogo].filter((src, i, list) => src && list.indexOf(src) === i),
    [settings.feedLogoSources, channelLogo],
  );
  const feedLogo = useLogo(feedSources);
  const view = useMemo(
    () => ({
      theme: settings.theme, stage, settings, remPx: stage.remPx, logo, feedLogo,
    }),
    [settings, stage, logo, feedLogo],
  );
  // the photo of the first story is the picture of the first frame; the Loader never waits for it past its 4 s cap, and the photo's box is
  // reserved (fixed size in rem) so a late photo only fades in
  const leadImage = useMemo(() => {
    const [lead] = feedStories(media, config);
    return lead && lead.image ? [lead.image] : [];
  }, [media, config]);
  // the photo drifts closer on one news and away on the next
  const kenBurns = (Number(media && media.iteration) || 0) % 2 === 0 ? 'kb-a' : 'kb-b';
  const surface = { backgroundColor: settings.theme.base };

  return (
    <ViewContext.Provider value={view}>
      <Loader
        reveal
        fonts={fonts}
        images={leadImage}
      >
        <div className={`app format-${stage.format}${settings.animationEnabled ? ` animated ${kenBurns}` : ''}`} style={surface}>
          <div
            className="stage"
            style={{ width: `${stage.w}rem`, height: `${stage.h}rem`, color: settings.theme.text }}
          >
            <News />
          </div>
          {settings.animationEnabled && <ShowProgress />}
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
