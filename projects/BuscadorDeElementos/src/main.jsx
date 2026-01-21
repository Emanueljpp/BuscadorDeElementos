import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ResultList } from './component/ResultList'
import "./style.css"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ResultList />
  </StrictMode>,
)
