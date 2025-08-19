import React, { createContext, useContext, useState, useEffect } from 'react';
import { PasswordEntry } from '../types';

interface PasswordContextType {
  passwordHistory: PasswordEntry[];
  addPasswordToHistory: (password: string, strength: string, length: number) => void;
  clearPasswordHistory: () => void;
}

const PasswordContext = createContext<PasswordContextType | undefined>(undefined);

// Historial inicial por defecto
const defaultPasswordHistory: PasswordEntry[] = [
  {
    id: '1',
    password: 'Kx9#mP2!vN8@',
    strength: 'Muy Fuerte',
    length: 12,
    createdAt: '2025-01-20 10:30',
    userId: '1'
  },
  {
    id: '2',
    password: 'aB3$fG7&hJ9*',
    strength: 'Fuerte',
    length: 12,
    createdAt: '2025-01-20 09:15',
    userId: '2'
  }
];

export const PasswordProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [passwordHistory, setPasswordHistory] = useState<PasswordEntry[]>([]);

  // Cargar historial del localStorage al inicializar
  useEffect(() => {
    const savedHistory = localStorage.getItem('fbpassword_history');
    if (savedHistory) {
      try {
        const parsedHistory = JSON.parse(savedHistory);
        setPasswordHistory(parsedHistory);
      } catch (error) {
        console.error('Error al cargar historial:', error);
        // Si hay error, usar historial por defecto
        setPasswordHistory(defaultPasswordHistory);
        localStorage.setItem('fbpassword_history', JSON.stringify(defaultPasswordHistory));
      }
    } else {
      // Si no hay historial guardado, usar el por defecto
      setPasswordHistory(defaultPasswordHistory);
      localStorage.setItem('fbpassword_history', JSON.stringify(defaultPasswordHistory));
    }
  }, []);

  // Guardar historial en localStorage cada vez que cambie
  useEffect(() => {
    if (passwordHistory.length > 0) {
      localStorage.setItem('fbpassword_history', JSON.stringify(passwordHistory));
    }
  }, [passwordHistory]);

  const addPasswordToHistory = (password: string, strength: string, length: number) => {
    const newEntry: PasswordEntry = {
      id: Date.now().toString(),
      password,
      strength,
      length,
      createdAt: new Date().toLocaleString('es-ES'),
      userId: '1' // En una app real, esto vendría del usuario autenticado
    };
    setPasswordHistory(prev => [newEntry, ...prev]);
  };

  const clearPasswordHistory = () => {
    setPasswordHistory([]);
    localStorage.removeItem('fbpassword_history');
  };

  return (
    <PasswordContext.Provider value={{ passwordHistory, addPasswordToHistory, clearPasswordHistory }}>
      {children}
    </PasswordContext.Provider>
  );
};

export const usePasswords = () => {
  const context = useContext(PasswordContext);
  if (context === undefined) {
    throw new Error('usePasswords must be used within a PasswordProvider');
  }
  return context;
};