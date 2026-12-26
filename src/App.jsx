import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import CatalogPage from './components/CatalogPage';
import BrandsPage from './components/BrandsPage';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'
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
import { fetchProfile } from './lib/auth';
import { supabase } from './lib/supabase';
import {
fetchProducts,
createProduct,
updateProduct,
deleteProduct,
} from './lib/db';
import './styles/responsive.css';
import './components/ui/ui.css';

const FAVORITES_KEY = 'opt01_favorites_v1';
const CUSTOM_PRODUCTS_KEY = 'opt01_custom_products_v1';
const LANG_KEY = 'opt01_lang_v1';
const CART_KEY = 'opt01_cart_v1';
const USER_KEY = 'opt01_user_v1';
const NAV_STATE_KEY = 'opt01_nav_state_v1';
const THEME_KEY = 'opt01_theme_v1';

const VALID_PANELS = [
'notifications',
'orders',
'profile',
'search',
'cart',
'admin',
'addProduct',
];

const SECTION_NAMES = {
ru: ['Главная', 'Каталог', 'Бренды', 'Акции', 'Магазины', 'Доставка', 'О нас'],
kg: ['Башкы бет', 'Каталог', 'Бренддер', 'Акциялар', 'Дүкөндөр', 'Жеткирүү', 'Биз жөнүндө'],
en: ['Home', 'Catalog', 'Brands', 'Promotions', 'Shops', 'Delivery', 'About'],
};

const PANEL_NAMES = {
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

function writeJsonStorage(key, value) {
try {
localStorage.setItem(key, JSON.stringify(value));
} catch {}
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
return typeof entry === 'object' && entry !== null
? entry.id ?? entry.productId
: entry;
}
function checkIsAdmin(user) {
if (!user) return false;
if (user.role === 'admin') return true;
const email = String(user.email || '').trim().toLowerCase();
return email === 'alisha@gmail.com' || email === 'admin@opt01.kg';
}

function mapDbRowToAppProduct(row) {
const titleText = row.title_ru || row.title_en || row.title_kg || '';
const stock = row.in_stock === false ? 0 : Number(row.stock ?? 1) || 1;
return {
id: row.id,
name: titleText,
title: {
ru: row.title_ru || titleText,
kg: row.title_kg || titleText,
en: row.title_en || titleText,
},
title_ru: row.title_ru || titleText,
title_kg: row.title_kg || titleText,
title_en: row.title_en || titleText,
category: row.category || 'cosmetics',
brand: row.brand || '',
price: Number(row.price) || 0,
old_price: row.old_price ?? null,
discount_percent: Number(row.discount_percent) || 0,
is_promo: Boolean(row.is_promo),
stock,
in_stock: row.in_stock !== false,
image: row.image_url || '',
image_url: row.image_url || '',
description: row.description || '',
};
}

function buildProductPayload(product) {
const titleRu = product.title_ru || product.title?.ru || product.name || '';
const titleKg = product.title_kg || product.title?.kg ||  titleRu;
const titleEn = product.title_en || product.title?.en || titleRu;
const numericPrice = Number(product.price) || 0;
const numericStock = Math.max(
0,
Number(product.stock ?? (product.in_stock === false ? 0 : 1)) || 0
);

return {
category: product.category || 'cosmetics',
brand: product.brand || 'Opt01',
title_ru: titleRu,
title_kg: titleKg,
title_en: titleEn,
price: numericPrice,
in_stock: product.in_stock !== false && numericStock > 0,
image_url: product.image_url || product.image || null,
description: product.description || '',
};
}
const PANEL_TO_PATH = {
  home: '/',
  catalog: '/catalog',
  promotions: '/promotions',
  profile: '/profile',
  cart: '/cart',
  orders: '/orders',
  admin: '/admin',
  addProduct: '/add-product',
};
function App() {
const navigate = useNavigate();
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
const location = useLocation();
const [customProducts, setCustomProducts] = useState(() => {
const saved = readJsonStorage(CUSTOM_PRODUCTS_KEY, []);
return Array.isArray(saved) ? saved : [];
});
const [reviews, setReviews] = useState([]);
const [user, setUser] = useState(() => readJsonStorage(USER_KEY, null));
const [theme, setTheme] = useState(() => {
try {
const saved = localStorage.getItem(THEME_KEY);
return saved === 'dark' ? 'dark' : 'light';
} catch {
return 'light';
}
});

useEffect(() => {
document.documentElement.setAttribute('data-theme', theme);
document.body.setAttribute('data-theme', theme);
document.body.classList.toggle('dark-theme', theme === 'dark');
try {
localStorage.setItem(THEME_KEY, theme);
} catch {}
}, [theme]);
useEffect(() => {
    const path = location.pathname;
    if (path.startsWith('/admin')) setActivePanel('admin');
    else if (path.startsWith('/catalog')) setActivePanel('catalog');
    else if (path.startsWith('/promotions')) setActivePanel('promotions');
    else if (path.startsWith('/profile')) setActivePanel('profile');
    else if (path.startsWith('/cart')) setActivePanel('cart');
    else if (path.startsWith('/orders')) setActivePanel('orders');
    else if (path.startsWith('/add-product')) setActivePanel('addProduct');
    else setActivePanel('home');
  }, [location.pathname]);

const isAdmin = checkIsAdmin(user);

useEffect(() => {
if (!supabase) return;
let active = true;

async function loadSessionUser(session) {
  if (!active || !session?.user) return;

  const profile = await fetchProfile(session.user.id);
  if (!active) return;

  const fullName = profile?.full_name ||  session.user.user_metadata?.full_name || '';

  setUser({
    id: session.user.id,
    email: profile?.email || session.user.email ||  '',
    full_name: fullName,
    name: fullName,
    phone: profile?.phone || session.user.user_metadata?.phone || '',
    role: profile?.role || 'user',
  });
}

supabase.auth.getSession().then(({ data }) => {
  loadSessionUser(data?.session);
});

const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
  if (session?.user) {
    loadSessionUser(session);
  } else {
    setUser(null);
  }
});

return () => {
  active = false;
  listener?.subscription?.unsubscribe();
};
}, []);

useEffect(() => {
let active = true;

async function syncProductsFromDb() {
  try {
    const rows = await fetchProducts();
    if (!active || !Array.isArray(rows)) return;
    setCustomProducts(rows.map(mapDbRowToAppProduct));
  } catch (err) {
    console.error('Failed to sync products from Supabase:', err);
  }
}

async function syncReviewsFromDb() {
  if (!supabase) return;
  try {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false });
    if (!active || error || !Array.isArray(data)) return;
    setReviews(data);
  } catch (err) {
    console.error('Failed to sync reviews from Supabase:', err);
  }
}

syncProductsFromDb();
syncReviewsFromDb();

if (!supabase) {
  return () => {
    active = false;
  };
}

const channel = supabase
  .channel('shop-live-sync')
  .on(
    'postgres_changes',
    { event: '*', schema: 'public', table: 'products' },
    (payload) => {
      if (!active) return;
      if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {const mapped = mapDbRowToAppProduct(payload.new);
        setCustomProducts((prev) => {
          const exists = prev.some((item) => String(item.id) === String(mapped.id));
          if (exists) {
            return prev.map((item) =>
              String(item.id) === String(mapped.id) ? mapped : item
            );
          }
          return [mapped, ...prev];
        });
      } else if (payload.eventType === 'DELETE') {
        const deletedId = payload.old?.id;
        if (!deletedId) return;
        setCustomProducts((prev) =>
          prev.filter((item) => String(item.id) !== String(deletedId))
        );
      } else {
        syncProductsFromDb();
      }
    }
  )
  .on(
    'postgres_changes',
    { event: '*', schema: 'public', table: 'reviews' },
    (payload) => {
      if (!active) return;
      if (payload.eventType === 'INSERT') {
        const nextId = payload.new?.id;
        if (!nextId) return;
        setReviews((prev) => {
          const exists = prev.some((r) => String(r.id) === String(nextId));
          return exists ? prev : [payload.new, ...prev];
        });
      } else if (payload.eventType === 'UPDATE') {
        const nextId = payload.new?.id;
        if (!nextId) return;
        setReviews((prev) =>
          prev.map((r) => (String(r.id) === String(nextId) ? payload.new : r))
        );
      } else if (payload.eventType === 'DELETE') {
        const deletedId = payload.old?.id;
        if (!deletedId) return;
        setReviews((prev) => prev.filter((r) => String(r.id) !== String(deletedId)));
      } else {
        syncReviewsFromDb();
      }
    }
  )
  .subscribe((status) => {
    if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
      console.warn('Realtime subscription warning:', status);
    }
  });

return () => {
  active = false;
  supabase.removeChannel(channel);
};
}, []);

useEffect(() => {
writeJsonStorage(NAV_STATE_KEY, { navIndex: activeNavIndex, panel: activePanel });
}, [activeNavIndex, activePanel]);

useEffect(() => {
try {
localStorage.setItem(LANG_KEY, lang);
} catch {}
}, [lang]);

useEffect(() => {
writeJsonStorage(CART_KEY, cart);
}, [cart]);

useEffect(() => {
writeJsonStorage(FAVORITES_KEY, favorites);
}, [favorites]);

useEffect(() => {
writeJsonStorage(CUSTOM_PRODUCTS_KEY, customProducts);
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

const navLabels = SECTION_NAMES[lang] || SECTION_NAMES.ru;
const panels = PANEL_NAMES[lang] || PANEL_NAMES.ru;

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

const handleToggleTheme = () => {
setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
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

const handleAddProduct = async (newProduct) => {
if (!isAdmin) return;
const created = await createProduct(buildProductPayload(newProduct));
if (!created) return;
const mapped = mapDbRowToAppProduct(created);
setCustomProducts((prev) => {
const exists = prev.some((item) => String(item.id) === String(mapped.id));
return exists ? prev : [mapped, ...prev];
});
};

const handleUpdateProduct = async (productId, updates) => {
if (!isAdmin) return;const updated = await updateProduct(productId, buildProductPayload(updates));
if (!updated) return;
const mapped = mapDbRowToAppProduct(updated);
setCustomProducts((prev) =>
prev.map((item) => (String(item.id) === String(productId) ? mapped : item))
);
};

const handleDeleteProduct = async (productId) => {
if (!isAdmin) return;
const deleted = await deleteProduct(productId);
if (deleted === false) return;
setCustomProducts((prev) =>
prev.filter((item) => String(item.id) !== String(productId))
);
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
const goProfile = () => setActivePanel('profile');
const goAdmin = () => setActivePanel(isAdmin ? 'admin' : 'profile');
const goAddProduct = () => setActivePanel(isAdmin ? 'addProduct' : 'profile');

const renderFallback = (title) => (
<section style={{ padding: 24, maxWidth: 1240, margin: '0 auto' }}>
<h2>{title}</h2>
<button type="button" onClick={goHome}>
{navLabels[0]}
</button>
</section>
);

const renderContent = () => {
switch (activePanel) {
case 'admin':
return (
<AdminPage
lang={lang}
user={user}
customProducts={customProducts}
reviews={reviews}
onUpdateProduct={handleUpdateProduct}
onDeleteProduct={handleDeleteProduct}
onGoToAddProduct={goAddProduct}
onGoToProfile={goProfile}
onBack={goProfile}
/>
);
case 'addProduct':
return (
<AddProductPage
lang={lang}
user={user}
onAddProduct={handleAddProduct}
onGoToProfile={goProfile}
onBack={goAdmin}
/>
);
case 'profile':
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
case 'cart':
return (
<CartPage
lang={lang}
cart={cart}
products={customProducts}
onCartChange={setCart}
favorites={favorites}
onFavoritesChange={setFavorites}
onBack={goHome}
onGoToCatalog={goCatalog}
onGoToOrders={goOrders}
/>
);
case 'notifications':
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
case 'orders':
return (
<OrdersPage
lang={lang}
onBack={goHome}
onGoToCatalog={goCatalog}
onGoToDelivery={goDelivery}
/>
);
default:
if (activePanel) return renderFallback(panels[activePanel]);
break;
}

switch (activeNavIndex) {
  case 0:
    return (
      <HomePage
        lang={lang}
        customProducts={customProducts}
        reviews={reviews}
        onGoToCatalog={goCatalog}
        onGoToPromotions={goPromotions}
      />
    );
  case 1:
    return (
      <CatalogPage
        lang={lang}
        searchQuery={searchQuery}
        customProducts={customProducts}
        reviews={reviews}
        cart={cart}
        onCartChange={setCart}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
        onBack={goHome}
      />
    );
  case 2:
    return <BrandsPage lang={lang} onBack={goHome} onGoToCatalog={goCatalog} />;
  case 3:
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
  case 4:
    return <ShopPage lang={lang} onBack={goHome} onGoToCatalog={goCatalog} />;
  case 5:
    return <DeliveryPage lang={lang} onBack={goHome} onGoToShops={goShops} />;
  case 6:
    return (
      <AboutPage
        lang={lang}
        onBack={goHome}
        onGoToCatalog={goCatalog}
        onGoToShops={goShops}
      />
    );
  default:return renderFallback(navLabels[activeNavIndex]);
}
};

const cartCount = cart.reduce(
(sum, item) =>
sum + (typeof item === 'object' && item !== null ? Number(item.qty || 1) : 1),
0
);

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
cartCount={cartCount}
onCartClick={() => handleIconClick('cart')}
theme={theme}
onToggleTheme={handleToggleTheme}
/>
<Routes>
    <Route path="/" element={renderContent()} />
    <Route path="/catalog" element={renderContent()} />
    <Route path="/promotions" element={renderContent()} />
    <Route path="/profile" element={renderContent()} />
    <Route path="/cart" element={renderContent()} />
    <Route path="/orders" element={renderContent()} />
    <Route path="/admin" element={renderContent()} />
    <Route path="/add-product" element={renderContent()} />
    <Route path="/about" element={renderContent()} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>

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