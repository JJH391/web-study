import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

/**
 * StrictMode는 개발 중 버그를 미리 발견하기 위해
 * 컴포넌트 일부러 2번 실해시킨다.
 * 
 * 프로덕션 빌드에서는 발생하지 않는다.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)