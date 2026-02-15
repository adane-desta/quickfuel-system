import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { User, UserRole } from '../types';
import { mockUsers } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  register: (userData: Partial<User> & { password?: string }) => Promise<boolean>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback(async (email: string, _password: string, role: UserRole): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    // Find user with matching email and role (mock)
    const found = mockUsers.find(u => u.email === email && u.role === role);
    if (found) {
      setUser(found);
      return true;
    }

    // For demo: allow any login with demo credentials
    if (email && _password) {
      const demoUser: User = {
        id: `demo-${role}-${Date.now()}`,
        fullName: role === 'admin' ? 'Admin User' : role === 'operator' ? 'Station Operator' : 'Demo Driver',
        email,
        phone: '+251 900 000 000',
        role,
        address: 'Addis Ababa, Ethiopia',
        joinedDate: 'February 2026',
        isActive: true,
        ...(role === 'driver' ? {
          vehicleModel: 'Toyota Corolla 2020',
          plateNumber: 'AA-3-12345',
          preferredFuelType: 'Petrol' as const,
          licenseNumber: 'DL-2024-DEMO',
        } : {}),
        ...(role === 'operator' ? {
          stationId: '1',
          stationName: 'Shell Station Downtown',
          businessLicense: 'BL-DEMO-001',
        } : {}),
        ...(role === 'admin' ? {
          employeeId: 'EMP-DEMO',
          department: 'System Administration',
        } : {}),
      };
      setUser(demoUser);
      return true;
    }

    return false;
  }, []);

  const register = useCallback(async (userData: Partial<User>): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newUser: User = {
      id: `new-${Date.now()}`,
      fullName: userData.fullName || '',
      email: userData.email || '',
      phone: userData.phone || '',
      role: userData.role || 'driver',
      address: userData.address || '',
      joinedDate: 'February 2026',
      isActive: true,
      vehicleModel: userData.vehicleModel,
      plateNumber: userData.plateNumber,
      preferredFuelType: userData.preferredFuelType,
      licenseNumber: userData.licenseNumber,
      stationId: userData.stationId,
      stationName: userData.stationName,
      businessLicense: userData.businessLicense,
      employeeId: userData.employeeId,
      department: userData.department,
    };

    setUser(newUser);
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const updateUser = useCallback((data: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...data } : null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
