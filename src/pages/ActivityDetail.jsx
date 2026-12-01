import StatusBadge from '../components/StatusBadge.jsx';

export default function ActivityDetail({ task, onBack, onEdit, onChangeStatus, onTogglePause, onDelete }) {
  if (!task) return null;
  const history = [...(task.history || [])].slice(-5).reverse();
  return (
    <div className="app-page">
      <header className="app-topbar with-back"><button className="icon-button" type="button" onClick={onBack} aria-label="Voltar">←</button><div><p className="eyebrow">DETALHES</p><h1>Atividade</h1></div><button className="text-button" type="button" onClick={onEdit}>Editar</button></header>
      <section className="detail-heading"><h2>{task.title}</h2><p>{task.category} · {task.type === 'daily' ? 'Diária' : 'Semanal'} · {task.type === 'daily' ? task.days.map((day) => ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'][day]).join(', ') : task.dueDate || 'Sem prazo'} · {task.reminderTime}</p></section>
      <section className="detail-status-card"><div><span className="muted small-copy">Status atual</span><StatusBadge status={task.status} /></div><button className="button button-secondary" type="button" onClick={onChangeStatus}>Mudar status</button></section>
      <section className="content-section"><h2>Histórico recente</h2><div className="history-list">{history.length ? history.map((item, index) => <div className="history-row" key={`${item.at}-${index}`}><span>{item.label}</span><StatusBadge status={item.status} /></div>) : <p className="muted">Ainda não há atualizações.</p>}</div><p className="muted small-copy">As alterações são registradas apenas nesta demonstração.</p></section>
      <div className="detail-actions"><button className="button button-secondary button-block" type="button" onClick={onTogglePause}>{task.paused ? 'Retomar lembretes' : 'Pausar lembretes'}</button><button className="button button-danger-text button-block" type="button" onClick={onDelete}>Excluir atividade</button></div>
    </div>
  );
}
