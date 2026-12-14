import { Routes, Route, Navigate } from 'react-router-dom'
import Counter from './pages/Counter.tsx'

function App() {
  return (
    <Routes>
      <Route path="/counter" element={<Counter />} />
      <Route path="*" element={<Navigate to="/counter" replace />} />
    </Routes>
  )
}

export default App
