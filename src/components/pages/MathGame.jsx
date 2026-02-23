import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import './MathGame.css';

const MathGame = () => {
  const navigate = useNavigate();
  const { playAudio } = useAccessibility();
  
  const animals = [
    { name: 'Bunny', icon: '🐰', food: '🥕', foodName: 'Carrots' },
    { name: 'Puppy', icon: '🐶', food: '🦴', foodName: 'Bones' },
    { name: 'Kitty', icon: '🐱', food: '🐟', foodName: 'Fish' },
    { name: 'Monkey', icon: '🐵', food: '🍌', foodName: 'Bananas' }
  ];

  const [currentAnimal, setCurrentAnimal] = useState(animals[0]);
  const [num1, setNum1] = useState(1);
  const [num2, setNum2] = useState(1);
  const [options, setOptions] = useState([]);
  const [message, setMessage] = useState('');
  const [score, setScore] = useState(0);
  const [isCorrect, setIsCorrect] = useState(null);

  useEffect(() => {
    generateProblem();
  }, []);

  const generateProblem = () => {
    // Pick specific random numbers to keep it simple (sums <= 10)
    const n1 = Math.floor(Math.random() * 5) + 1;
    const n2 = Math.floor(Math.random() * 5) + 1;
    const answer = n1 + n2;
    
    // Pick a random animal
    const randomAnimal = animals[Math.floor(Math.random() * animals.length)];
    setCurrentAnimal(randomAnimal);

    setNum1(n1);
    setNum2(n2);
    setMessage(`Specific: Can you give the ${randomAnimal.name} ${n1} + ${n2} ${randomAnimal.foodName}?`);
    setIsCorrect(null); // Reset correct state

    // Generate options
    const correctOption = answer;
    let wrong1 = answer + Math.floor(Math.random() * 2) + 1;
    let wrong2 = answer - Math.floor(Math.random() * 2) - 1;
    
    if (wrong2 < 1) wrong2 = 1; // prevent 0 or negative
    if (wrong1 === correctOption) wrong1 = correctOption + 2;
    if (wrong2 === correctOption) wrong2 = correctOption - 2;

    const newOptions = [correctOption, wrong1, wrong2].sort(() => Math.random() - 0.5);
    setOptions(newOptions);
    
    playAudio(`Can you give the ${randomAnimal.name} ${n1} plus ${n2} ${randomAnimal.foodName}?`);
  };

  const handleOptionClick = (option) => {
    if (option === num1 + num2) {
      setMessage(`Yum! The ${currentAnimal.name} is happy!`);
      playAudio(`Yum! The ${currentAnimal.name} is happy!`);
      setScore(score + 1);
      setIsCorrect(true);
      setTimeout(generateProblem, 2000); // Wait 2 seconds before next problem
    } else {
      setMessage('Oops! Try counting again.');
      playAudio('Oops! Try counting again.');
      setIsCorrect(false);
    }
  };

  const renderFood = (count) => {
    return Array(count).fill(currentAnimal.food).map((f, i) => (
      <span key={i} className="food-icon" role="img" aria-label={currentAnimal.foodName}>
        {f}
      </span>
    ));
  };

  return (
    <div className="math-game-container">
      <button className="back-button" onClick={() => navigate('/math-game')}>
        ← Back to Games
      </button>

      <div className="game-header">
        <h1>Feed the Friend!</h1>
        <div className="score-display">Score: {score}</div>
      </div>

      <div className="game-area">
        <div className={`animal-display ${isCorrect === true ? 'happy-bounce' : ''}`}>
           <span className="animal-icon" role="img" aria-label={currentAnimal.name}>
             {currentAnimal.icon}
           </span>
        </div>

        <div className="problem-area">
          <div className="number-group">
            <span className="number-text">{num1}</span>
            <div className="food-group">{renderFood(num1)}</div>
          </div>
          
          <span className="plus-sign">+</span>
          
          <div className="number-group">
            <span className="number-text">{num2}</span>
            <div className="food-group">{renderFood(num2)}</div>
          </div>
          
          <span className="equals-sign">=</span>
          
          <span className="question-mark">?</span>
        </div>

        <div className="message-area">{message}</div>

        <div className="options-container">
          {options.map((opt, index) => (
            <button 
              key={index} 
              className="option-button" 
              onClick={() => handleOptionClick(opt)}
            >
              <span className="option-number">{opt}</span>
              <div className="option-food">{renderFood(opt)}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MathGame;
