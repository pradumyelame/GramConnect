import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import { useLanguage } from '../../context/LanguageContext';
import {
  FaUserFriends,
  FaUserShield,
  FaUsers,
  FaFileAlt,
  FaAward,
  FaCommentDots,
  FaFile,
  FaRegComment,
  FaUsersCog,
  FaPhoneAlt,
  FaEnvelope,
  FaLightbulb,
  FaHandshake,
  FaShieldAlt,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa';
import slide1 from '../../assets/1.jpeg';
import slide2 from '../../assets/slide2.avif';
import slide3 from '../../assets/5.png';

const dummyImages = [slide1, slide2, slide3];

const Home = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === dummyImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === dummyImages.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? dummyImages.length - 1 : prev - 1));
  };

  return (
    <div className="home-wrapper">
      {/* Hero Image Slider Section */}
      <div
        className="hero-slider"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="slider-container" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {dummyImages.map((img, idx) => (
            <div key={idx} className="slide-item">
              <img src={img} alt={`Slide ${idx + 1}`} />
              <div className="slide-overlay">
                <div className="overlay-content">
                  <h1>{t('aboutTitle')}</h1>
                  <p>{t('aboutSubtitle')}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="slider-nav prev" onClick={prevSlide}><FaChevronLeft /></button>
        <button className="slider-nav next" onClick={nextSlide}><FaChevronRight /></button>

        <div className="slider-dots">
          {dummyImages.map((_, idx) => (
            <span
              key={idx}
              className={`dot ${idx === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(idx)}
            />
          ))}
        </div>
      </div>

      {/* About GramConnect Section */}
      <div className="about-section">
        <div className="about-container">
          <div className="about-header">
            <h1 className="about-title">{t('aboutTitle')}</h1>
            <h2 className="about-subtitle">{t('aboutSubtitle')}</h2>
          </div>

          <div className="about-content">
            <div className="about-description">
              <p className="main-description">{t('mainDesc')}</p>
            </div>

            <div className="about-features">
              <div className="feature-grid">
                <div className="feature-item">
                  <div className="feature-icon"><FaLightbulb /></div>
                  <div className="feature-content">
                    <h3>{t('innovation')}</h3>
                    <p>{t('innovationDesc')}</p>
                  </div>
                </div>

                <div className="feature-item">
                  <div className="feature-icon"><FaHandshake /></div>
                  <div className="feature-content">
                    <h3>{t('accessibility')}</h3>
                    <p>{t('accessibilityDesc')}</p>
                  </div>
                </div>

                <div className="feature-item">
                  <div className="feature-icon"><FaShieldAlt /></div>
                  <div className="feature-content">
                    <h3>{t('trust')}</h3>
                    <p>{t('trustDesc')}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="vision-mission">
              <div className="vision-mission-grid">
                <div className="vision-card">
                  <h3>{t('vision')}</h3>
                  <p>{t('visionDesc')}</p>
                </div>

                <div className="mission-card">
                  <h3>{t('mission')}</h3>
                  <p>{t('missionDesc')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="stats-section">
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon icon-blue"><FaUsers /></div>
            <h3 className="stat-number">10,000+</h3>
            <p className="stat-label">{t('registeredCitizens')}</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon icon-green"><FaFileAlt /></div>
            <h3 className="stat-number">5,000+</h3>
            <p className="stat-label">{t('docsProcessed')}</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon icon-orange"><FaAward /></div>
            <h3 className="stat-number">50+</h3>
            <p className="stat-label">{t('govtSchemes')}</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon icon-purple"><FaCommentDots /></div>
            <h3 className="stat-number">95%</h3>
            <p className="stat-label">{t('grievancesResolved')}</p>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="services-grid">
        <div className="service-card orange-bg">
          <FaFile className="service-icon orange" />
          <div className="service-text">
            <h3>{t('docServices')}</h3>
            <p>{t('docServicesDesc')}</p>
            <button className="access-btn" onClick={() => navigate('/services')}>{t('accessService')} →</button>
          </div>
        </div>
        <div className="service-card green-bg">
          <div className="green-circle" />
          <div className="service-text">
            <h3>{t('govtSchemes')}</h3>
            <p>{t('schemesDesc')}</p>
            <button className="access-btn" onClick={() => navigate('/schemes')}>{t('accessService')} →</button>
          </div>
        </div>
        <div className="service-card blue-bg">
          <FaRegComment className="service-icon blue" />
          <div className="service-text">
            <h3>{t('grievPortal')}</h3>
            <p>{t('grievPortalDesc')}</p>
            <button className="access-btn" onClick={() => navigate('/grievances')}>{t('accessService')} →</button>
          </div>
        </div>
        <div className="service-card purple-bg">
          <FaUsersCog className="service-icon purple" />
          <div className="service-text">
            <h3>{t('commServices')}</h3>
            <p>{t('commServicesDesc')}</p>
            <button className="access-btn" onClick={() => navigate('/notice-board')}>{t('accessService')} →</button>
          </div>
        </div>
      </div>

      {/* Why Choose Section */}
      <div className="why-choose-section">
        <h2 className="why-choose-title">{t('whyChoose')}</h2>
        <div className="why-choose-cards">
          <div className="why-card">
            <div className="why-icon orange-bg"><FaPhoneAlt /></div>
            <h3>{t('access247')}</h3>
            <p>{t('access247Desc')}</p>
          </div>
          <div className="why-card">
            <div className="why-icon green-bg"><FaAward /></div>
            <h3>{t('transProcess')}</h3>
            <p>{t('transProcessDesc')}</p>
          </div>
          <div className="why-card">
            <div className="why-icon blue-bg"><FaUsers /></div>
            <h3>{t('commFocused')}</h3>
            <p>{t('commFocusedDesc')}</p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="contact-section">
        <h2 className="contact-title">{t('getInTouch')}</h2>
        <p className="contact-subtitle">{t('supportTeam')}</p>
        <div className="contact-methods">
          <div className="contact-item">
            <div className="contact-icon icon-call"><FaPhoneAlt /></div>
            <div>
              <strong>{t('callUs')}</strong><br />
              1800-XXX-XXXX
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon icon-email"><FaEnvelope /></div>
            <div>
              <strong>{t('emailUs')}</strong><br />
              support@gramconnect.gov.in
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;