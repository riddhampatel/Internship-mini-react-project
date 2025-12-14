import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';   // Global CSS (resets + fonts + body)
import './App.css';     // Optional global site-wide styles

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
