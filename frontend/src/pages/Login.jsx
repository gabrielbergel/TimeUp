import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import logo from './logo.jpg';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setError('');
      await login(email, password);
      navigate('/dashboard'); 
    } catch (err) {
      setError('Falha ao fazer login. Verifique suas credenciais.');
    }
  }

  async function handleGoogleLogin() {
    try {
      setError('');
      await loginWithGoogle();
      navigate('/dashboard'); 
    } catch (err) {
      setError('Falha ao autenticar com o Google.');
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="px-8 py-6 mt-4 text-left bg-white shadow-lg rounded-xl w-full max-w-md">
        
        {/* ESPAÇO PARA LOGO CORRIGIDO E MAIOR */}
        <div className="flex justify-center mb-6">
          <img 
            src={logo} 
            alt="TimeUp Logo" 
            className="w-40 h-auto rounded-2xl shadow-md" 
          />
        </div>

        <h3 className="text-2xl font-bold text-center text-gray-800">Entrar no TimeUp</h3>
        
        {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}
        
        <button 
          onClick={handleGoogleLogin}
          type="button"
          className="w-full flex items-center justify-center gap-3 px-4 py-2 mt-6 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Logo do Google" className="w-5 h-5" />
          Entrar com o Google
        </button>

        <div className="relative flex items-center justify-center mt-6 mb-2">
          <div className="border-t w-full border-gray-200"></div>
          <span className="bg-white px-3 text-xs text-gray-400 absolute">OU</span>
        </div>

        <form onSubmit={handleSubmit} className="mt-4">
          <div className="mt-4">
            <label className="block text-gray-700 font-medium text-sm">Email</label>
            <input 
              type="email" 
              placeholder="seu@email.com" 
              required
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>
          <div className="mt-4">
            <label className="block text-gray-700 font-medium text-sm">Senha</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              required
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>
          <div className="flex items-baseline justify-between mt-6">
            <button type="submit" className="px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 w-full transition-colors font-medium">
              Login com E-mail
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}