import { useEffect, useState } from 'react';

const categories = ['Estudos', 'Leitura', 'Casa', 'Autocuidado', 'Responsabilidades', 'Outra'];
const daysOfWeek = [
  { label: 'D', name: 'Domingo', value: 0 }, { label: 'S', name: 'Segunda', value: 1 },
  { label: 'T', name: 'Terça', value: 2 }, { label: 'Q', name: 'Quarta', value: 3 },
  { label: 'Q', name: 'Quinta', value: 4 }, { label: 'S', name: 'Sexta', value: 5 },
  { label: 'S', name: 'Sábado', value: 6 },
];
const blank = { title: '', category: 'Estudos', type: 'daily', days: [1, 2, 3, 4, 5], dueDate: '', reminderTime: '18:00' };

export default function ActivityForm({ initialTask, onBack, onSave, childName }) {
  const [form, setForm] = useState(blank);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(initialTask ? { ...blank, ...initialTask } : blank);
    setError('');
  }, [initialTask]);

  function update(field, value) { setForm((current) => ({ ...current, [field]: value })); }
  function toggleDay(day) {
    setForm((current) => ({ ...current, days: current.days.includes(day) ? current.days.filter((item) => item !== day) : [...current.days, day] }));
  }
  function submit(event) {
    event.preventDefault();
    if (!form.title.trim()) { setError('Escreva o nome da atividade.'); return; }
    if (form.type === 'daily' && form.days.length === 0) { setError('Selecione pelo menos um dia.'); return; }
    if (form.type === 'weekly' && !form.dueDate) { setError('Escolha um prazo para a atividade.'); return; }
    onSave({ ...form, title: form.title.trim() });
  }

  return (
    <div className="app-page">
      <header className="app-topbar with-back"><button className="icon-button" type="button" onClick={onBack} aria-label="Voltar">←</button><div><p className="eyebrow">ROTINA DE {childName.toUpperCase()}</p><h1>{initialTask ? 'Editar atividade' : 'Nova atividade'}</h1></div></header>
      <form className="form-stack" onSubmit={submit}>
        <div className="field"><label htmlFor="task-title">O que {childName} vai fazer?</label><input id="task-title" value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="Ex.: Organizar os brinquedos" autoFocus /></div>
        <div className="field"><span className="field-label">Categoria</span><div className="choice-chips">{categories.map((category) => <button type="button" key={category} className={form.category === category ? 'choice-chip selected' : 'choice-chip'} onClick={() => update('category', category)}>{category}</button>)}</div></div>
        <div className="field"><span className="field-label">Frequência</span><div className="segmented-control"><button type="button" className={form.type === 'daily' ? 'selected' : ''} onClick={() => update('type', 'daily')}>Diária</button><button type="button" className={form.type === 'weekly' ? 'selected' : ''} onClick={() => update('type', 'weekly')}>Semanal</button></div><span className="field-help">A diária se repete nos dias escolhidos. A semanal tem um prazo.</span></div>
        {form.type === 'daily' ? <>
          <div className="field"><span className="field-label">Em quais dias?</span><div className="day-picker">{daysOfWeek.map((day) => <button type="button" key={day.value} aria-pressed={form.days.includes(day.value)} className={form.days.includes(day.value) ? 'day-choice selected' : 'day-choice'} onClick={() => toggleDay(day.value)} title={day.name}>{day.label}</button>)}</div><button className="text-button align-left" type="button" onClick={() => update('days', [0,1,2,3,4,5,6])}>Todos os dias</button></div>
        </> : <div className="field"><label htmlFor="due-date">Prazo</label><input id="due-date" type="date" value={form.dueDate} onChange={(event) => update('dueDate', event.target.value)} /><span className="field-help">Depois do prazo, a atividade pode ser marcada como atrasada, mas ainda poderá ser concluída.</span></div>}
        <div className="field"><label htmlFor="reminder-time">Horário do lembrete (simulado)</label><input id="reminder-time" type="time" value={form.reminderTime} onChange={(event) => update('reminderTime', event.target.value)} /></div>
        <div className="soft-note"><strong>Prévia da atividade</strong><span>{form.title || 'Nome da atividade'} · {form.category} · {form.type === 'daily' ? 'Diária' : 'Semanal'}</span><small>Esta versão não envia notificações reais.</small></div>
        {error && <p className="error-message" role="alert">{error}</p>}
        <div className="form-actions"><button className="button button-primary button-block" type="submit">Salvar atividade</button><button className="button button-text button-block" type="button" onClick={onBack}>Cancelar</button></div>
      </form>
    </div>
  );
}
