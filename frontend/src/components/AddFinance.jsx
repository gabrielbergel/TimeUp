import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function AddFinance({ onFinanceAdded, onCancel }) {
  // Adicionando a variável dinâmica para a API
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
  
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const { currentUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = {
      title,
      amount: parseFloat(amount),
      dueDate: new Date(dueDate).toISOString(),
      paymentStatus: 'pending',
      splitBetween: []
    };

    try {
      const token = await currentUser.getIdToken();

      // Substituindo o localhost fixo pela variável API_URL
      const response = await fetch(`${API_URL}/finances/`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error('Erro ao registrar despesa');

      onFinanceAdded(); 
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
        <label className="block text-sm font-medium text-gray-700">Descrição</label>
        <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)}
          className="mt-1 w-full p-2 border rounded-md" placeholder="Ex: Aluguel" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Valor (R$)</label>
        <input type="number" step="0.01" required value={amount} onChange={(e) => setAmount(e.target.value)}
          className="mt-1 w-full p-2 border rounded-md" placeholder="0.00" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Vencimento</label>
        <input type="datetime-local" required value={dueDate} onChange={(e) => setDueDate(e.target.value)}
          className="mt-1 w-full p-2 border rounded-md" />
      </div>
      <div className="flex justify-end space-x-2 pt-4">
        <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-100 rounded-md">Cancelar</button>
        <button type="submit" disabled={loading} className="px-4 py-2 bg-yellow-600 text-white rounded-md">
          {loading ? 'Salvando...' : 'Registrar Conta'}
        </button>
      </div>
    </form>
  );
}