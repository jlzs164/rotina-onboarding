import StatusBadge from '../components/StatusBadge.jsx';

export default function WeeklySummary({ tasks, onBack }) {
  const done = tasks.filter((task) => task.status === 'Concluída');
  const pending = tasks.filter((task) => task.status !== 'Concluída');
  const percent = tasks.length ? Math.round(done.length / tasks.length * 100) : 0;
  return (
    <div className="app-page">
      <header className="app-topbar with-back"><button className="icon-button" type="button" onClick={onBack} aria-label="Voltar">←</button><div><p className="eyebrow">ACOMPANHAMENTO</p><h1>Resumo da semana</h1></div></header>
      <section className="weekly-summary-card"><p className="muted small-copy">Seu progresso</p><strong className="summary-number">{done.length} de {tasks.length}</strong><p>atividades concluídas</p><div className="progress-track"><span style={{ width: `${percent}%` }} /></div><strong>{percent}% concluído</strong></section>
      <section className="content-section"><h2>O que foi feito</h2>{done.length ? <div className="history-list">{done.map((task) => <div className="history-row" key={task.id}><div><strong>{task.title}</strong><p className="muted small-copy">{task.category}</p></div><StatusBadge status={task.status} /></div>)}</div> : <div className="soft-note">As atividades concluídas aparecerão aqui.</div>}</section>
      <section className="content-section"><h2>Ficou para depois</h2>{pending.length ? <div className="history-list">{pending.map((task) => <div className="history-row" key={task.id}><div><strong>{task.title}</strong><p className="muted small-copy">{task.category}</p></div><StatusBadge status={task.status} /></div>)}</div> : <div className="soft-note">Tudo concluído por enquanto. Boa semana!</div>}<div className="encouragement">Uma conversa também ajuda: pergunte o que foi mais fácil ou mais difícil nesta semana.</div></section>
    </div>
  );
}
