export default function Profile({ formData, settings, onChange, onPreview }) {
  const ageLabel = formData.ageGroup
    ? `${formData.ageGroup.split('-')[0]} a ${formData.ageGroup.split('-')[1]} anos`
    : 'Não informada';

  const options = [
    ['dailyReminder', 'Lembrete da rotina', 'Um aviso no horário escolhido para conferir as atividades do dia.'],
    ['checkIn', 'Acompanhamento das atividades', 'Um lembrete para atualizar o andamento das tarefas.'],
    ['conversationTips', 'Sugestões para conversar', 'Ideias para conversar sobre o que a criança fez ou aprendeu.'],
    ['weeklySummary', 'Resumo semanal', 'Uma visão geral do progresso da rotina durante a semana.'],
  ];

  return (
    <div className="app-page">
      <header className="app-topbar">
        <div>
          <p className="eyebrow">MINHA CONTA</p>
          <h1>Perfil</h1>
        </div>
        <span className="profile-avatar" aria-hidden="true">
          {(formData.parentName || 'R').trim().charAt(0).toUpperCase()}
        </span>
      </header>

      <section className="profile-card">
        <div className="profile-card-heading">
          <span className="profile-avatar large" aria-hidden="true">
            {(formData.parentName || 'R').trim().charAt(0).toUpperCase()}
          </span>
          <div>
            <h2>{formData.parentName || 'Responsável'}</h2>
            <p>Responsável pela rotina da família</p>
          </div>
        </div>
        <div className="profile-details">
          <div><span>Telefone</span><strong>{formData.phone || 'Não informado'}</strong></div>
          <div><span>Criança</span><strong>{formData.childName || 'Não cadastrada'}</strong></div>
          <div><span>Faixa etária</span><strong>{ageLabel}</strong></div>
        </div>
      </section>

      <section className="content-section">
        <div>
          <h2>Preferências de avisos</h2>
          <p className="muted small-copy">Escolha quais lembretes gostaria de receber.</p>
        </div>
        <div className="settings-list">
          {options.map(([key, title, description]) => (
            <label className="setting-row" key={key}>
              <span><strong>{title}</strong><small>{description}</small></span>
              <input
                type="checkbox"
                checked={Boolean(settings[key])}
                onChange={(event) => onChange(key, event.target.checked)}
              />
            </label>
          ))}
          <div className="setting-row">
            <span><strong>Horário do lembrete</strong><small>Horário preferido da família.</small></span>
            <input
              className="time-input"
              type="time"
              value={settings.reminderTime}
              disabled={!settings.dailyReminder}
              onChange={(event) => onChange('reminderTime', event.target.value)}
            />
          </div>
        </div>
      </section>

      <button className="button button-secondary button-block" type="button" onClick={onPreview}>
        Ver exemplo das mensagens
      </button>

      <p className="profile-footnote">
        As preferências são demonstrativas nesta versão. Nenhuma notificação ou mensagem real é enviada.
      </p>
    </div>
  );
}
