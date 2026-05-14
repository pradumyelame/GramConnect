import React, { useState, useEffect } from 'react';
import { MessageSquare, Eye, CheckCircle, Clock, AlertCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import './AdminGrievances.css';

const AdminGrievances = () => {
  const [grievances, setGrievances] = useState([]);
  const [selectedGrievance, setSelectedGrievance] = useState(null);
  const [adminComments, setAdminComments] = useState('');
  const [filter, setFilter] = useState('all');
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: 'success' });
    }, 4000);
  };

  useEffect(() => {
    const fetchGrievances = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/grievances/admin', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setGrievances(data);
      } catch (error) {
        console.error('Error fetching grievances:', error);
      }
    };

    fetchGrievances();
  }, []);

  const handleStatusUpdate = async (grievanceId, newStatus, comments) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/grievances/admin/${grievanceId}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus, adminComments: comments })
      });

      if (!res.ok) throw new Error('Failed to update grievance');

      const updated = await res.json();

      setGrievances((prev) =>
        prev.map((g) => (g._id === updated.grievance._id ? updated.grievance : g))
      );

      setSelectedGrievance(null);
      setAdminComments('');
      showToast(updated.message || `Grievance ${newStatus} successfully!`, 'success');
    } catch (err) {
      showToast('Error updating grievance: ' + err.message, 'error');
    }
  };

  const filteredGrievances = grievances.filter((grievance) => {
    if (filter === 'all') return true;
    return grievance.status?.toLowerCase() === filter;
  });

  const stats = {
    total: grievances.length,
    pending: grievances.filter((g) => g.status === 'Pending').length,
    inProgress: grievances.filter((g) => g.status === 'In Progress').length,
    resolved: grievances.filter((g) => g.status === 'Resolved').length
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return 'priority-default';
    }
  };

  const getStatusColor = (status) => {
    switch ((status || '').toLowerCase()) {
      case 'resolved': return 'status-resolved';
      case 'in progress': return 'status-in-progress';
      default: return 'status-pending';
    }
  };

  return (
    <div className="admin-grievances">
      {notification.show && (
        <div className={`toast-notification ${notification.type}`}>
          {notification.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          {notification.message}
        </div>
      )}
      <section className="hero-section">
        <div className="container hero-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <Link to="/admin/admindashboard" className="back-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#333', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '15px' }}>
            <ArrowLeft size={20} /> Back to Dashboard
          </Link>
          <h1 className="hero-title">Grievance Management</h1>
          <p className="hero-subtitle">Review, track, and resolve citizen grievances efficiently.</p>
        </div>
      </section>

      <section className="main-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-content">
                <AlertCircle className="stat-icon blue" />
                <div className="stat-number">{stats.total}</div>
                <p className="stat-label">Total Grievances</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-content">
                <Clock className="stat-icon yellow" />
                <div className="stat-number">{stats.pending}</div>
                <p className="stat-label">Pending</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-content">
                <CheckCircle className="stat-icon green" />
                <div className="stat-number">{stats.resolved}</div>
                <p className="stat-label">Resolved</p>
              </div>
            </div>
          </div>

          <div className="filter-buttons">
            <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
            <button className={`filter-btn ${filter === 'pending' ? 'active' : ''}`} onClick={() => setFilter('pending')}>Pending</button>
            <button className={`filter-btn ${filter === 'in progress' ? 'active' : ''}`} onClick={() => setFilter('in progress')}>In Progress</button>
            <button className={`filter-btn ${filter === 'resolved' ? 'active' : ''}`} onClick={() => setFilter('resolved')}>Resolved</button>
          </div>

          {/* Grievances Table */}
          <div className="table-card">
            <div className="card-header">
              <h2 className="card-title">Submitted Grievances</h2>
              <p className="card-description">Review and manage citizen grievances</p>
            </div>
            <div className="card-content">
              {filteredGrievances.length === 0 ? (
                <div className="empty-state">
                  <AlertCircle className="empty-icon" />
                  <p className="empty-text">No grievances found for the selected filter.</p>
                </div>
              ) : (
                <div className="table-container">
                  <table className="grievances-table">
                    <thead>
                      <tr>
                        <th>Grievance ID</th>
                        <th>Category</th>
                        <th>Complainant</th>
                        <th>Priority</th>
                        <th>Submitted Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredGrievances.map((grievance) => (
                        <tr key={grievance._id}>
                          <td className="font-medium">{grievance._id}</td>
                          <td>{grievance.category}</td>
                          <td>{grievance.name || 'Anonymous'}</td>
                          <td>
                            <span className={`badge ${getPriorityColor(grievance.priority)}`}>
                              {grievance.priority?.toUpperCase() || 'MEDIUM'}
                            </span>
                          </td>
                          <td>{new Date(grievance.submittedAt).toLocaleDateString()}</td>
                          <td>
                            <span className={`badge ${getStatusColor(grievance.status)}`}>
                              {grievance.status}
                            </span>
                          </td>
                          <td>
                            <button
                              className="review-btn"
                              onClick={() => setSelectedGrievance(grievance)}
                            >
                              <Eye className="btn-icon" />
                              Review
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Review Modal */}
      {selectedGrievance && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="modal-header">
              <h2 className="modal-title">Review Grievance - {selectedGrievance.category}</h2>
              <p className="modal-description">Grievance ID: {selectedGrievance._id}</p>
            </div>
            <div className="modal-content">
              <div className="details-grid">
                <div className="details-section">
                  <h4 className="section-title">Complainant Details</h4>
                  <div className="details-list">
                    <p><span className="detail-label">Name:</span> {selectedGrievance.name}</p>
                    <p><span className="detail-label">Phone:</span> {selectedGrievance.phone}</p>
                    <p><span className="detail-label">Email:</span> {selectedGrievance.email}</p>
                    <p><span className="detail-label">Address:</span> {selectedGrievance.address}</p>
                  </div>
                </div>
                <div className="details-section">
                  <h4 className="section-title">Grievance Details</h4>
                  <div className="details-list">
                    <p><span className="detail-label">Category:</span> {selectedGrievance.category}</p>
                    <p><span className="detail-label">Priority:</span> {selectedGrievance.priority || 'Medium'}</p>
                    <p><span className="detail-label">Submitted:</span> {new Date(selectedGrievance.submittedAt).toLocaleDateString()}</p>
                    <p><span className="detail-label">Current Status:</span> {selectedGrievance.status}</p>
                  </div>
                </div>
              </div>

              <div className="description-section">
                <h4 className="section-title">Description</h4>
                <p className="description-text">{selectedGrievance.description}</p>
              </div>

              {selectedGrievance.adminComments && (
                <div className="comments-section">
                  <h4 className="section-title">Previous Admin Comments</h4>
                  <p className="previous-comments">{selectedGrievance.adminComments}</p>
                </div>
              )}

              <div className="action-section">
                <div className="textarea-container">
                  <label className="textarea-label">
                    Admin Comments/Response
                  </label>
                  <textarea
                    className="admin-textarea"
                    value={adminComments}
                    onChange={(e) => setAdminComments(e.target.value)}
                    placeholder="Enter your comments or response to the grievance..."
                    rows={4}
                  />
                </div>

                <div className="action-buttons">
                  {selectedGrievance.status === 'Pending' && (
                    <button
                      onClick={() => handleStatusUpdate(selectedGrievance._id, 'In Progress', adminComments)}
                      className="action-btn progress-btn"
                    >
                      <Clock className="btn-icon" />
                      Mark In Progress
                    </button>
                  )}

                  {selectedGrievance.status !== 'Resolved' && (
                    <button
                      onClick={() => handleStatusUpdate(selectedGrievance._id, 'Resolved', adminComments)}
                      className="action-btn resolve-btn"
                    >
                      <CheckCircle className="btn-icon" />
                      Mark Resolved
                    </button>
                  )}

                  <button
                    onClick={() => handleStatusUpdate(selectedGrievance._id, selectedGrievance.status, adminComments)}
                    className="action-btn comment-btn"
                  >
                    <MessageSquare className="btn-icon" />
                    Add Comment Only
                  </button>
                </div>
              </div>

              <div className="modal-footer">
                <button className="close-btn" onClick={() => setSelectedGrievance(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminGrievances;
