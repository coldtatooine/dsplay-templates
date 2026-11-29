import { useTranslation } from 'react-i18next';
import { useView } from '../../hooks/view-context';
import { barShadow, reliefShadow } from '../../util/theme';
import './style.sass';

/**
 * The company logo tile (extreme right). Optional: it exists only when the operator gave a logo (upload or link); with none, or when it
 * fails to load, there is no tile. While the logo loads (max 8 s) the tile is reserved and empty.
 */
function Company() {
  const { t } = useTranslation();
  const { settings, stage, logos } = useView();
  const { theme } = settings;

  const loading = logos.company.status === 'loading';
  if (!settings.showLogo || (!loading && logos.company.status !== 'ok')) {
    return null;
  }
  const src = logos.company.src;
  const background = settings.logoBackground;
  const tile = {
    backgroundColor: background,
    boxShadow: (stage.set === 'a' || stage.set === 'b' || stage.set === 'v')
      ? barShadow(theme, 'elevated1', stage.set)
      : reliefShadow(theme, 'elevated1'),
    borderRadius: settings.rounded ? '1.2rem' : '0.4rem',
    visibility: loading ? 'hidden' : 'visible',
  };

  return (
    <div className="company" style={tile}>
      {!loading && <img alt={t('Company')} src={src} />}
    </div>
  );
}

export default Company;
