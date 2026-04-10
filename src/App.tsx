import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Components
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import LoginPage from './components/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import StudentDashboard from './components/StudentDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import CounsellorDashboard from './components/CounsellorDashboard';
import { ResourcesSection } from './components/ResourcesSection';
import { RelaxationSection } from './components/RelaxationSection';
import { AIChat } from './components/AIChat';
import { PeerForum } from './components/PeerForumMinimal';
import { CounselorDirectory } from './components/CounselorDirectory';
import Games from './components/Games';
import Redeem from './components/Redeem';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';

// Context Providers and Hooks
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { useGSAPAnimations } from './utils/useGSAPAnimations';

// Decides which homepage to show based on role
const MainDashboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      if (user.role === 'admin') navigate('/admin/dashboard', { replace: true });
      else if (user.role === 'counsellor') navigate('/counsellor/dashboard', { replace: true });
    }
  }, [user, navigate]);

  if (loading || !user) return <div>Loading...</div>;
  if (user.role === 'student') return <StudentDashboard />;
  return <div>Loading...</div>;
};

function AppShell() {
  const location = useLocation();
  const isLogin = location.pathname === '/login';
  const isFullPage = isLogin || location.pathname === '/admin/dashboard' || location.pathname === '/counsellor/dashboard';

  // GSAP scroll animations wired globally
  useGSAPAnimations();

  return (
    <>
      {/* Scroll progress indicator */}
      <ScrollProgress />
      {/* Premium custom cursor */}
      <CustomCursor />

      <Toaster
        position="bottom-right"
        toastOptions={{
        duration: 5000,
          style: {
            background: '#ffffff',
            color: '#0F172A',
            border: '1px solid #E2E8F0',
            borderRadius: '10px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '13px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
          },
        }}
      />

      <div
        className="min-h-screen flex flex-col"
        style={{ background: '#F7F8FC' }}
      >
        {!isFullPage && <Header />}
        <main className="flex-grow">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<MainDashboard />} />
              <Route path="/student-dashboard" element={<StudentDashboard />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/counsellor/dashboard" element={<CounsellorDashboard />} />
              <Route path="/resources" element={<ResourcesSection />} />
              <Route path="/relaxation" element={<RelaxationSection />} />
              <Route path="/ai-support" element={<AIChat />} />
              <Route path="/peer-forum" element={<PeerForum />} />
              <Route path="/peersupport" element={<PeerForum />} />
              <Route path="/counselors" element={<CounselorDirectory />} />
              <Route path="/games" element={<Games />} />
              <Route path="/redeem" element={<Redeem />} />
            </Route>
          </Routes>
        </main>
        {!isFullPage && <Footer />}
      </div>
    </>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <AppShell />
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;