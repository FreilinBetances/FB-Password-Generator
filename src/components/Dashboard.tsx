import React from 'react';
import { BarChart3, Users, Shield, TrendingUp, Calendar, Clock, Award, AlertTriangle } from 'lucide-react';
import { User, PasswordEntry } from '../types';
import { useUsers } from '../contexts/UserContext';
import { usePasswords } from '../contexts/PasswordContext';

interface DashboardProps {
  users: User[];
  passwordHistory: PasswordEntry[];
}

const Dashboard: React.FC<DashboardProps> = ({ users, passwordHistory }) => {
  const { users: contextUsers } = useUsers();
  const { passwordHistory: contextHistory } = usePasswords();
  
  // Usar los datos del contexto si están disponibles, sino usar los props
  const displayUsers = contextUsers.length > 0 ? contextUsers : users;
  const displayHistory = contextHistory.length > 0 ? contextHistory : passwordHistory;
  
  const activeUsers = displayUsers.filter(user => user.status === 'Activo').length;
  const adminUsers = displayUsers.filter(user => user.role === 'Administrador').length;
  const strongPasswords = displayHistory.filter(p => p.strength === 'Muy Fuerte').length;
  const totalPasswords = displayHistory.length;
  
  const securityScore = totalPasswords > 0 ? Math.round((strongPasswords / totalPasswords) * 100) : 0;

  const passwordsByStrength = {
    'Muy Fuerte': displayHistory.filter(p => p.strength === 'Muy Fuerte').length,
    'Fuerte': displayHistory.filter(p => p.strength === 'Fuerte').length,
    'Débil': displayHistory.filter(p => p.strength === 'Débil').length,
  };

  const recentActivity = displayHistory
    .slice(0, 5)
    .map(entry => ({
      ...entry,
      userName: displayUsers.find(u => u.id === entry.userId)?.name || 'Usuario desconocido'
    }));

  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case 'Muy Fuerte': return 'text-green-600 bg-green-50 border-green-200';
      case 'Fuerte': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'Débil': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(amount);
  };

  // Datos contables simulados
  const monthlyRevenue = [
    { month: 'Ene', amount: 1200000 },
    { month: 'Feb', amount: 1450000 },
    { month: 'Mar', amount: 1380000 },
    { month: 'Abr', amount: 1650000 },
    { month: 'May', amount: 1820000 },
  ];

  const totalRevenue = monthlyRevenue.reduce((sum, item) => sum + item.amount, 0);
  const avgMonthlyRevenue = totalRevenue / monthlyRevenue.length;

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Ejecutivo</h2>
        <p className="text-gray-600">Panel de control y métricas del sistema</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Usuarios</p>
              <p className="text-3xl font-bold">{displayUsers.length}</p>
              <p className="text-blue-100 text-xs mt-1">{activeUsers} activos</p>
            </div>
            <Users className="w-12 h-12 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Contraseñas Generadas</p>
              <p className="text-3xl font-bold">{totalPasswords}</p>
              <p className="text-green-100 text-xs mt-1">{strongPasswords} muy fuertes</p>
            </div>
            <Shield className="w-12 h-12 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-medium">Puntuación de Seguridad</p>
              <p className="text-3xl font-bold">{securityScore}%</p>
              <p className="text-orange-100 text-xs mt-1">Promedio del sistema</p>
            </div>
            <Award className="w-12 h-12 text-orange-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">Ingresos Mensuales</p>
              <p className="text-2xl font-bold">{formatCurrency(avgMonthlyRevenue)}</p>
              <p className="text-purple-100 text-xs mt-1">Promedio mensual</p>
            </div>
            <TrendingUp className="w-12 h-12 text-purple-200" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Password Strength Distribution */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Distribución de Fortaleza</h3>
            <BarChart3 className="w-6 h-6 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {Object.entries(passwordsByStrength).map(([strength, count]) => {
              const percentage = totalPasswords > 0 ? (count / totalPasswords) * 100 : 0;
              return (
                <div key={strength} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getStrengthColor(strength)}`}>
                      {strength}
                    </span>
                    <div className="text-right">
                      <span className="text-lg font-semibold text-gray-900">{count}</span>
                      <span className="text-sm text-gray-500 ml-2">({percentage.toFixed(1)}%)</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        strength === 'Muy Fuerte' ? 'bg-green-500' :
                        strength === 'Fuerte' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Financial Overview */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Resumen Financiero</h3>
            <TrendingUp className="w-6 h-6 text-gray-400" />
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Ingresos Totales</span>
              <span className="text-2xl font-bold text-green-600">{formatCurrency(totalRevenue)}</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
              <span className="text-gray-600">Promedio Mensual</span>
              <span className="text-xl font-semibold text-blue-600">{formatCurrency(avgMonthlyRevenue)}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-medium text-gray-700">Ingresos por Mes</h4>
            {monthlyRevenue.map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-sm text-gray-600">{item.month}</span>
                <span className="text-sm font-medium text-gray-900">{formatCurrency(item.amount)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Actividad Reciente</h3>
          <Clock className="w-6 h-6 text-gray-400" />
        </div>

        {recentActivity.length === 0 ? (
          <div className="text-center py-8">
            <AlertTriangle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No hay actividad reciente</p>
          </div>
        ) : (
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{activity.userName}</p>
                    <p className="text-sm text-gray-600">
                      Generó contraseña de {activity.length} caracteres
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStrengthColor(activity.strength)}`}>
                    {activity.strength}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">{activity.createdAt}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* User Statistics */}
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Estadísticas de Usuarios</h3>
          <Users className="w-6 h-6 text-gray-400" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{displayUsers.length}</p>
            <p className="text-sm text-gray-600">Total de Usuarios</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{adminUsers}</p>
            <p className="text-sm text-gray-600">Administradores</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-8 h-8 text-orange-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{activeUsers}</p>
            <p className="text-sm text-gray-600">Usuarios Activos</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;