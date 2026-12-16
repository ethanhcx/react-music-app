import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { AlbumsProvider } from './context/AlbumsContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AlbumsProvider>
      <App />
    </AlbumsProvider>
  </BrowserRouter>,
);
