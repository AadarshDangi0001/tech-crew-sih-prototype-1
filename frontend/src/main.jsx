import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './styles.css';
import AuthForm from './components/AuthForm.jsx';
import ReportCreate from './pages/ReportCreate.jsx';
import MapView from './pages/MapView.jsx';

const queryClient = new QueryClient();

function Layout({ children }) {
  return (
    <div className="app-shell">
      <header className="app-header flex gap" style={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <span>Civic Issue Platform</span>
        <nav className="flex gap">
          <Link to="/map">Map</Link>
          <Link to="/report/new">Report</Link>
          <Link to="/auth">Auth</Link>
          <Link to="/">Home</Link>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}

function Home() {
  return <div className="pad">Welcome. Use the map to explore issues or create a new report.</div>;
}

function AuthPage() {
  const [mode, setMode] = useState('login');
  const [user, setUser] = useState(null);
  return (
    <div className="grid" style={{ gap: '1.25rem' }}>
      <div className="flex gap">
        <button type="button" onClick={() => setMode('login')} style={{ opacity: mode === 'login' ? 1 : 0.6 }}>Login</button>
        <button type="button" onClick={() => setMode('register')} style={{ opacity: mode === 'register' ? 1 : 0.6 }}>Register</button>
      </div>
      {user ? <div className="card">Logged in as {user.name}</div> : <AuthForm mode={mode} onSuccess={setUser} />}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/report/new" element={<ReportCreate />} />
            <Route path="/map" element={<MapView />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

createRoot(document.getElementById('root')).render(<App />);
