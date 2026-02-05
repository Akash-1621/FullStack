import { useAccessibility } from '../../contexts/AccessibilityContext';
import './HelpPage.css';

const HelpPage = () => {
  const { playAudio } = useAccessibility();

  const faqs = [
    {
      question: 'What are social cues?',
      answer: 'Social cues are signals people give with their face, body, and voice that tell us how they feel or what they want to communicate.',
    },
    {
      question: 'Why is body language important?',
      answer: 'Body language helps us understand what people are feeling and thinking, even without words. It helps us communicate better with others.',
    },
    {
      question: 'How can I practice these skills?',
      answer: 'Use the practice games, watch the videos, and try noticing these signals in everyday life. Practice a little bit every day!',
    },
    {
      question: 'Is it okay if I find some things difficult?',
      answer: 'Yes! Everyone learns differently and at their own pace. It\'s okay to find some things hard. Keep practicing and ask for help when you need it.',
    },
  ];

  return (
    <div className="help-page">
      <header className="page-header">
        <h1>❓ Help & About</h1>
        <p>Learn about social cues and get support</p>
      </header>

      <div className="help-container">
        
        <section className="about-section">
          <h2>🌈 About This Website</h2>
          <div className="about-content">
            <p>
              This website is designed to help children learn about emotions, body language, 
              and social cues in a friendly, supportive way.
            </p>
            <p>
              We use clear visuals, simple language, and lots of practice opportunities 
              to make learning comfortable and fun!
            </p>
          </div>
        </section>

        <section className="what-section">
          <h2>🤔 What Are Social Cues?</h2>
          <div className="info-cards">
            <div className="info-card">
              <span className="info-icon">😊</span>
              <h3>Facial Expressions</h3>
              <p>How people's faces show their feelings</p>
            </div>
            <div className="info-card">
              <span className="info-icon">🤝</span>
              <h3>Body Language</h3>
              <p>What people's posture and gestures mean</p>
            </div>
            <div className="info-card">
              <span className="info-icon">👀</span>
              <h3>Eye Contact</h3>
              <p>Looking at people when talking or listening</p>
            </div>
            <div className="info-card">
              <span className="info-icon">🫧</span>
              <h3>Personal Space</h3>
              <p>Respecting comfortable distance from others</p>
            </div>
          </div>
        </section>

        <section className="why-section">
          <h2>💡 Why Body Language Matters</h2>
          <div className="why-content">
            <ul>
              <li>Helps us understand how others feel</li>
              <li>Makes communication clearer</li>
              <li>Helps us make and keep friends</li>
              <li>Shows respect for others</li>
              <li>Makes social situations easier</li>
            </ul>
          </div>
        </section>

        <section className="faq-section">
          <h2>❓ Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <h3 className="faq-question">{faq.question}</h3>
                <p className="faq-answer">{faq.answer}</p>
                <button 
                  className="listen-btn"
                  onClick={() => playAudio(`${faq.question}. ${faq.answer}`)}
                >
                  🔊 Listen
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="parents-section">
          <h2>👨‍👩‍👧 Tips for Parents & Teachers</h2>
          <div className="tips-grid">
            <div className="tip-card">
              <h4>Be Patient</h4>
              <p>Every child learns at their own pace. Celebrate small progress!</p>
            </div>
            <div className="tip-card">
              <h4>Practice Together</h4>
              <p>Work through lessons with your child and practice in real situations.</p>
            </div>
            <div className="tip-card">
              <h4>Use Positive Reinforcement</h4>
              <p>Praise efforts and progress, not just perfect results.</p>
            </div>
            <div className="tip-card">
              <h4>Make It Fun</h4>
              <p>Use games and activities to keep learning enjoyable.</p>
            </div>
            <div className="tip-card">
              <h4>Be Consistent</h4>
              <p>Regular, short practice sessions work better than long ones.</p>
            </div>
            <div className="tip-card">
              <h4>Respect Comfort Levels</h4>
              <p>Don't force activities that cause distress. Find alternatives that work.</p>
            </div>
          </div>
        </section>

        <section className="resources-section">
          <h2>🔗 External Resources & Support</h2>
          <div className="resource-links">
            <div className="link-card">
              <h4>Autism Speaks</h4>
              <p>Resources and support for autism community</p>
            </div>
            <div className="link-card">
              <h4>Autism Society</h4>
              <p>Information and advocacy</p>
            </div>
            <div className="link-card">
              <h4>CDC - Autism Information</h4>
              <p>Evidence-based information about autism</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default HelpPage;
