export default function Complete({ formData, onGoDashboard, onRestart }) {
  return (
    <section className="page complete-page">
      <div className="complete-mark" aria-hidden="true">✓</div>
      <p className="eyebrow">Tudo pronto para começar</p>
      <h1>Bem-vindos à rotina!</h1>
      <p className="body-copy centered-copy">O perfil de {formData.childName || 'sua criança'} foi configurado. Agora vocês podem organizar atividades da escola, de casa e do dia a dia.</p>
      <div className="summary-card">
        <div className="summary-row"><span>Responsável</span><strong>{formData.parentName}</strong></div>
        <div className="summary-row"><span>Criança</span><strong>{formData.childName}</strong></div>
        <div className="summary-row"><span>Faixa etária</span><strong>{formData.ageGroup.replace('-', ' a ')} anos</strong></div>
        <div className="summary-row"><span>Lembrete</span><strong>{formData.reminderEnabled ? formData.reminderTime : 'Desativado'}</strong></div>
      </div>
      <div className="info-panel final-info"><span className="info-check" aria-hidden="true">i</span><p>Protótipo de front-end: as informações ainda não são enviadas a um banco de dados.</p></div>
      <div className="page-actions final-actions">
        <button className="button button-primary button-block" type="button" onClick={onGoDashboard}>Ir para minha rotina →</button>
        <button className="button button-text button-block" type="button" onClick={onRestart}>Voltar ao início</button>
      </div>
    </section>
  );
}
