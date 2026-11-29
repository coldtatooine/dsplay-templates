import { useTemplateVal } from '@dsplay/react-template-utils';
import Logo from '../logo';
import './style.sass';

// A title past this many characters steps down a size so a long company name still fits
// on a vertical screen without overflowing.
const LONG_TITLE_LENGTH = 28;

function Slide() {
  const kicker = useTemplateVal('kicker', 'Welcome');
  const title = useTemplateVal('title', 'Your company here');
  const subtitle = useTemplateVal('subtitle', 'Upload your media in DSPlay');

  return (
    <div className="slide">
      <div className="ring ring-outer" />
      <div className="ring ring-inner" />
      <div className="dot" />
      <Logo />
      <div className="copy">
        {kicker && <span className="kicker">{kicker}</span>}
        <h1 className={`title ${title.length > LONG_TITLE_LENGTH ? 'title-long' : ''}`}>{title}</h1>
        {subtitle && <p className="subtitle">{subtitle}</p>}
      </div>
    </div>
  );
}

export default Slide;
