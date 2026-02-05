import { Link, useLocation } from 'react-router-dom';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const { settings, updateSetting } = useAccessibility();

  // Simple navigation - only show when not on home page
  if (location.pathname === '/') {
    return null;
  }

  return (
    <nav className="navbar">
      <Link to="/" className="nav-home-btn">
        🏠 Home
      </Link>
      <div className="nav-controls">
        <button 
          className="control-btn"
          onClick={() => updateSetting('audioEnabled', !settings.audioEnabled)}
          title={settings.audioEnabled ? 'Turn off sound' : 'Turn on sound'}
        >
          {settings.audioEnabled ? '🔊' : '🔇'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
