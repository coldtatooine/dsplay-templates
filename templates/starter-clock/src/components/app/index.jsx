import { Loader } from '@dsplay/react-template-utils';
import Clock from '../clock';

// fonts to preload, one entry per weight the clock draws
// @font-face's come from @fontsource/inter (see src/fonts.js)
const fonts = [200, 300, 400, 500].map((weight) => ({ family: 'Inter', weight }));

function App() {
  return (
    <Loader reveal fonts={fonts}>
      <Clock />
    </Loader>
  );
}

export default App;
