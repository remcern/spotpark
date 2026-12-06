import { Navigate, Outlet } from 'react-router-dom';
import { isAdmin } from './AdminLogin';
export default function RequireAdmin() {
  return isAdmin() ? <Outlet /> : <Navigate to="/admin/giris" replace />;
}
