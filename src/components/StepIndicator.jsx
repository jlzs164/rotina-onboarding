export default function StepIndicator({ current }) {
  const steps = ['Acesso', 'Perfil', 'Lembretes'];

  return (
    <div className="step-indicator" aria-label={`Etapa ${current} de 3`}>
      {steps.map((step, index) => {
        const number = index + 1;
        const status = number < current ? 'done' : number === current ? 'current' : '';

        return (
          <div className={`step-item ${status}`} key={step}>
            <span className="step-dot">{number < current ? '✓' : number}</span>
            <span className="step-label">{step}</span>
          </div>
        );
      })}
    </div>
  );
}
