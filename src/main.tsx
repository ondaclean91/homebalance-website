import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';

// 유입경로 기억: 인스타 광고로 들어온 고객은 견적 접수 때 '인스타 견적'으로 표시
// (링크에 ?src=insta 또는 utm_source=instagram, 인스타 앱 안의 브라우저, 인스타에서 넘어온 경우)
try {
  const q = new URLSearchParams(window.location.search);
  const tag = `${q.get('src') || ''} ${q.get('utm_source') || ''}`.toLowerCase();
  const fromInsta = /insta|^ig\b|\big\b/.test(tag) || /Instagram/i.test(navigator.userAgent) || /instagram\.com/i.test(document.referrer);
  if (fromInsta) sessionStorage.setItem('hb_src', 'insta');
} catch {}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
