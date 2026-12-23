import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { ServiceCatalog } from './pages/ServiceCatalog';
import { ServiceDetail } from './pages/ServiceDetail';
import { Infrastructure } from './pages/Infrastructure';
import { Helpdesk } from './pages/Helpdesk';
import { SlaPage } from './pages/SlaPage';
import { SecurityContinuity } from './pages/SecurityContinuity';
import { AboutLaboratory } from './pages/AboutLaboratory';
import { SubmissionGuide } from './pages/SubmissionGuide';
import { FaqPage } from './pages/FaqPage';
import { TrackSubmissionPage } from './pages/TrackSubmissionPage';
import { RequestServicePage } from './pages/RequestServicePage';
import { LoginPage } from './pages/LoginPage';

export function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/services" element={<ServiceCatalog />} />
            <Route path="/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/panduan" element={<SubmissionGuide />} />
            <Route path="/sla" element={<SlaPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/lacak" element={<TrackSubmissionPage />} />
            <Route path="/ajukan" element={<RequestServicePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/infrastructure" element={<Infrastructure />} />
            <Route path="/helpdesk" element={<Helpdesk />} />
            <Route path="/security" element={<SecurityContinuity />} />
            <Route path="/sla-security" element={<Navigate to="/sla" replace />} />
            <Route path="/about" element={<AboutLaboratory />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AuthProvider>
  );
}

export default App;
