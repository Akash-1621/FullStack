import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AccessibilityProvider } from './contexts/AccessibilityContext';
import Navbar from './components/common/Navbar';
import HomePage from './components/pages/HomePage';
import EmotionRecognitionPage from './components/pages/EmotionRecognitionPage';
import BodyLanguagePage from './components/pages/BodyLanguagePage';
import EyeContactPage from './components/pages/EyeContactPage';
import SocialSituationsPage from './components/pages/SocialSituationsPage';
import PracticeGamesPage from './components/pages/PracticeGamesPage';
import VideosPage from './components/pages/VideosPage';
import SettingsPage from './components/pages/SettingsPage';
import DashboardPage from './components/pages/DashboardPage';
import HelpPage from './components/pages/HelpPage';
import MathGame from './components/pages/MathGame';
import ProductDescriptionPage from './components/pages/ProductDescriptionPage';
import './App.css';

function App() {
  return (
    <AccessibilityProvider>
      <Router>
        <div className="app">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/emotions" element={<EmotionRecognitionPage />} />
            <Route path="/body-language" element={<BodyLanguagePage />} />
            <Route path="/eye-contact" element={<EyeContactPage />} />
            <Route path="/social-situations" element={<SocialSituationsPage />} />
            <Route path="/practice" element={<PracticeGamesPage />} />
            <Route path="/videos" element={<VideosPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="/math-game" element={<MathGame />} />
            <Route path="/product-description" element={<ProductDescriptionPage />} />
          </Routes>
        </div>
      </Router>
    </AccessibilityProvider>
  );
}

export default App;
