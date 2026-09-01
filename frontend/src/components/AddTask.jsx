import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function AddTask({ onTaskAdded, onCancel }) {
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
  const [title, setTitle] = useState('');
  const [deadline, setDeadline] = useState('');
  const [category, setCategory] = useState('academic');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const { currentUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = {
      title,
      deadline: new Date(deadline).toISOString(),
      category,
      status: 'pending'
    };

    try {
      const token = await currentUser.getIdToken(); 

      // CORREÇÃO: Utilizando a variável API_URL (com crases) no lugar do localhost fixo
      const response = await fetch(`${API_URL}/tasks/`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Erro ao criar tarefa');
      }

      onTaskAdded(); 
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="p-2 bg-red-100 text-red-600 text-sm rounded">{error}</div>}
      <div>
        <label className="block text-sm font-medium text-gray-700">Título da Tarefa</label>
        <input type="text" required minLength={3} value={title} onChange={(e) => setTitle(e.target.value)}
          className="mt-1 w-full p-2 border rounded-md" placeholder="Ex: Prova de Engenharia" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Prazo</label>
        <input type="datetime-local" required value={deadline} onChange={(e) => setDeadline(e.target.value)}
          className="mt-1 w-full p-2 border rounded-md" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Categoria</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 w-full p-2 border rounded-md">
          <option value="academic">Acadêmica</option>
          <option value="home">Casa</option>
        </select>
      </div>
      <div className="flex justify-end space-x-2 pt-4">
        <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-100 rounded-md">Cancelar</button>
        <button type="submit" disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded-md">
          {loading ? 'Salvando...' : 'Salvar Tarefa'}
        </button>
      </div>
    </form>
  );
}