import { useTranslation } from 'react-i18next';
import { FitText } from '@dsplay/react-template-utils';
import PieChartUVGauge from '../piechartuvgauge';
import currentHour from '../../util/current-hour';

/** The UV index of the hour it is now, from `media.result.uv` (`{ time, index }`, the value as Stormglass gives it). */
const SolarData = ({ uv }) => {
  const { t } = useTranslation();
  const hourData = currentHour(uv);
  const solarData = hourData ? { hours: [{ time: hourData.time, uvIndex: hourData.index === null ? null : { noaa: hourData.index } }] } : null;

  return (
    <div className="flex flex-col items-center">
      {solarData && (
        <div>
          <div className="w-full h-56">
            {solarData.hours.map((hourData) => (
              <div key={hourData.time} className="w-full h-12">
                <div className="w-full h-36 self-center">
                  <PieChartUVGauge
                    valueUV={hourData.uvIndex ? hourData.uvIndex.noaa * 100 : 0}
                  />
                </div>
                <div className="grid grid-flow-row auto-rows-max">
                  <div className="h-16 w-full">
                    <FitText>
                      {hourData.uvIndex ? (hourData.uvIndex.noaa * 100).toFixed(0) : 0}
                    </FitText>
                  </div>
                  <div className="h-8 w-full">
                    <FitText>
                      {t('UV Index now')}
                    </FitText>
                  </div>
                  <div className="h-6 w-full">
                    <FitText>
                      {new Date(hourData.time).toLocaleString()}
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

export default SolarData;
