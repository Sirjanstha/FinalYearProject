import "./BrandPanel.css";

function BrandPanel() {
    return (
      <section className="brand-panel">
        <h2 className="brand-logo">SkillBridge</h2>
  
        <div className="brand-content">
          <p className="brand-eyebrow">YOUR NEXT CHAPTER</p>
  
          <h1>
            Your ambition.
            <br />
            A plan to get there.
          </h1>
  
          <p className="brand-description">
            Understand your skills, find the gaps, and turn your career
            goals into everyday progress.
          </p>
  
          <div className="steps-card">
            <p className="steps-heading">FROM WHERE YOU ARE</p>
  
            <div className="step">
              <span className="step-number">01</span>
              <div>
                <h3>Know your strengths</h3>
                <p>Build your personal skill profile.</p>
              </div>
            </div>
  
            <div className="step">
              <span className="step-number">02</span>
              <div>
                <h3>Find your direction</h3>
                <p>Compare your skills with your target role.</p>
              </div>
            </div>
  
            <div className="step">
              <span className="step-number active">03</span>
              <div>
                <h3>Bridge the gap</h3>
                <p>Learn, build, and track your progress.</p>
              </div>
            </div>
          </div>
        </div>
  
        <footer className="brand-footer">
          <p>Built for students, graduates, and your next move.</p>
          <small>Career guidance, not a guarantee of employment.</small>
        </footer>
      </section>
    );
  }
  
  export default BrandPanel;
  