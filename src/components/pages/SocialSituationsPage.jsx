import { useState } from 'react';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import './SocialSituationsPage.css';

const SocialSituationsPage = () => {
  const { playAudio } = useAccessibility();
  const [selectedScenario, setSelectedScenario] = useState(null);

  const scenarios = [
    {
      id: 'classroom',
      title: 'In the Classroom',
      icon: '📚',
      situation: 'Your teacher is talking to the class',
      cues: [
        { emoji: '👀', text: 'Teacher looks at students', meaning: 'Pay attention' },
        { emoji: '🤫', text: 'Finger on lips', meaning: 'Be quiet' },
        { emoji: '✋', text: 'Hand raised', meaning: 'Wait to speak' },
      ],
      whatToDo: 'Look at the teacher, sit still, raise your hand if you want to speak',
    },
    {
      id: 'playground',
      title: 'On the Playground',
      icon: '⚽',
      situation: 'Friends are playing together',
      cues: [
        { emoji: '👋', text: 'Waving', meaning: 'Come join us' },
        { emoji: '😊', text: 'Smiling', meaning: 'Happy to see you' },
        { emoji: '🤝', text: 'Open arms', meaning: 'Welcoming' },
      ],
      whatToDo: 'Wave back, smile, ask "Can I play too?"',
    },
    {
      id: 'birthday',
      title: 'Birthday Party',
      icon: '🎂',
      situation: 'At a friend\'s birthday party',
      cues: [
        { emoji: '🎁', text: 'Opening gifts', meaning: 'Watch and clap' },
        { emoji: '👏', text: 'Clapping', meaning: 'We are celebrating' },
        { emoji: '🎵', text: 'Singing', meaning: 'Join the song' },
      ],
      whatToDo: 'Sing along, clap for the birthday person, wait for your turn to play games',
    },
    {
      id: 'library',
      title: 'In the Library',
      icon: '📖',
      situation: 'Reading in a quiet library',
      cues: [
        { emoji: '🤫', text: 'Quiet sign', meaning: 'Use whisper voice' },
        { emoji: '📚', text: 'People reading', meaning: 'Be quiet' },
        { emoji: '🚶', text: 'Walking slowly', meaning: 'Don\'t run' },
      ],
      whatToDo: 'Use a whisper voice, walk quietly, don\'t run or yell',
    },
  ];

  const handleScenarioClick = (scenario) => {
    setSelectedScenario(scenario);
    playAudio(scenario.title);
  };

  return (
    <div className="social-situations-page">
      <header className="page-header">
        <h1>🎭 Social Situations & Scenarios</h1>
        <p>Learn what body language means in different places</p>
      </header>

      <div className="scenarios-grid">
        {scenarios.map((scenario) => (
          <button
            key={scenario.id}
            className="scenario-card"
            onClick={() => handleScenarioClick(scenario)}
          >
            <span className="scenario-icon">{scenario.icon}</span>
            <h3 className="scenario-title">{scenario.title}</h3>
          </button>
        ))}
      </div>

      {selectedScenario && (
        <div className="scenario-detail">
          <button 
            className="close-btn"
            onClick={() => setSelectedScenario(null)}
          >
            ✕
          </button>
          
          <div className="detail-header">
            <span className="detail-icon">{selectedScenario.icon}</span>
            <h2>{selectedScenario.title}</h2>
          </div>

          <div className="situation-box">
            <h3>Situation:</h3>
            <p>{selectedScenario.situation}</p>
          </div>

          <div className="cues-section">
            <h3>Body Language Cues to Watch:</h3>
            <div className="cues-list">
              {selectedScenario.cues.map((cue, index) => (
                <div key={index} className="cue-item">
                  <span className="cue-emoji">{cue.emoji}</span>
                  <div className="cue-content">
                    <strong>{cue.text}</strong>
                    <p>Means: {cue.meaning}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="what-to-do-box">
            <h3>What to do:</h3>
            <p>{selectedScenario.whatToDo}</p>
          </div>

          <button 
            className="audio-btn"
            onClick={() => playAudio(`${selectedScenario.title}. ${selectedScenario.situation}. ${selectedScenario.whatToDo}`)}
          >
            🔊 Listen to this scenario
          </button>
        </div>
      )}

      {!selectedScenario && (
        <div className="instruction-box">
          <p>👆 Click on any scenario above to learn about it!</p>
        </div>
      )}
    </div>
  );
};

export default SocialSituationsPage;
