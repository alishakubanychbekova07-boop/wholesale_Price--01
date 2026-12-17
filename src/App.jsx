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
import AdminPage from './components/AdminPage';
import AddProductPage from './components/AddProductPage';
import Footer from './components/Footer';
import LogoSite from './assets/logo-site.jpg';
import './styles/responsive.css';

const FAVORITES_KEY = 'opt01_favorites_v1';
const CUSTOM_PRODUCTS_KEY = 'opt01_custom_products_v1';
const LANG_KEY = 'opt01_lang_v1';
const CART_KEY = 'opt01_cart_v1';
const USER_KEY = 'opt01_user_v1';
const NAV_STATE_KEY = 'opt01_nav_state_v1';

const VALID_PANELS = [
'notifications',
'orders',
'profile',
'search',
'cart',
'admin',
'addProduct',
];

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
admin: 'Администратор',
addProduct: 'Добавление товара',
},
kg: {
notifications: 'Билдирмелер',
orders: 'Буйрутмалар',
profile: 'Профиль',
search: 'Издөө',
cart: 'Себет',
admin: 'Администратор',
addProduct: 'Товар кошуу',
},
en: {
notifications: 'Notifications',
orders: 'Orders',
profile: 'Profile',
search: 'Search',
cart: 'Cart',
admin: 'Admin',
addProduct: 'Add product',
},
};

function readJsonStorage(key, fallback) {
try {
const raw = localStorage.getItem(key);
if (raw === null) return fallback;
return JSON.parse(raw);
} catch {
return fallback;
}
}

function readLang() {
try {
const saved = localStorage.getItem(LANG_KEY);
return ['ru', 'kg', 'en'].includes(saved) ? saved : 'ru';
} catch {
return 'ru';
}
}

function readNavState() {
const saved = readJsonStorage(NAV_STATE_KEY, null);
if (!saved || typeof saved !== 'object') {
return { navIndex: 0, panel: null };
}
const navIndex =
typeof saved.navIndex === 'number' && saved.navIndex >= 0 && saved.navIndex <= 6
? saved.navIndex
: 0;
const panel = VALID_PANELS.includes(saved.panel) ? saved.panel : null;
return { navIndex, panel };
}

function getItemId(entry) {
return typeof entry === 'object' && entry !== null ? entry.id ?? entry.productId : entry;
}
function checkIsAdmin(user) {
if (!user) return false;
if (user.role === 'admin') return true;
const email = String(user.email || '').trim().toLowerCase();
return email === 'alisha@gmail.com' || email === 'admin@opt01.kg';
}

function App() {
const initialNav = readNavState();

const [activeNavIndex, setActiveNavIndex] = useState(initialNav.navIndex);
const [lang, setLang] = useState(readLang);
const [activePanel, setActivePanel] = useState(initialNav.panel);
const [searchQuery, setSearchQuery] = useState('');
const [cart, setCart] = useState(() => {
const saved = readJsonStorage(CART_KEY, []);
return Array.isArray(saved) ? saved : [];
});
const [favorites, setFavorites] = useState(() => {
const saved = readJsonStorage(FAVORITES_KEY, []);
return Array.isArray(saved) ? saved : [];
});
const [customProducts, setCustomProducts] = useState(() => {
const saved = readJsonStorage(CUSTOM_PRODUCTS_KEY, []);
return Array.isArray(saved) ? saved : [];
});
const [user, setUser] = useState(() => readJsonStorage(USER_KEY, null));

const isAdmin = checkIsAdmin(user);

useEffect(() => {
try {
localStorage.setItem(
NAV_STATE_KEY,
JSON.stringify({ navIndex: activeNavIndex, panel: activePanel })
);
} catch {}}, [activeNavIndex, activePanel]);

useEffect(() => {
try {
localStorage.setItem(LANG_KEY, lang);
} catch {}
}, [lang]);

useEffect(() => {
try {
localStorage.setItem(CART_KEY, JSON.stringify(cart));
} catch {}
}, [cart]);

useEffect(() => {
try {
localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
} catch {}
}, [favorites]);

useEffect(() => {
try {
localStorage.setItem(CUSTOM_PRODUCTS_KEY, JSON.stringify(customProducts));
} catch {}
}, [customProducts]);

useEffect(() => {
try {
if (user) {
localStorage.setItem(USER_KEY, JSON.stringify(user));
} else {
localStorage.removeItem(USER_KEY);
}
} catch {}
}, [user]);

useEffect(() => {
if ((activePanel === 'admin' || activePanel === 'addProduct') && !isAdmin) {
setActivePanel('profile');
}
}, [activePanel, isAdmin]);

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
if ((panel === 'admin' || panel === 'addProduct') && !isAdmin) {
setActivePanel('profile');
return;
}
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

const handleAddProduct = (newProduct) => {
if (!isAdmin) return;
setCustomProducts((prev) => [newProduct, ...prev]);
};

const handleDeleteProduct = (productId) => {
if (!isAdmin) return;
setCustomProducts((prev) => prev.filter((item) => item.id !== productId));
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
const goProfile = () => {
setActivePanel('profile');
};
const goAdmin = () => {
if (!isAdmin) {
setActivePanel('profile');
return;
}
setActivePanel('admin');
};
const goAddProduct = () => {
if (!isAdmin) {
setActivePanel('profile');
return;
}
setActivePanel('addProduct');
};

const renderContent = () => {
if (activePanel === 'admin') {
return (
<AdminPage
lang={lang}
user={user}
customProducts={customProducts}
onDeleteProduct={handleDeleteProduct}
onGoToAddProduct={goAddProduct}
onGoToProfile={goProfile}
onBack={goProfile}
/>
);
}

if (activePanel === 'addProduct') {
  return (
    <AddProductPage
      lang={lang}
      user={user}
      onAddProduct={handleAddProduct}
      onGoToProfile={goProfile}
      onBack={goAdmin}
    />
  );
}

if (activePanel === 'profile') {
  return (
    <ProfilePage
      lang={lang}
      logoSrc={LogoSite}
      user={user}
      onUserChange={setUser}
      onBack={goHome}
      onGoToOrders={goOrders}
      onGoToNotifications={goNotifications}
      onGoToFavorites={goFavorites}
      onGoToAdmin={goAdmin}
      onGoToAddProduct={goAddProduct}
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
      onBack={goHome}
      onGoToCatalog={goCatalog}
      onGoToPromotions={goPromotions}
      onGoToShops={goShops}
      onGoToOrders={goOrders}
    />
  );
}if (activePanel === 'orders') {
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
      customProducts={customProducts}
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
      customProducts={customProducts}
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
isAdmin={isAdmin}
onGoToAdmin={goAdmin}
onGoToAddProduct={goAddProduct}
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