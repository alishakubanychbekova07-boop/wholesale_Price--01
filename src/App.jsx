import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import CatalogPage from './components/CatalogPage';
import BrandsPage from './components/BrandsPage';
import PromotionsPage from './components/PromotionsPage';
import ShopPage from './components/ShopPage';
import DeliveryPage from './components/DeliveryPage';
import AboutPage from './components/AboutPage';
import NotificationsPage from './components/NotificationsPage';
import OrdersPage from './components/OrdersPage';
import CartPage from './components/CartPage';
import ProfilePage from './components/ProfilePage';
import Footer from './components/Footer';
import LogoSite from './assets/logo-site.jpg';

const FAVORITES_KEY = 'opt01_favorites_v1';

const sectionNames = {
ru: ['Главная', 'Каталог', 'Бренды', 'Акции', 'Магазины', 'Доставка', 'О нас'],
kg: ['Башкы бет', 'Каталог', 'Бренддер', 'Акциялар', 'Дүкөндөр', 'Жеткирүү', 'Биз жөнүндө'],
en: ['Home', 'Catalog', 'Brands', 'Promotions', 'Shops', 'Delivery', 'About'],
};

const panelNames = {
ru: {
notifications: 'Уведомления',
orders: 'Заказы',
profile: 'Профиль',
search: 'Поиск',
cart: 'Корзина',
},
kg: {
notifications: 'Билдирмелер',
orders: 'Буйрутмалар',
profile: 'Профиль',
search: 'Издөө',
cart: 'Себет',
},
en: {
notifications: 'Notifications',
orders: 'Orders',
profile: 'Profile',
search: 'Search',
cart: 'Cart',
},
};

function readFavorites() {
try {
const raw = localStorage.getItem(FAVORITES_KEY);
const parsed = raw ? JSON.parse(raw) : [];
return Array.isArray(parsed) ? parsed : [];
} catch {
return [];
}
}

function getItemId(entry) {
return typeof entry === 'object' && entry !== null ? entry.id ?? entry.productId : entry;
}

function App() {
const [activeNavIndex, setActiveNavIndex] = useState(0);
const [lang, setLang] = useState('ru');
const [activePanel, setActivePanel] = useState(null);
const [searchQuery, setSearchQuery] = useState('');
const [cart, setCart] = useState([]);
const [favorites, setFavorites] = useState(readFavorites);

useEffect(() => {
try {
localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
} catch {}
}, [favorites]);

const navLabels = sectionNames[lang] || sectionNames.ru;
const panels = panelNames[lang] || panelNames.ru;

const handleNavChange = (index) => {
setActiveNavIndex(index);
setActivePanel(null);
if (index !== 1) {
setSearchQuery('');
}
};

const handleIconClick = (panel) => {
setActivePanel((prev) => (prev === panel ? null : panel));
};

const handleSearch = (query) => {
setSearchQuery(query);
setActiveNavIndex(1);
setActivePanel(null);
};

const handleToggleFavorite = (product) => {
const targetId = getItemId(product);
if (targetId == null) return;

setFavorites((prev) => {
  const exists = prev.some((entry) => getItemId(entry) === targetId);
  if (exists) {
    return prev.filter((entry) => getItemId(entry) !== targetId);
  }
  return [...prev, product];
});
};

const goHome = () => handleNavChange(0);
const goCatalog = () => handleNavChange(1);
const goPromotions = () => handleNavChange(3);
const goShops = () => handleNavChange(4);
const goDelivery = () => {
setActivePanel(null);
setActiveNavIndex(5);
};
const goOrders = () => {
setActiveNavIndex(0);
setActivePanel('orders');
};
const goNotifications = () => {
setActiveNavIndex(0);
setActivePanel('notifications');
};
const goFavorites = () => {
setActiveNavIndex(0);
setActivePanel('cart');
};

const renderContent = () => {
if (activePanel === 'profile') {
return (
<ProfilePage
lang={lang}
logoSrc={LogoSite}
onBack={goHome}
onGoToOrders={goOrders}
onGoToNotifications={goNotifications}
onGoToFavorites={goFavorites}
/>
);
}

if (activePanel === 'cart') {
  return (
    <CartPage
      lang={lang}
      cart={cart}
      onCartChange={setCart}
      favorites={favorites}
      onFavoritesChange={setFavorites}
      onBack={goHome}
      onGoToCatalog={goCatalog}
      onGoToOrders={goOrders}
    />
  );
}

if (activePanel === 'notifications') {
  return (
    <NotificationsPage
      lang={lang}
      onBack={goHome}onGoToCatalog={goCatalog}
      onGoToPromotions={goPromotions}
      onGoToShops={goShops}
      onGoToOrders={goOrders}
    />
  );
}

if (activePanel === 'orders') {
  return (
    <OrdersPage
      lang={lang}
      onBack={goHome}
      onGoToCatalog={goCatalog}
      onGoToDelivery={goDelivery}
    />
  );
}

if (activePanel) {
  return (
    <section style={{ padding: 24, maxWidth: 1240, margin: '0 auto' }}>
      <h2>{panels[activePanel]}</h2>
      <button type="button" onClick={goHome}>
        {navLabels[0]}
      </button>
    </section>
  );
}

if (activeNavIndex === 0) {
  return (
    <HomePage
      lang={lang}
      onGoToCatalog={goCatalog}
      onGoToPromotions={goPromotions}
    />
  );
}

if (activeNavIndex === 1) {
  return (
    <CatalogPage
      lang={lang}
      searchQuery={searchQuery}
      cart={cart}
      onCartChange={setCart}
      favorites={favorites}
      onToggleFavorite={handleToggleFavorite}
      onBack={goHome}
    />
  );
}

if (activeNavIndex === 2) {
  return (
    <BrandsPage
      lang={lang}
      onBack={goHome}
      onGoToCatalog={goCatalog}
    />
  );
}

if (activeNavIndex === 3) {
  return (
    <PromotionsPage
      lang={lang}
      cart={cart}
      onCartChange={setCart}
      favorites={favorites}
      onToggleFavorite={handleToggleFavorite}
      onBack={goHome}
      onGoToCatalog={goCatalog}
    />
  );
}

if (activeNavIndex === 4) {
  return (
    <ShopPage
      lang={lang}
      onBack={goHome}
      onGoToCatalog={goCatalog}
    />
  );
}

if (activeNavIndex === 5) {
  return (
    <DeliveryPage
      lang={lang}
      onBack={goHome}
      onGoToShops={goShops}
    />
  );
}

if (activeNavIndex === 6) {
  return (
    <AboutPage
      lang={lang}
      onBack={goHome}
      onGoToCatalog={goCatalog}
      onGoToShops={goShops}
    />
  );
}

return (
  <section style={{ padding: 24, maxWidth: 1240, margin: '0 auto' }}>
    <h2>{navLabels[activeNavIndex]}</h2>
    <button type="button" onClick={goHome}>
      {navLabels[0]}
    </button>
  </section>
);
};

return (
<div className="app">
<Header
img={LogoSite}
activeNavIndex={activeNavIndex}
onNavChange={handleNavChange}
lang={lang}
onLangChange={setLang}
onSearch={handleSearch}
onIconClick={handleIconClick}
cartCount={cart.reduce(
(sum, item) =>
sum + (typeof item === 'object' && item !== null ? Number(item.qty || 1) : 1),
0
)}
onCartClick={() => handleIconClick('cart')}
/>

  {renderContent()}

  <Footer
    lang={lang}
    onGoToCatalog={() => {
      setActivePanel(null);
      setActiveNavIndex(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }}
  />
</div>
);
}

export default App;