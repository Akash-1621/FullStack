import { useNavigate } from 'react-router-dom';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import './GamesHubPage.css';

const GamesHubPage = () => {
  const navigate = useNavigate();
  const { playAudio } = useAccessibility();

  const games = [
    {
      path: '/math-game/feed-the-friend',
      icon: '🦁',
      title: 'Feed the Friend',
      description: 'Help hungry animals by counting their food! Solve addition problems to make them happy.',
      color: 'orange',
      difficulty: 'Easy',
    },
    {
      path: '/math-game/find-the-shape',
      icon: '🔷',
      title: 'Find the Shape',
      description: 'Can you spot the correct shape? Learn circles, squares, triangles, and more!',
      color: 'blue',
      difficulty: 'Easy',
    },
    {
      path: '/math-game/color-match',
      icon: '🎨',
      title: 'Color Match',
      description: 'Match the colors together! A fun way to learn and recognize different colors.',
      color: 'pink',
      difficulty: 'Easy',
    },
    {
      path: '/math-game/counting-stars',
      icon: '⭐',
      title: 'Counting Stars',
      description: 'Count the stars and pick the right number. Great for learning to count!',
      color: 'yellow',
      difficulty: 'Easy',
    },
    {
      path: '/math-game/jumbled-numbers',
      icon: '🔢',
      title: 'Jumbled Numbers',
      description: 'Numbers are all mixed up! Tap them in the right order to learn counting.',
      color: 'purple',
      difficulty: 'Easy',
    },
  ];

  const handleGameClick = (game) => {
    playAudio(game.title);
    navigate(game.path);
  };

  return (
    <div className="games-hub-page">
      <div className="games-hub-header">
        <button className="games-back-btn" onClick={() => navigate('/')}>
          <span className="back-arrow">←</span>
          <span>Back to Home</span>
        </button>
        <div className="games-hub-title-section">
          <span className="games-hub-icon">🎮</span>
          <h1 className="games-hub-title">Fun Math Games</h1>
          <p className="games-hub-subtitle">
            Pick a game and start having fun while learning! Each game is designed to be calm and enjoyable.
          </p>
        </div>
      </div>

      <div className="games-grid">
        {games.map((game) => (
          <div
            key={game.path}
            className={`game-hub-card ${game.color}`}
            onClick={() => handleGameClick(game)}
          >
            <div className={`game-hub-icon-circle ${game.color}-glow`}>
              <span className="game-hub-card-icon">{game.icon}</span>
            </div>
            <div className="game-hub-card-body">
              <h3 className="game-hub-card-title">{game.title}</h3>
              <p className="game-hub-card-desc">{game.description}</p>
            </div>
            <div className="game-hub-card-footer">
              <span className={`difficulty-badge ${game.color}-badge`}>{game.difficulty}</span>
              <span className="play-btn">Play →</span>
            </div>
          </div>
        ))}
      </div>

      <footer className="games-hub-footer">
        <p>Created for calm learning.</p>
      </footer>
    </div>
  );
};

export default GamesHubPage;
