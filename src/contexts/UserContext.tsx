import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface UserContextType {
  users: User[];
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (id: string, updatedUser: Partial<User>) => void;
  deleteUser: (id: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Usuarios iniciales por defecto
const defaultUsers: User[] = [
  {
    id: '1',
    name: 'Juan Pérez',
    email: 'juan@email.com',
    role: 'Administrador',
    status: 'Activo',
    createdAt: '2025-01-15',
    lastLogin: '2025-01-20'
  },
  {
    id: '2',
    name: 'María García',
    email: 'maria@email.com',
    role: 'Usuario',
    status: 'Activo',
    createdAt: '2025-01-10',
    lastLogin: '2025-01-19'
  }
];

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([]);

  // Cargar usuarios del localStorage al inicializar
  useEffect(() => {
    const savedUsers = localStorage.getItem('fbpassword_users');
    if (savedUsers) {
      try {
        const parsedUsers = JSON.parse(savedUsers);
        setUsers(parsedUsers);
      } catch (error) {
        console.error('Error al cargar usuarios:', error);
        // Si hay error, usar usuarios por defecto
        setUsers(defaultUsers);
        localStorage.setItem('fbpassword_users', JSON.stringify(defaultUsers));
      }
    } else {
      // Si no hay usuarios guardados, usar los por defecto
      setUsers(defaultUsers);
      localStorage.setItem('fbpassword_users', JSON.stringify(defaultUsers));
    }
  }, []);

  // Guardar usuarios en localStorage cada vez que cambien
  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem('fbpassword_users', JSON.stringify(users));
    }
  }, [users]);

  const addUser = (userData: Omit<User, 'id'>) => {
    const newUser: User = {
      ...userData,
      id: Date.now().toString()
    };
    setUsers(prev => [...prev, newUser]);
  };

  const updateUser = (id: string, updatedUser: Partial<User>) => {
    setUsers(prev => prev.map(user => 
      user.id === id ? { ...user, ...updatedUser } : user
    ));
  };

  const deleteUser = (id: string) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  };

  return (
    <UserContext.Provider value={{ users, addUser, updateUser, deleteUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
};