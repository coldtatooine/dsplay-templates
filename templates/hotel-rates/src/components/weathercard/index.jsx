import { FitText } from '@dsplay/react-template-utils';
import './style.sass';

/** The city and the current weather of `media.result` (`city`, `weather: { tempC, icon }`); either may be missing. */
function WeatherCard({ city, weather }) {
  return (
    <div>
      <div className="grid grid-cols-2 items-center">
        <div className="col-span-2 h-10">
          <FitText>{city || ''}</FitText>
        </div>
        <div className="col-span-2 h-24">
          {weather && (
            <div className="col-span-2 flex flex-row justify-between gap-2">
              <div className="h-1/2 w-2/5">
                <img alt="Weather icon" height="100%" width="100%" src={`https://www.weatherbit.io/static/img/icons/${weather.icon}.png`} />
              </div>
              <div className="h-1/2 w-3/5">
                <FitText>{`${Math.round(weather.tempC)}º`}</FitText>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
