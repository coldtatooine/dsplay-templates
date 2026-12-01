import { useTranslation } from 'react-i18next';
import {
  FitText,
  useMedia,
} from '@dsplay/react-template-utils';
import TideChart from '../tidechart';
import upcomingTides from '../../util/upcoming-tides';
import OSMap from '../osmap';
import SolarData from '../solardata';
import WindData from '../winddata';
import './style.sass';

function Main() {
  const { t } = useTranslation();
  // the `tide/1` answer of the DSPLAY player gateway: nothing is fetched here and no key is configured
  const { result } = useMedia();
  const data = result || {};
  return (
    <div className="main">
      <div className="flex flex-row h-full">
        <div className="h-screen w-full grid grid-cols-3 grid-rows-12 gap-4 rounded-lg">
          <div className="h-20 row-span-1 col-span-3 w-full rounded-lg bg-cyan-800">
            <h1 className="h-16 p-2 tide-title">
              <FitText>
                {`— ${t('Tide Chart')} —`}
              </FitText>
            </h1>
          </div>
          <div className="row-span-5 col-span-3 rounded-lg ds-card p-6">
            <TideChart tides={upcomingTides(data.tides)} />
          </div>
          <div className="row-span-5 rounded-lg ds-card">
            <SolarData uv={data.uv} />
          </div>
          <div className="row-span-5 rounded-lg ds-card">
            <OSMap place={data.place} />
          </div>
          <div className="row-span-5 rounded-lg ds-card place-content-center">
            <WindData wind={data.wind} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
