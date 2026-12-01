import { useState } from 'react';
import ScreenHeader from '../components/ScreenHeader.jsx';
import StepIndicator from '../components/StepIndicator.jsx';

export default function Preferences({ formData, onChange, onBack, onFinish }) {
  const [error, setError] = useState('');

  function submit(event) {
    event.preventDefault();

    if (!formData.consent) {
      setError('É necessário confirmar que você é responsável pelo perfil da criança.');
      return;
    }

    setError('');
    onFinish();
  }

  return (
    <section className="page">
      <ScreenHeader title="Lembretes e privacidade" onBack={onBack} step="Passo 2 de 2" />
      <StepIndicator current={3} />

      <div className="page-intro compact-intro">
        <p className="eyebrow">Última etapa</p>
        <h2>Escolha suas preferências</h2>
        <p className="body-copy">Defina um horário para lembrar a família das atividades do dia.</p>
      </div>

      <form className="form-stack" onSubmit={submit}>
        <div className="field">
          <label htmlFor="reminder-time">Horário do lembrete diário</label>
          <input
            id="reminder-time"
            type="time"
            value={formData.reminderTime}
            onChange={(event) => onChange('reminderTime', event.target.value)}
            disabled={!formData.reminderEnabled}
          />
          <span className="field-help">Você poderá alterar esse horário nas configurações.</span>
        </div>

        <label className="toggle-row">
          <span className="toggle-copy">
            <strong>Ativar lembrete diário</strong>
            <small>Mostrar um lembrete no horário escolhido.</small>
          </span>
          <input
            className="toggle-input"
            type="checkbox"
            checked={formData.reminderEnabled}
            onChange={(event) => onChange('reminderEnabled', event.target.checked)}
          />
        </label>

        <div className="notification-preview">
          <span className="preview-label">Prévia do lembrete</span>
          <div className="preview-message">
            <strong>Hora de conferir a rotina!</strong>
            <p>Veja as atividades de hoje e acompanhe o que já foi realizado.</p>
            <span>{formData.reminderEnabled ? formData.reminderTime : 'Lembrete desativado'}</span>
          </div>
        </div>

        <div className="privacy-card">
          <h3>Sobre os dados da família</h3>
          <p>Este protótipo usa as informações apenas para demonstrar o cadastro. Elas não são enviadas nem salvas em um servidor.</p>
          <label className="consent-row">
            <input
              type="checkbox"
              checked={formData.consent}
              onChange={(event) => onChange('consent', event.target.checked)}
            />
            <span>Confirmo que sou responsável pela criança e autorizo o cadastro deste perfil para a demonstração.</span>
          </label>
        </div>

        {error && <p className="error-message" role="alert">{error}</p>}

        <div className="page-actions form-actions">
          <button className="button button-primary button-block" type="submit">Concluir configuração</button>
        </div>
      </form>
    </section>
  );
}
