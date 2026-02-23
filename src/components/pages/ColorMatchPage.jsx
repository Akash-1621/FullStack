import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import './ColorMatchPage.css';

const COLORS = [
  { name: 'Red', hex: '#ef4444', light: '#fca5a5' },
  { name: 'Blue', hex: '#3b82f6', light: '#93c5fd' },
  { name: 'Green', hex: '#22c55e', light: '#86efac' },
  { name: 'Yellow', hex: '#eab308', light: '#fde047' },
  { name: 'Purple', hex: '#a855f7', light: '#c4b5fd' },
  { name: 'Orange', hex: '#f97316', light: '#fdba74' },
  { name: 'Pink', hex: '#ec4899', light: '#f9a8d4' },
];

const ColorMatchPage = () => {
  const navigate = useNavigate();
  const { playAudio } = useAccessibility();
  const [targetColor, setTargetColor] = useState(null);
  const [options, setOptions] = useState([]);
  const [message, setMessage] = useState('');
  const [score, setScore] = useState(0);
  const [isCorrect, setIsCorrect] = useState(null);
  const [round, setRound] = useState(0);

  useEffect(() => {
    generateRound();
  }, []);

  const generateRound = () => {
    const target = COLORS[Math.floor(Math.random() * COLORS.length)];
    setTargetColor(target);
    setIsCorrect(null);
    setMessage(`Find the ${target.name} color!`);

    const others = COLORS.filter(c => c.name !== target.name)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const allOptions = [...others, target].sort(() => Math.random() - 0.5);
    setOptions(allOptions);

    playAudio(`Find the ${target.name} color.`);
  };

  const handlePick = (color) => {
    if (color.name === targetColor.name) {
      setMessage(`Yes! That's ${color.name}! 🎉`);
      playAudio(`Yes! That's ${color.name}!`);
      setScore(s => s + 1);
      setIsCorrect(true);
      setRound(r => r + 1);
      setTimeout(generateRound, 1600);
    } else {
      setMessage(`That's ${color.name}. Try again!`);
      playAudio(`That's ${color.name}. Try again.`);
      setIsCorrect(false);
    }
  };

  return (
    <div className="color-game-container">
      <button className="color-back-btn" onClick={() => navigate('/math-game')}>
        ← Back to Games
      </button>

      <div className="color-game-header">
        <h1>🎨 Color Match!</h1>
        <div className="color-score">Score: {score}</div>
      </div>

      <div className="color-prompt-area">
        <div className={`color-prompt-box ${isCorrect === true ? 'correct-pulse' : isCorrect === false ? 'wrong-shake' : ''}`}>
          <p className="color-prompt-text">{message}</p>
          {targetColor && (
            <div
              className="target-color-swatch"
              style={{ background: targetColor.hex }}
            ></div>
          )}
        </div>
      </div>

      <div className="color-options-grid">
        {options.map((color, i) => (
          <button
            key={`${color.name}-${i}-${round}`}
            className="color-option-btn"
            onClick={() => handlePick(color)}
          >
            <div
              className="color-swatch"
              style={{ background: color.hex }}
            ></div>
            <span className="color-label">{color.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ColorMatchPage;
