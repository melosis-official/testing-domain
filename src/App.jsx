import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CarProvider } from './context/CarContext';
import MainLayout from './layouts/MainLayout';
import Loader from './components/common/Loader';
import ProtectedRoute from './components/common/ProtectedRoute';
import Home from './pages/Home';

const CarDetails = lazy(() => import('./pages/CarDetails'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CarProvider>
          <MainLayout>
            <Suspense fallback={<Loader fullScreen message="Preparing Showroom..." />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/cars" element={<Navigate to="/#inventory" replace />} />
                <Route path="/cars/:id" element={<CarDetails />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute requireAdmin>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </MainLayout>
        </CarProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

