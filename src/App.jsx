import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Create from './pages/Create.jsx'
import Load from './pages/Load.jsx'
import StageSelect from './pages/StageSelect.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create" element={<Create />} />
      <Route path="/load" element={<Load />} />
      <Route path="/select" element={<StageSelect />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
