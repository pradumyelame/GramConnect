import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import './BackButton.css';
import { useLanguage } from '../../context/LanguageContext';

const BackButton = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <button className="global-back-btn" onClick={() => navigate(-1)}>
      <ArrowLeft size={20} />
      <span>{t('back') || 'Back'}</span>
    </button>
  );
};

export default BackButton;
