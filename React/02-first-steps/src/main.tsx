import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// import "./index.css";
import { FirstStepApp } from './FirstStepApp.tsx';
import { MyAwesomeApp } from './MyAwesomeApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FirstStepApp />
    <MyAwesomeApp />
  </StrictMode>
);
