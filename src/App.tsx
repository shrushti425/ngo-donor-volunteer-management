import { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Donors from './pages/Donors';
import Volunteers from './pages/Volunteers';
import Campaigns from './pages/Campaigns';
import Donations from './pages/Donations';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'donors':
        return <Donors />;
      case 'volunteers':
        return <Volunteers />;
      case 'campaigns':
        return <Campaigns />;
      case 'donations':
        return <Donations />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}

export default App;
