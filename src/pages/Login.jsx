import { useState } from 'react';
import ScreenHeader from '../components/ScreenHeader.jsx';
import StepIndicator from '../components/StepIndicator.jsx';

export default function Login({ phone, onPhoneChange, onBack, onContinue }) {
  const [codeSent, setCodeSent] = useState(false);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  function sendCode(event) {
    event.preventDefault();
    const digits = phone.replace(/\D/g, '');

    if (digits.length < 10 || digits.length > 13) {
      setError('Digite um número de telefone válido, incluindo o DDD.');
      return;
    }

    setError('');
    setCodeSent(true);
  }

  function confirmCode(event) {
    event.preventDefault();

    if (code !== '123456') {
      setError('Código incorreto. Para testar, use 123456.');
      return;
    }

    setError('');
    onContinue();
  }

  return (
    <section className="page">
      <ScreenHeader title="Entrar" onBack={onBack} />
      <StepIndicator current={1} />

      <div className="page-intro">
        <p className="eyebrow">Acesso dos responsáveis</p>
        <h2>{codeSent ? 'Confirme seu acesso' : 'Vamos começar por você'}</h2>
        <p className="body-copy">
          {codeSent
            ? 'Digite o código de demonstração para continuar.'
            : 'Informe seu número de telefone para iniciar a configuração da rotina.'}
        </p>
      </div>

      <form className="form-stack" onSubmit={codeSent ? confirmCode : sendCode}>
        <div className="field">
          <label htmlFor="phone">Seu número de telefone</label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(51) 99999-9999"
            value={phone}
            onChange={(event) => onPhoneChange(event.target.value)}
            disabled={codeSent}
            required
          />
          <span className="field-help">Usaremos este número apenas como identificação neste protótipo.</span>
        </div>

        {codeSent && (
          <>
            <div className="info-panel">
              <span className="info-check" aria-hidden="true">✓</span>
              <p>O envio de SMS não está conectado nesta versão. O código é simulado.</p>
            </div>
            <div className="field">
              <label htmlFor="code">Código de confirmação</label>
              <input
                id="code"
                className="code-input"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                placeholder="000000"
                value={code}
                onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
                required
              />
              <span className="field-help">Código para demonstração: <strong>123456</strong></span>
            </div>
          </>
        )}

        {error && <p className="error-message" role="alert">{error}</p>}

        <div className="page-actions form-actions">
          <button className="button button-primary button-block" type="submit">
            {codeSent ? 'Confirmar código' : 'Enviar código de demonstração'}
          </button>
          {codeSent && (
            <button className="button button-text" type="button" onClick={() => { setCodeSent(false); setCode(''); setError(''); }}>
              Alterar número
            </button>
          )}
        </div>
      </form>

      <p className="bottom-helper">Esta etapa é apenas uma simulação visual. Nenhuma mensagem será enviada.</p>
    </section>
  );
}
