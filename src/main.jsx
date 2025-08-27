import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import HotelProvider from './HotelProvider.jsx';
import { store } from './store.jsx';
import { Provider } from 'react-redux';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <HotelProvider>
          <App />
        </HotelProvider>
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
