import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { AppProvider } from './app/AppContext';
import { router } from './app/router';
import { installMediaProtection } from './security/media';
import './design/tokens.css';
import './design/global.css';
import './design/ux.css';

installMediaProtection();
const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');

createRoot(root).render(
  <StrictMode>
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  </StrictMode>,
);
