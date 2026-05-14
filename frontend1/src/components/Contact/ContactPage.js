import React from 'react';
import './ContactPage.css';
import BackButton from '../Common/BackButton';
import { useLanguage } from '../../context/LanguageContext';

const ContactPage = () => {
  const { t } = useLanguage();

  return (
    <div className="contact-page-wrapper">
      <BackButton />
      
      <div className="contact-container">
        <h2 className="contact-title">{t('contact')}</h2>

        <div className="contact-grid">
          {/* Contact Form */}
          <div className="contact-card">
            <h3>{t('sendUsAMessage') || 'Send us a message'}</h3>
            <form className="contact-form">
              <div className="form-group">
                <label>{t('fullName') || 'Full Name'}</label>
                <input type="text" placeholder={t('yourName') || 'Your Name'} required />
              </div>
              <div className="form-group">
                <label>{t('email') || 'Email Address'}</label>
                <input type="email" placeholder="example@email.com" required />
              </div>
              <div className="form-group">
                <label>{t('subject') || 'Subject'}</label>
                <input type="text" placeholder={t('subject') || 'Subject'} required />
              </div>
              <div className="form-group">
                <label>{t('message') || 'Message'}</label>
                <textarea rows="4" placeholder={t('yourMessage') || 'Your message'} required></textarea>
              </div>
              <button type="submit">{t('sendMessage') || 'Send Message'}</button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="contact-card contact-info">
            <h3>{t('ourContactDetails') || 'Our Contact Details'}</h3>
            <ul>
              <li>
                📞 <strong>{t('phone') || 'Phone'}:</strong> <a href="tel:+919876543210">+91 98765 43210</a>
              </li>
              <li>
                📧 <strong>{t('email') || 'Email'}:</strong>{' '}
                <a href="mailto:support@gramconnect.gov.in">support@gramconnect.gov.in</a>
              </li>
              <li>
                📍 <strong>{t('address') || 'Address'}:</strong> A-204, Innovation Tower, Mumbai, Maharashtra, India
              </li>
              <li>
                🕒 <strong>{t('workingHours') || 'Working Hours'}:</strong> Mon - Sat, 9:00 AM - 6:00 PM
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
