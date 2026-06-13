import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { fetchFeatures } from '../../redux/shopSlice';
import './Section7.css';
import ps5 from '../../assets/ps5.png';
import woman from '../../assets/woman.png';
import kalonka from '../../assets/kalonka.png';
import gucci from '../../assets/gucci.png';

const Section7 = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const features = useSelector(state => state.shop.features);

  useEffect(() => {
    dispatch(fetchFeatures());
  }, [dispatch]);

  const getFeature = (pos) => features.find(f => f.position === pos) || {};

  return (
    <section className="section7-main-wrapper">
      <div className="section7-header-block">
        <div className="section7-badge-row">
          <div className="section7-red-indicator"></div>
          <span className="section7-badge-text">{t('section7.badge')}</span>
        </div>
        <h2 className="section7-main-title">{t('section7.title')}</h2>
      </div>

      <div className="section7-products-grid">
        <div className="section7-grid-card section7-card-large">
          <img src={getFeature('large').image || ps5} alt="Feature Large" className="section7-card-img" />
          <div className="section7-card-overlay">
            <h3 className="section7-card-title">{getFeature('large').title || t('section7.ps5.title')}</h3>
            <p className="section7-card-desc">{getFeature('large').description || t('section7.ps5.desc')}</p>
            <a href={getFeature('large').link || '#'}><button className="section7-shop-btn">{t('section7.shopNow')}</button></a>
          </div>
        </div>

        <div className="section7-grid-card section7-card-wide">
          <img src={getFeature('wide').image || woman} alt="Feature Wide" className="section7-card-img" />
          <div className="section7-card-overlay">
            <h3 className="section7-card-title">{getFeature('wide').title || t('section7.woman.title')}</h3>
            <p className="section7-card-desc">{getFeature('wide').description || t('section7.woman.desc')}</p>
            <a href={getFeature('wide').link || '#'}><button className="section7-shop-btn">{t('section7.shopNow')}</button></a>
          </div>
        </div>

        <div className="section7-grid-card section7-card-small">
          <img src={getFeature('small-1').image || kalonka} alt="Feature Small 1" className="section7-card-img" />
          <div className="section7-card-overlay">
            <h3 className="section7-card-title">{getFeature('small-1').title || t('section7.speakers.title')}</h3>
            <p className="section7-card-desc">{getFeature('small-1').description || t('section7.speakers.desc')}</p>
            <a href={getFeature('small-1').link || '#'}><button className="section7-shop-btn">{t('section7.shopNow')}</button></a>
          </div>
        </div>

        <div className="section7-grid-card section7-card-small">
          <img src={getFeature('small-2').image || gucci} alt="Feature Small 2" className="section7-card-img" />
          <div className="section7-card-overlay">
            <h3 className="section7-card-title">{getFeature('small-2').title || t('section7.perfume.title')}</h3>
            <p className="section7-card-desc">{getFeature('small-2').description || t('section7.perfume.desc')}</p>
            <a href={getFeature('small-2').link || '#'}><button className="section7-shop-btn">{t('section7.shopNow')}</button></a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section7;