const items = [
  { id: 'dashboard', label: 'Semana', icon: '▦' },
  { id: 'activities', label: 'Atividades', icon: '☷' },
  { id: 'profile', label: 'Perfil', icon: '♙' },
];

export default function BottomNav({ active, onNavigate }) {
  return (
    <nav className="bottom-nav" aria-label="Navegação principal">
      {items.map((item) => (
        <button
          key={item.id}
          className={active === item.id ? 'nav-item active' : 'nav-item'}
          type="button"
          onClick={() => onNavigate(item.id)}
          aria-current={active === item.id ? 'page' : undefined}
        >
          <span className="nav-icon" aria-hidden="true">{item.icon}</span>
          {item.label}
        </button>
      ))}
    </nav>
  );
}
