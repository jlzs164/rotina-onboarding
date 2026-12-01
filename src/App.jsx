import { useMemo, useState } from 'react';
import Welcome from './pages/Welcome.jsx';
import Login from './pages/Login.jsx';
import ChildProfile from './pages/ChildProfile.jsx';
import Preferences from './pages/Preferences.jsx';
import Complete from './pages/Complete.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Activities from './pages/Activities.jsx';
import ActivityForm from './pages/ActivityForm.jsx';
import ActivityDetail from './pages/ActivityDetail.jsx';
import WeeklySummary from './pages/WeeklySummary.jsx';
import Profile from './pages/Profile.jsx';
import WhatsAppPreview from './pages/WhatsAppPreview.jsx';
import BottomNav from './components/BottomNav.jsx';

const initialData = {
  phone: '', parentName: '', childName: '', ageGroup: '8-10',
  reminderTime: '18:00', reminderEnabled: true, consent: false,
};
const initialSettings = {
  dailyReminder: true, checkIn: true, conversationTips: true,
  weeklySummary: true, reminderTime: '18:00',
};

export default function App() {
  const [step, setStep] = useState(0);
  const [screen, setScreen] = useState('dashboard');
  const [formData, setFormData] = useState(initialData);
  const [tasks, setTasks] = useState([]);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [statusTaskId, setStatusTaskId] = useState(null);
  const [settings, setSettings] = useState(initialSettings);

  const selectedTask = useMemo(() => tasks.find((task) => task.id === selectedTaskId), [tasks, selectedTaskId]);
  const statusTask = tasks.find((task) => task.id === statusTaskId);

  function updateField(field, value) { setFormData((current) => ({ ...current, [field]: value })); }
  function goTo(screenName) { setScreen(screenName); setStatusTaskId(null); }
  function openNewActivity() { setEditingTask(null); goTo('form'); }
  function openEditActivity() { setEditingTask(selectedTask); goTo('form'); }

  function saveActivity(values) {
    if (editingTask) {
      setTasks((current) => current.map((task) => task.id === editingTask.id ? { ...task, ...values } : task));
      setSelectedTaskId(editingTask.id);
      goTo('detail');
      return;
    }
    const newTask = {
      ...values,
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      status: 'Pendente', paused: false,
      history: [{ status: 'Pendente', label: 'Atividade criada', at: new Date().toISOString() }],
    };
    setTasks((current) => [...current, newTask]);
    goTo('dashboard');
  }

  function changeTaskStatus(taskId, status) {
    if (!taskId) return;
    const now = new Date();
    const label = now.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    setTasks((current) => current.map((task) => task.id === taskId ? {
      ...task, status,
      history: [...(task.history || []), { status, label: `${label} · ${status}`, at: now.toISOString() }],
    } : task));
    setStatusTaskId(null);
  }

  function togglePause() {
    if (!selectedTask) return;
    setTasks((current) => current.map((task) => task.id === selectedTask.id ? { ...task, paused: !task.paused } : task));
  }

  function deleteTask() {
    if (!selectedTask) return;
    const confirmed = window.confirm(`Excluir a atividade "${selectedTask.title}"?`);
    if (!confirmed) return;
    setTasks((current) => current.filter((task) => task.id !== selectedTask.id));
    setSelectedTaskId(null);
    goTo('activities');
  }

  function changeSetting(field, value) { setSettings((current) => ({ ...current, [field]: value })); }

  function renderMainScreen() {
    if (screen === 'dashboard') return <Dashboard formData={formData} tasks={tasks} onNew={openNewActivity} onOpen={(id) => { setSelectedTaskId(id); goTo('detail'); }} onChangeStatus={(id, status) => status ? changeTaskStatus(id, status) : setStatusTaskId(id)} onSummary={() => goTo('summary')} />;
    if (screen === 'activities') return <Activities tasks={tasks} onNew={openNewActivity} onOpen={(id) => { setSelectedTaskId(id); goTo('detail'); }} onChangeStatus={(id, status) => status ? changeTaskStatus(id, status) : setStatusTaskId(id)} />;
    if (screen === 'form') return <ActivityForm initialTask={editingTask} childName={formData.childName || 'a criança'} onBack={() => editingTask ? goTo('detail') : goTo('activities')} onSave={saveActivity} />;
    if (screen === 'detail') return <ActivityDetail task={selectedTask} onBack={() => goTo('activities')} onEdit={openEditActivity} onChangeStatus={() => setStatusTaskId(selectedTask?.id || null)} onTogglePause={togglePause} onDelete={deleteTask} />;
    if (screen === 'summary') return <WeeklySummary tasks={tasks} onBack={() => goTo('dashboard')} />;
    if (screen === 'profile') return <Profile settings={settings} onChange={changeSetting} formData={formData} onPreview={() => goTo('whatsapp-preview')} />;
    if (screen === 'whatsapp-preview') return <WhatsAppPreview formData={formData} tasks={tasks} settings={settings} onBack={() => goTo('profile')} />;
    return null;
  }

  return (
    <main className="app-shell">
      {step === 0 && <Welcome onContinue={() => setStep(1)} />}
      {step === 1 && <Login phone={formData.phone} onPhoneChange={(value) => updateField('phone', value)} onBack={() => setStep(0)} onContinue={() => setStep(2)} />}
      {step === 2 && <ChildProfile formData={formData} onChange={updateField} onBack={() => setStep(1)} onContinue={() => setStep(3)} />}
      {step === 3 && <Preferences formData={formData} onChange={(field, value) => { updateField(field, value); if (field === 'reminderTime') changeSetting('reminderTime', value); }} onBack={() => setStep(2)} onFinish={() => setStep(4)} />}
      {step === 4 && <Complete formData={formData} onGoDashboard={() => { setSettings((current) => ({ ...current, reminderTime: formData.reminderTime, dailyReminder: formData.reminderEnabled })); setStep(5); goTo('dashboard'); }} onRestart={() => { setFormData(initialData); setTasks([]); setStep(0); }} />}
      {step === 5 && <>
        {renderMainScreen()}
        {['dashboard', 'activities', 'profile'].includes(screen) && <BottomNav active={screen} onNavigate={goTo} />}
        {statusTask && <div className="modal-backdrop" role="presentation" onClick={() => setStatusTaskId(null)}><section className="status-modal" role="dialog" aria-modal="true" aria-labelledby="status-title" onClick={(event) => event.stopPropagation()}><div className="modal-handle" /><div className="section-row"><div><h2 id="status-title">Como foi esta atividade?</h2><p className="muted small-copy">{statusTask.title}</p></div><button className="icon-button" type="button" onClick={() => setStatusTaskId(null)} aria-label="Fechar">×</button></div>{['Concluída', 'Em andamento', 'Não feita', 'Pendente'].map((status) => <button className={statusTask.status === status ? 'status-option selected' : 'status-option'} key={status} type="button" onClick={() => changeTaskStatus(statusTask.id, status)}><span>{status}</span>{statusTask.status === status ? '✓' : ''}</button>)}</section></div>}
      </>}
    </main>
  );
}
