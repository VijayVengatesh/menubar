// main.jsx (or index.jsx for CRA)
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // Optional
import App from './App';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css'; // Optional

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
