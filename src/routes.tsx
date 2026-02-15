import { createBrowserRouter, Navigate } from 'react-router';
import { LoginPage } from './components/auth/LoginPage';
import { RegisterDriver } from './components/auth/RegisterDriver';
import { RegisterOperator } from './components/auth/RegisterOperator';
import { RegisterAdmin } from './components/auth/RegisterAdmin';
import { DriverLayout } from './components/driver/DriverLayout';
import { OperatorLayout } from './components/operator/OperatorLayout';
import { AdminLayout } from './components/admin/AdminLayout';

function RedirectToLogin() {
  return <Navigate to="/login" replace />;
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RedirectToLogin,
  },
  {
    path: '/login',
    Component: LoginPage,
  },
  {
    path: '/register/driver',
    Component: RegisterDriver,
  },
  {
    path: '/register/operator',
    Component: RegisterOperator,
  },
  {
    path: '/register/admin',
    Component: RegisterAdmin,
  },
  {
    path: '/driver/*',
    Component: DriverLayout,
  },
  {
    path: '/operator/*',
    Component: OperatorLayout,
  },
  {
    path: '/admin/*',
    Component: AdminLayout,
  },
]);
