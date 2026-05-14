import React, { useState, useEffect } from 'react';
import { Calendar, Bell, Plus, Edit, Trash2, Eye, ArrowLeft, Users, Megaphone, CheckCircle, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import './AdminCommunity.css';
import { useLanguage } from '../../context/LanguageContext';
const AdminCommunity = () => {
  const [notices, setNotices] = useState([]);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [isAddingNotice, setIsAddingNotice] = useState(false);
  const [editingNotice, setEditingNotice] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'announcement',
    priority: 'medium',
    location: '',
    date: '',
    time: '',
    status: 'active'
  });

  const showToast = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: 'success' }), 4000);
  };

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/notices', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        setNotices(data || []);
      } catch (error) {
        console.error('Error fetching notices:', error);
      }
    };
    fetchNotices();
  }, []);

  const resetForm = () => {
    setFormData({
      title: '', content: '', type: 'announcement', priority: 'medium',
      location: '', date: '', time: '', status: 'active'
    });
  };

  const handleAddNotice = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/notices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(formData)
      });
      if (!res.ok) throw new Error('Failed to add notice');
      const newNotice = await res.json();
      setNotices([...notices, newNotice]);
      setIsAddingNotice(false);
      resetForm();
      showToast('Notice added successfully!', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleUpdateNotice = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/notices/${editingNotice._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(formData)
      });
      if (!res.ok) throw new Error('Failed to update notice');
      const updated = await res.json();
      setNotices(notices.map(n => n._id === updated._id ? updated : n));
      setEditingNotice(null);
      resetForm();
      showToast('Notice updated successfully!', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteNotice = async (id) => {
    if (!window.confirm('Are you sure you want to delete this notice?')) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/notices/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Failed to delete notice');
      setNotices(notices.filter(n => n._id !== id));
      showToast('Notice deleted successfully!', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const startEdit = (notice) => {
    setFormData({ ...notice });
    setEditingNotice(notice);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'meeting': return <Users size={16} />;
      case 'announcement': return <Megaphone size={16} />;
      case 'event': return <Calendar size={16} />;
      default: return <Bell size={16} />;
    }
  };

  return (
    <div className="admin-community">
      {notification.show && (
        <div className={`toast-notification ${notification.type}`}>
          {notification.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          {notification.message}
        </div>
      )}

      {!(isAddingNotice || editingNotice) ? (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginBottom: '20px' }}>
            <Link to="/admin/admindashboard" className="back-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#333', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '10px' }}>
              <ArrowLeft size={20} /> {t('backToDashboard') || 'Back to Dashboard'}
            </Link>
            <h1>{t('communityManagement') || 'Community Management'}</h1>
            <p style={{ color: '#4b5563', width: '100%' }}>Schedule meetings, add notices, and manage community announcements</p>
          </div>

          <button className="add-notice-btn" onClick={() => setIsAddingNotice(true)}>
            <Plus size={18} /> {t('addNewNotice') || 'Add New Notice'}
          </button>

          {notices.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
              <Bell size={48} style={{ margin: '0 auto 10px', opacity: 0.3 }} />
              <p>No notices found. Add your first notice.</p>
            </div>
          ) : (
            <table className="notices-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Priority</th>
                  <th>Date/Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {notices.map(notice => (
                  <tr key={notice._id}>
                    <td><div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>{getTypeIcon(notice.type)} {notice.title}</div></td>
                    <td>{notice.type}</td>
                    <td><span style={{ color: getPriorityColor(notice.priority), fontWeight: 'bold' }}>{notice.priority}</span></td>
                    <td>{notice.date ? `${notice.date} ${notice.time}` : 'Ongoing'}</td>
                    <td><span style={{ color: notice.status === 'active' ? '#10b981' : '#6b7280' }}>{notice.status}</span></td>
                    <td>
                      <button className="view-btn" onClick={() => setSelectedNotice(notice)}><Eye size={18} /></button>
                      <button className="edit-btn" onClick={() => startEdit(notice)}><Edit size={18} /></button>
                      <button className="delete-btn" onClick={() => handleDeleteNotice(notice._id)}><Trash2 size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      ) : (
        <div className="full-page-form">
          <button className="back-link" onClick={() => { setIsAddingNotice(false); setEditingNotice(null); resetForm(); }} style={{ background: 'none', border: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#333', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '20px' }}>
            <ArrowLeft size={20} /> Back to List
          </button>
          
          <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '30px', color: '#1e3a8a' }}>
            {editingNotice ? 'Update Notice Details' : 'Create New Community Notice'}
          </h2>

          <div className="form-card">
            <div className="form-group" style={{ marginBottom: '20px' }}>
              <label>Notice Title</label>
              <input type="text" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} placeholder="Enter a descriptive title for the notice" style={{ fontSize: '1.1rem', padding: '15px' }} />
            </div>
            
            <div className="form-grid">
              <div className="form-group">
                <label>Notice Type</label>
                <select value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })}>
                  <option value="announcement">Announcement</option>
                  <option value="meeting">Meeting</option>
                  <option value="event">Event</option>
                  <option value="alert">Alert</option>
                </select>
              </div>
              <div className="form-group">
                <label>Priority Level</label>
                <select value={formData.priority} onChange={e => setFormData({ ...formData, priority: e.target.value })}>
                  <option value="low">Low - General Info</option>
                  <option value="medium">Medium - Important</option>
                  <option value="high">High - Urgent</option>
                </select>
              </div>
              <div className="form-group">
                <label>Current Status</label>
                <select value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                  <option value="active">Active (Visible to citizens)</option>
                  <option value="inactive">Inactive (Hidden)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Location / Venue</label>
                <input type="text" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} placeholder="e.g. GramPanchayat Hall" />
              </div>
              <div className="form-group">
                <label>Scheduled Date</label>
                <input type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Scheduled Time</label>
                <input type="time" value={formData.time} onChange={e => setFormData({ ...formData, time: e.target.value })} />
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '10px' }}>
              <label>Full Content / Description</label>
              <textarea value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })} placeholder="Provide detailed information about the notice..." style={{ minHeight: '200px' }} />
            </div>

            <div className="form-actions" style={{ display: 'flex', gap: '20px', marginTop: '40px' }}>
              <button className="submit-btn" onClick={editingNotice ? handleUpdateNotice : handleAddNotice} style={{ flex: 1, padding: '15px', fontSize: '1.1rem' }}>
                {editingNotice ? 'Update Notice' : 'Publish Notice'}
              </button>
              <button className="cancel-btn" onClick={() => { setIsAddingNotice(false); setEditingNotice(null); resetForm(); }} style={{ flex: 1, padding: '15px', fontSize: '1.1rem' }}>
                Discard Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedNotice && (
        <div className="modal-overlay">
          <div className="modal-content selected-notice">
            <h2 style={{ fontSize: '26px', fontWeight: 'bold', marginBottom: '15px', color: '#1e3a8a' }}>{selectedNotice.title}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
              <p><strong>Type:</strong> {selectedNotice.type}</p>
              <p><strong>Priority:</strong> <span style={{ color: getPriorityColor(selectedNotice.priority) }}>{selectedNotice.priority}</span></p>
              <p><strong>Status:</strong> {selectedNotice.status}</p>
              <p><strong>Location:</strong> {selectedNotice.location || 'N/A'}</p>
              <p><strong>Date:</strong> {selectedNotice.date || 'N/A'}</p>
              <p><strong>Time:</strong> {selectedNotice.time || 'N/A'}</p>
            </div>
            <div style={{ padding: '15px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <strong>Content:</strong>
              <p style={{ marginTop: '10px', whiteSpace: 'pre-wrap' }}>{selectedNotice.content}</p>
            </div>
            <div className="modal-buttons">
              <button className="cancel-btn" onClick={() => setSelectedNotice(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCommunity;
