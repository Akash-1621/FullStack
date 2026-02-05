import { useState } from 'react';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import './PracticeGamesPage.css';

const PracticeGamesPage = () => {
  const { playAudio } = useAccessibility();
  const [currentGame, setCurrentGame] = useState(null);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const games = {
    matchEmotion: {
      title: 'Match the Emotion',
      icon: '🎯',
      questions: [
        { emoji: '😊', correct: 'Happy', options: ['Happy', 'Sad', 'Angry'] },
        { emoji: '😢', correct: 'Sad', options: ['Happy', 'Sad', 'Excited'] },
        { emoji: '😠', correct: 'Angry', options: ['Angry', 'Happy', 'Confused'] },
      ],
    },
    gestureMatch: {
      title: 'Choose the Gesture',
      icon: '🤝',
      questions: [
        { emoji: '👋', correct: 'Wave Hello', options: ['Wave Hello', 'Stop', 'Come Here'] },
        { emoji: '👍', correct: 'Good Job', options: ['Good Job', 'Bad', 'Okay'] },
        { emoji: '🤗', correct: 'Friendly Hug', options: ['Friendly Hug', 'Go Away', 'Sit Down'] },
      ],
    },
  };

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const startGame = (gameKey) => {
    setCurrentGame(gameKey);
    setScore(0);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    playAudio(games[gameKey].title);
  };

  const handleAnswer = (answer) => {
    const game = games[currentGame];
    const question = game.questions[currentQuestion];
    
    setSelectedAnswer(answer);
    
    if (answer === question.correct) {
      setScore(score + 1);
      playAudio('Great job! That is correct!');
      
      setTimeout(() => {
        if (currentQuestion < game.questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
          setSelectedAnswer(null);
        } else {
          playAudio('You finished the game! Well done!');
          setTimeout(() => {
            setCurrentGame(null);
          }, 2000);
        }
      }, 1500);
    } else {
      playAudio('Try again!');
      setTimeout(() => {
        setSelectedAnswer(null);
      }, 1000);
    }
  };

  if (!currentGame) {
    return (
      <div className="practice-page">
        <header className="page-header">
          <h1>🎮 Practice Games</h1>
          <p>Play games to practice what you learned!</p>
        </header>

        <div className="games-grid">
          {Object.entries(games).map(([key, game]) => (
            <button
              key={key}
              className="game-card"
              onClick={() => startGame(key)}
            >
              <span className="game-icon">{game.icon}</span>
              <h3 className="game-title">{game.title}</h3>
              <p className="game-desc">Click to play!</p>
            </button>
          ))}
        </div>

        <div className="encouragement-box">
          <h3>Remember:</h3>
          <ul>
            <li>✓ Take your time</li>
            <li>✓ There are no penalties</li>
            <li>✓ You can try as many times as you want</li>
            <li>✓ Learning is the goal, not speed!</li>
          </ul>
        </div>
      </div>
    );
  }

  const game = games[currentGame];
  const question = game.questions[currentQuestion];

  return (
    <div className="practice-page">
      <div className="game-container">
        <div className="game-header">
          <h2>{game.title}</h2>
          <div className="game-progress">
            Question {currentQuestion + 1} of {game.questions.length}
          </div>
        </div>

        <div className="question-display">
          <div className="question-emoji">{question.emoji}</div>
        </div>

        <div className="options-grid">
          {question.options.map((option) => (
            <button
              key={option}
              className={`option-btn ${
                selectedAnswer === option
                  ? option === question.correct
                    ? 'correct'
                    : 'incorrect'
                  : ''
              }`}
              onClick={() => handleAnswer(option)}
              disabled={selectedAnswer !== null}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="game-footer">
          <div className="score-display">Score: {score}</div>
          <button 
            className="exit-btn"
            onClick={() => setCurrentGame(null)}
          >
            Exit Game
          </button>
        </div>
      </div>
    </div>
  );
};

export default PracticeGamesPage;
