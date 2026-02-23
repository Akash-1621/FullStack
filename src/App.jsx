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
import GamesHubPage from './components/pages/GamesHubPage';
import MathGame from './components/pages/MathGame';
import FindTheShapePage from './components/pages/FindTheShapePage';
import ColorMatchPage from './components/pages/ColorMatchPage';
import CountingStarsPage from './components/pages/CountingStarsPage';
import JumbledNumbersPage from './components/pages/JumbledNumbersPage';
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
            <Route path="/math-game" element={<GamesHubPage />} />
            <Route path="/math-game/feed-the-friend" element={<MathGame />} />
            <Route path="/math-game/find-the-shape" element={<FindTheShapePage />} />
            <Route path="/math-game/color-match" element={<ColorMatchPage />} />
            <Route path="/math-game/counting-stars" element={<CountingStarsPage />} />
            <Route path="/math-game/jumbled-numbers" element={<JumbledNumbersPage />} />
            <Route path="/product-description" element={<ProductDescriptionPage />} />
          </Routes>
        </div>
      </Router>
    </AccessibilityProvider>
  );
}

export default App;
