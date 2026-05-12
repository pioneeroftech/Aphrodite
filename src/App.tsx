import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import SystemsPage from './pages/SystemsPage'
import IntelPage from './pages/IntelPage'
import CollectivePage from './pages/CollectivePage'
import StrategyPage from './pages/StrategyPage'
import InquiryPage from './pages/InquiryPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/systems" element={<SystemsPage />} />
      <Route path="/intel" element={<IntelPage />} />
      <Route path="/collective" element={<CollectivePage />} />
      <Route path="/strategy" element={<StrategyPage />} />
      <Route path="/inquiry" element={<InquiryPage />} />
    </Routes>
  )
}
