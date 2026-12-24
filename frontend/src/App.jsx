import { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Events from './pages/Events';
import Registrations from './pages/Registrations';

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const renderPage = () => {
    switch (activePage) {
      case 'events':
        return <Events />;
      case 'register':
        return <Registrations mode="form" />;
      case 'registrations':
        return <Registrations mode="list" />;
      case 'dashboard':
      default:
        return <Dashboard onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="app-shell">
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <main className="main-content">{renderPage()}</main>

      <footer className="footer">
        <p>
          Campus Event Registration System &nbsp;|&nbsp; Name: YOUR_NAME &nbsp;|&nbsp;
          Roll Number: YOUR_ROLL_NUMBER
        </p>
      </footer>
    </div>
  );
}

export default App;
