import React from 'react';
import defaultHomeImg from '../assets/Home-image.jpg';
import './HomePage.css';

const textByLang = {
ru: {
heading: 'Стань красивей вместе с нами',
description:
'Большой выбор декоративной косметики, средств ухода и бьюти-товаров. Комфортные оптовые и розничные цены с доставкой по всему Кыргызстану.',
catalogBtn: 'Каталог',
promoBtn: 'Акции и скидки',
imgAlt: 'Косметика в цвете бургунди',
},
kg: {
heading: 'Биз менен бирге сулуулана бериңиз',
description:
'Декоративдик косметиканын, кам көрүү каражаттарынын жана сулуулук товарларынын кеңири тандоосу. Бүткүл Кыргызстан боюнча ыңгайлуу дүң жана чекене баалар.',
catalogBtn: 'Каталог',
promoBtn: 'Акциялар жана арзандатуулар',
imgAlt: 'Бургунди түсүндөгү косметика',
},
en: {
heading: 'Glow brighter together with us',
description:
'A wide selection of makeup, skincare, and beauty essentials. Great wholesale and retail prices with delivery across all of Kyrgyzstan.',
catalogBtn: 'Catalog',
promoBtn: 'Promotions & Discounts',
imgAlt: 'Burgundy cosmetics',
},
};

function HomePage({ lang = 'ru', cosImg, onGoToCatalog, onGoToPromotions }) {
const t = textByLang[lang] || textByLang.ru;
const heroPhoto = cosImg || defaultHomeImg;

return (
<div className="home-page">
<main className="home-hero">
<div className="home-left">
<h1 className="home-heading">{t.heading}</h1>
<p className="home-desc">{t.description}</p>

      <div className="home-btns">
        <button type="button" className="btn-catalog" onClick={onGoToCatalog}>
          {t.catalogBtn}
        </button>
        <button type="button" className="btn-promo" onClick={onGoToPromotions}>
          {t.promoBtn}
        </button>
      </div>
    </div>

    <div className="home-right">
      {heroPhoto ? (
        <img src={heroPhoto} alt={t.imgAlt} className="home-cos-img" />
      ) : (
        <div className="home-cos-placeholder" aria-label={t.imgAlt}>
          <span>💄</span>
        </div>
      )}
    </div>
  </main>
</div>
);
}

export default HomePage;