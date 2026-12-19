import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

// index.html의 id="root" 요소에 App 컴포넌트를 표시합니다.
const root = createRoot(document.getElementById('root'));
root.render(<App />);
