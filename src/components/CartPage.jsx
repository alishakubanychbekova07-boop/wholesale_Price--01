import React, { useEffect, useState } from "react";
import "./CatalogPage.css";
import "./CartPage.css";

const FAVORITES_KEY = "opt01_favorites_v1";
const ORDERS_KEY = "opt01_orders_v1";

const TEXT = {
ru: {
back: "Назад",
cart: "Корзина",
favorites: "Избранное",
emptyCartTitle: "Корзина пуста",
emptyCartDesc: "Добавьте товары в корзину, чтобы оформить заказ",
continueShopping: "Продолжить покупки",
emptyFavTitle: "В избранном пока пусто",
emptyFavDesc: "Сохраняйте понравившиеся товары, чтобы вернуться к ним позже",
goCatalog: "Перейти в каталог",
currency: "сом",
pcs: "шт.",
moveToCart: "В корзину",
remove: "Убрать",
clear: "Очистить",
pickup: "Самовывоз",
delivery: "Доставка",
storeLabel: "Магазин в Бишкеке",
stores: ["ул. Гражданская", "ул. Киевская", "ул. Ахунбаева", "ул. Дуйшеева"],
addressLabel: "Адрес доставки",
addressPh: "Бишкек, ул. Киевская, 120",
phoneLabel: "Телефон",
phonePh: "+996 () --",
total: "Итого:",
checkout: "Оформить заказ",
successTitle: "Заказ оформлен",
successDesc: "Детали появились во вкладке «Заказы».",
goOrders: "В заказы",
defaultBrand: "Opt01",
defaultItem: "Товар",
},
kg: {
back: "Артка",
cart: "Себет",
favorites: "Тандалгандар",
emptyCartTitle: "Себет бош",
emptyCartDesc: "Буйрутма берүү үчүн себетке товарларды кошуңуз",
continueShopping: "Сооданы улантуу",
emptyFavTitle: "Тандалгандар азырынча бош",
emptyFavDesc: "Кийинчерээк оңой табуу үчүн жаккан товарларды сактап коюңуз",
goCatalog: "Каталогго өтүү",
currency: "сом",
pcs: "дана",
moveToCart: "Себетке",
remove: "Өчүрүү",
clear: "Тазалоо",
pickup: "Алып кетүү",
delivery: "Жеткирүү",
storeLabel: "Бишкектеги дүкөн",
stores: ["Гражданская көч.", "Киевская көч.", "Ахунбаев көч.", "Дүйшеев көч."],
addressLabel: "Жеткирүү дареги",
addressPh: "Бишкек, Киев көч., 120",
phoneLabel: "Телефон",
phonePh: "+996 () --",
total: "Жалпы:",
checkout: "Буйрутма берүү",
successTitle: "Буйрутма кабыл алынды",
successDesc: "Маалымат «Буйрутмалар» бөлүмүнө кошулду.",
goOrders: "Буйрутмаларга",
defaultBrand: "Opt01",
defaultItem: "Товар",
},
en: {
back: "Back",
cart: "Cart",
favorites: "Favorites",
emptyCartTitle: "Your cart is empty",
emptyCartDesc: "Add items to your cart to place an order",
continueShopping: "Continue shopping",
emptyFavTitle: "No favorites yet",
emptyFavDesc: "Save products you love to find them easily later",
goCatalog: "Go to catalog",
currency: "KGS",
pcs: "pcs",
moveToCart: "To cart",
remove: "Remove",
clear: "Clear",
pickup: "Pickup",
delivery: "Delivery",
storeLabel: "Bishkek store",
stores: ["Grazhdanskaya St.", "Kievskaya St.", "Akhunbaeva St.", "Duisheyeva St."],
addressLabel: "Delivery address",
addressPh: "Bishkek, Kievskaya St. 120",
phoneLabel: "Phone",
phonePh: "+996 (_) --",
total: "Total:",
checkout: "Place order",
successTitle: "Order placed",
successDesc: "Details are now in the Orders tab.",
goOrders: "View orders",
defaultBrand: "Opt01",
defaultItem: "Product",
},
};

const readStorage = (key, fallback) => {
try {
const data = JSON.parse(localStorage.getItem(key));
return Array.isArray(data) ? data : fallback;
} catch {
return fallback;
}
};

function resolvePrice(entry, product) {
const isObj = typeof entry === "object" && entry !== null;
const rawPrice = product?.price ?? (isObj ? entry.price : undefined);
const num = Number(rawPrice);
return Number.isFinite(num) && num > 0 ? num : 0;
}

function resolveName(entry, product, id) {
if (product?.name && typeof product.name === "object") {
return product.name;
}
const isObj = typeof entry === "object" && entry !== null;
if (isObj && entry.name && typeof entry.name === "object") {
return entry.name;
}

const ru = product?.title_ru || product?.title  (isObj && entry.title) || "Товар #" + id
const kg = product?.title_kg || ru;
const en = product?.title_en || ru;

return { ru, kg, en };
}

function normalizeItem(entry, products = [], lang = "ru") {
const t = TEXT[lang] || TEXT.ru;
const isObj = typeof entry === "object" && entry !== null;
const id = isObj ? entry.id ?? entry.productId : entry;
const product = products.find((p) => String(p.id) === String(id));

return {
id,qty: Math.max(1, Number(isObj ? entry.qty ?? entry.quantity ?? 1 : 1)),
price: resolvePrice(entry, product),
brand: product?.brand  (isObj && entry.brand) ||  t.defaultBrand,
name: resolveName(entry, product, id),
};
}

function groupCart(cart, products = [], lang = "ru") {
const map = new Map();
(Array.isArray(cart) ? cart : []).forEach((entry) => {
const item = normalizeItem(entry, products, lang);
if (item.id == null) return;
const prev = map.get(item.id);
map.set(item.id, prev ? { ...prev, qty: prev.qty + item.qty } : item);
});
return Array.from(map.values());
}

function CartPage({
lang = "ru",
cart = [],
products = [],
onCartChange,
onBack,
onGoToCatalog,
onGoToOrders,
}) {
const t = TEXT[lang] || TEXT.ru;
const [tab, setTab] = useState("cart");
const [mode, setMode] = useState("pickup");
const [storeIdx, setStoreIdx] = useState(0);
const [address, setAddress] = useState("");
const [phone, setPhone] = useState("");
const [placedId, setPlacedId] = useState(null);
const [favorites, setFavorites] = useState(() => readStorage(FAVORITES_KEY, []));

useEffect(() => {
try {
localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
} catch {}
}, [favorites]);

const items = groupCart(cart, products, lang);
const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

const updateCart = (nextItems) => {
if (!onCartChange) return;
const hasObjects = cart.some((x) => typeof x === "object" && x !== null);
if (hasObjects) {
onCartChange(nextItems);
return;
}
onCartChange(nextItems.flatMap((item) => Array(item.qty).fill(item.id)));
};

const changeQty = (id, delta) => {
updateCart(
items
.map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
.filter((item) => item.qty > 0)
);
};

const removeItem = (id) => updateCart(items.filter((item) => item.id !== id));

const moveFavToCart = (fav) => {
const norm = normalizeItem(fav, products, lang);
const exists = items.find((item) => item.id === norm.id);
if (exists) {
changeQty(norm.id, 1);
} else {
updateCart([...items, { ...norm, qty: 1 }]);
}
setTab("cart");
};

const removeFav = (fav) => {
const targetId = normalizeItem(fav, products, lang).id;
setFavorites((prev) =>
prev.filter((entry) => normalizeItem(entry, products, lang).id !== targetId)
);
};

const handleCheckout = (e) => {
e.preventDefault();
if (!items.length) return;

const id = "ORD-" + Math.floor(1100 + Math.random() * 8900);
const dateStr = new Date().toLocaleDateString("ru-RU");
const place =
  mode === "pickup"
    ? t.pickup + " • " + (t.stores[storeIdx] || t.stores[0])
    : t.delivery + " • " + (address.trim() || "Бишкек");

const order = {
  id,
  date: { ru: dateStr, kg: dateStr, en: new Date().toLocaleDateString("en-US") },
  storeOrAddress: { ru: place, kg: place, en: place },
  status: mode === "pickup" ? "ready" : "delivering",
  total,
  phone: phone.trim(),
  items,
};

try {
  const prev = readStorage(ORDERS_KEY, []);
  localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...prev]));
} catch {}

updateCart([]);
setPlacedId(id);
};

const renderEmpty = (icon, title, desc, btnText, onClick) => (
<div className="cart-empty-box">
<div className="cart-empty-icon-wrap">
<span className="cart-empty-bag-icon" aria-hidden="true">
{icon}
</span>
</div>
<h2 className="cart-empty-title">{title}</h2>
<p className="cart-empty-desc">{desc}</p>
{onClick && (
<button type="button" className="cart-primary-btn" onClick={onClick}>
{btnText}
</button>
)}
</div>
);

return (
<div className="catalog-page cart-page">
<div className="catalog-wrap">
<button
type="button"
className="back-btn"
onClick={() => (onBack ? onBack() : window.history.back())}
>
← {t.back}
</button>

    <div className="cart-tabs-bar">
      <button
        type="button"
        className={`cart-tab-btn ${tab === "cart" ? "is-active" : ""}`}
        onClick={() => setTab("cart")}
      >
        <span>🛒</span>
        <span>{t.cart}</span>
        {items.length > 0 && (
          <span className="cart-tab-count">
            {items.reduce((s, x) => s + x.qty, 0)}
          </span>
        )}
      </button><button
        type="button"
        className={`cart-tab-btn ${tab === "favorites" ? "is-active" : ""}`}
        onClick={() => setTab("favorites")}
      >
        <span>♡</span>
        <span>{t.favorites}</span>
        {favorites.length > 0 && (
          <span className="cart-tab-count">{favorites.length}</span>
        )}
      </button>
    </div>

    {tab === "cart" ? (
      placedId ? (
        <div className="cart-empty-box">
          <div className="cart-empty-icon-wrap">✓</div>
          <h2 className="cart-empty-title">
            {t.successTitle} #{placedId}
          </h2>
          <p className="cart-empty-desc">{t.successDesc}</p>
          <div className="cart-success-actions">
            {onGoToOrders && (
              <button
                type="button"
                className="cart-primary-btn"
                onClick={onGoToOrders}
              >
                {t.goOrders}
              </button>
            )}
            {onGoToCatalog && (
              <button
                type="button"
                className="cart-secondary-btn"
                onClick={() => {
                  setPlacedId(null);
                  onGoToCatalog();
                }}
              >
                {t.continueShopping}
              </button>
            )}
          </div>
        </div>
      ) : items.length === 0 ? (
        renderEmpty(
          "🛍️",
          t.emptyCartTitle,
          t.emptyCartDesc,
          t.continueShopping,
          onGoToCatalog
        )
      ) : (
        <div className="cart-layout">
          <div className="cart-items-col">
            <div className="cart-items-header">
              <h1 className="cart-heading">{t.cart}</h1>
              <button
                type="button"
                className="cart-clear-btn"
                onClick={() => updateCart([])}
              >
                {t.clear}
              </button>
            </div>

            <div className="cart-items-list">
              {items.map((item) => (
                <article key={item.id} className="cart-item-card">
                  <div className="cart-item-info">
                    <span className="cart-item-brand">{item.brand}</span>
                    <h3 className="cart-item-name">
                      {item.name[lang] || item.name.ru}
                    </h3>
                    <div className="cart-item-unit-price">
                      {item.price.toLocaleString("ru-RU")} {t.currency} / {t.pcs}
                    </div>
                  </div>

                  <div className="cart-item-controls">
                    <div className="cart-qty-box">
                      <button
                        type="button"
                        className="cart-qty-btn"
                        onClick={() => changeQty(item.id, -1)}
                      >
                        −
                      </button>
                      <span className="cart-qty-val">{item.qty}</span>
                      <button
                        type="button"
                        className="cart-qty-btn"
                        onClick={() => changeQty(item.id, 1)}
                      >
                        +
                      </button>
                    </div>

                    <div className="cart-item-sum">
                      {(item.price * item.qty).toLocaleString("ru-RU")} {t.currency}
                    </div>

                    <button
                      type="button"
                      className="cart-remove-btn"
                      onClick={() => removeItem(item.id)}
                    >
                      {t.remove}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <form className="cart-summary-card" onSubmit={handleCheckout}>
            <div className="cart-mode-toggle">
              <button
                type="button"
                className={`cart-mode-btn ${mode === "pickup" ? "is-active" : ""}`}onClick={() => setMode("pickup")}
              >
                {t.pickup}
              </button>
              <button
                type="button"
                className={`cart-mode-btn ${mode === "delivery" ? "is-active" : ""}`}
                onClick={() => setMode("delivery")}
              >
                {t.delivery}
              </button>
            </div>

            {mode === "pickup" ? (
              <div className="cart-field">
                <label className="cart-label">{t.storeLabel}</label>
                <select
                  className="cart-select"
                  value={storeIdx}
                  onChange={(e) => setStoreIdx(Number(e.target.value))}
                >
                  {t.stores.map((s, i) => (
                    <option key={s} value={i}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="cart-field">
                <label className="cart-label">{t.addressLabel}</label>
                <input
                  type="text"
                  className="cart-input"
                  placeholder={t.addressPh}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="cart-field">
              <label className="cart-label">{t.phoneLabel}</label>
              <input
                type="tel"
                className="cart-input"
                placeholder={t.phonePh}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="cart-totals">
              <div className="cart-total-row is-final">
                <span>{t.total}</span>
                <strong>
                  {total.toLocaleString("ru-RU")} {t.currency}
                </strong>
              </div>
            </div>

            <button type="submit" className="cart-submit-btn">
              {t.checkout}
            </button>
          </form>
        </div>
      )
    ) : favorites.length === 0 ? (
      renderEmpty("♡", t.emptyFavTitle, t.emptyFavDesc, t.goCatalog, onGoToCatalog)
    ) : (
      <div className="cart-items-list">
        {favorites.map((fav, idx) => {
          const norm = normalizeItem(fav, products, lang);
          return (
            <article key={norm.id ?? idx} className="cart-item-card">
              <div className="cart-item-info">
                <h3 className="cart-item-name">
                  {norm.name[lang] || norm.name.ru}
                </h3>
                <div className="cart-item-unit-price">
                  {norm.price.toLocaleString("ru-RU")} {t.currency}
                </div>
              </div>
              <div className="cart-item-controls">
                <button
                  type="button"
                  className="cart-primary-btn sm"
                  onClick={() => moveFavToCart(fav)}
                >
                  {t.moveToCart}
                </button>
                <button
                  type="button"
                  className="cart-remove-btn"
                  onClick={() => removeFav(fav)}
                >
                  {t.remove}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    )}
  </div>
</div>
);
}

export default CartPage;