import React, { useState } from 'react';
import {
  MessageSquare,
  Send,
  Eye,
  Clock,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import './Grievances.css';
import BackButton from '../Common/BackButton';
import { useLanguage } from '../../context/LanguageContext';

const Grievances = () => {
  const { t } = useLanguage();
  const [grievances, setGrievances] = useState([]);
  const [selectedGrievance, setSelectedGrievance] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingGrievances, setLoadingGrievances] = useState(false);
  const [error, setError] = useState(null);
  const [phoneToTrack, setPhoneToTrack] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    category: '',
    description: '',
    priority: 'medium'
  });

  const categories = [
    'Water Supply',
    'Road Maintenance',
    'Electricity',
    'Sanitation',
    'Healthcare',
    'Education',
    'Public Transport',
    'Land Records',
    'Government Services',
    'Other'
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'resolved':
        return <CheckCircle className="status-icon text-green" />;
      case 'in-progress':
        return <Clock className="status-icon text-blue" />;
      case 'pending':
        return <AlertTriangle className="status-icon text-orange" />;
      default:
        return <Clock className="status-icon" />;
    }
  };

  const fetchGrievances = async (phone) => {
    if (!phone) return;
    setLoadingGrievances(true);
    setError(null);
    setSelectedGrievance(null);

    try {
      const response = await fetch(`http://localhost:5000/api/grievances/user?phone=${encodeURIComponent(phone)}`);
      if (!response.ok) throw new Error('Failed to fetch grievances');
      const data = await response.json();
      setGrievances(data || []);
    } catch (err) {
      setError(err.message);
      setGrievances([]);
    } finally {
      setLoadingGrievances(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:5000/api/grievances', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || 'Failed to submit grievance');
      }

      const newGrievance = await response.json();
      alert('Grievance submitted successfully! You can now track it using your phone number.');

      setFormData({
        name: '',
        phone: '',
        email: '',
        address: '',
        category: '',
        description: '',
        priority: 'medium'
      });

      setPhoneToTrack(newGrievance.phone);
      fetchGrievances(newGrievance.phone);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grievances-page">
      <BackButton />
      
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">{t('grievPortal')}</h1>
          <p className="hero-subtitle">{t('grievPortalDesc')}</p>
        </div>
      </section>

      <section className="main-content">
        <div className="content-wrapper">
          {/* Grievance Submission Form */}
          <div className="form-section">
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">
                  <MessageSquare className="icon message-icon" />
                  {t('submitGrievance') || 'Submit a Grievance'}
                </h2>
                <p className="card-description">{t('fillGrievForm') || 'Fill out the form below to submit your complaint'}</p>
              </div>
              <div className="card-content">
                <form onSubmit={handleSubmit} className="grievance-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">{t('fullName') || 'Full Name'} *</label>
                      <input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">{t('phone') || 'Phone Number'} *</label>
                      <input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">{t('email') || 'Email Address'}</label>
                      <input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="address">{t('address') || 'Address'} *</label>
                      <input
                        id="address"
                        type="text"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        required
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="category">{t('category') || 'Category'} *</label>
                      <select
                        id="category"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        required
                        className="form-select"
                      >
                        <option value="">{t('selectCategory') || 'Select Category'}</option>
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="priority">{t('priority') || 'Priority'} *</label>
                      <select
                        id="priority"
                        value={formData.priority}
                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                        required
                        className="form-select"
                      >
                        <option value="low">{t('low') || 'Low'}</option>
                        <option value="medium">{t('medium') || 'Medium'}</option>
                        <option value="high">{t('high') || 'High'}</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="description">{t('description') || 'Description'} *</label>
                    <textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows="4"
                      required
                      className="form-textarea"
                    />
                  </div>

                  <button type="submit" disabled={isSubmitting} className="btn btn-primary">
                    {isSubmitting ? (t('submitting') || 'Submitting...') : <>{t('submit') || 'Submit'} <Send className="btn-icon" /></>}
                  </button>

                  {error && <p className="error-message">{error}</p>}
                </form>
              </div>
            </div>
          </div>

          {/* Grievance Tracking Section */}
          <div className="list-section">
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">
                  <Eye className="icon eye-icon" />
                  {t('trackGrievance') || 'Track Your Grievances'}
                </h2>
                <p className="card-description">{t('enterPhoneToTrack') || 'Enter your phone number to view your submitted grievances'}</p>
              </div>
              <div className="card-content">
                <form
                  className="track-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    fetchGrievances(phoneToTrack);
                  }}
                >
                  <div className="track-input-row">
                    <input
                      type="tel"
                      placeholder={t('enterPhone') || 'Enter phone number'}
                      value={phoneToTrack}
                      onChange={(e) => setPhoneToTrack(e.target.value)}
                      required
                      className="form-input"
                    />
                    <button
                      type="submit"
                      disabled={!phoneToTrack || loadingGrievances}
                      className="btn btn-secondary"
                    >
                      {loadingGrievances ? (t('loading') || 'Loading...') : (t('track') || 'Track')}
                    </button>
                  </div>
                </form>

                {error && <p className="error-message">{error}</p>}

                {!loadingGrievances && grievances.length === 0 && phoneToTrack && !error && (
                  <p>{t('noGrievancesFound') || 'No grievances found for this phone number.'}</p>
                )}

                <ul className="grievance-list">
                  {grievances.map((grievance) => (
                    <li
                      key={grievance._id}
                      className={`grievance-item ${selectedGrievance?._id === grievance._id ? 'selected' : ''}`}
                      onClick={() => setSelectedGrievance(grievance)}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setSelectedGrievance(grievance);
                      }}
                    >
                      <div className="grievance-header">
                        <span className="grievance-category">{grievance.category}</span>
                        {getStatusIcon(grievance.status)}
                      </div>
                      <p className="grievance-description">{grievance.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Selected Grievance Details */}
            {selectedGrievance && (
              <div className="details-card">
                <div className="details-header">
                  <h3>{selectedGrievance.category} {t('grievanceDetails') || 'Grievance Details'}</h3>
                  <button
                    className="close-btn"
                    onClick={() => setSelectedGrievance(null)}
                    aria-label="Close details"
                  >
                    &times;
                  </button>
                </div>
                <div className="details-content">
                  <p><strong>{t('status') || 'Status'}:</strong> {selectedGrievance.status}</p>
                  <p><strong>{t('priority') || 'Priority'}:</strong> {selectedGrievance.priority}</p>
                  <p><strong>{t('description') || 'Description'}:</strong> {selectedGrievance.description}</p>
                  <p><strong>{t('submittedAt') || 'Submitted At'}:</strong> {new Date(selectedGrievance.createdAt || Date.now()).toLocaleString()}</p>
                  <p><strong>{t('submittedBy') || 'Submitted By'}:</strong> {selectedGrievance.name}</p>
                  <p><strong>{t('contact') || 'Contact'}:</strong> {selectedGrievance.phone}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Grievances;
