import { useTranslation } from 'react-i18next';
import { FitText } from '@dsplay/react-template-utils';
import PieChartRoseCompass from '../piechartrosecompass';
import currentHour from '../../util/current-hour';

/** The wind of the hour it is now, from `media.result.wind` (`{ time, speedMs, directionDeg }`). */
const WindData = ({ wind }) => {
  const { t } = useTranslation();
  const hourData = currentHour(wind);
  const windData = hourData ? {
    hours: [{
      time: hourData.time,
      windSpeed: hourData.speedMs === null ? null : { noaa: hourData.speedMs },
      windDirection: hourData.directionDeg === null ? null : { noaa: hourData.directionDeg },
    }],
  } : null;

  return (
    <div className="flex flex-col items-center">
      {windData && (
        <div>
          <div className="w-full pt-3">
            {windData.hours.map((hourData) => (
              <div key={hourData.time} className="w-full">
                <div className="w-full self-center">
                  <PieChartRoseCompass
                    windDirection={hourData.windDirection.noaa}
                  />
                </div>
                <div className="flex flex-wrap -mt-2">
                  <div className="h-10 w-1/2 p-2 items-center">
                    <FitText>
                      {t('Wind velocity')}
                    </FitText>
                  </div>
                  <div className="h-10 w-1/2 p-2 items-center">
                    <FitText>
                      {t('Wind direction')}
                    </FitText>
                  </div>
                  <div className="h-10 w-1/2 p-1 items-center -mt-2">
                    <FitText>
                      {hourData.windSpeed ? `${Math.round((hourData.windSpeed.noaa) * 3.6)} km/h ` : 0}

                    </FitText>
                  </div>
                  <div className="h-10 w-1/2 p-1 items-center -mt-2">
                    <FitText>
                      {
                      hourData.windDirection
                        ? `${Math.round((hourData.windDirection.noaa))} °` : 0
                      }
                    </FitText>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WindData;
