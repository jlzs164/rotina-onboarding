const statusClass = {
  Pendente: 'status-pending',
  'Em andamento': 'status-progress',
  Concluída: 'status-done',
  'Não feita': 'status-notdone',
};

export default function StatusBadge({ status }) {
  return <span className={`status-badge ${statusClass[status] || 'status-pending'}`}>{status}</span>;
}
