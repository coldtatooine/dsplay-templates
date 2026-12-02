import { FittedText, useTemplateVal, useTemplateBoolVal } from '@dsplay/react-template-utils';
import logo from '../../images/ig-logo.png';

function UserProfile({
  name,
  username,
  pic,
  className,
}) {
  const showLogo = useTemplateBoolVal('show_instagram_icon', true);
  const showInfo = useTemplateBoolVal('show_info', true);

  const primaryColor = useTemplateVal('primary_color', 'white');
  const fullNameColor = useTemplateVal('user_full_name_color', primaryColor);

  const secondaryColor = useTemplateVal('secondary_color', '#FFFF99');
  const screenNameColor = useTemplateVal('user_screen_name_color', secondaryColor);

  // The name and the picture are the account's own, as the service answers them: no template value overrides them (the old `profile_picture` and `user_screen_name`
  // are not read any more; a media that still holds them is shown with the account's).
  const finalName = name;
  const finalPic = pic;

  return (
    <div className={`user-profile ${className}`}>
      <div className="user-picture" style={{ backgroundImage: `url("${finalPic}")` }}>
        {
          showLogo && !showInfo
          && <img className="logo" alt="logo" src={logo} />
        }
      </div>
      <div className="user-info">
        <FittedText className="user-name" style={{ color: fullNameColor }} text={finalName} max={3} min={1.4} />
        <span className="user-screen-name" style={{ color: screenNameColor }}>
          @
          {username}
        </span>
      </div>
    </div>
  );
}

export default UserProfile;
