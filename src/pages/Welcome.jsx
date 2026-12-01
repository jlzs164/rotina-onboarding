export default function Welcome({ onContinue }) {
  return (
    <section className="welcome-page page">
      <div className="welcome-top">
        <div className="brand-lockup">
          <span className="brand-symbol">R</span>
          <span>ROTINA</span>
        </div>

        <div className="welcome-illustration" aria-hidden="true">
          <div className="illustration-sun" />
          <div className="illustration-card card-one"><span>✓</span></div>
          <div className="illustration-card card-two"><span>☆</span></div>
          <div className="illustration-card card-three"><span>↗</span></div>
          <div className="illustration-base" />
        </div>

        <div className="welcome-copy">
          <p className="eyebrow">Mais leve para todos</p>
          <h1>Uma rotina mais organizada para sua família.</h1>
          <p className="body-copy">
            Reúna tarefas, estudos e pequenos hábitos em um só lugar. Acompanhe cada conquista, um dia de cada vez.
          </p>
        </div>
      </div>

      <div className="welcome-note">
        <span className="note-icon" aria-hidden="true">◷</span>
        <span>Leva apenas alguns minutos para configurar.</span>
      </div>

      <div className="page-actions welcome-actions">
        <button className="button button-primary button-block" type="button" onClick={onContinue}>
          Começar <span aria-hidden="true">→</span>
        </button>
        <p className="helper centered">Organização e acompanhamento para pais e filhos.</p>
      </div>
    </section>
  );
}
