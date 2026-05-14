import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';
import { useLanguage } from '../../context/LanguageContext';

import EmblemOfIndia from '../../assets/2.jpg';
import SealOfMaharashtra from '../../assets/4.png';
import AmritMahotsavLogo from '../../assets/3.jpg';
import GramConnectLogo from '../../assets/images.png';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, language, changeLanguage } = useLanguage();
  const token = localStorage.getItem('token');
  const isAdminRoute = location.pathname.startsWith('/admin');

  const handleProtectedClick = (path) => {
    if (!token) {
      alert(t('loginToAccess'));
      navigate('/login');
    } else {
      navigate(path);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:5000/api/auth/logout', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      localStorage.removeItem('token');
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div className="navbar-container">
      {/* Government Header Section */}
      <div className="government-header">
        <div className="header-content">
          <div className="left-logo">
            <img src={EmblemOfIndia} alt="Government Emblem" className="govt-logo" />
          </div>

          <div className="header-text">
            <div className="hindi-text">{t('ruralDept')}</div>
            <div className="english-title">
              <strong>{t('ruralDept')}</strong>
            </div>
            <div className="state-name">{t('govtMaha')}</div>
          </div>

          <div className="right-logo">
            <img src={SealOfMaharashtra} alt="Maharashtra Seal" className="govt-logo" />
            <img src={AmritMahotsavLogo} alt="Azadi Ka Amrit Mahotsav" className="amrit-logo" />
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="main-navbar">
        <div className="navbar-brand">
          <div className="logo-icon">
            <img src={GramConnectLogo} alt="GramConnect Logo" width="40" height="40" />
          </div>
          <div className="logo-text">
            <h1>GramConnect</h1>
            <p>{t('digitalPortal')}</p>
          </div>
        </div>

        <div className="navbar-center">
          <div className="navbar-links">
            {isAdminRoute ? (
              <>
                <Link to="/admin/admindashboard">{t('dashboard')}</Link>
                <Link to="/admin/admindocuments">{t('certificates')}</Link>
                <Link to="/admin/AdminGrievances">{t('grievances')}</Link>
                <Link to="/admin/AdminSchemes">{t('schemes')}</Link>
              </>
            ) : (
              <>
                <Link to="/">{t('home')}</Link>
                <span className="clickable-link" onClick={() => handleProtectedClick('/services')}>{t('services')}</span>
                <span className="clickable-link" onClick={() => handleProtectedClick('/schemes')}>{t('schemes')}</span>
                <span className="clickable-link" onClick={() => handleProtectedClick('/notice-board')}>{t('noticeBoard')}</span>
                <span className="clickable-link" onClick={() => handleProtectedClick('/contact')}>{t('contact')}</span>
              </>
            )}
          </div>
        </div>

        <div className="navbar-actions">
          <select
            className="language-selector"
            value={language}
            onChange={(e) => changeLanguage(e.target.value)}
          >
            <option value="en">English</option>
            <option value="mr">मराठी</option>
            <option value="hi">हिंदी</option>
          </select>

          <div className="auth-buttons">
            {!token ? (
              <>
                <button className="login-btn" onClick={() => navigate('/login')}>{t('login')}</button>
                <button className="register-btn" onClick={() => navigate('/register')}>{t('register')}</button>
              </>
            ) : (
              <button className="logout-btn" onClick={handleLogout}>{t('logout')}</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
