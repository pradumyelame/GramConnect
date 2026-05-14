import React, { useEffect, useState } from 'react';
import { Calendar, MapPin, User, Megaphone, AlertTriangle, Info, MessageCircle } from 'lucide-react';
import './NoticeBoard.css';
import BackButton from '../Common/BackButton';
import { useLanguage } from '../../context/LanguageContext';

const NoticeBoard = () => {
  const { t } = useLanguage();
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/community/notices');
        const data = await response.json();
        setNotices(data);
      } catch (error) {
        console.error('Error fetching notices:', error);
      }
    };
    fetchNotices();
  }, []);

  const getNoticeIcon = (type) => {
    switch (type) {
      case 'meeting': return <User className="notice-icon" />;
      case 'scheme': return <Info className="notice-icon" />;
      case 'alert': return <AlertTriangle className="notice-icon" />;
      case 'health': return <Megaphone className="notice-icon" />;
      default: return <Info className="notice-icon" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return 'priority-default';
    }
  };

  return (
    <div className="noticeboard-page">
      <BackButton />
      
      <main className="noticeboard-main">
        <div className="noticeboard-header">
          <h1 className="noticeboard-title">{t('noticeBoard')}</h1>
          <p className="noticeboard-subtitle">{t('stayUpdated') || 'Stay updated with latest announcements and important information'}</p>
        </div>

        <div className="notices-grid">
          {notices.map((notice) => (
            <div key={notice._id} className="notice-card">
              <div className="notice-card-header">
                <div className="notice-header-content">
                  <div className="notice-icon-section">
                    <div className="notice-icon-wrapper">
                      {getNoticeIcon(notice.type)}
                    </div>
                    <div className="notice-title-section">
                      <h3 className="notice-title">{notice.title}</h3>
                      <div className="notice-meta">
                        <div className="notice-meta-item">
                          <Calendar className="meta-icon" />
                          {new Date(notice.createdAt).toLocaleDateString()}
                        </div>
                        <div className="notice-meta-item">
                          <User className="meta-icon" />
                          {notice.author || 'Admin'}
                        </div>
                        {notice.location && (
                          <div className="notice-meta-item">
                            <MapPin className="meta-icon" />
                            {notice.location}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="notice-actions">
                    <span className={`priority-badge ${getPriorityColor(notice.priority)}`}>
                      {(notice.priority || 'medium').toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
              <div className="notice-card-content">
                <p className="notice-content">{notice.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h3 className="quick-actions-title">{t('stayConnected') || 'Stay Connected'}</h3>
          <div className="quick-actions-grid">
            <div className="quick-action-item">
              <Megaphone className="quick-action-icon emergency" />
              <h4 className="quick-action-title">{t('emergencyAlerts') || 'Emergency Alerts'}</h4>
              <p className="quick-action-description">{t('emergencyAlertsDesc') || 'Get instant notifications for urgent announcements'}</p>
            </div>
            <div className="quick-action-item">
              <MessageCircle className="quick-action-icon whatsapp" />
              <h4 className="quick-action-title">{t('whatsappUpdates') || 'WhatsApp Updates'}</h4>
              <p className="quick-action-description">{t('whatsappUpdatesDesc') || 'Share important notices with your community'}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NoticeBoard;