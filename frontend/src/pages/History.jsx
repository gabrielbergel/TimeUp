import { useTimeUpData } from '../hooks/useTimeUpData';

export default function History() {
  const { tasks, finances, loading } = useTimeUpData();

  const completedTasks = tasks.filter(t => t.status === 'completed');
  const paidFinances = finances.filter(f => f.paymentStatus === 'paid');

  if (loading) return <div className="p-8 text-center">Carregando histórico...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold text-gray-800">Histórico de Atividades</h1>
      
      <section>
        <h2 className="text-xl font-semibold mb-4 text-blue-600">Tarefas Concluídas</h2>
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {completedTasks.map(t => (
            <div key={t.id} className="p-4 border-b flex justify-between bg-gray-50">
              <span>{t.title}</span>
              <span className="text-xs text-gray-400">Concluído em: {new Date(t.deadline).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4 text-green-600">Contas Pagas</h2>
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {paidFinances.map(f => (
            <div key={f.id} className="p-4 border-b flex justify-between bg-gray-50">
              <span>{f.title}</span>
              <span className="font-bold">R$ {f.amount.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}