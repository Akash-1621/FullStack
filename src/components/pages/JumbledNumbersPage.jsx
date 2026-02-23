import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import './JumbledNumbersPage.css';

const LEVELS = [
  { label: '1 – 5', range: [1, 2, 3, 4, 5] },
  { label: '1 – 8', range: [1, 2, 3, 4, 5, 6, 7, 8] },
  { label: '1 – 10', range: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
];

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

const JumbledNumbersPage = () => {
  const navigate = useNavigate();
  const { playAudio } = useAccessibility();
  const [level, setLevel] = useState(0);
  const [jumbled, setJumbled] = useState([]);
  const [selected, setSelected] = useState([]);
  const [message, setMessage] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [score, setScore] = useState(0);
  const [wrongPick, setWrongPick] = useState(null);

  useEffect(() => {
    startRound();
  }, [level]);

  const startRound = () => {
    const nums = shuffle(LEVELS[level].range);
    setJumbled(nums);
    setSelected([]);
    setIsComplete(false);
    setWrongPick(null);
    setMessage(`Put the numbers in order: 1, 2, 3...`);
    playAudio('Put the numbers in order.');
  };

  const handlePick = (num) => {
    if (isComplete) return;

    const expectedNext = selected.length + 1;

    if (num === expectedNext) {
      const newSelected = [...selected, num];
      setSelected(newSelected);
      setWrongPick(null);
      playAudio(String(num));

      if (newSelected.length === LEVELS[level].range.length) {
        setIsComplete(true);
        setScore(s => s + 1);
        setMessage('🎉 Amazing! You put them all in order!');
        playAudio('Amazing! You put them all in order!');
      } else {
        setMessage(`Great! ${num} is correct! What comes next?`);
      }
    } else {
      setWrongPick(num);
      setMessage(`Hmm, ${num} doesn't come next. Try finding ${expectedNext}!`);
      playAudio(`Try finding ${expectedNext}.`);
      setTimeout(() => setWrongPick(null), 800);
    }
  };

  const handleNextRound = () => {
    if (level < LEVELS.length - 1) {
      setLevel(l => l + 1);
    } else {
      setLevel(0);
    }
  };

  return (
    <div className="jumble-game-container">
      <button className="jumble-back-btn" onClick={() => navigate('/math-game')}>
        ← Back to Games
      </button>

      <div className="jumble-game-header">
        <h1>🔢 Jumbled Numbers!</h1>
        <div className="jumble-score">Score: {score}</div>
      </div>

      {/* Level selector */}
      <div className="level-selector">
        {LEVELS.map((lv, i) => (
          <button
            key={lv.label}
            className={`level-btn ${i === level ? 'active' : ''}`}
            onClick={() => setLevel(i)}
          >
            {lv.label}
          </button>
        ))}
      </div>

      {/* Answer slots showing which numbers have been placed */}
      <div className="answer-slots">
        {LEVELS[level].range.map((num, i) => (
          <div
            key={i}
            className={`answer-slot ${selected.includes(num) ? 'filled' : ''}`}
          >
            {selected.includes(num) ? num : '?'}
          </div>
        ))}
      </div>

      {/* Message */}
      <div className={`jumble-message ${isComplete ? 'success' : ''}`}>
        {message}
      </div>

      {/* Jumbled number tiles */}
      <div className="jumble-tiles">
        {jumbled.map((num) => {
          const isUsed = selected.includes(num);
          const isWrong = wrongPick === num;
          return (
            <button
              key={num}
              className={`jumble-tile ${isUsed ? 'used' : ''} ${isWrong ? 'wrong-shake' : ''}`}
              onClick={() => !isUsed && handlePick(num)}
              disabled={isUsed}
            >
              {num}
            </button>
          );
        })}
      </div>

      {/* Actions */}
      <div className="jumble-actions">
        {isComplete && (
          <button className="next-round-btn" onClick={handleNextRound}>
            {level < LEVELS.length - 1 ? 'Next Level →' : 'Play Again 🔄'}
          </button>
        )}
        <button className="reset-btn" onClick={startRound}>
          Shuffle Again
        </button>
      </div>
    </div>
  );
};

export default JumbledNumbersPage;
