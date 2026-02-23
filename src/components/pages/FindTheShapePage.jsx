import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import './FindTheShapePage.css';

const shapes = [
  { name: 'Circle', emoji: '🔴', css: 'circle' },
  { name: 'Square', emoji: '🟦', css: 'square' },
  { name: 'Triangle', emoji: '🔺', css: 'triangle' },
  { name: 'Star', emoji: '⭐', css: 'star' },
  { name: 'Diamond', emoji: '🔷', css: 'diamond' },
  { name: 'Heart', emoji: '❤️', css: 'heart' },
];

const FindTheShapePage = () => {
  const navigate = useNavigate();
  const { playAudio } = useAccessibility();
  const [targetShape, setTargetShape] = useState(null);
  const [options, setOptions] = useState([]);
  const [message, setMessage] = useState('');
  const [score, setScore] = useState(0);
  const [isCorrect, setIsCorrect] = useState(null);
  const [round, setRound] = useState(0);

  useEffect(() => {
    generateRound();
  }, []);

  const generateRound = () => {
    const target = shapes[Math.floor(Math.random() * shapes.length)];
    setTargetShape(target);
    setIsCorrect(null);
    setMessage(`Find the ${target.name}!`);

    // Pick 3 other random shapes + the target
    const others = shapes.filter(s => s.name !== target.name);
    const shuffled = others.sort(() => Math.random() - 0.5).slice(0, 3);
    const allOptions = [...shuffled, target].sort(() => Math.random() - 0.5);
    setOptions(allOptions);

    playAudio(`Find the ${target.name}`);
  };

  const handlePick = (shape) => {
    if (shape.name === targetShape.name) {
      setMessage(`Great job! That's a ${shape.name}! 🎉`);
      playAudio(`Great job! That's a ${shape.name}!`);
      setScore(s => s + 1);
      setIsCorrect(true);
      setRound(r => r + 1);
      setTimeout(generateRound, 1800);
    } else {
      setMessage(`Hmm, that's a ${shape.name}. Try again!`);
      playAudio(`That's a ${shape.name}. Try again!`);
      setIsCorrect(false);
    }
  };

  return (
    <div className="shape-game-container">
      <button className="shape-back-btn" onClick={() => navigate('/math-game')}>
        ← Back to Games
      </button>

      <div className="shape-game-header">
        <h1>🔷 Find the Shape!</h1>
        <div className="shape-score">Score: {score}</div>
      </div>

      <div className="shape-prompt">
        <div className={`prompt-box ${isCorrect === true ? 'correct-glow' : isCorrect === false ? 'wrong-shake' : ''}`}>
          <p className="prompt-text">{message}</p>
          {targetShape && (
            <div className="target-preview">
              <div className={`shape-visual ${targetShape.css}`}></div>
            </div>
          )}
        </div>
      </div>

      <div className="shape-options-grid">
        {options.map((shape, i) => (
          <button
            key={`${shape.name}-${i}-${round}`}
            className={`shape-option-btn ${shape.css}-option`}
            onClick={() => handlePick(shape)}
          >
            <div className={`shape-display ${shape.css}`}></div>
            <span className="shape-name">{shape.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FindTheShapePage;
