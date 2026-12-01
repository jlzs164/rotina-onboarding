export default function ScreenHeader({ title, onBack, step }) {
  return (
    <header className="screen-header">
      <button className="back-button" type="button" onClick={onBack} aria-label="Voltar">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m15 5-7 7 7 7" />
        </svg>
      </button>
      <h1>{title}</h1>
      {step ? <span className="header-step">{step}</span> : null}
    </header>
  );
}
