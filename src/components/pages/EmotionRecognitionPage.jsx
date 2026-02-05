import { useState } from 'react';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import './EmotionRecognitionPage.css';

const EmotionRecognitionPage = () => {
  const { playAudio } = useAccessibility();
  const [selectedEmotion, setSelectedEmotion] = useState(null);
  const [quizMode, setQuizMode] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState(null);

  const emotions = [
    { 
      id: 'happy', 
      name: 'Happy', 
      emoji: '😊', 
      description: 'Smiling, bright eyes, feeling good',
      color: '#FFD93D',
      face: '😃'
    },
    { 
      id: 'sad', 
      name: 'Sad', 
      emoji: '😢', 
      description: 'Frown, tears, feeling down',
      color: '#4D96FF',
      face: '😞'
    },
    { 
      id: 'angry', 
      name: 'Angry', 
      emoji: '😠', 
      description: 'Furrowed brows, tight jaw, upset',
      color: '#FF6B6B',
      face: '😡'
    },
    { 
      id: 'surprised', 
      name: 'Surprised', 
      emoji: '😲', 
      description: 'Wide eyes, open mouth, unexpected',
      color: '#C77DFF',
      face: '😮'
    },
    { 
      id: 'confused', 
      name: 'Confused', 
      emoji: '😕', 
      description: 'Tilted head, uncertain look',
      color: '#F4A261',
      face: '🤔'
    },
    { 
      id: 'excited', 
      name: 'Excited', 
      emoji: '🤩', 
      description: 'Big smile, lots of energy',
      color: '#06FFA5',
      face: '🤗'
    },
  ];

  const handleEmotionClick = (emotion) => {
    setSelectedEmotion(emotion);
    playAudio(`${emotion.name}. ${emotion.description}`);
  };

  const startQuiz = () => {
    const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
    setCurrentQuiz(randomEmotion);
    setQuizMode(true);
    playAudio(`How does this face feel?`);
  };

  const handleQuizAnswer = (emotion) => {
    if (emotion.id === currentQuiz.id) {
      playAudio(`Great job! This face is ${emotion.name}`);
      setTimeout(() => {
        setQuizMode(false);
        setCurrentQuiz(null);
      }, 2000);
    } else {
      playAudio(`Try again!`);
    }
  };

  return (
    <div className="emotion-page">
      <header className="page-header">
        <h1>😊 Learn About Emotions</h1>
        <p>Click on each emotion to learn more</p>
      </header>

      {!quizMode ? (
        <>
          <div className="emotion-grid">
            {emotions.map((emotion) => (
              <div
                key={emotion.id}
                className={`emotion-card ${selectedEmotion?.id === emotion.id ? 'selected' : ''}`}
                style={{ borderColor: emotion.color }}
                onClick={() => handleEmotionClick(emotion)}
              >
                <div className="emotion-faces">
                  <span className="emotion-emoji">{emotion.emoji}</span>
                  <span className="emotion-face">{emotion.face}</span>
                </div>
                <h3 className="emotion-name">{emotion.name}</h3>
                <p className="emotion-desc">{emotion.description}</p>
              </div>
            ))}
          </div>

          {selectedEmotion && (
            <div className="emotion-detail">
              <h2>Learning about: {selectedEmotion.name}</h2>
              <div className="detail-content">
                <span className="large-emoji">{selectedEmotion.emoji}</span>
                <div className="detail-text">
                  <p><strong>This emotion is called:</strong> {selectedEmotion.name}</p>
                  <p><strong>What it looks like:</strong> {selectedEmotion.description}</p>
                  <button 
                    className="replay-btn"
                    onClick={() => playAudio(`${selectedEmotion.name}. ${selectedEmotion.description}`)}
                  >
                    🔊 Listen Again
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="quiz-section">
            <button className="quiz-btn" onClick={startQuiz}>
              🎯 Practice: How does this face feel?
            </button>
          </div>
        </>
      ) : (
        <div className="quiz-container">
          <h2>How does this face feel?</h2>
          <div className="quiz-face">{currentQuiz.emoji}</div>
          <div className="quiz-options">
            {emotions.map((emotion) => (
              <button
                key={emotion.id}
                className="quiz-option"
                onClick={() => handleQuizAnswer(emotion)}
              >
                {emotion.name}
              </button>
            ))}
          </div>
          <button className="cancel-quiz" onClick={() => setQuizMode(false)}>
            ← Back to Learning
          </button>
        </div>
      )}
    </div>
  );
};

export default EmotionRecognitionPage;
