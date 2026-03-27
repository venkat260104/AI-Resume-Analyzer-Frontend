import React, { useState } from 'react';
import { User, GraduationCap, Building, Calendar, Award, Phone, Briefcase, Activity } from 'lucide-react';

const ProfileForm = ({ onComplete }) => {
  const [formData, setFormData] = useState({
    name: '',
    college: '',
    department: '',
    year: '',
    cgpa: '',
    skills: '',
    phone: '',
    role: '',
    status: 'Pending'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onComplete(formData);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="glass-card animate-slide-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2>Fill Profile Form</h2>
        <p>Tell us about your academic and professional background</p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="form-group" style={{ gridColumn: 'span 2' }}>
          <label className="form-label">Full Name</label>
          <div style={{ position: 'relative' }}>
            <User style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-tertiary)' }} size={20} />
            <input type="text" name="name" className="form-input" style={{ paddingLeft: '40px' }} placeholder="John Doe" value={formData.name} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-group" style={{ gridColumn: 'span 2' }}>
          <label className="form-label">College / University</label>
          <div style={{ position: 'relative' }}>
            <Building style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-tertiary)' }} size={20} />
            <input type="text" name="college" className="form-input" style={{ paddingLeft: '40px' }} placeholder="Institute of Technology" value={formData.college} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Department</label>
          <div style={{ position: 'relative' }}>
            <GraduationCap style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-tertiary)' }} size={20} />
            <input type="text" name="department" className="form-input" style={{ paddingLeft: '40px' }} placeholder="Computer Science" value={formData.department} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Expected Year of Graduation</label>
          <div style={{ position: 'relative' }}>
            <Calendar style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-tertiary)' }} size={20} />
            <select name="year" className="form-input" style={{ paddingLeft: '40px', appearance: 'none' }} value={formData.year} onChange={handleChange} required>
              <option value="" disabled>Select Year</option>
              <option value="2024">2024</option>
              <option value="2025">2025</option>
              <option value="2026">2026</option>
              <option value="2027">2027</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">CGPA</label>
          <div style={{ position: 'relative' }}>
            <Award style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-tertiary)' }} size={20} />
            <input type="number" step="0.01" min="0" max="10" name="cgpa" className="form-input" style={{ paddingLeft: '40px' }} placeholder="8.5" value={formData.cgpa} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Phone Number</label>
          <div style={{ position: 'relative' }}>
            <Phone style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-tertiary)' }} size={20} />
            <input type="tel" name="phone" className="form-input" style={{ paddingLeft: '40px' }} placeholder="+1 (555) 000-0000" value={formData.phone} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Role Applied For</label>
          <div style={{ position: 'relative' }}>
            <Briefcase style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-tertiary)' }} size={20} />
            <input type="text" name="role" className="form-input" style={{ paddingLeft: '40px' }} placeholder="e.g. Frontend Developer" value={formData.role} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Application Status</label>
          <div style={{ position: 'relative' }}>
            <Activity style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-tertiary)' }} size={20} />
            <input type="text" name="status" className="form-input" style={{ paddingLeft: '40px', backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }} value={formData.status} readOnly />
          </div>
        </div>

        <div className="form-group" style={{ gridColumn: 'span 2' }}>
          <label className="form-label">Top Skills (Comma separated)</label>
          <input type="text" name="skills" className="form-input" placeholder="React, Node.js, Python, MongoDB" value={formData.skills} onChange={handleChange} required />
        </div>

        <div style={{ gridColumn: 'span 2', marginTop: '1rem' }}>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Continue to Resume Upload
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileForm;
