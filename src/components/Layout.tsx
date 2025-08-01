import React from 'react';
import { LogOut, Users, FileText, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();

  const getRoleIcon = (rol: string) => {
    switch (rol) {
      case 'TICs':
        return <Users className="h-5 w-5" />;
      case 'JAF':
        return <FileText className="h-5 w-5" />;
      case 'ASESORIA':
        return <Shield className="h-5 w-5" />;
      default:
        return <Users className="h-5 w-5" />;
    }
  };

  const getRoleColor = (rol: string) => {
    switch (rol) {
      case 'TICs':
        return 'bg-blue-100 text-blue-800';
      case 'JAF':
        return 'bg-green-100 text-green-800';
      case 'ASESORIA':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-bold text-gray-900">
                Sistema de Gestión
              </h1>
              <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-2 ${getRoleColor(user?.rol || '')}`}>
                {getRoleIcon(user?.rol || '')}
                <span>{user?.rol}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">
                Bienvenido, <span className="font-medium">{user?.username}</span>
              </span>
              <button
                onClick={logout}
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;