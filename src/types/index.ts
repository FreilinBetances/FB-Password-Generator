export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Activo' | 'Inactivo';
  createdAt: string;
  lastLogin: string;
}

export interface PasswordEntry {
  id: string;
  password: string;
  strength: string;
  length: number;
  createdAt: string;
  userId: string;
}

export interface Tab {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
}

export interface LoginCredentials {
  email: string;
  password: string;
}