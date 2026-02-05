import { useState } from 'react';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import './EyeContactPage.css';

const EyeContactPage = () => {
  const { playAudio } = useAccessibility();
  const [selectedTopic, setSelectedTopic] = useState('space');

  const handleTopicClick = (topic, text) => {
    setSelectedTopic(topic);
    playAudio(text);
  };

  return (
    <div className="eye-contact-page">
      <header className="page-header">
        <h1>👀 Eye Contact & Personal Space</h1>
        <p>Learn about looking at people and respecting space</p>
      </header>

      <div className="topic-selector">
        <button 
          className={`topic-btn ${selectedTopic === 'space' ? 'active' : ''}`}
          onClick={() => handleTopicClick('space', 'Personal Space')}
        >
          🫧 Personal Space
        </button>
        <button 
          className={`topic-btn ${selectedTopic === 'eye-contact' ? 'active' : ''}`}
          onClick={() => handleTopicClick('eye-contact', 'Eye Contact')}
        >
          👁️ Eye Contact
        </button>
      </div>

      {selectedTopic === 'space' && (
        <div className="content-section">
          <h2>Personal Space Bubble</h2>
          <p className="intro-text">
            Everyone has an invisible bubble around them. This is their personal space.
            It's important to respect this space!
          </p>

          <div className="space-examples">
            <div className="space-card good">
              <div className="bubble-visual">
                <div className="person">😊</div>
                <div className="bubble"></div>
                <div className="person distant">😊</div>
              </div>
              <h3>✓ Good Distance</h3>
              <p>This is a comfortable distance. About an arm's length away.</p>
              <button 
                className="info-btn"
                onClick={() => playAudio('Good distance. This is comfortable. About an arms length away.')}
              >
                🔊 Listen
              </button>
            </div>

            <div className="space-card warning">
              <div className="bubble-visual">
                <div className="person">😊</div>
                <div className="bubble small"></div>
                <div className="person close">😟</div>
              </div>
              <h3>⚠️ Too Close</h3>
              <p>This might be too close. The person might feel uncomfortable.</p>
              <button 
                className="info-btn"
                onClick={() => playAudio('Too close. This might make someone uncomfortable. Try stepping back.')}
              >
                🔊 Listen
              </button>
            </div>
          </div>

          <div className="tips-box">
            <h3>Personal Space Tips:</h3>
            <ul>
              <li>🤚 Keep about an arm's length away from people you don't know well</li>
              <li>👨‍👩‍👧 Family members and close friends may be okay with closer distance</li>
              <li>📏 If someone steps back, they might need more space</li>
              <li>🎒 In lines, keep space between you and the person in front</li>
            </ul>
          </div>
        </div>
      )}

      {selectedTopic === 'eye-contact' && (
        <div className="content-section">
          <h2>Eye Contact Options</h2>
          <p className="intro-text">
            People often look at faces when talking. But there are different ways to do this!
            Choose what feels comfortable for you.
          </p>

          <div className="eye-contact-options">
            <div className="option-card">
              <div className="face-diagram">
                <div className="face">😊</div>
                <div className="focus-point eyes">●</div>
              </div>
              <h3>Look at Eyes</h3>
              <p>Looking at someone's eyes shows you're listening.</p>
            </div>

            <div className="option-card">
              <div className="face-diagram">
                <div className="face">😊</div>
                <div className="focus-point nose">●</div>
              </div>
              <h3>Look at Nose</h3>
              <p>Looking at the nose area works too!</p>
            </div>

            <div className="option-card">
              <div className="face-diagram">
                <div className="face">😊</div>
                <div className="focus-point forehead">●</div>
              </div>
              <h3>Look at Forehead</h3>
              <p>Looking at the forehead is also okay.</p>
            </div>

            <div className="option-card">
              <div className="face-diagram">
                <div className="face">😊</div>
                <div className="focus-point ear">●</div>
              </div>
              <h3>Look Near Face</h3>
              <p>Looking near someone's face shows attention.</p>
            </div>
          </div>

          <div className="tips-box">
            <h3>Eye Contact Tips:</h3>
            <ul>
              <li>👀 You don't have to stare! It's okay to look away sometimes</li>
              <li>✓ Glancing at someone while they talk shows you're listening</li>
              <li>🎯 Choose what feels comfortable - all these options work</li>
              <li>⏱️ Brief looks are better than staring</li>
              <li>💚 It's okay if eye contact feels hard - do what works for you</li>
            </ul>
          </div>

          <div className="remember-box">
            <h3>Remember:</h3>
            <p>
              Eye contact is just one way to show you're paying attention. 
              Listening to what someone says is more important than where you look!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EyeContactPage;
