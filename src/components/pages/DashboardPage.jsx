import './DashboardPage.css';

const DashboardPage = () => {
  const progressData = {
    emotions: { completed: 5, total: 6, percentage: 83 },
    bodyLanguage: { completed: 4, total: 6, percentage: 67 },
    eyeContact: { completed: 2, total: 2, percentage: 100 },
    socialSituations: { completed: 3, total: 4, percentage: 75 },
    games: { completed: 8, total: 10, percentage: 80 },
  };

  const skills = [
    { name: 'Recognizing Happy', completed: true },
    { name: 'Recognizing Sad', completed: true },
    { name: 'Recognizing Angry', completed: true },
    { name: 'Open Arms Gesture', completed: true },
    { name: 'Waving Hello', completed: true },
    { name: 'Personal Space', completed: true },
    { name: 'Eye Contact Options', completed: true },
    { name: 'Classroom Behavior', completed: false },
    { name: 'Playground Interaction', completed: false },
  ];

  return (
    <div className="dashboard-page">
      <header className="page-header">
        <h1>👨‍👩‍👧 Parent / Teacher Dashboard</h1>
        <p>Track learning progress and achievements</p>
      </header>

      <div className="dashboard-container">
        
        <div className="progress-section">
          <h2>📊 Progress Overview</h2>
          <div className="progress-cards">
            {Object.entries(progressData).map(([key, data]) => (
              <div key={key} className="progress-card">
                <h3>{key.replace(/([A-Z])/g, ' $1').trim()}</h3>
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${data.percentage}%` }}
                  ></div>
                </div>
                <p>{data.completed} of {data.total} completed ({data.percentage}%)</p>
              </div>
            ))}
          </div>
        </div>

        <div className="skills-section">
          <h2>✓ Skills Checklist</h2>
          <div className="skills-list">
            {skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <span className={`checkbox ${skill.completed ? 'checked' : ''}`}>
                  {skill.completed ? '✓' : '○'}
                </span>
                <span className={skill.completed ? 'completed-text' : ''}>
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="resources-section">
          <h2>📄 Resources</h2>
          <div className="resource-cards">
            <div className="resource-card">
              <h3>🖨️ Printable Worksheets</h3>
              <p>Download worksheets for offline practice</p>
              <button className="resource-btn">View Worksheets</button>
            </div>
            <div className="resource-card">
              <h3>📝 Custom Lessons</h3>
              <p>Create personalized learning paths</p>
              <button className="resource-btn">Create Lesson</button>
            </div>
            <div className="resource-card">
              <h3>📓 Notes</h3>
              <p>Record observations and milestones</p>
              <button className="resource-btn">Add Note</button>
            </div>
          </div>
        </div>

        <div className="tips-section">
          <h3>💡 Teaching Tips:</h3>
          <ul>
            <li>Practice one skill at a time</li>
            <li>Use positive reinforcement</li>
            <li>Be patient and consistent</li>
            <li>Celebrate small victories</li>
            <li>Adapt to individual learning pace</li>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default DashboardPage;
