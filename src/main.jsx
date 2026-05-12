import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { I18nProvider } from './context/I18nContext';
import { AuthProvider } from './context/AuthContext';
import App from './App.jsx';
import './index.css';

// Creamos el cliente para React Query (necesario para la ISS)

const queryClient = new QueryClient(); //

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </I18nProvider>
    </QueryClientProvider>
  </StrictMode>
); //