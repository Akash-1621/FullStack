import { useState } from 'react';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import './VideosPage.css';

const VideosPage = () => {
  const { playAudio } = useAccessibility();
  const [selectedVideo, setSelectedVideo] = useState(null);

  const videos = [
    {
      id: 1,
      title: 'How to Say Hello',
      icon: '👋',
      description: 'Learn different ways to greet people',
      duration: '15 sec',
      category: 'Greetings',
    },
    {
      id: 2,
      title: 'Understanding Smiles',
      icon: '😊',
      description: 'What different smiles mean',
      duration: '20 sec',
      category: 'Emotions',
    },
    {
      id: 3,
      title: 'Personal Space',
      icon: '🫧',
      description: 'How close to stand to others',
      duration: '25 sec',
      category: 'Social Skills',
    },
    {
      id: 4,
      title: 'Asking to Join',
      icon: '🤝',
      description: 'How to ask to play with others',
      duration: '20 sec',
      category: 'Social Skills',
    },
  ];

  const handleVideoClick = (video) => {
    setSelectedVideo(video);
    playAudio(video.title);
  };

  return (
    <div className="videos-page">
      <header className="page-header">
        <h1>🎥 Video Learning</h1>
        <p>Watch short videos to learn social cues</p>
      </header>

      <div className="videos-grid">
        {videos.map((video) => (
          <button
            key={video.id}
            className="video-card"
            onClick={() => handleVideoClick(video)}
          >
            <div className="video-thumbnail">
              <span className="video-icon">{video.icon}</span>
              <span className="play-icon">▶️</span>
            </div>
            <div className="video-info">
              <h3 className="video-title">{video.title}</h3>
              <p className="video-desc">{video.description}</p>
              <div className="video-meta">
                <span className="duration">⏱️ {video.duration}</span>
                <span className="category">{video.category}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {selectedVideo && (
        <div className="video-modal" onClick={() => setSelectedVideo(null)}>
          <div className="video-container" onClick={(e) => e.stopPropagation()}>
            <button 
              className="close-video"
              onClick={() => setSelectedVideo(null)}
            >
              ✕
            </button>
            
            <div className="video-player">
              <span className="player-icon">{selectedVideo.icon}</span>
              <p className="demo-text">Video Player Demo</p>
              <p className="video-title-display">{selectedVideo.title}</p>
            </div>

            <div className="video-controls">
              <button className="control-btn">⏮️ Replay</button>
              <button className="control-btn">⏸️ Pause</button>
              <button className="control-btn">⏭️ Next</button>
            </div>

            <div className="video-details">
              <h3>{selectedVideo.title}</h3>
              <p>{selectedVideo.description}</p>
              <div className="captions-note">
                📝 All videos include captions for better understanding
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="features-box">
        <h3>Video Features:</h3>
        <ul>
          <li>⏯️ Pause and replay anytime</li>
          <li>📝 All videos have captions</li>
          <li>🐌 Watch at a comfortable speed</li>
          <li>🎨 Calm colors and clear visuals</li>
          <li>⏱️ Short videos (10-30 seconds)</li>
        </ul>
      </div>
    </div>
  );
};

export default VideosPage;
