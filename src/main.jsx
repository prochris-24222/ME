import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { DateProvider } from './context/DateContext';
import App from './App';
import './styles/main.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <DateProvider>
        <App />
      </DateProvider>
    </HashRouter>
  </React.StrictMode>
);
