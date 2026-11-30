import {
  FitText,
  useTemplateVal,
} from '@dsplay/react-template-utils';
import './style.sass';
import Icon from '../icon';

function Main() {
  const iconName = useTemplateVal('icon');
  const alertMessage = String(useTemplateVal('alert_message', '') || '').trim();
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
