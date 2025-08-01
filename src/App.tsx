import React from 'react';
import { useAuth, AuthProvider } from './context/AuthContext';
import Login from './components/Login';
import Layout from './components/Layout';
import TICsDashboard from './components/dashboards/TICsDashboard';
import AsesoriaLegalDashboard from './components/dashboards/AsesoriaLegalDashboard';
import JAFDashboard from './components/dashboards/JAFDashboard';

const AppContent: React.FC = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Login />;
  }

  const renderDashboard = () => {
    switch (user?.rol) {
      case 'TICs':
        return <TICsDashboard />;
      case 'ASESORIA':
        return <AsesoriaLegalDashboard />;
      case 'JAF':
        return <JAFDashboard />;
      default:
        return (
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold text-gray-900">Rol no reconocido</h2>
            <p className="text-gray-600 mt-2">Contacte al administrador del sistema.</p>
          </div>
        );
    }
  };

  return (
    <Layout>
      {renderDashboard()}
    </Layout>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;