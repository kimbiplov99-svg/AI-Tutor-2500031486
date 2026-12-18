import { useCallback, useEffect, useState } from 'react';
import { getDemo, getHome } from './api/tutorApi';
import AiTutorChat from './components/AiTutorChat';
import ApiOverview from './components/ApiOverview';
import CostCalculator from './components/CostCalculator';
import Navbar from './components/Navbar';
import StudentsPanel from './components/StudentsPanel';
import TokenizationLab from './components/TokenizationLab';
import TransformerLab from './components/TransformerLab';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [backendOnline, setBackendOnline] = useState(false);
  const [checkingBackend, setCheckingBackend] = useState(true);
  const [homeMessage, setHomeMessage] = useState('welcome to AI Tutor project');
  const [demoMessage, setDemoMessage] = useState('kl University');

  const applyBackendResult = useCallback((homeRes, demoRes) => {
    setBackendOnline(homeRes.ok && demoRes.ok);
    if (homeRes.data?.message) {
      setHomeMessage(homeRes.data.message);
    }
    if (demoRes.data?.message) {
      setDemoMessage(demoRes.data.message);
    }
    setCheckingBackend(false);
  }, []);

  const checkBackend = useCallback(async () => {
    setCheckingBackend(true);
    const [homeRes, demoRes] = await Promise.all([getHome(), getDemo()]);
    applyBackendResult(homeRes, demoRes);
  }, [applyBackendResult]);

  useEffect(() => {
    let active = true;
    Promise.all([getHome(), getDemo()]).then(([homeRes, demoRes]) => {
      if (active) {
        applyBackendResult(homeRes, demoRes);
      }
    });
    return () => {
      active = false;
    };
  }, [applyBackendResult]);

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        backendOnline={backendOnline}
        checkingBackend={checkingBackend}
        onRefreshBackend={checkBackend}
        universityLabel={demoMessage}
      />

      <main className="main-content">
        {activeTab === 'overview' && (
          <ApiOverview
            backendOnline={backendOnline}
            homeMessage={homeMessage}
            demoMessage={demoMessage}
            onNavigate={setActiveTab}
          />
        )}
        {activeTab === 'tutor' && <AiTutorChat backendOnline={backendOnline} />}
        {activeTab === 'students' && <StudentsPanel backendOnline={backendOnline} />}
        {activeTab === 'tokenization' && <TokenizationLab />}
        {activeTab === 'calculator' && <CostCalculator />}
        {activeTab === 'transformers' && <TransformerLab />}
      </main>

      <footer className="footer">
        <span>AI Tutor PBL Project • FastAPI + React + Vite</span>
        <span>Backend Proxy: /api → http://127.0.0.1:2027</span>
      </footer>
    </div>
  );
}
