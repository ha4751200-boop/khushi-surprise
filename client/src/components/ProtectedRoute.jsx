import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('khushi-token') : null;
  return token ? children : <Navigate to="/auth" replace />;
}
