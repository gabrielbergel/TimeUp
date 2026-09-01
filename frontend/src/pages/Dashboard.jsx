import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useTimeUpData } from '../hooks/useTimeUpData';
import Modal from '../components/Modal';
import AddTask from '../components/AddTask';
import AddFinance from '../components/AddFinance';

// Importando a logo que está na mesma pasta
import logo from './logo.jpg';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export default function Dashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const { tasks, finances, loading, refreshData } = useTimeUpData();

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isFinanceModalOpen, setIsFinanceModalOpen] = useState(false);

  const handleCompleteTask = async (taskId) => {
    try {
      const token = await currentUser.getIdToken(); 
      await fetch(`${API_URL}/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ status: 'completed' })
      });
      refreshData(); 
    } catch (err) {
      alert("Erro ao concluir");
    }
  };

  const handlePayFinance = async (financeId) => {
    try {
      const token = await currentUser.getIdToken(); 
      await fetch(`${API_URL}/finances/${financeId}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ paymentStatus: 'paid' }) 
      });
      refreshData();
    } catch (err) {
      alert("Erro ao pagar");
    }
  };

  const now = new Date();
  const threeDaysFromNow = new Date();
  threeDaysFromNow.setDate(now.getDate() + 3);

  const academicTasks = tasks
    .filter(t => t.category === 'academic' && t.status !== 'completed')
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    .slice(0, 3);

  const nextHomeTask = tasks
    .filter(t => t.category === 'home' && t.status !== 'completed')
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))[0] || null;

  const urgentFinances = finances
    .filter(f => f.paymentStatus === 'pending' && new Date(f.dueDate) >= now && new Date(f.dueDate) <= threeDaysFromNow)
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  const formatDate = (dateString) => {
    return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).format(new Date(dateString));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        <header className="flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          
          {/* ESPAÇO PARA LOGO NO DASHBOARD AJUSTADO */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 flex items-center justify-center rounded-xl overflow-hidden shadow-sm">
              <img src={logo} alt="TimeUp Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Painel do Estudante</h1>
              <p className="text-sm text-gray-500">Logado como: {currentUser.email}</p>
            </div>
          </div>

          <button onClick={handleLogout} className="mt-4 md:mt-0 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100">
            Sair da Conta
          </button>
        </header>

        <div className="flex flex-wrap gap-4 mt-6">
          <button onClick={() => setIsTaskModalOpen(true)} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm transition-colors">
            + Nova Tarefa
          </button>
          <button onClick={() => setIsFinanceModalOpen(true)} className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 shadow-sm transition-colors">
            + Registrar Conta
          </button>
          
          <button onClick={() => navigate('/calendar')} className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 shadow-sm transition-colors ml-auto">
            📅 Ver Calendário Completo
          </button>
        </div>

        {loading && <div className="text-center py-20">Carregando...</div>}

        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center"><div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3">A</div> Urgências Acadêmicas</h2>
              <div className="space-y-3">
                {academicTasks.length === 0 ? <p className="text-sm text-gray-500">Nenhuma tarefa urgente.</p> : academicTasks.map(task => (
                  <div key={task.id} className="p-3 border border-blue-50 rounded-lg bg-blue-50/30 flex justify-between items-center group">
                    <div>
                      <h3 className="font-medium text-gray-800">{task.title}</h3>
                      <p className="text-xs text-red-500 mt-1">Prazo: {formatDate(task.deadline)}</p>
                    </div>
                    <button onClick={() => handleCompleteTask(task.id)} className="opacity-0 group-hover:opacity-100 p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-600 hover:text-white" title="Concluir">✓</button>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center"><div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center mr-3">C</div> Próxima Limpeza</h2>
              {nextHomeTask ? (
                <div className="p-4 border border-green-100 rounded-lg bg-green-50 group">
                  <h3 className="font-semibold text-gray-800 text-lg">{nextHomeTask.title}</h3>
                  <p className="text-sm text-gray-600 mt-2">Data: {formatDate(nextHomeTask.deadline)}</p>
                  <button onClick={() => handleCompleteTask(nextHomeTask.id)} className="mt-4 w-full py-2 bg-green-200 text-green-800 rounded-md font-medium hover:bg-green-600 hover:text-white">Marcar como Feita</button>
                </div>
              ) : <p className="text-sm text-gray-500">Nenhuma pendência.</p>}
            </section>

            <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center"><div className="w-8 h-8 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center mr-3">R$</div> Contas (3 dias)</h2>
              <div className="space-y-3">
                {urgentFinances.length === 0 ? <p className="text-sm text-gray-500">Nenhuma conta vencendo.</p> : urgentFinances.map(finance => (
                  <div key={finance.id} className="p-3 border border-yellow-100 rounded-lg bg-yellow-50 flex justify-between items-center group">
                    <div>
                      <h3 className="font-medium text-gray-800">{finance.title}</h3>
                      <p className="text-xs text-gray-500 mt-1">Vence: {formatDate(finance.dueDate)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-red-600">R$ {finance.amount.toFixed(2)}</span>
                      <button onClick={() => handlePayFinance(finance.id)} className="hidden group-hover:block px-3 py-1 bg-green-500 text-white text-xs font-bold rounded">Pagar</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        <Modal isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} title="Nova Tarefa">
          <AddTask onCancel={() => setIsTaskModalOpen(false)} onTaskAdded={() => { setIsTaskModalOpen(false); refreshData(); }} />
        </Modal>
        <Modal isOpen={isFinanceModalOpen} onClose={() => setIsFinanceModalOpen(false)} title="Nova Conta">
          <AddFinance onCancel={() => setIsFinanceModalOpen(false)} onFinanceAdded={() => { setIsFinanceModalOpen(false); refreshData(); }} />
        </Modal>

      </div>
    </div>
  );
}