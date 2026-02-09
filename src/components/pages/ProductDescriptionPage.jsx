import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductDescriptionPage.css';

const ProductDescriptionPage = () => {
  const navigate = useNavigate();

  return (
    <div className="product-page-container">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Home
      </button>

      <header className="product-header">
        <h1>Social Cues Learning Platform</h1>
        <p className="subtitle">Lab Evaluation 2 - Product Description</p>
      </header>

      <section className="section-card">
        <h2>Team Members</h2>
        <div className="members-grid">
          {/* Repeat this block for each member if there are more */}
          <div className="member-card">
            <div className="photo-placeholder">
              <span>Photo</span>
            </div>
            <div className="member-details">
              <h3>Name: [Your Name]</h3>
              <p>Roll No: [Your Roll No]</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-card">
        <h2>Course Details</h2>
        <div className="course-info">
          <p><strong>Course Code:</strong> [Course Code]</p>
          <p><strong>Course Name:</strong> [Course Name]</p>
          
          <div className="teacher-details">
            <h3>Course Teacher</h3>
            <p className="teacher-name">Dr. T. Senthil Kumar</p>
            <p>Professor</p>
            <p>Amrita School of Computing</p>
            <p>Amrita Vishwa Vidyapeetham</p>
            <p>Coimbatore - 641112</p>
            <p>Email: <a href="mailto:t_senthilkumar@cb.amrita.edu">t_senthilkumar@cb.amrita.edu</a></p>
          </div>
        </div>
      </section>

      <section className="section-card">
        <h2>Collaborators</h2>
        <div className="collaborators-list">
            <div className="collaborator-item">
                <strong>Academic Collaborator:</strong> [Name/Details]
            </div>
            <div className="collaborator-item">
                <strong>Industry Collaborator:</strong> [Name/Details]
            </div>
        </div>
      </section>

      <section className="section-card">
        <h2>Project Repository</h2>
        <p>
          <strong>GitHub:</strong> <a href="#" target="_blank" rel="noopener noreferrer">[GitHub Repository Link]</a>
        </p>
      </section>

    </div>
  );
};

export default ProductDescriptionPage;
