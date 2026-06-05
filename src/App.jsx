import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { EventProvider } from './context/EventContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import LandingPage from './pages/LandingPage';
import EventFormPage from './pages/EventFormPage';
import BrowseDjsPage from './pages/BrowseDjsPage';
import DjResultsPage from './pages/DjResultsPage';

export default function App() {
  return (
    <AuthProvider>
      <EventProvider>
        <Layout>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <LandingPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/event"
              element={
                <ProtectedRoute>
                  <EventFormPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/djs"
              element={
                <ProtectedRoute>
                  <BrowseDjsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/event/results"
              element={
                <ProtectedRoute>
                  <DjResultsPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </Layout>
      </EventProvider>
    </AuthProvider>
  );
}
