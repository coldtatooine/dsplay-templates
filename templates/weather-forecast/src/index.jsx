import { createRoot } from 'react-dom/client';
import App from './components/app';

import './index.sass';
import './fonts.sass';

const container = document.getElementById('root');
createRoot(container).render(<App />);
