import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PrivateRoute({ children }) {
  const { currentUser } = useAuth();

  // Se não houver usuário logado, redireciona para a página de login
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Se estiver logado, renderiza o componente filho (Dashboard, etc)
  return children;
}