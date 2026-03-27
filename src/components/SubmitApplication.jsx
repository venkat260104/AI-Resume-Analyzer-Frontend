import React, { useState } from 'react';
import { Send, CheckCircle, Clock } from 'lucide-react';
import { submitApplicationToMongoDB } from '../api/mockDb';

const SubmitApplication = ({ applicationData, onReset }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successStatus, setSuccessStatus] = useState(false);
  
  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Mock interaction as in flowchart -> MongoDB status: pending
      const response = await submitApplicationToMongoDB(applicationData);
      
      if (response.success) {
        setSuccessStatus(true);
      }
    } catch (error) {
      console.error('Error submitting application:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (successStatus) {
    return (
      <div className="glass-card animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <div style={{ 
            width: '80px', height: '80px', borderRadius: '50%', 
            backgroundColor: 'var(--accent-light)', display: 'flex', 
            alignItems: 'center', justifyContent: 'center',
            color: 'var(--success)', animation: 'pulse 2s infinite' 
          }}>
            <CheckCircle size={40} />
          </div>
        </div>
        
        <h2>Application Submitted!</h2>
        <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
          Your application has been successfully saved to our database safely.
        </p>
        
        <div style={{ 
          backgroundColor: 'var(--bg-tertiary)', padding: '1.5rem', 
          borderRadius: 'var(--radius-md)', marginBottom: '2rem',
          display: 'flex', alignItems: 'flex-start', gap: '1rem',
          border: '1px solid var(--border-color)'
        }}>
          <Clock style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '2px' }} />
          <div style={{ textAlign: 'left' }}>
            <h4 style={{ margin: '0 0 0.5rem 0' }}>MongoDB Status: <span className="badge badge-green">Pending Analysis</span></h4>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>
              Your profile and resume are currently queued for the AI Resume Analyzer. You will be notified of your match score and next steps shortly.
            </p>
          </div>
        </div>
        
        <button onClick={onReset} className="btn btn-secondary">
          Return to Start
        </button>
      </div>
    );
  }

  return (
    <div className="glass-card animate-slide-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2>Review and Submit</h2>
        <p>Please confirm your details before submitting your application.</p>
      </div>

      <div style={{ 
        backgroundColor: 'var(--bg-tertiary)', padding: '1.5rem', 
        borderRadius: 'var(--radius-md)', marginBottom: '2rem',
        border: '1px solid var(--border-color)' 
      }}>
        <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.8rem', marginBottom: '1rem' }}>
          Summary
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem', fontSize: '0.95rem' }}>
          <div style={{ color: 'var(--text-tertiary)' }}>Role:</div>
          <div style={{ textTransform: 'capitalize', fontWeight: '500' }}>Candidate</div>
          
          <div style={{ color: 'var(--text-tertiary)' }}>Applicant Name:</div>
          <div style={{ fontWeight: '500' }}>{applicationData?.profile?.name || 'Not provided'}</div>
          
          <div style={{ color: 'var(--text-tertiary)' }}>Email:</div>
          <div style={{ fontWeight: '500' }}>{applicationData?.auth?.email || 'Not provided'}</div>
          
          <div style={{ color: 'var(--text-tertiary)' }}>College:</div>
          <div style={{ fontWeight: '500' }}>{applicationData?.profile?.college || 'Not provided'}</div>
          
          <div style={{ color: 'var(--text-tertiary)' }}>Resume:</div>
          <div style={{ fontWeight: '500', color: 'var(--accent-primary)' }}>
            {applicationData?.resume?.name || 'resume.pdf'} (Attached)
          </div>
        </div>
      </div>

      <button 
        onClick={handleFinalSubmit} 
        disabled={isSubmitting}
        className={`btn btn-primary ${isSubmitting ? 'btn-disabled' : ''}`} 
        style={{ width: '100%' }}
      >
        {isSubmitting ? (
          <>
            <span style={{ animation: 'pulse 1s infinite' }}>Connecting to MongoDB...</span>
          </>
        ) : (
          <>
            <Send size={20} />
            Submit Application
          </>
        )}
      </button>
    </div>
  );
};

export default SubmitApplication;
