import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import './CountingStarsPage.css';

const CountingStarsPage = () => {
  const navigate = useNavigate();
  const { playAudio } = useAccessibility();
  const [starCount, setStarCount] = useState(3);
  const [options, setOptions] = useState([]);
  const [message, setMessage] = useState('');
  const [score, setScore] = useState(0);
  const [isCorrect, setIsCorrect] = useState(null);
  const [round, setRound] = useState(0);

  useEffect(() => {
    generateRound();
  }, []);

  const generateRound = () => {
    const count = Math.floor(Math.random() * 8) + 1; // 1 to 8
    setStarCount(count);
    setIsCorrect(null);
    setMessage('How many stars do you see?');

    // Generate options: correct + 2 wrong
    let wrong1 = count + Math.floor(Math.random() * 2) + 1;
    let wrong2 = count - Math.floor(Math.random() * 2) - 1;
    if (wrong2 < 1) wrong2 = count + 3;
    if (wrong1 === count) wrong1 = count + 2;
    if (wrong2 === count) wrong2 = count + 3;

    const allOptions = [count, wrong1, wrong2].sort(() => Math.random() - 0.5);
    setOptions(allOptions);

    playAudio('How many stars do you see?');
  };

  const handlePick = (num) => {
    if (num === starCount) {
      setMessage(`Yes! There are ${starCount} stars! ⭐`);
      playAudio(`Yes! There are ${starCount} stars!`);
      setScore(s => s + 1);
      setIsCorrect(true);
      setRound(r => r + 1);
      setTimeout(generateRound, 1600);
    } else {
      setMessage('Not quite, try counting again!');
      playAudio('Not quite, try counting again.');
      setIsCorrect(false);
    }
  };

  const renderStars = () => {
    return Array(starCount).fill(null).map((_, i) => (
      <span key={i} className={`counting-star star-${i}`}>⭐</span>
    ));
  };

  return (
    <div className="counting-game-container">
      <button className="counting-back-btn" onClick={() => navigate('/math-game')}>
        ← Back to Games
      </button>

      <div className="counting-game-header">
        <h1>⭐ Counting Stars!</h1>
        <div className="counting-score">Score: {score}</div>
      </div>

      <div className={`stars-display-area ${isCorrect === true ? 'stars-correct' : isCorrect === false ? 'stars-wrong' : ''}`}>
        <div className="stars-cloud">
          {renderStars()}
        </div>
        <p className="counting-message">{message}</p>
      </div>

      <div className="counting-options">
        {options.map((num, i) => (
          <button
            key={`${num}-${i}-${round}`}
            className="counting-option-btn"
            onClick={() => handlePick(num)}
          >
            <span className="counting-number">{num}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CountingStarsPage;
