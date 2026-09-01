import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import CalendarView from './pages/CalendarView'; 

// Importando a logo da pasta pages
import logo from './pages/logo.jpg';

function NavigationBar() {
  const { currentUser } = useAuth();
  
  if (!currentUser) return null;

  return (
    <nav className="flex items-center gap-4 p-4 bg-white shadow-sm mb-4 justify-center md:justify-start">
      
      {/* LOGO MINIATURA AJUSTADA */}
      <div className="flex items-center gap-2 mr-4 border-r pr-4">
        <div className="w-10 h-10 flex items-center justify-center rounded-lg overflow-hidden">
          <img src={logo} alt="TimeUp Logo" className="w-full h-full object-contain" />
        </div>
        <span className="font-bold text-xl tracking-tight text-gray-800 hidden md:block">TimeUp</span>
      </div>

      <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
        Dashboard
      </Link>
      <Link to="/calendar" className="text-gray-600 hover:text-purple-600 font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
        Calendário
      </Link>
      <Link to="/history" className="text-gray-600 hover:text-blue-600 font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
        Histórico
      </Link>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <NavigationBar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/calendar" element={<PrivateRoute><CalendarView /></PrivateRoute>} /> 
          <Route path="/history" element={<PrivateRoute><History /></PrivateRoute>} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;