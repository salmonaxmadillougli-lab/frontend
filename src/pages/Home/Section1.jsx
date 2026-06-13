import React from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { useSelector, useDispatch } from 'react-redux';
import { fetchBanners } from '../../redux/shopSlice';
import 'swiper/css';
import 'swiper/css/pagination';
import './Section1.css';

import Iphone from "../../assets/Iphone.png";
import apple from "../../assets/apple.png";

const Section1 = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const banners = useSelector(state => state.shop.banners);

    React.useEffect(() => {
        dispatch(fetchBanners());
    }, [dispatch]);

    return (
        <section className="section1-main">
            <div className="section1-container">
                <div className="section1-sidebar">
                    <div className="section1-menu-item">{t('categories.woman')} <ChevronRight size={18} /></div>
                    <div className="section1-menu-item">{t('categories.men')} <ChevronRight size={18} /></div>
                    <div className="section1-menu-item">{t('categories.electronics')}</div>
                    <div className="section1-menu-item">{t('categories.home')}</div>
                    <div className="section1-menu-item">{t('categories.medicine')}</div>
                    <div className="section1-menu-item">{t('categories.sports')}</div>
                    <div className="section1-menu-item">{t('categories.baby')}</div>
                    <div className="section1-menu-item">{t('categories.groceries')}</div>
                    <div className="section1-menu-item">{t('categories.health')}</div>
                </div>

                <div className="section1-banner">
                    <Swiper
                        modules={[Pagination, Autoplay]}
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 3000 }}
                        className="mySwiper"
                    >
                        {banners.length > 0 ? banners.map((banner) => (
                            <SwiperSlide key={banner.id}>
                                <div className="section1-slide-content">
                                    <div className="section1-text-side">
                                        {banner.logo && (
                                            <div className="section1-apple">
                                                <img src={banner.logo} alt="logo" />
                                                <span>{banner.title}</span>
                                            </div>
                                        )}
                                        <h1>{banner.subtitle}</h1>
                                        <a href={banner.link || "#"} className="section1-shop-link">
                                            <span className="shop-text">{t('hero.shopNow')}</span>
                                            <ArrowRight size={24} className="shop-arrow" />
                                        </a>
                                    </div>
                                    <div className="section1-img-side" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
                                        {banner.image && banner.image.includes('<iframe') ? (
                                            <div
                                                dangerouslySetInnerHTML={{ __html: banner.image }}
                                                style={{ width: '100%', height: '100%' }}
                                                className="banner-iframe-wrapper"
                                            />
                                        ) : banner.image && banner.image.match(/\.(mp4|webm|ogg)$/i) ? (
                                            <video
                                                src={banner.image}
                                                autoPlay
                                                loop
                                                muted
                                                playsInline
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            />
                                        ) : (
                                            <img src={banner.image} alt={banner.title || 'banner'} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                        )}
                                    </div>
                                </div>
                            </SwiperSlide>
                        )) : (
                            <SwiperSlide>
                                <div className="section1-slide-content">
                                    <div className="section1-text-side">
                                        <div className="section1-apple">
                                            <img src={apple} alt="apple" />
                                            <span>{t('hero.iphone')}</span>
                                        </div>
                                        <h1>{t('hero.voucher')}</h1>
                                        <a href="#" className="section1-shop-link">
                                            <span className="shop-text">{t('hero.shopNow')}</span>
                                            <ArrowRight size={24} className="shop-arrow" />
                                        </a>
                                    </div>
                                    <div className="section1-img-side">
                                        <img src={Iphone} alt="iphone" />
                                    </div>
                                </div>
                            </SwiperSlide>
                        )}
                    </Swiper>
                </div>
            </div>
        </section>
    );
};

export default Section1;