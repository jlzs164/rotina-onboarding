export default function WhatsAppPreview({ formData, tasks, settings, onBack }) {
  const child = formData.childName || 'a criança';
  const todays = tasks.filter((task) => !task.paused).slice(0, 2);
  const taskText = todays.length ? todays.map((task) => task.title).join(' e ') : 'as atividades da rotina';
  return (
    <div className="app-page">
      <header className="app-topbar with-back"><button className="icon-button" type="button" onClick={onBack} aria-label="Voltar">←</button><div><p className="eyebrow">PRÉ-VISUALIZAÇÃO</p><h1>Como os avisos chegam</h1></div></header>
      <p className="muted small-copy">Exemplo ilustrativo. A integração com o WhatsApp ainda não está conectada.</p>
      <div className="chat-window">
        {settings.dailyReminder && <><span className="chat-label">LEMBRETE DO DIA</span><div className="chat-bubble">Olá, {formData.parentName || 'responsável'}! Hoje: {taskText} de {child}.<time>{settings.reminderTime}</time></div></>}
        {settings.checkIn && <><span className="chat-label">ACOMPANHAMENTO</span><div className="chat-bubble">Como foi? Você pode atualizar o status das atividades pelo aplicativo.<time>{settings.reminderTime}</time></div></>}
        {settings.conversationTips && <><span className="chat-label">SUGESTÃO DE CONVERSA</span><div className="chat-bubble">Pergunte a {child} o que foi mais interessante no dia.<time>19:30</time></div></>}
        {settings.weeklySummary && <><span className="chat-label">RESUMO SEMANAL</span><div className="chat-bubble">🌟 Confira o progresso da rotina desta semana. Cada pequena conquista conta!<time>Domingo · 10:00</time></div></>}
        {!Object.entries(settings).some(([key, value]) => key !== 'reminderTime' && value) && <p className="muted">Todos os avisos estão desativados.</p>}
      </div>
      <div className="soft-note">Este é apenas um exemplo visual. O sistema não envia nem recebe mensagens reais.</div>
    </div>
  );
}
