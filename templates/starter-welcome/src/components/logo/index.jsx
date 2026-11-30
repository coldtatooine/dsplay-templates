import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTemplateVal } from '@dsplay/react-template-utils';
import { assetUrl } from '../../util/asset-value';
import './style.sass';

// The uploaded logo, or a dashed "YOUR LOGO" slot that invites the owner to add one. An image
// that fails to load also falls back to the slot rather than leaving a broken image.
function Logo() {
  const { t } = useTranslation();
  const logo = assetUrl(useTemplateVal('logo', ''));
  const [failed, setFailed] = useState(false);

  if (logo && !failed) {
    return (
      <div className="logo">
        <img className="logo-image" src={logo} alt="" onError={() => setFailed(true)} />
      </div>
    );
  }

  return (
    <div className="logo logo-placeholder">
      <span>{t('YOUR LOGO')}</span>
    </div>
  );
}

export default Logo;
