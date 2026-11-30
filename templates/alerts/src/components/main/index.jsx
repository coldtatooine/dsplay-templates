import {
  FitText,
  useMedia,
  useTemplateVal,
} from '@dsplay/react-template-utils';
import './style.sass';
import Icon from '../icon';
import alertContent from '../../utils/alert-content';

function Main() {
  const media = useMedia();
  // the media's own fields; the template variables are what an alert made before them kept
  const { icon: iconName, message: alertMessage } = alertContent(media, useTemplateVal('icon'), useTemplateVal('alert_message', ''));
  const hasMessage = alertMessage.length > 0;
  return (
    <div className={`flex-container${hasMessage ? '' : ' no-message'}`}>
      <div className="item1">
        <Icon name={iconName} />
      </div>
      {hasMessage && (
        <div className="item2">
          <div className="alert-text">
            <FitText>
              <h1>{alertMessage}</h1>
            </FitText>
          </div>
        </div>
      )}
    </div>

  );
}

export default Main;
