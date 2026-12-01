import { useState } from 'react';
import ScreenHeader from '../components/ScreenHeader.jsx';
import StepIndicator from '../components/StepIndicator.jsx';

export default function ChildProfile({ formData, onChange, onBack, onContinue }) {
  const [error, setError] = useState('');

  function submit(event) {
    event.preventDefault();

    if (!formData.parentName.trim() || !formData.childName.trim()) {
      setError('Preencha seu nome e o nome da criança para continuar.');
      return;
    }

    setError('');
    onContinue();
  }

  return (
    <section className="page">
      <ScreenHeader title="Você e sua família" onBack={onBack} step="Passo 1 de 2" />
      <StepIndicator current={2} />

      <div className="page-intro compact-intro">
        <p className="eyebrow">Vamos personalizar seu espaço</p>
        <h2>Quem vai usar o aplicativo?</h2>
        <p className="body-copy">Essas informações ajudam a organizar a experiência da família.</p>
      </div>

      <form className="form-stack" onSubmit={submit}>
        <div className="field">
          <label htmlFor="parent-name">Seu nome</label>
          <input
            id="parent-name"
            type="text"
            autoComplete="name"
            placeholder="Como podemos chamar você?"
            value={formData.parentName}
            onChange={(event) => onChange('parentName', event.target.value)}
            required
          />
          <span className="field-help">Você será o responsável pelo perfil da criança.</span>
        </div>

        <div className="section-divider">
          <h3>Perfil da criança</h3>
          <p>Você poderá ajustar essas informações depois.</p>
        </div>

        <div className="field">
          <label htmlFor="child-name">Nome da criança</label>
          <input
            id="child-name"
            type="text"
            placeholder="Nome ou apelido"
            value={formData.childName}
            onChange={(event) => onChange('childName', event.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="age-group">Faixa etária</label>
          <select
            id="age-group"
            value={formData.ageGroup}
            onChange={(event) => onChange('ageGroup', event.target.value)}
          >
            <option value="5-7">5 a 7 anos</option>
            <option value="8-10">8 a 10 anos</option>
            <option value="11-13">11 a 13 anos</option>
          </select>
          <span className="field-help">A faixa etária poderá orientar a aparência e as atividades sugeridas.</span>
        </div>

        {error && <p className="error-message" role="alert">{error}</p>}

        <div className="page-actions form-actions">
          <button className="button button-primary button-block" type="submit">Continuar</button>
        </div>
      </form>
    </section>
  );
}
