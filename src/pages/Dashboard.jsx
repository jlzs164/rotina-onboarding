import TaskCard from '../components/TaskCard.jsx';

const weekDays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

export default function Dashboard({ formData, tasks, onNew, onOpen, onChangeStatus, onSummary }) {
  const child = formData.childName || 'sua criança';
  const today = new Date().getDay();
  const activeTasks = tasks.filter((task) => !task.paused);
  const daily = activeTasks.filter((task) => task.type === 'daily' && task.days.includes(today));
  const weekly = activeTasks.filter((task) => task.type === 'weekly');
  const done = activeTasks.filter((task) => task.status === 'Concluída').length;
  const percent = activeTasks.length ? Math.round((done / activeTasks.length) * 100) : 0;
  const weekday = new Intl.DateTimeFormat('pt-BR', { weekday: 'long' }).format(new Date());

  return (
    <div className="app-page">
      <header className="app-topbar">
        <div>
          <p className="eyebrow">ROTINA</p>
          <h1>Semana de {child}</h1>
        </div>
        <span className="child-avatar">{child.charAt(0).toUpperCase()}</span>
      </header>

      {tasks.length === 0 ? (
        <section className="empty-state">
          <div className="empty-illustration" aria-hidden="true"><span>✓</span><span>☆</span><span>↗</span></div>
          <p className="eyebrow">Um passo de cada vez</p>
          <h2>Vamos montar a rotina de {child}?</h2>
          <p>Comece com uma atividade simples. Pode ser uma tarefa da escola, leitura, arrumar o quarto ou ajudar em casa.</p>
          <button className="button button-primary button-block" type="button" onClick={onNew}>＋ Criar primeira atividade</button>
          <div className="suggestion-box"><strong>Algumas ideias</strong><span>📚 Ler algumas páginas</span><span>🧸 Organizar os brinquedos</span><span>🎒 Preparar a mochila</span></div>
        </section>
      ) : (
        <>
          <section className="progress-card">
            <div className="section-row">
              <div><p className="eyebrow">Progresso da rotina</p><h2>{done} de {activeTasks.length} atividades concluídas</h2></div>
              <button className="text-button" type="button" onClick={onSummary}>Ver resumo</button>
            </div>
            <div className="progress-track"><span style={{ width: `${percent}%` }} /></div>
            <div className="week-dots" aria-label="Dias da semana">
              {weekDays.map((day, index) => <span key={index} className={index === today ? 'week-dot today' : 'week-dot'}>{day}</span>)}
            </div>
            <p className="muted small-copy">Hoje é {weekday}. Cada atividade concluída conta!</p>
          </section>

          <section className="content-section">
            <div className="section-row"><div><h2>Atividades de hoje</h2><p className="muted small-copy">{daily.filter((task) => task.status === 'Concluída').length} de {daily.length} concluídas</p></div></div>
            {daily.length ? daily.map((task) => <TaskCard key={task.id} task={task} onOpen={onOpen} onChangeStatus={onChangeStatus} />) : <div className="soft-note">Nenhuma atividade diária programada para hoje.</div>}
          </section>

          {weekly.length > 0 && <section className="content-section">
            <div className="section-row"><div><h2>Atividades da semana</h2><p className="muted small-copy">Atividades com prazo</p></div></div>
            {weekly.map((task) => <TaskCard key={task.id} task={task} onOpen={onOpen} onChangeStatus={onChangeStatus} />)}
          </section>}
          <div className="encouragement">🌱 Ontem não deu? Tudo bem. Hoje é uma nova oportunidade.</div>
          <button className="button button-secondary button-block" type="button" onClick={onNew}>＋ Nova atividade</button>
        </>
      )}
    </div>
  );
}

