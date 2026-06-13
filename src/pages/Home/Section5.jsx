import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './Section5.css';
import music from "../../assets/music.png";

const Section5 = () => {
  const { t } = useTranslation();

  const COUNTDOWN_TIME = (5 * 86400000) + (23 * 3600000) + (59 * 60000) + (35 * 1000);
  const [targetDate] = useState(Date.now() + COUNTDOWN_TIME);
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      const diff = targetDate - Date.now();

      if (diff <= 0) return clearInterval(timer);

      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        mins: Math.floor((diff / 60000) % 60),
        secs: Math.floor((diff / 1000) % 60)
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const renderCircle = (num, labelKey) => (
    <div className="product-timer-circle">
      <span className="product-timer-num">{String(num || 0).padStart(2, '0')}</span>
      <span className="product-timer-text">{t(`section5.timer.${labelKey}`)}</span>
    </div>
  );

  return (
    <section className="product-section5">
      <div className="product-section5-container">
        <div className="product-section5-content">
          <span className="product-section5-category">{t('section5.category')}</span>
          <h2 className="product-section5-title">{t('section5.title')}</h2>

          <div className="product-section5-timer">
            {renderCircle(timeLeft.days, 'days')}
            {renderCircle(timeLeft.hours, 'hours')}
            {renderCircle(timeLeft.mins, 'mins')}
            {renderCircle(timeLeft.secs, 'secs')}
          </div>

          <button className="product-section5-btn">{t('section5.buyNow')}</button>
        </div>
        <div className="product-section5-image">
          <img src={music} alt="Speaker" />
        </div>
      </div>
    </section>
  );
};

export default Section5;