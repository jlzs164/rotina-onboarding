import StatusBadge from './StatusBadge.jsx';

export default function TaskCard({ task, onOpen, onChangeStatus }) {
  return (
    <article className={`task-card ${task.status === 'Concluída' ? 'task-complete' : ''}`}>
      <button
        className="task-check"
        type="button"
        aria-label={task.status === 'Concluída' ? 'Voltar para pendente' : 'Marcar como concluída'}
        onClick={() => onChangeStatus(task.id, task.status === 'Concluída' ? 'Pendente' : 'Concluída')}
      >
        {task.status === 'Concluída' ? '✓' : ''}
      </button>
      <button className="task-main" type="button" onClick={() => onOpen(task.id)}>
        <strong>{task.title}</strong>
        <span>{task.category} · {task.type === 'daily' ? 'Diária' : 'Semanal'}{task.type === 'daily' ? ` · ${task.reminderTime}` : task.dueDate ? ` · prazo ${task.dueDate.split('-').reverse().join('/')}` : ''}</span>
      </button>
      <button className="task-status-button" type="button" onClick={() => onChangeStatus(task.id)}>
        <StatusBadge status={task.status} />
      </button>
    </article>
  );
}
