import React, { useState, useEffect } from 'react';
import RegisterLogin from './components/RegisterLogin';
import ProfileForm from './components/ProfileForm';
import ResumeUpload from './components/ResumeUpload';
import SubmitApplication from './components/SubmitApplication';
import FlowConnector from './components/FlowConnector';

const App = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [applicationData, setApplicationData] = useState({
    auth: null,
    profile: null,
    resume: null
  });

  const handleAuthComplete = (authData) => {
    setApplicationData(prev => ({ ...prev, auth: authData }));
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProfileComplete = (profileData) => {
    setApplicationData(prev => ({ ...prev, profile: profileData }));
    setCurrentStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeComplete = (resumeFile) => {
    setApplicationData(prev => ({ ...prev, resume: resumeFile }));
    setCurrentStep(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setApplicationData({ auth: null, profile: null, resume: null });
    setCurrentStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      <div className="header-banner">
        <h1 className="header-title">Recruitment Management</h1>
        <p>Candidate Application Portal</p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1.5rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-primary)', fontSize: '0.9rem', fontWeight: 500 }}>
            <div style={{ width: 12, height: 12, borderRadius: 2, backgroundColor: 'var(--accent-primary)' }} />
            Candidate Flow
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-tertiary)', fontSize: '0.9rem' }}>
            <div style={{ width: 12, height: 12, borderRadius: 2, backgroundColor: '#3b82f6' }} />
            Admin / Review
          </span>
        </div>
      </div>

      <div style={{ position: 'relative', paddingBottom: '4rem' }}>
        {/* Step 1: Login / Register */}
        <div style={{ opacity: currentStep >= 1 ? 1 : 0.4, transition: 'opacity 0.5s ease' }}>
          <RegisterLogin onComplete={handleAuthComplete} />
        </div>

        {/* Connector 1 */}
        {currentStep >= 2 && <FlowConnector active={true} />}

        {/* Step 2: Profile Form */}
        {currentStep >= 2 && (
          <div style={{ opacity: currentStep >= 2 ? 1 : 0.4, transition: 'opacity 0.5s ease' }}>
            <ProfileForm onComplete={handleProfileComplete} />
          </div>
        )}

        {/* Connector 2 */}
        {currentStep >= 3 && <FlowConnector active={true} />}

        {/* Step 3: Resume Upload */}
        {currentStep >= 3 && (
          <div style={{ opacity: currentStep >= 3 ? 1 : 0.4, transition: 'opacity 0.5s ease' }}>
            <ResumeUpload onComplete={handleResumeComplete} />
          </div>
        )}

        {/* Connector 3 */}
        {currentStep >= 4 && <FlowConnector active={true} />}

        {/* Step 4: Final Submit */}
        {currentStep >= 4 && (
          <div style={{ opacity: currentStep >= 4 ? 1 : 0.4, transition: 'opacity 0.5s ease' }}>
            <SubmitApplication applicationData={applicationData} onReset={handleReset} />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
