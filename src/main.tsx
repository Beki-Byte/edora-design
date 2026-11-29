import { createRoot } from 'react-dom/client';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/manrope';
import './fx/fx.css';
import './styles.css';
import App from './App';
import { StoreProvider } from './lib/store';

// Kein StrictMode: die Szenen werden genau einmal aufgebaut (ein Canvas pro Bühne).
createRoot(document.getElementById('root')!).render(
  <StoreProvider>
    <App />
  </StoreProvider>,
);
