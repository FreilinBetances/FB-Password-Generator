import React, { useState } from 'react';
import { Shield, Users, BarChart3, Settings } from 'lucide-react';
import { AuthProvider } from './contexts/AuthContext';
import { UserProvider } from './contexts/UserContext';
import { PasswordProvider } from './contexts/PasswordContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import PasswordGenerator from './components/PasswordGenerator';
import UserManager from './components/UserManager';
import Dashboard from './components/Dashboard';
import { useUsers } from './contexts/UserContext';
import { usePasswords } from './contexts/PasswordContext';

function App() {
  return (
    <AuthProvider>
      <UserProvider>
        <PasswordProvider>
          <AppContent />
        </PasswordProvider>
      </UserProvider>
    </AuthProvider>
  );
}

function AppContent() {
  const [activeTab, setActiveTab] = useState('generator');
  const { users, addUser, updateUser, deleteUser } = useUsers();
  const { passwordHistory, addPasswordToHistory } = usePasswords();

  const tabs = [
    { id: 'generator', label: 'Generador', icon: Shield },
    { id: 'users', label: 'Usuarios', icon: Users },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'generator':
        return <PasswordGenerator onPasswordGenerated={addPasswordToHistory} />;
      case 'users':
        return (
          <ProtectedRoute requiredRole="admin">
            <UserManager
              users={users}
              onAddUser={addUser}
              onUpdateUser={updateUser}
              onDeleteUser={deleteUser}
            />
          </ProtectedRoute>
        );
      case 'dashboard':
        return (
          <ProtectedRoute requiredRole="admin">
            <Dashboard users={users} passwordHistory={passwordHistory} />
          </ProtectedRoute>
        );
      default:
        return <PasswordGenerator onPasswordGenerated={addPasswordToHistory} />;
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Navbar tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="container mx-auto px-4 py-8">
          {renderContent()}
        </main>
      </div>
    </ProtectedRoute>
  );
}

export default App;