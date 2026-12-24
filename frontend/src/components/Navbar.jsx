function Navbar({ activePage, setActivePage }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'events', label: 'Manage Events' },
    { id: 'register', label: 'Student Registration' },
    { id: 'registrations', label: 'View Registrations' },
  ];

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand" onClick={() => setActivePage('dashboard')}>
          Campus Event Registration System
        </div>
        <nav className="navbar-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-btn ${activePage === item.id ? 'active' : ''}`}
              onClick={() => setActivePage(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
