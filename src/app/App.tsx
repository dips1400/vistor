import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import Login from './components/Login';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import VisitorRegistration from './components/VisitorRegistration';
import VisitorPass from './components/VisitorPass';
import Scanner from './components/Scanner';
import Notifications from './components/Notifications';
import History from './components/History';
import Admin from './components/Admin';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/register" element={<VisitorRegistration />} />
          <Route path="/pass" element={<VisitorPass />} />
          <Route path="/scanner" element={<Scanner />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/history" element={<History />} />
          <Route path="/admin" element={<Admin />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}