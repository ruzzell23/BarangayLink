import { Navigate, Route, Routes } from 'react-router'
import AdminPortal from '../features/admin/AdminPortal.jsx'
import ResidentPortal from '../features/resident/ResidentPortal.jsx'

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/resident" replace />} />
      <Route path="/resident/*" element={<ResidentPortal />} />
      <Route path="/admin/*" element={<AdminPortal />} />
      <Route path="*" element={<Navigate to="/resident" replace />} />
    </Routes>
  )
}
