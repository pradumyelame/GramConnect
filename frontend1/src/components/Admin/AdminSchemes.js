// ===== FRONTEND: AdminSchemes.jsx =====
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  XCircle,
  ArrowLeft,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import './AdminSchemes.css';

const AdminSchemes = () => {
  const [schemes, setSchemes] = useState([]);
  const [newScheme, setNewScheme] = useState({
    name: '', eligibility: '', benefits: '', link: '', category: '', targetState: '',
  });
  const [editingScheme, setEditingScheme] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: 'success' });
    }, 4000);
  };

  useEffect(() => {
    fetchSchemes();
  }, []);

  const getTokenConfig = () => {
    const token = localStorage.getItem('token');
    return { headers: { Authorization: `Bearer ${token}` } };
  };

  const fetchSchemes = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/schemes', getTokenConfig());
      setSchemes(res.data);
    } catch (err) {
      console.error('Error fetching schemes:', err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (editingScheme) setEditingScheme({ ...editingScheme, [name]: value });
    else setNewScheme({ ...newScheme, [name]: value });
  };

  const handleAddScheme = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/schemes', newScheme, getTokenConfig());
      setNewScheme({ name: '', eligibility: '', benefits: '', link: '', category: '', targetState: '' });
      setShowAddForm(false);
      fetchSchemes();
      showToast('Scheme added successfully!', 'success');
    } catch (err) {
      console.error('Error adding scheme:', err);
      showToast('Failed to add scheme.', 'error');
    }
  };

  const handleEditClick = (scheme) => {
    setEditingScheme({
      ...scheme,
      eligibility: scheme.eligibilityCriteria?.others || '',
      benefits: scheme.description || '',
      link: scheme.applyLink || '',
      category: scheme.category || '',
      targetState: scheme.eligibilityCriteria?.targetState || '',
    });
    setShowAddForm(false);
  };

  const handleUpdateScheme = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/schemes/${editingScheme._id}`, editingScheme, getTokenConfig());
      setEditingScheme(null);
      fetchSchemes();
      showToast('Scheme updated successfully!', 'success');
    } catch (err) {
      console.error('Error updating scheme:', err);
      showToast('Failed to update scheme.', 'error');
    }
  };

  const handleDeleteScheme = async (id) => {
    if (!window.confirm('Are you sure you want to delete this scheme?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/schemes/${id}`, getTokenConfig());
      fetchSchemes();
      showToast('Scheme deleted successfully!', 'success');
    } catch (err) {
      console.error('Error deleting scheme:', err);
      showToast('Failed to delete scheme.', 'error');
    }
  };

  return (
    <div className="admin-schemes-container">
      {notification.show && (
        <div className={`toast-notification ${notification.type}`}>
          {notification.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          {notification.message}
        </div>
      )}
      <header className="header">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-start' }}>
          <Link to="/admin/admindashboard" className="back-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#333', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem' }}>
            <ArrowLeft size={20} /> Back to Dashboard
          </Link>
          <h1>Government Schemes</h1>
        </div>
        <button className="btn-add" onClick={() => {
          setShowAddForm(true);
          setEditingScheme(null);
        }}>
          <Plus size={18} /> Add Scheme
        </button>
      </header>

      {(showAddForm || editingScheme) && (
        <form className="form-scheme" onSubmit={editingScheme ? handleUpdateScheme : handleAddScheme}>
          <h2>{editingScheme ? 'Edit Scheme' : 'Add New Scheme'}</h2>
          <input type="text" name="name" placeholder="Scheme Name" value={editingScheme ? editingScheme.name : newScheme.name} onChange={handleInputChange} required />
          <input type="text" name="eligibility" placeholder="Eligibility" value={editingScheme ? editingScheme.eligibility : newScheme.eligibility} onChange={handleInputChange} required />
          <input type="text" name="benefits" placeholder="Benefits" value={editingScheme ? editingScheme.benefits : newScheme.benefits} onChange={handleInputChange} required />
          <input type="url" name="link" placeholder="Official Link" value={editingScheme ? editingScheme.link : newScheme.link} onChange={handleInputChange} required />
          
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', color: '#4b5563' }}>Category</label>
            <select 
              name="category" 
              value={editingScheme ? editingScheme.category : newScheme.category} 
              onChange={handleInputChange}
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc' }}
            >
              <option value="Central">Central Government</option>
              <option value="State">State Government</option>
            </select>
          </div>

          <input type="text" name="targetState" placeholder="Target State (e.g. Maharashtra)" value={editingScheme ? editingScheme.targetState : newScheme.targetState} onChange={handleInputChange} />
          <div className="form-buttons">
            <button type="submit" className="btn-save"><CheckCircle size={16} /> {editingScheme ? 'Update' : 'Save'}</button>
            <button type="button" className="btn-cancel" onClick={() => {
              setEditingScheme(null);
              setShowAddForm(false);
            }}>
              <XCircle size={16} /> Cancel
            </button>
          </div>
        </form>
      )}

      {!showAddForm && !editingScheme && (
        <table className="schemes-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Eligibility</th>
              <th>Benefits</th>
              <th>Category</th>
              <th>Target State</th>
              <th>Link</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {schemes.map((scheme) => (
              <tr key={scheme._id}>
                <td>{scheme.name}</td>
                <td>{scheme.eligibilityCriteria?.others || '-'}</td>
                <td>{scheme.description}</td>
                <td>{scheme.category}</td>
                <td>{scheme.eligibilityCriteria?.targetState || '-'}</td>
                <td>
                  <a href={scheme.applyLink} target="_blank" rel="noopener noreferrer" className="link">
                    <Eye size={16} />
                  </a>
                </td>
                <td className="actions">
                  <button className="btn-action btn-edit" onClick={() => handleEditClick(scheme)} title="Edit Scheme"><Edit size={16} /></button>
                  <button className="btn-action btn-delete" onClick={() => handleDeleteScheme(scheme._id)} title="Delete Scheme"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminSchemes;
