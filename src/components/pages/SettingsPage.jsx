import { useAccessibility } from '../../contexts/AccessibilityContext';
import './SettingsPage.css';

const SettingsPage = () => {
  const { settings, updateSetting, playAudio } = useAccessibility();

  const handleSettingChange = (key, value, announcement) => {
    updateSetting(key, value);
    playAudio(announcement);
  };

  return (
    <div className="settings-page">
      <header className="page-header">
        <h1>⚙️ Accessibility & Personalization</h1>
        <p>Make the website work better for you</p>
      </header>

      <div className="settings-container">
        
        <div className="setting-group">
          <h2>📝 Text Size</h2>
          <p className="setting-desc">Choose how big you want the text</p>
          <div className="button-group">
            <button 
              className={`setting-btn ${settings.fontSize === 'small' ? 'active' : ''}`}
              onClick={() => handleSettingChange('fontSize', 'small', 'Small text')}
            >
              Small
            </button>
            <button 
              className={`setting-btn ${settings.fontSize === 'medium' ? 'active' : ''}`}
              onClick={() => handleSettingChange('fontSize', 'medium', 'Medium text')}
            >
              Medium
            </button>
            <button 
              className={`setting-btn ${settings.fontSize === 'large' ? 'active' : ''}`}
              onClick={() => handleSettingChange('fontSize', 'large', 'Large text')}
            >
              Large
            </button>
          </div>
        </div>

        <div className="setting-group">
          <h2>🎨 Color Theme</h2>
          <p className="setting-desc">Choose colors that are comfortable</p>
          <div className="button-group">
            <button 
              className={`setting-btn ${settings.colorTheme === 'light' ? 'active' : ''}`}
              onClick={() => handleSettingChange('colorTheme', 'light', 'Light theme')}
            >
              Light
            </button>
            <button 
              className={`setting-btn ${settings.colorTheme === 'dark' ? 'active' : ''}`}
              onClick={() => handleSettingChange('colorTheme', 'dark', 'Dark theme')}
            >
              Dark
            </button>
            <button 
              className={`setting-btn ${settings.colorTheme === 'high-contrast' ? 'active' : ''}`}
              onClick={() => handleSettingChange('colorTheme', 'high-contrast', 'High contrast theme')}
            >
              High Contrast
            </button>
          </div>
        </div>

        <div className="setting-group">
          <h2>🔊 Audio</h2>
          <p className="setting-desc">Turn sounds on or off</p>
          <div className="button-group">
            <button 
              className={`setting-btn ${settings.audioEnabled ? 'active' : ''}`}
              onClick={() => handleSettingChange('audioEnabled', true, 'Audio on')}
            >
              🔊 On
            </button>
            <button 
              className={`setting-btn ${!settings.audioEnabled ? 'active' : ''}`}
              onClick={() => updateSetting('audioEnabled', false)}
            >
              🔇 Off
            </button>
          </div>
        </div>

        <div className="setting-group">
          <h2>🎬 Animation Speed</h2>
          <p className="setting-desc">Control how fast things move</p>
          <div className="button-group">
            <button 
              className={`setting-btn ${settings.animationSpeed === 'slow' ? 'active' : ''}`}
              onClick={() => handleSettingChange('animationSpeed', 'slow', 'Slow animations')}
            >
              Slow
            </button>
            <button 
              className={`setting-btn ${settings.animationSpeed === 'normal' ? 'active' : ''}`}
              onClick={() => handleSettingChange('animationSpeed', 'normal', 'Normal speed')}
            >
              Normal
            </button>
            <button 
              className={`setting-btn ${settings.animationSpeed === 'off' ? 'active' : ''}`}
              onClick={() => handleSettingChange('animationSpeed', 'off', 'Animations off')}
            >
              Off
            </button>
          </div>
        </div>

        <div className="setting-group">
          <h2>🖼️ Symbol Mode</h2>
          <p className="setting-desc">Use more symbols and pictures</p>
          <div className="button-group">
            <button 
              className={`setting-btn ${settings.symbolMode ? 'active' : ''}`}
              onClick={() => handleSettingChange('symbolMode', true, 'Symbol mode on')}
            >
              On
            </button>
            <button 
              className={`setting-btn ${!settings.symbolMode ? 'active' : ''}`}
              onClick={() => handleSettingChange('symbolMode', false, 'Symbol mode off')}
            >
              Off
            </button>
          </div>
        </div>

      </div>

      <div className="tips-section">
        <h3>💡 Tips:</h3>
        <ul>
          <li>Your settings are saved automatically</li>
          <li>Try different options to find what works best</li>
          <li>You can change these anytime</li>
          <li>Ask a parent or teacher for help if needed</li>
        </ul>
      </div>
    </div>
  );
};

export default SettingsPage;
