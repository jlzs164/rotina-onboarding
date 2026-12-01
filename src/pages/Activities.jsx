import TaskCard from '../components/TaskCard.jsx';

export default function Activities({ tasks, onNew, onOpen, onChangeStatus }) {
  const groups = [
    { title: 'Diárias', subtitle: `${tasks.filter((task) => task.type === 'daily' && !task.paused).length} ativas`, list: tasks.filter((task) => task.type === 'daily' && !task.paused) },
    { title: 'Semanais', subtitle: `${tasks.filter((task) => task.type === 'weekly' && !task.paused).length} nesta semana`, list: tasks.filter((task) => task.type === 'weekly' && !task.paused) },
    { title: 'Pausadas', subtitle: 'Lembretes pausados', list: tasks.filter((task) => task.paused) },
  ];

  return (
    <div className="app-page">
      <header className="app-topbar"><div><p className="eyebrow">ORGANIZAÇÃO</p><h1>Atividades</h1></div></header>
      <button className="button button-primary button-block" type="button" onClick={onNew}>＋ Nova atividade</button>
      {groups.map((group) => (
        <section className="content-section" key={group.title}>
          <div className="section-row"><div><h2>{group.title}</h2><p className="muted small-copy">{group.subtitle}</p></div></div>
          {group.list.length ? group.list.map((task) => <TaskCard key={task.id} task={task} onOpen={onOpen} onChangeStatus={onChangeStatus} />) : <div className="soft-note">Nenhuma atividade nesta lista.</div>}
        </section>
      ))}
    </div>
  );
}
