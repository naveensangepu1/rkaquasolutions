import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Fraunces with its optical-size axis, so large headings get the sharp display cut
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/outfit';
import './styles/global.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
