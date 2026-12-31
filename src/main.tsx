import '@noah-eunsoo/react-ui/fonts.css';
import '@noah-eunsoo/react-ui/tokens.css';
import './theme.css'; // 서비스 테마. 반드시 마지막
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
