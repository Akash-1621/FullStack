import { useState } from 'react';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import './BodyLanguagePage.css';

const BodyLanguagePage = () => {
  const { playAudio } = useAccessibility();
  const [selectedGesture, setSelectedGesture] = useState(null);

  const gestures = [
    {
      id: 'open-arms',
      name: 'Open Arms',
      icon: '🤗',
      meaning: 'Friendly',
      description: 'Arms open and relaxed means someone is welcoming and friendly',
      signal: 'good',
    },
    {
      id: 'crossed-arms',
      name: 'Crossed Arms',
      icon: '🙅',
      meaning: 'Uncomfortable',
      description: 'Arms crossed over chest might mean someone is uncomfortable or wants space',
      signal: 'caution',
    },
    {
      id: 'waving',
      name: 'Waving',
      icon: '👋',
      meaning: 'Hello/Goodbye',
      description: 'Moving hand side to side means hello or goodbye',
      signal: 'good',
    },
    {
      id: 'thumbs-up',
      name: 'Thumbs Up',
      icon: '👍',
      meaning: 'Good Job',
      description: 'Thumb pointing up means good job or yes',
      signal: 'good',
    },
    {
      id: 'pointing',
      name: 'Pointing',
      icon: '☝️',
      meaning: 'Look Here',
      description: 'Pointing finger shows direction or draws attention',
      signal: 'neutral',
    },
    {
      id: 'hands-on-hips',
      name: 'Hands on Hips',
      icon: '🧍',
      meaning: 'Confident or Annoyed',
      description: 'Hands on hips can mean confident or sometimes annoyed',
      signal: 'caution',
    },
  ];

  const handleGestureClick = (gesture) => {
    setSelectedGesture(gesture);
    playAudio(`${gesture.name}. This means ${gesture.meaning}. ${gesture.description}`);
  };

  const getSignalColor = (signal) => {
    switch (signal) {
      case 'good': return '#6BCB77';
      case 'caution': return '#FFD93D';
      case 'neutral': return '#4D96FF';
      default: return '#ccc';
    }
  };

  const getSignalLabel = (signal) => {
    switch (signal) {
      case 'good': return 'Good Signal ✓';
      case 'caution': return 'Be Careful ⚠️';
      case 'neutral': return 'Neutral ○';
      default: return '';
    }
  };

  return (
    <div className="body-language-page">
      <header className="page-header">
        <h1>🧍 Body Language Basics</h1>
        <p>Learn what different body positions and gestures mean</p>
      </header>

      <div className="gesture-grid">
        {gestures.map((gesture) => (
          <div
            key={gesture.id}
            className={`gesture-card ${selectedGesture?.id === gesture.id ? 'selected' : ''}`}
            onClick={() => handleGestureClick(gesture)}
          >
            <div className="gesture-icon">{gesture.icon}</div>
            <h3 className="gesture-name">{gesture.name}</h3>
            <div 
              className="gesture-meaning"
              style={{ backgroundColor: getSignalColor(gesture.signal) }}
            >
              {gesture.meaning}
            </div>
            <div className="gesture-signal">
              {getSignalLabel(gesture.signal)}
            </div>
          </div>
        ))}
      </div>

      {selectedGesture && (
        <div className="gesture-detail">
          <button 
            className="close-detail"
            onClick={() => setSelectedGesture(null)}
          >
            ✕
          </button>
          <div className="detail-header">
            <span className="detail-icon">{selectedGesture.icon}</span>
            <h2>{selectedGesture.name}</h2>
          </div>
          <div className="detail-body">
            <div className="detail-meaning">
              <strong>Means:</strong> {selectedGesture.meaning}
            </div>
            <div className="detail-description">
              {selectedGesture.description}
            </div>
            <div 
              className="detail-signal"
              style={{ borderColor: getSignalColor(selectedGesture.signal) }}
            >
              {getSignalLabel(selectedGesture.signal)}
            </div>
            <button 
              className="replay-btn"
              onClick={() => playAudio(`${selectedGesture.name}. This means ${selectedGesture.meaning}. ${selectedGesture.description}`)}
            >
              🔊 Listen Again
            </button>
          </div>
        </div>
      )}

      <div className="legend">
        <h3>Signal Guide:</h3>
        <div className="legend-items">
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#6BCB77' }}></span>
            <span>Good Signal - Friendly and positive</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#FFD93D' }}></span>
            <span>Be Careful - May need space or feeling unsure</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: '#4D96FF' }}></span>
            <span>Neutral - Depends on situation</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BodyLanguagePage;
