import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle, AlertCircle } from 'lucide-react';

const ResumeUpload = ({ onComplete }) => {
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);
  const [isHovering, setIsHovering] = useState(false);

  const validateFile = (selectedFile) => {
    setError(null);
    const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    
    if (!validTypes.includes(selectedFile.type)) {
      setError('Please upload a PDF or Word document.');
      return false;
    }
    
    // Check max size (5 MB = 5 * 1024 * 1024 bytes)
    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('File size exceeds the 5 MB maximum limit.');
      return false;
    }
    
    return true;
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsHovering(true);
  };

  const handleDragLeave = () => {
    setIsHovering(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsHovering(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      if (validateFile(droppedFile)) {
        setFile(droppedFile);
      }
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
      }
    }
  };

  const handleSubmit = () => {
    if (file) {
      onComplete(file);
    }
  };

  return (
    <div className="glass-card animate-slide-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2>Upload Resume</h2>
        <p>Please provide your most recent resume (PDF / Word) up to 5 MB.</p>
      </div>

      <div 
        className={`file-upload-zone ${isHovering ? 'active' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('resume-upload').click()}
      >
        <input 
          id="resume-upload" 
          type="file" 
          style={{ display: 'none' }} 
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={handleFileChange}
        />
        
        {file ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <FileText size={48} className="file-upload-icon" style={{ color: 'var(--success)' }} />
            <div>
              <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--success)' }}>{file.name}</h3>
              <p style={{ margin: 0 }}>{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
            </div>
          </div>
        ) : (
          <div>
            <UploadCloud size={64} className="file-upload-icon" />
            <h3 style={{ margin: '0 0 0.5rem 0' }}>Drag & Drop or Click to Upload</h3>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>Supports PDF, DOC, DOCX (Max 5 MB)</p>
          </div>
        )}
      </div>

      {error && (
        <div style={{ 
          marginTop: '1.5rem', 
          padding: '1rem', 
          backgroundColor: 'rgba(239, 68, 68, 0.1)', 
          borderLeft: '4px solid var(--error)',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: '#fca5a5'
        }}>
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center' }}>
        <button 
          onClick={handleSubmit} 
          className={`btn btn-primary ${!file ? 'btn-disabled' : ''}`} 
          style={{ width: '100%' }}
        >
          {file ? <CheckCircle size={20} /> : <UploadCloud size={20} />}
          Continue to Submit
        </button>
      </div>
    </div>
  );
};

export default ResumeUpload;
