import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ACTIVE_PACKAGE } from './config/site.ts';
import './index.css';

document.documentElement.dataset.theme = ACTIVE_PACKAGE;

createRoot(document.getElementById('root')!).render(<App />);
