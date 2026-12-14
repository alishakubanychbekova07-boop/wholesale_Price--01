import React, { useState, useEffect } from 'react';
import './Header.css';

const translations = {
ru: {
searchPlaceholder: 'Поиск товаров...',
nav: ['Главная', 'Каталог', 'Бренды', 'Акции', 'Магазины', 'Доставка', 'О нас'],
cartTitle: 'Корзина',
},
kg: {
searchPlaceholder: 'Товарларды издөө...',
nav: ['Башкы бет', 'Каталог', 'Бренддер', 'Акциялар', 'Дүкөндөр', 'Жеткирүү', 'Биз жөнүндө'],
cartTitle: 'Себет',
},
en: {
searchPlaceholder: 'Search products...',
nav: ['Home', 'Catalog', 'Brands', 'Promotions', 'Shops', 'Delivery', 'About'],
cartTitle: 'Cart',
},
};

function Header({
img,
activeNavIndex = 0,
onNavChange,
lang: controlledLang,
onLangChange,
onSearch,
onIconClick,
cartCount = 0,
onCartClick,
}) {
const [internalNavIndex, setInternalNavIndex] = useState(0);
const [internalLang, setInternalLang] = useState('ru');
const [searchQuery, setSearchQuery] = useState('');
const [darkAccent, setDarkAccent] = useState(false);

const currentNavIndex = onNavChange ? activeNavIndex : internalNavIndex;
const currentLang = onLangChange ? controlledLang : internalLang;
const current = translations[currentLang] || translations.ru;

const selectNav = (index) => {
if (onNavChange) {
onNavChange(index);
} else {
setInternalNavIndex(index);
}
};

const selectLang = (code) => {
if (onLangChange) {
onLangChange(code);
} else {
setInternalLang(code);
}
};

useEffect(() => {
if (darkAccent) {
document.body.classList.add('dark-theme');
} else {
document.body.classList.remove('dark-theme');
}
}, [darkAccent]);

const handleSearchSubmit = (e) => {
e.preventDefault();
if (!searchQuery.trim()) return;
if (onSearch) {
onSearch(searchQuery.trim(), currentLang);
} else {
console.log('Поиск:', searchQuery.trim(), '| Язык:', currentLang);
}
};

const handleIconAction = (actionName) => {
if (actionName === 'cart' && onCartClick) {
onCartClick();
return;
}
if (onIconClick) {
onIconClick(actionName);
}
};

return (
<div className="header">
<div className="header-left">
<img
className="img1"
src={img}
alt="Logo"
onClick={() => selectNav(0)}
style={{ cursor: 'pointer' }}
/>

    <nav className="nav-menu">
      {current.nav.map((label, index) => (
        <button
          key={label}
          type="button"
          className={currentNavIndex === index ? 'nav-btn active' : 'nav-btn'}
          onClick={() => selectNav(index)}
        >
          {label}
        </button>
      ))}
    </nav>
  </div>

  <div className="header-right">
    <form className="search-box" onSubmit={handleSearchSubmit}>
      <span className="search-icon" aria-hidden="true">
        🔍
      </span>
      <input
        type="text"
        className="search-input"
        placeholder={current.searchPlaceholder}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      {searchQuery && (
        <button
          type="button"
          className="search-clear"
          onClick={() => setSearchQuery('')}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </form>

    <div className="lang-switch" role="group" aria-label="Language switcher">
      {['ru', 'kg', 'en'].map((code) => (
        <button
          key={code}
          type="button"
          className={currentLang === code ? 'lang-btn active' : 'lang-btn'}
          onClick={() => selectLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>

    <div className="icon-actions">
      <button
        type="button"
        className={darkAccent ? 'icon-btn active' : 'icon-btn'}
        onClick={() => setDarkAccent((prev) => !prev)}
        title="Тема"
        aria-pressed={darkAccent}
      >
        {darkAccent ? '☀️' : '🌙'}
      </button>
      <button
        type="button"
        className="icon-btn"
        title="Уведомления"
        onClick={() => handleIconAction('notifications')}
      >
        🔔
      </button>
      <button
        type="button"
        className="icon-btn"
        title="Заказы"
        onClick={() => handleIconAction('orders')}
      >
        🛍️
      </button><button
        type="button"
        className="icon-btn header-cart-btn"
        title={current.cartTitle}
        aria-label={current.cartTitle}
        onClick={() => handleIconAction('cart')}
      >
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        {cartCount > 0 && <span className="header-cart-badge">{cartCount}</span>}
      </button>
      <button
        type="button"
        className="icon-btn"
        title="Профиль"
        onClick={() => handleIconAction('profile')}
      >
        👤
      </button>
    </div>
  </div>
</div>
);
}

export default Header;

