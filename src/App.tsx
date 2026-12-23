import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { ServiceCatalog } from './pages/ServiceCatalog';
import { ServiceDetail } from './pages/ServiceDetail';
import { Infrastructure } from './pages/Infrastructure';
import { Helpdesk } from './pages/Helpdesk';
import { SlaPage } from './pages/SlaPage';
import { SecurityContinuity } from './pages/SecurityContinuity';
import { AboutLaboratory } from './pages/AboutLaboratory';

export function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/services" element={<ServiceCatalog />} />
          <Route path="/services/:serviceId" element={<ServiceDetail />} />
          <Route path="/infrastructure" element={<Infrastructure />} />
          <Route path="/helpdesk" element={<Helpdesk />} />
          <Route path="/sla" element={<SlaPage />} />
          <Route path="/security" element={<SecurityContinuity />} />
          <Route path="/sla-security" element={<Navigate to="/sla" replace />} />
          <Route path="/about" element={<AboutLaboratory />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}

export default App;
