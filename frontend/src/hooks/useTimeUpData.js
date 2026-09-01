import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export function useTimeUpData() {
  const [tasks, setTasks] = useState([]);
  const [finances, setFinances] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  const refreshData = async () => {
    // Se o usuário não existir, não tentamos buscar, mas cancelamos o loading
    if (!currentUser) {
      setLoading(false);
      return;
    }

    setLoading(true);

    try {
      const token = await currentUser.getIdToken();
      const headers = {
        'Authorization': `Bearer ${token}`
      };

      const [tRes, fRes] = await Promise.all([
        fetch(`${API_URL}/tasks/`, { headers }),
        fetch(`${API_URL}/finances/`, { headers })
      ]);

      // VALIDAÇÃO CRUCIAL: Se o backend recusar o acesso, barramos aqui!
      if (!tRes.ok || !fRes.ok) {
        throw new Error("Erro de autorização do Backend. O Token foi recusado.");
      }

      setTasks(await tRes.json());
      setFinances(await fRes.json());
      
    } catch (err) {
      console.error("Falha na comunicação com a API:", err.message);
      // Aqui você poderia criar um estado de 'error' para mostrar na tela se quisesse
    } finally {
      setLoading(false); // Garante que o spinner VAI parar de rodar, dando certo ou errado
    }
  };

  // Colocamos o currentUser como dependência. Assim, assim que o Firebase confirmar
  // a identidade, ele dispara a busca automática.
  useEffect(() => { 
    refreshData(); 
  }, [currentUser]); 

  return { tasks, finances, loading, refreshData };
}