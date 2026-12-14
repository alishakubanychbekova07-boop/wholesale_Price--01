import React, { useState } from 'react';
import './CatalogPage.css';
import './BrandsPage.css';
import anuaImg from '../assets/Anua.jpg';
import finoImg from '../assets/Fino.png';
import diorImg from '../assets/Dior.jpg';
import senSuluImg from '../assets/Sen-sulu.jpg';
import pinkImg from '../assets/Pink.jpg';
import misshaImg from '../assets/Missha.jpg';

const BRANDS_LIST = [
{
id: 'anua',
name: 'Anua',
image: anuaImg,
origin: {
ru: 'Южная Корея • Уход за кожей',
kg: 'Түштүк Корея • Бетке кам көрүү',
en: 'South Korea • Skincare',
},
},
{
id: 'fino',
name: 'Fino',
image: finoImg,
origin: {
ru: 'Япония • Уход за волосами',
kg: 'Япония • Чачка кам көрүү',
en: 'Japan • Hair Care',
},
},
{
id: 'dior',
name: 'Dior',
image: diorImg,
origin: {
ru: 'Франция • Декоративная косметика',
kg: 'Франция • Декоративдик косметика',
en: 'France • Makeup',
},
},
{
id: 'sen-sulu',
name: 'Sen sulu',
image: senSuluImg,
origin: {
ru: 'Бьюти-уход • На каждый день',
kg: 'Күнүмдүк кам көрүү • Сулуулук',
en: 'Daily Beauty • Essentials',
},
},
{
id: 'pink',
name: 'Pink',
image: pinkImg,
origin: {
ru: 'Косметика и тренды • Новинки',
kg: 'Косметика жана тренддер • Жаңы',
en: 'Beauty & Trends • New',
},
},
{
id: 'missha',
name: 'Missha',
image: misshaImg,
origin: {
ru: 'Южная Корея • BB и уход',
kg: 'Түштүк Корея • BB жана кам көрүү',
en: 'South Korea • BB & Care',
},
},
];

const textByLang = {
ru: {
back: 'Главная',
title: 'Бренды',
searchPlaceholder: 'Поиск бренда...',
empty: 'Бренд не найден',
},
kg: {
back: 'Башкы бет',
title: 'Бренддер',
searchPlaceholder: 'Бренд издөө...',
empty: 'Бренд табылган жок',
},
en: {
back: 'Home',
title: 'Brands',
searchPlaceholder: 'Search brand...',
empty: 'No brand found',
},
};

function BrandsPage({ lang = 'ru', onBack, onGoToCatalog }) {
const [query, setQuery] = useState('');
const t = textByLang[lang] || textByLang.ru;

const handleGoHome = () => {
if (onBack) {
onBack();
} else {
window.history.back();
}
};

const handleOpenCatalog = (brandName = '') => {
if (onGoToCatalog) {
onGoToCatalog(brandName);
} else {
handleGoHome();
}
};

const filteredBrands = BRANDS_LIST.filter((b) =>
b.name.toLowerCase().includes(query.trim().toLowerCase())
);

return (
<div className="catalog-page brands-page">
<div className="catalog-wrap">
<button type="button" className="back-btn" onClick={handleGoHome}>
← {t.back}
</button>

    <div className="brands-header">
      <h1 className="brands-title">{t.title}</h1>

      <input
        type="text"
        className="catalog-search brands-search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t.searchPlaceholder}
      />
    </div>

    {!filteredBrands.length ? (
      <div className="catalog-empty">{t.empty}</div>
    ) : (
      <div className="brands-grid">
        {filteredBrands.map((brand) => (
          <button
            key={brand.id}
            type="button"
            className="brand-tile"
            onClick={() => handleOpenCatalog(brand.name)}
          >
            <div className="brand-tile-emblem">
              <img
                src={brand.image}
                alt={brand.name}
                className="brand-tile-img"
              />
            </div>
            <div className="brand-tile-name">{brand.name}</div>
            <div className="brand-tile-origin">
              {brand.origin[lang] || brand.origin.ru}
            </div>
          </button>
        ))}
      </div>
    )}
  </div>
</div>
);
}

export default BrandsPage;