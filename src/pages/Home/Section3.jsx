import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Smartphone, Monitor, Watch, Camera, Headphones, Gamepad,
    ShoppingBag, Shirt, Home, Dumbbell, BookOpen, Car,
    Leaf, Coffee, Gift, Music, ArrowLeft, ArrowRight, Grid3X3
} from 'lucide-react';
import { useSelector } from 'react-redux';
import './Section3.css';

// Kategoriya nomlariga mos ikonkalar
const CATEGORY_ICONS = {
    phones: <Smartphone size={40} strokeWidth={1.5} />,
    phone: <Smartphone size={40} strokeWidth={1.5} />,
    computers: <Monitor size={40} strokeWidth={1.5} />,
    computer: <Monitor size={40} strokeWidth={1.5} />,
    laptop: <Monitor size={40} strokeWidth={1.5} />,
    laptops: <Monitor size={40} strokeWidth={1.5} />,
    smartwatch: <Watch size={40} strokeWidth={1.5} />,
    watches: <Watch size={40} strokeWidth={1.5} />,
    watch: <Watch size={40} strokeWidth={1.5} />,
    camera: <Camera size={40} strokeWidth={1.5} />,
    cameras: <Camera size={40} strokeWidth={1.5} />,
    headphones: <Headphones size={40} strokeWidth={1.5} />,
    headphone: <Headphones size={40} strokeWidth={1.5} />,
    gaming: <Gamepad size={40} strokeWidth={1.5} />,
    games: <Gamepad size={40} strokeWidth={1.5} />,
    fashion: <Shirt size={40} strokeWidth={1.5} />,
    clothing: <Shirt size={40} strokeWidth={1.5} />,
    kiyim: <Shirt size={40} strokeWidth={1.5} />,
    home: <Home size={40} strokeWidth={1.5} />,
    uy: <Home size={40} strokeWidth={1.5} />,
    sport: <Dumbbell size={40} strokeWidth={1.5} />,
    books: <BookOpen size={40} strokeWidth={1.5} />,
    kitob: <BookOpen size={40} strokeWidth={1.5} />,
    automotive: <Car size={40} strokeWidth={1.5} />,
    mashina: <Car size={40} strokeWidth={1.5} />,
    food: <Coffee size={40} strokeWidth={1.5} />,
    oziq: <Leaf size={40} strokeWidth={1.5} />,
    music: <Music size={40} strokeWidth={1.5} />,
    musiqa: <Music size={40} strokeWidth={1.5} />,
    gifts: <Gift size={40} strokeWidth={1.5} />,
    sovg: <Gift size={40} strokeWidth={1.5} />,
    shopping: <ShoppingBag size={40} strokeWidth={1.5} />,
};

const getCategoryIcon = (name = '') => {
    const key = name.toLowerCase().replace(/[^a-z]/g, '');
    // Exact match
    if (CATEGORY_ICONS[key]) return CATEGORY_ICONS[key];
    // Partial match
    for (const [k, icon] of Object.entries(CATEGORY_ICONS)) {
        if (key.includes(k) || k.includes(key)) return icon;
    }
    return <Grid3X3 size={40} strokeWidth={1.5} />;
};

const Section3 = ({ activeCategory, setActiveCategory }) => {
    const { t } = useTranslation();
    const categories = useSelector(state => state.shop.categories || []);
    const scrollRef = useRef(null);

    const scroll = (dir) => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: dir * 200, behavior: 'smooth' });
        }
    };

    if (categories.length === 0) return null;

    return (
        <section className="section3-main">
            <div className="section3-header">
                <div className="section3-title-box">
                    <div className="section3-red-label">{t('section3.redLabel')}</div>
                    <h2 className="section3-browse-title">{t('section3.title')}</h2>
                </div>
                <div className="section3-slider-btns">
                    <button className="section3-cat-nav" onClick={() => scroll(-1)}>
                        <ArrowLeft size={24} />
                    </button>
                    <button className="section3-cat-nav" onClick={() => scroll(1)}>
                        <ArrowRight size={24} />
                    </button>
                </div>
            </div>

            <div className="section3-categories-grid" ref={scrollRef}>
                {categories.map((cat) => (
                    <div
                        key={cat.id}
                        className={`section3-category-card ${activeCategory === cat.name ? 'section3-active' : ''}`}
                        onClick={() => setActiveCategory(activeCategory === cat.name ? '' : cat.name)}
                        style={{ cursor: 'pointer' }}
                    >
                        {getCategoryIcon(cat.name)}
                        <span className="section3-cat-name">{cat.name}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Section3;
