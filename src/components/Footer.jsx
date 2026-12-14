import React from 'react';
import deliveryCarImg from '../assets/Car.jpg';
import './Footer.css';

const footerTextByLang = {
ru: {
about:
'Оптовые цены 01 — косметика, уход и полезные товары для дома по выгодным ценам.',
catsTitle: 'Категории',
contactsTitle: 'Контакты',
deliveryImgAlt: 'Грузовая машина доставки',
socialsTitle: 'Соцсети',
city: 'Бишкек, Кыргызстан',
hours: 'Ежедневно: 09:00 – 20:00',
rights: '© 2026 Оптовые цены 01. Все права защищены.',
categories: [
{ id: 'cosmetics', label: 'Косметика' },
{ id: 'home', label: 'Для дома' },
{ id: 'soap', label: 'Мыломойка' },
],
},
kg: {
about:
'Оптовые цены 01 — косметика, кам көрүү жана үй буюмдары ыңгайлуу баада.',
catsTitle: 'Категориялар',
contactsTitle: 'Байланыш',
deliveryImgAlt: 'Жеткирүү жүк ташуучу машинасы',
socialsTitle: 'Соцтармактар',
city: 'Бишкек, Кыргызстан',
hours: 'Күн сайын: 09:00 – 20:00',
rights: '© 2026 Оптовые цены 01. Бардык укуктар корголгон.',
categories: [
{ id: 'cosmetics', label: 'Косметика' },
{ id: 'home', label: 'Үй үчүн' },
{ id: 'soap', label: 'Самын-жуугуч' },
],
},
en: {
about:
'Wholesale Prices 01 — skincare, beauty essentials, and home goods at great prices.',
catsTitle: 'Categories',
contactsTitle: 'Contacts',
deliveryImgAlt: 'Delivery truck',
socialsTitle: 'Socials',
city: 'Bishkek, Kyrgyzstan',
hours: 'Daily: 09:00 – 20:00',
rights: '© 2026 Wholesale Prices 01. All rights reserved.',
categories: [
{ id: 'cosmetics', label: 'Cosmetics' },
{ id: 'home', label: 'For home' },
{ id: 'soap', label: 'Household' },
],
},
};

function Footer({ lang = 'ru', onSelectCategory, onGoToCatalog }) {
const f = footerTextByLang[lang] || footerTextByLang.ru;

const handleCategoryClick = (categoryId) => {
if (onSelectCategory) {
onSelectCategory(categoryId);
} else if (onGoToCatalog) {
onGoToCatalog(categoryId);
}
};

return (
<footer className="site-footer">
<div className="site-footer-wrap">
<div className="site-footer-grid">
<div className="site-footer-col">
<div className="site-footer-brand">Оптовые цены 01</div>
<p className="site-footer-about">{f.about}</p>
</div>

      <div className="site-footer-col">
        <div className="site-footer-title">{f.catsTitle}</div>
        <ul className="site-footer-list">
          {f.categories.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                className="site-footer-link-btn"
                onClick={() => handleCategoryClick(c.id)}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="site-footer-col">
        <div className="site-footer-title">{f.contactsTitle}</div>
        <div className="site-footer-info">{f.city}</div>
        <div className="site-footer-info">{f.hours}</div>
        <div className="site-footer-info">+996 706 270 596</div>

        <div className="site-footer-title site-footer-socials-title">
          {f.socialsTitle}
        </div>
        <div className="site-footer-socials">
          <a
            href="https://www.instagram.com/optovye_ceny01_/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @optovye_ceny01_"
            title="Instagram (@optovye_ceny01_)"
            className="site-footer-social-link"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle
                cx="17.5"
                cy="6.5"
                r="1"
                fill="currentColor"
                stroke="none"
              />
            </svg>
          </a>

          <a
            href="https://www.threads.net/@optovye_ceny01_"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Threads @optovye_ceny01_"
            title="Threads (@optovye_ceny01_)"className="site-footer-social-link"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12a7 7 0 1 0-7 7c2.2 0 4.2-1 5.4-2.6" />
              <path d="M15.5 11.5c0-1.9-1.5-3.5-3.5-3.5s-3.5 1.6-3.5 3.5 1.5 3.5 3.5 3.5c2.4 0 4-1.5 4-3.8V10c0-1.4-.9-2.5-2.2-2.9" />
            </svg>
          </a>

          <a
            href="https://wa.me/996706270596"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp +996 706 270 596"
            title="WhatsApp (+996 706 270 596)"
            className="site-footer-social-link"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          </a>
        </div>
      </div>

      <div className="site-footer-col site-footer-delivery-col">
        <img
          src={deliveryCarImg}
          alt={f.deliveryImgAlt}
          className="site-footer-delivery-img"
        />
      </div>
    </div>

    <div className="site-footer-bottom">{f.rights}</div>
  </div>
</footer>
);
}

export default Footer;