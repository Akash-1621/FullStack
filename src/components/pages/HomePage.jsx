import { useNavigate } from "react-router-dom";
import { useAccessibility } from "../../contexts/AccessibilityContext";
import "./HomePage.css";

const HomePage = () => {
  const navigate = useNavigate();
  const { settings, updateSetting, playAudio } = useAccessibility();

  const navigationTiles = [
    {
      path: "/emotions",
      icon: "😊",
      title: "Emotions",
      description: "Learn how people feel by looking at their faces.",
      color: "blue",
    },
    {
      path: "/body-language",
      icon: "✋",
      title: "Gestures",
      description: "Understanding waves, pointing, and body language.",
      color: "orange",
    },
    {
      path: "/practice",
      icon: "🎮",
      title: "Practice",
      description: "Fun games to test what you have learned today!",
      color: "purple",
    },
    { 
      path: '/math-game', 
      icon: '🎮', 
      title: 'Fun Games',
      description: 'Play fun games like Feed the Friend, Find the Shape, and more!',
      color: 'green'
    },
  ];

  const handleTileClick = (tile) => {
    playAudio(tile.title);
    navigate(tile.path);
  };

  const toggleDarkMode = () => {
    const newTheme = settings.colorTheme === "light" ? "dark" : "light";
    updateSetting("colorTheme", newTheme);
  };

  return (
    <div className="home-page">
      {/* Top Navigation Bar */}
      <header className="top-navbar">
        <div className="nav-content">
          <div className="logo-section">
            <img
              src={`${import.meta.env.BASE_URL}images/logo.svg`}
              alt="Social Cues Learning Logo"
              className="logo-icon"
            />
            <h2 className="site-title">Social Cues Learning</h2>
          </div>
          <div className="nav-links">
            <button onClick={() => navigate("/help")} className="nav-link">
              Parent Guide
            </button>
            <button onClick={() => navigate("/help")} className="nav-link">
              Help
            </button>
            <div className="avatar-circle"></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-container">
          {/* Accessibility Actions Bar */}
          <div className="accessibility-actions">
            <button className="acc-action-btn" onClick={toggleDarkMode}>
              <div className="acc-icon-circle">
                <span className="acc-icon">🌓</span>
              </div>
              <span className="acc-label">Contrast</span>
            </button>
            <button
              className="acc-action-btn"
              onClick={() =>
                updateSetting(
                  "fontSize",
                  settings.fontSize === "large" ? "medium" : "large",
                )
              }
            >
              <div className="acc-icon-circle">
                <span className="acc-icon">Tt</span>
              </div>
              <span className="acc-label">Text Size</span>
            </button>
            <button
              className="acc-action-btn"
              onClick={() =>
                updateSetting("audioEnabled", !settings.audioEnabled)
              }
            >
              <div className="acc-icon-circle">
                <span className="acc-icon">
                  {settings.audioEnabled ? "🔊" : "🔇"}
                </span>
              </div>
              <span className="acc-label">Sound</span>
            </button>
          </div>

          {/* Hero Section */}
          <div className="hero-section">
            <div className="hero-image">
              <img
                src={`${import.meta.env.BASE_URL}images/hero-children.svg`}
                alt="Illustration of diverse children learning social skills together"
              />
            </div>
            <div className="hero-content">
              <h1 className="hero-title">
                Hello! Let's learn about feelings today.
              </h1>
              <p className="hero-subtitle">
                Welcome to Social Cues Learning. Pick a topic to start your
                journey. We'll go at your pace!
              </p>
              <button
                className="cta-button"
                onClick={() => playAudio("Start Learning")}
              >
                START LEARNING
              </button>
            </div>
          </div>

          {/* Section Header */}
          <div className="section-header">
            <span className="section-icon">🧭</span>
            <h2 className="section-title">Choose an Activity</h2>
          </div>

          {/* Activity Cards */}
          <div className="activity-cards">
            {navigationTiles.map((tile) => (
              <div
                key={tile.path}
                className={`activity-card ${tile.color}`}
                onClick={() => handleTileClick(tile)}
              >
                <div className={`card-icon-circle ${tile.color}-bg`}>
                  <span className="card-icon">{tile.icon}</span>
                </div>
                <div className="card-content">
                  <h3 className="card-title">{tile.title}</h3>
                  <p className="card-description">{tile.description}</p>
                </div>
                <div className="card-action">
                  <span className="action-text">Go to lesson</span>
                  <span className="action-arrow">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-content">
          <p className="footer-text">Created for calm learning.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
