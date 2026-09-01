import { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './calendar-custom.css';
import { useTimeUpData } from '../hooks/useTimeUpData';

export default function CalendarView() {
  const { tasks, finances, loading } = useTimeUpData();
  const [selectedDate, setSelectedDate] = useState(new Date());

  const getLocalDateString = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const getTileClassName = ({ date, view }) => {
    if (view !== 'month') return;
    
    const dateStr = getLocalDateString(date);
    
    // Filtra tarefas e finanças do dia
    const dayTasks = tasks.filter(t => t.deadline.startsWith(dateStr));
    const dayFinances = finances.filter(f => f.dueDate.startsWith(dateStr));

    if (dayTasks.length === 0 && dayFinances.length === 0) return null;

    // Filtra apenas o que está pendente
    const pendingTasks = dayTasks.filter(t => t.status !== 'completed');
    const pendingFinances = dayFinances.filter(f => f.paymentStatus !== 'paid');

    // Se tem coisas no dia, mas nada pendente, marca como concluído
    if (pendingTasks.length === 0 && pendingFinances.length === 0) return 'task-completed';
    
    // Mapeia os tipos de pendências do dia
    const pendingTypes = new Set();
    pendingTasks.forEach(t => pendingTypes.add(t.category)); // adiciona 'academic' ou 'home'
    if (pendingFinances.length > 0) pendingTypes.add('finance'); // adiciona 'finance'

    // Se houver mais de um tipo de pendência (ex: conta + prova), usa a classe múltipla
    if (pendingTypes.size > 1) return 'item-multi';
    
    // Retorna a classe específica caso seja apenas um tipo
    if (pendingTypes.has('finance')) return 'finance-pending';
    if (pendingTypes.has('academic')) return 'task-academic';
    if (pendingTypes.has('home')) return 'task-home';

    return null;
  };

  const formatDate = (dateString) => {
    return new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' }).format(new Date(dateString));
  };

  if (loading) {
    return <div className="text-center p-10">Carregando calendário...</div>;
  }

  const selectedDateStr = getLocalDateString(selectedDate);
  const dayTasks = tasks.filter(t => t.deadline.startsWith(selectedDateStr));
  const dayFinances = finances.filter(f => f.dueDate.startsWith(selectedDateStr));

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Agenda Completa</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <Calendar 
            onChange={setSelectedDate} 
            value={selectedDate}
            tileClassName={getTileClassName}
            className="w-full border-none rounded-lg text-lg"
          />
          {/* LEGENDA ATUALIZADA */}
          <div className="mt-6 flex flex-col gap-2 text-sm text-gray-600 border-t pt-4">
            <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-purple-200 border-b-2 border-purple-600"></span> Múltiplas Pendências</div>
            <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-yellow-200 border-b-2 border-yellow-500"></span> Conta Pendente</div>
            <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-blue-200 border-b-2 border-blue-600"></span> Tarefa Acadêmica</div>
            <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-green-200 border-b-2 border-green-600"></span> Tarefa de Casa</div>
            <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-gray-200"></span> Tudo Concluído</div>
          </div>
        </div>

        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b">
            Compromissos do dia {selectedDate.toLocaleDateString('pt-BR')}
          </h2>

          <div className="space-y-6">
            <div>
              <h3 className="font-medium text-gray-600 mb-2">Tarefas ({dayTasks.length})</h3>
              {dayTasks.length === 0 ? (
                <p className="text-sm text-gray-400">Nenhuma tarefa para este dia.</p>
              ) : (
                <div className="space-y-2">
                  {dayTasks.map(task => (
                    <div key={task.id} className={`p-3 rounded-lg flex justify-between items-center ${task.status === 'completed' ? 'bg-gray-200 opacity-60' : 'bg-white shadow-sm border'}`}>
                      <div>
                        <span className="font-semibold text-gray-800">{task.title}</span>
                        <p className="text-xs text-gray-500">Horário: {formatDate(task.deadline)}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${task.status === 'completed' ? 'bg-gray-300' : (task.category === 'academic' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700')}`}>
                        {task.status === 'completed' ? 'Concluída' : (task.category === 'academic' ? 'Acadêmica' : 'Casa')}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="font-medium text-gray-600 mb-2">Contas ({dayFinances.length})</h3>
              {dayFinances.length === 0 ? (
                <p className="text-sm text-gray-400">Nenhuma conta vencendo este dia.</p>
              ) : (
                <div className="space-y-2">
                  {dayFinances.map(finance => (
                    <div key={finance.id} className={`p-3 rounded-lg flex justify-between items-center ${finance.paymentStatus === 'paid' ? 'bg-gray-200 opacity-60' : 'bg-yellow-50 shadow-sm border border-yellow-100'}`}>
                      <div>
                        <span className="font-semibold text-gray-800">{finance.title}</span>
                        <p className="text-xs text-gray-500">Horário: {formatDate(finance.dueDate)}</p>
                      </div>
                      <span className="font-bold text-gray-700">R$ {finance.amount.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}