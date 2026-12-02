import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FitText,
  useConfig,
  useInterval,
  useMedia,
  useTemplate,
  useTemplateVal,
} from '@dsplay/react-template-utils';
import './style.sass';
import ImageCard from '../imagecard';
import { useColor } from '../../utils/colors';
import WeatherCard from '../weathercard';
import DirectionArrows from '../directionarrows';
import {
  exchangeOf, imagesOf, pickImage, roomsOf,
} from '../../utils/hotel-data';

// with more than three photos the cards walk through them
const PHOTO_ROTATION_MS = 8000;

function Room({ room, nameClass, priceClass }) {
  return (
    <>
      <div className={`${nameClass} w-fit font-semibold`}>
        <FitText>{room.name}</FitText>
      </div>
      <div className="h-6 w-fit">
        <FitText>{room.description}</FitText>
      </div>
      <div className={`${priceClass} w-fit`}>
        <FitText>{room.price}</FitText>
      </div>
    </>
  );
}

function Main() {
  const { t } = useTranslation();
  const { locale } = useConfig();
  // `media.result` is the `hotel-rates/1` answer of the DSPLAY player gateway (rooms, exchange card, weather); the photos are the template's own file variables
  const { result } = useMedia();
  const data = result || {};
  const template = useTemplate();
  const hotelLogo = useTemplateVal('logo');
  const primaryCardColor = useColor('primary_card_color');
  const primaryCardFontColor = useColor('primary_card_font_color');
  const secondaryCardColor = useColor('secondary_card_color');
  const secondaryCardFontColor = useColor('secondary_card_font_color');
  const arrowDirection = useTemplateVal('arrow_direction');

  const rooms = roomsOf(data);
  const exchange = exchangeOf(data, locale);
  const images = imagesOf(template);
  const [step, setStep] = useState(0);
  useInterval(() => setStep((current) => current + 1), images.length > 3 ? PHOTO_ROTATION_MS : null);
  const photo = (card) => pickImage(images, card, step);
  const hasWeather = Boolean(data.city) || Boolean(data.weather);

  return (
    <div className="main">
      <div className="flex flex-col h-screen">
        <div className="flex flex-row h-full gap-x-4 p-4">
          {/* Col I */}
          <div className="flex flex-col w-1/2">
            <div className="grid grid-cols-2 grid-rows-3 grid-flow-row gap-4 h-full">
              <div className="col-span-2">
                <ImageCard source={photo(0)} />
              </div>
              {/* Master Room/ Sale Room */}
              <div
                className="grid grid-flow-row justify-start p-4 rounded-lg"
                style={{
                  backgroundColor: secondaryCardColor,
                  color: secondaryCardFontColor,
                }}
              >
                {rooms[0] && <Room room={rooms[0]} nameClass="h-12" priceClass="h-16" />}
              </div>
              <div
                className="row-span-2 p-4 rounded-lg"
                style={{
                  backgroundColor: primaryCardColor,
                  color: primaryCardFontColor,
                }}
              >
                {rooms.slice(1).map((room, index) => (
                  <div key={`${room.name}-${room.price}`} className={`grid grid-flow-row justify-start ${index === 0 ? '' : 'pt-2'}`}>
                    <Room room={room} nameClass="h-8" priceClass="h-9" />
                  </div>
                ))}
              </div>
              <div
                className="flex flex-col items-center p-4 rounded-lg"
                style={{
                  backgroundColor: primaryCardColor,
                  color: primaryCardFontColor,
                }}
              >
                <div
                  className="h-28 w-28 rounded-full"
                  style={{
                    backgroundImage: hotelLogo ? `url(${hotelLogo})` : undefined, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', objectFit: 'cover', backgroundPosition: 'center',
                  }}
                >
                  &nbsp;
                </div>
                <div className="h-8 w-full mt-1">
                  <FitText>{data.counterTitle || ''}</FitText>
                </div>
                <div className="h-9">
                  <DirectionArrows number={arrowDirection} />
                </div>
              </div>
            </div>
          </div>
          {/* Col II */}
          <div className="flex flex-col w-1/2">
            <div className="grid grid-cols-2 grid-rows-3 grid-flow-row gap-4 h-full">
              <div className="row-span-2 rounded-lg">
                <ImageCard source={photo(1)} />
              </div>
              {hasWeather ? (
                <div
                  className="grid grid-flow-row p-4 rounded-lg"
                  style={{
                    backgroundColor: primaryCardColor,
                    color: primaryCardFontColor,
                  }}
                >
                  <WeatherCard city={data.city} weather={data.weather} />
                </div>
              ) : (
                <div className="rounded-lg"><ImageCard source={photo(3)} /></div>
              )}
              <div className="row-span-2 rounded-lg bg-slate-400">
                <ImageCard source={photo(2)} />
              </div>
              {exchange ? (
                <div
                  className="grid grid-flow-row p-4 rounded-lg"
                  style={{
                    backgroundColor: secondaryCardColor,
                    color: secondaryCardFontColor,
                  }}
                >
                  <div className="h-10 max-w-full">
                    <FitText>{exchange.title}</FitText>
                  </div>
                  {exchange.rates.map((rate) => (
                    <div key={rate.code} className="flex flex-row justify-between gap-4">
                      <div className="h-10"><FitText>{t(`currency.${rate.code}`, { defaultValue: rate.code })}</FitText></div>
                      <div className="h-10"><FitText>{rate.text}</FitText></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-lg"><ImageCard source={photo(4)} /></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
