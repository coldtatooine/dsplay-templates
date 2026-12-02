import { useState, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import moment from 'moment';
import {
  LoaderContext,
  useTemplateVal,
  useConfig,
  useInterval,
  useScreenInfo,
  screen,
} from '@dsplay/react-template-utils';
import City from '../city';
import './style.sass';
import clockOffset from '../../utils/clock-offset';
import { BANNER_MARGIN_VW, LOCAL_CITY } from '../../utils/constants';
import gridLayout from '../../utils/grid-layout';
import usableImage from '../../utils/usable-image';

function Main() {
  const context = useContext(LoaderContext);
  const {
    tasksResults: [
      cities,
    ],
  } = context;
  const { t } = useTranslation();

  const brandImage = usableImage(useTemplateVal('brand'));
  const background = usableImage(useTemplateVal('background'));
  const { screenFormat, w, h } = useScreenInfo();

  let maxCities = brandImage ? 7 : 8;
  if (screenFormat === screen.SQUARE) {
    maxCities -= 4;
  } else if (screenFormat === screen.V_BANNER || screenFormat === screen.H_BANNER) {
    maxCities += 1;
  }

  const shownCities = cities.slice(0, maxCities);
  // every city (and the brand) takes one equal cell; the grid fits their number to the shape of the screen
  const layout = gridLayout(shownCities.length + (brandImage ? 1 : 0), w, h);
  // the horizontal banner keeps a margin on both sides, so the first and the last clock never touch the edge of the screen: the cells share what is left
  const banner = screenFormat === screen.H_BANNER;
  const cellStyle = {
    width: banner ? `calc((100vw - ${BANNER_MARGIN_VW * 2}vw) * ${layout.cellWidthPercent / 100})` : `${layout.cellWidthPercent}vw`,
    height: `${layout.cellHeightPercent}vh`,
  };
  const clockStyle = { width: `${layout.clockPercent}%` };
  const cityStyle = { height: `${layout.cityPercent}%` };
  const dateStyle = { height: `${layout.datePercent}%` };

  // The player says what time it is (the server's), so a device with a wrong clock still shows the right hour.
  const { timestamp } = useConfig();
  const [offset] = useState(() => clockOffset(timestamp));
  const now = () => moment(Date.now() + offset);

  const [date, setDate] = useState(now);

  useInterval(() => setDate(now()), 1000);

  return (

    <div
      className={`main ${useTemplateVal('theme')}`}
      style={background ? { backgroundImage: `url(${background})` } : undefined}
    >
      <div className="ds-container" style={banner ? { boxSizing: 'border-box', padding: `0 ${BANNER_MARGIN_VW}vw` } : undefined}>
        {
          brandImage
          && (
            <div className="ds-grid-item brand-box ds-center hsidden-square" style={cellStyle}>
              <div className="brand " style={{ backgroundImage: `url(${brandImage})` }} />
            </div>
          )
        }

        {
           

          shownCities.map((city, i) => (

            <City
              key={`${city.name}:${i}`}
              {...city}
              date={date}
              cellStyle={cellStyle}
              clockStyle={clockStyle}
              cityStyle={cityStyle}
              dateStyle={dateStyle}
              side={banner}
              clockClassName={city.name === LOCAL_CITY ? 'local-timezone' : ''}
              name={city.name === LOCAL_CITY ? t('Local Time') : city.name}
            />
          ))

        }

      </div>
    </div>
  );
}

export default Main;
