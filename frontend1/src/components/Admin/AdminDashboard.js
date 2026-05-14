import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import './AdminDashboard.css';
import { useLanguage } from '../../context/LanguageContext';

import {
  FileText,
  ClipboardList,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ShieldCheck,
  Users,
  Megaphone,
  CalendarCheck,
} from 'lucide-react';

const AdminDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [grievances, setGrievances] = useState([]);
  const [schemes, setSchemes] = useState([]);
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { t } = useLanguage();

  const fetchApplications = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/certificates/all', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      return data.certificates || [];
    } catch {
      return [];
    }
  };

  const fetchGrievances = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/grievances/counts', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      let arr = [];
      for (let i = 0; i < (data.pending || 0); i++) arr.push({ status: 'pending' });
      for (let i = 0; i < (data.resolved || 0); i++) arr.push({ status: 'resolved' });
      for (let i = 0; i < (data['in-progress'] || 0); i++) arr.push({ status: 'in-progress' });
      for (let i = 0; i < (data.rejected || 0); i++) arr.push({ status: 'rejected' });
      return arr;
    } catch {
      return [];
    }
  };

  const fetchSchemes = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/schemes', {
        headers: { Authorization: `Bearer ${token}` },
      });
      return await res.json() || [];
    } catch {
      return [];
    }
  };

  const fetchNotices = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/notices', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      return data || [];
    } catch {
      return [];
    }
  };

  const loadAllData = useCallback(async () => {
    setLoading(true);
    try {
      const [apps, grievancesData, schemesData, noticesData] = await Promise.all([
        fetchApplications(),
        fetchGrievances(),
        fetchSchemes(),
        fetchNotices(),
      ]);
      setApplications(apps);
      setGrievances(grievancesData);
      setSchemes(schemesData);
      setNotices(noticesData);
    } catch {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  const stats = {
    applications: {
      total: applications.length,
      pending: applications.filter(app => app.status === 'Pending').length,
      approved: applications.filter(app => app.status === 'Approved').length,
      rejected: applications.filter(app => app.status === 'Rejected').length,
    },
    grievances: {
      total: grievances.length,
      pending: grievances.filter(g => g.status === 'pending').length,
      resolved: grievances.filter(g => g.status === 'resolved').length,
      inProgress: grievances.filter(g => g.status === 'in-progress').length,
    },
    schemes: {
      total: schemes.length,
      active: schemes.length, // simplistic for now
      inactive: 0,
    },
    community: {
      totalNotices: notices.length,
      activeNotices: notices.filter(n => n.status === 'active').length,
      meetings: notices.filter(n => n.type === 'meeting').length,
    },
  };

  if (loading) {
    return <div className="admin-dashboard"><p>Loading dashboard data...</p></div>;
  }

  if (error) {
    return <div className="admin-dashboard"><p>{error}</p></div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1><ShieldCheck size={28} /> {t('adminDash')}</h1>
        <p>{t('manageEfficiently')}</p>
      </div>

      <div className="stats-section">
        <div className="stat-card bg-blue">
          <FileText size={32} className="card-icon" />
          <h2>{stats.applications.total}</h2>
          <p>{t('applications')}</p>
          <span>{stats.applications.pending} {t('pending')}</span>
        </div>
        <div className="stat-card bg-red">
          <AlertCircle size={32} className="card-icon" />
          <h2>{stats.grievances.total}</h2>
          <p>{t('grievances')}</p>
          <span>{stats.grievances.pending} {t('pending')}</span>
        </div>
        <div className="stat-card bg-green">
          <ClipboardList size={32} className="card-icon" />
          <h2>{stats.schemes.total}</h2>
          <p>{t('schemes')}</p>
          <span>{stats.schemes.active} {t('active')}</span>
        </div>
        <div className="stat-card bg-purple">
          <Megaphone size={32} className="card-icon" />
          <h2>{stats.community.totalNotices}</h2>
          <p>{t('notices')}</p>
          <span>{stats.community.meetings} {t('meetings')}</span>
        </div>
      </div>

      <div className="management-section">
        <div className="admin-panel">
          <div className="panel-content">
            <h3><FileText size={20} /> {t('certificates')}</h3>
            <ul>
              <li><AlertCircle size={16} /> {t('pending')}: {stats.applications.pending}</li>
              <li><CheckCircle2 size={16} /> {t('approved')}: {stats.applications.approved}</li>
              <li><XCircle size={16} /> {t('rejected')}: {stats.applications.rejected}</li>
            </ul>
          </div>
          <Link to="/admin/admindocuments" className="admin-button">{t('manageApps')}</Link>
        </div>

        <div className="admin-panel">
          <div className="panel-content">
            <h3><AlertCircle size={20} /> {t('grievances')}</h3>
            <ul>
              <li><Users size={16} /> {t('total')}: {stats.grievances.total}</li>
              <li><AlertCircle size={16} /> {t('pending')}: {stats.grievances.pending}</li>
              <li><ClipboardList size={16} /> {t('inProgress')}: {stats.grievances.inProgress}</li>
              <li><CheckCircle2 size={16} /> {t('resolved')}: {stats.grievances.resolved}</li>
            </ul>
          </div>
          <Link to="/admin/AdminGrievances" className="admin-button">{t('manageGriev')}</Link>
        </div>

        <div className="admin-panel">
          <div className="panel-content">
            <h3><ClipboardList size={20} /> {t('schemes')}</h3>
            <ul>
              <li><Users size={16} /> {t('total')}: {stats.schemes.total}</li>
              <li><CheckCircle2 size={16} /> {t('active')}: {stats.schemes.active}</li>
            </ul>
          </div>
          <Link to="/admin/AdminSchemes" className="admin-button">{t('manageSchemes')}</Link>
        </div>

        <div className="admin-panel">
          <div className="panel-content">
            <h3><Megaphone size={20} /> {t('notices')}</h3>
            <ul>
              <li><Users size={16} /> {t('total')}: {stats.community.totalNotices}</li>
              <li><CheckCircle2 size={16} /> {t('active')}: {stats.community.activeNotices}</li>
              <li><CalendarCheck size={16} /> {t('meetings')}: {stats.community.meetings}</li>
            </ul>
          </div>
          <Link to="/admin/AdminCommunity" className="admin-button">{t('manageNotices')}</Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
