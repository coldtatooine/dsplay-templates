import { useTranslation } from 'react-i18next';
import { reliefShadow } from '../../utils/theme';
import './style.sass';

/**
 * The company logo tile (14 x 7 rem, elevated 1), centred on the top band. The logo is optional and there is no default one:
 * upload -> link -> nothing (the parent drops the band when `logo.status` is 'none'). While the operator's logo loads (max 8 s)
 * the tile is reserved and empty.
 */
function Logo({ logo, look, background, flat = false }) {
  const { t } = useTranslation();
  const loading = logo.status === 'loading';
  if (logo.status === 'none') {
    return null;
  }
  return (
    <div
      className="logo-tile"
      style={{
        backgroundColor: background,
        boxShadow: flat ? 'none' : reliefShadow(look, 'elevated1'),
        visibility: loading ? 'hidden' : 'visible',
      }}
    >
      {!loading && <img alt={t('Company')} src={logo.src} />}
    </div>
  );
}

export default Logo;
