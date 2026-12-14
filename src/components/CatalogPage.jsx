import React, { useEffect, useState } from "react";
import "./CatalogPage.css";
import AirBrushImg from "../assets/AirBrush.webp";
import AoronImg from "../assets/AORON.webp";
import AnuaFoamImg from "../assets/anua-cleansing-foam.webp";
import CosmeticBagImg from "../assets/image.webp";
import ProductImg2 from "../assets/images (2).jpg";
import ProductImg3 from "../assets/images (3).jpg";

const textByLang = {
ru: {
back: "Назад",
label: "КАТЕГОРИЯ",
catalogTitle: "Каталог",
itemsWord: "товаров",
catFilter: "Категория",
brandFilter: "Бренд",
reset: "Сбросить",
searchPlaceholder: "Поиск товаров...",
sortPopular: "По популярности",
sortCheap: "Сначала дешевле",
sortExpensive: "Сначала дороже",
inStock: "В наличии",
outOfStock: "Нет в наличии",
toCart: "В корзину",
added: "В корзине",
empty: "Ничего не найдено",
currency: "сом",
badges: { ХИТ: "ХИТ", НОВИНКА: "НОВИНКА" },
categories: [
{ id: "cosmetics", name: "Косметика", desc: "Красота и уход" },
{ id: "home", name: "Для дома", desc: "Товары для дома" },
{ id: "soap", name: "Мыломойка", desc: "Средства для дома" },
],
},
kg: {
back: "Артка",
label: "КАТЕГОРИЯ",
catalogTitle: "Каталог",
itemsWord: "товар",
catFilter: "Категория",
brandFilter: "Бренд",
reset: "Тазалоо",
searchPlaceholder: "Товар издөө...",
sortPopular: "Популярдуулугу боюнча",
sortCheap: "Алгач арзаныраак",
sortExpensive: "Алгач кымбатыраак",
inStock: "Бар",
outOfStock: "Жок",
toCart: "Себетке",
added: "Себетте",
empty: "Эч нерсе табылган жок",
currency: "сом",
badges: { ХИТ: "ХИТ", НОВИНКА: "ЖАҢЫ" },
categories: [
{ id: "cosmetics", name: "Косметика", desc: "Сулуулук жана кам көрүү" },
{ id: "home", name: "Үй үчүн", desc: "Үй буюмдары" },
{ id: "soap", name: "Самын-жуугуч", desc: "Үй каражаттары" },
],
},
en: {
back: "Back",
label: "CATEGORY",
catalogTitle: "Catalog",
itemsWord: "items",
catFilter: "Category",
brandFilter: "Brand",
reset: "Reset",
searchPlaceholder: "Search products...",
sortPopular: "By popularity",
sortCheap: "Price: low to high",
sortExpensive: "Price: high to low",
inStock: "In stock",
outOfStock: "Out of stock",
toCart: "Add to cart",
added: "In cart",
empty: "Nothing found",
currency: "KGS",
badges: { ХИТ: "HIT", НОВИНКА: "NEW" },
categories: [
{ id: "cosmetics", name: "Cosmetics", desc: "Beauty and care" },
{ id: "home", name: "For home", desc: "Home goods" },
{ id: "soap", name: "Household", desc: "Cleaning supplies" },
],
},
};

const BRANDS = ["ANUA", "AIR BRUSH", "ALOBON", "ARIUL", "BELITA"];

const PRODUCTS = [
{
id: 1,
category: "cosmetics",
brand: "AIR BRUSH",
title: {
ru: "Флакон фиксирующего спрея Air Brush",
kg: "Air Brush бекитүүчү спрей бөтөлкөсү",
en: "Air Brush Setting Spray Bottle",
},
price: 650,
badge: "ХИТ",
inStock: true,
image: AirBrushImg,
},
{
id: 2,
category: "cosmetics",
brand: "ALOBON",
title: {
ru: "Открытая тушь для ресниц ALOBON",
kg: "ALOBON ачык кирпик тушу",
en: "ALOBON Open Mascara",
},
price: 380,
badge: "ХИТ",
inStock: true,
image: AoronImg,
},
{
id: 3,
category: "cosmetics",
brand: "ANUA",
title: {
ru: "Anua Heartleaf Quercetinol Pore Deep Cleansing Foam",
kg: "Anua Heartleaf терең тазалоочу көбүгү",
en: "Anua Heartleaf Quercetinol Pore Deep Cleansing Foam",
},
price: 890,
badge: "ХИТ",
inStock: true,
image: AnuaFoamImg,
},
{
id: 4,
category: "home",
brand: "BELITA",
title: {
ru: "Стёганая косметичка с розами и сердечком",
kg: "Роза жана жүрөкчөсү бар косметичка",
en: "Quilted Cosmetic Bag with Roses and Heart",
},
price: 450,
badge: "НОВИНКА",
inStock: true,
image: CosmeticBagImg,
},
{
id: 5,
category: "soap",
brand: "ARIUL",
title: {
ru: "Очищающая пенка Ariul Daily Care",
kg: "Ariul Daily Care тазалоочу көбүгү",
en: "Ariul Daily Care Cleansing Foam",
},
price: 420,
badge: null,
inStock: true,
image: ProductImg2,
},
{
id: 6,
category: "cosmetics",
brand: "ANUA",
title: {
ru: "Тонер успокаивающий Anua Heartleaf 77%",
kg: "Anua Heartleaf 77% тынчтандыруучу тонер",
en: "Anua Heartleaf 77% Soothing Toner",
},
price: 1350,
badge: "НОВИНКА",
inStock: false,
image: ProductImg3,
},
];

function getFavId(entry) {return typeof entry === "object" && entry !== null
? entry.id ?? entry.productId
: entry;
}

function CatalogPage({
lang = "ru",
onBack,
searchQuery = "",
cart: controlledCart,
onCartChange,
favorites: controlledFavorites,
onToggleFavorite,
}) {
const [cat, setCat] = useState(null);
const [brands, setBrands] = useState([]);
const [search, setSearch] = useState(searchQuery);
const [sort, setSort] = useState("popular");
const [localFavs, setLocalFavs] = useState([]);
const [localCart, setLocalCart] = useState([]);

const cart = Array.isArray(controlledCart) ? controlledCart : localCart;
const favs = Array.isArray(controlledFavorites)
? controlledFavorites
: localFavs;

useEffect(() => {
setSearch(searchQuery);
}, [searchQuery]);

const t = textByLang[lang] || textByLang.ru;

const toggle = (list, setList, val) => {
setList(list.includes(val) ? list.filter((x) => x !== val) : [...list, val]);
};

const handleToggleFav = (item) => {
const payload = {
id: item.id,
name: item.title,
price: item.price,
brand: item.brand,
};

if (onToggleFavorite) {
  onToggleFavorite(payload);
  return;
}

setLocalFavs((prev) => {
  const exists = prev.some((entry) => getFavId(entry) === item.id);
  if (exists) {
    return prev.filter((entry) => getFavId(entry) !== item.id);
  }
  return [...prev, payload];
});
};

const handleToggleCart = (productId) => {
const nextCart = cart.includes(productId)
? cart.filter((x) => x !== productId)
: [...cart, productId];

if (!Array.isArray(controlledCart)) {
  setLocalCart(nextCart);
}
if (onCartChange) {
  onCartChange(nextCart);
}
};

const handleResetAll = () => {
setCat(null);
setBrands([]);
setSearch("");
setSort("popular");
};

const handleBack = () => {
if (onBack) {
onBack();
} else {
window.history.back();
}
};

const items = PRODUCTS.filter((p) => {
const q = search.trim().toLowerCase();
const okCat = !cat || p.category === cat;
const okBrand = !brands.length || brands.includes(p.brand);
const titleText = (p.title[lang] || p.title.ru || "").toLowerCase();
const okSearch =
!q || titleText.includes(q) ||  p.brand.toLowerCase().includes(q);
return okCat && okBrand && okSearch;
}).sort((a, b) => {
if (sort === "cheap") return a.price - b.price;
if (sort === "expensive") return b.price - a.price;
return 0;
});

return (
<div className="catalog-page">
<div className="catalog-wrap">
<button type="button" className="back-btn" onClick={handleBack}>
← {t.back}
</button>

    <div className="top-cats-grid">
      {t.categories.map((c) => (
        <button
          key={c.id}
          type="button"
          className={`top-cat-card ${cat === c.id ? "active" : ""}`}
          onClick={() => setCat(cat === c.id ? null : c.id)}
        >
          <div className="top-cat-label">{t.label}</div>
          <div className="top-cat-title">{c.name}</div>
          <div className="top-cat-desc">{c.desc}</div>
        </button>
      ))}
    </div>

    <div className="catalog-main">
      <aside className="catalog-sidebar">
        <div className="sidebar-head">
          <h2>{t.catalogTitle}</h2>
          <span>
            {items.length} {t.itemsWord}
          </span>
        </div>

        <div className="filter-group">
          <div className="filter-title">{t.catFilter}</div>
          {t.categories.map((c) => (
            <label key={c.id} className="check-row">
              <input
                type="checkbox"
                checked={cat === c.id}
                onChange={() => setCat(cat === c.id ? null : c.id)}
              />
              <span>{c.name}</span>
            </label>
          ))}
        </div>

        <div className="filter-group">
          <div className="filter-title">{t.brandFilter}</div>
          {BRANDS.map((b) => (
            <label key={b} className="check-row">
              <input
                type="checkbox"
                checked={brands.includes(b)}
                onChange={() => toggle(brands, setBrands, b)}
              />
              <span>{b}</span>
            </label>
          ))}
        </div>

        {(cat ||  brands.length > 0 || search) && (<button
            type="button"
            className="reset-btn"
            onClick={handleResetAll}
          >
            {t.reset}
          </button>
        )}
      </aside>

      <section className="catalog-content">
        <div className="catalog-toolbar">
          <input
            className="catalog-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
          />
          <select
            className="catalog-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="popular">{t.sortPopular}</option>
            <option value="cheap">{t.sortCheap}</option>
            <option value="expensive">{t.sortExpensive}</option>
          </select>
        </div>

        {!items.length ? (
          <div className="catalog-empty">{t.empty}</div>
        ) : (
          <div className="products-grid">
            {items.map((item) => {
              const isFav = favs.some((entry) => getFavId(entry) === item.id);
              const inCart = cart.includes(item.id);
              const title = item.title[lang] || item.title.ru;
              return (
                <article key={item.id} className="product-card">
                  <div className="product-img-box">
                    {item.badge && (
                      <span
                        className={`product-badge ${
                          item.badge === "НОВИНКА" ? "is-new" : ""
                        }`}
                      >
                        {t.badges[item.badge] || item.badge}
                      </span>
                    )}
                    <button
                      type="button"
                      className={`fav-btn ${isFav ? "active" : ""}`}
                      onClick={() => handleToggleFav(item)}
                    >
                      {isFav ? "♥" : "♡"}
                    </button>
                    <img src={item.image} alt={title} />
                  </div>

                  <div className="product-body">
                    <div className="product-brand">{item.brand}</div>
                    <h3 className="product-title">{title}</h3>
                    <div className="product-price">
                      {item.price} {t.currency}
                    </div>
                    <div
                      className={`product-stock ${
                        item.inStock ? "in" : "out"
                      }`}
                    >
                      {item.inStock ? t.inStock : t.outOfStock}
                    </div>
                    <button
                      type="button"
                      className={`add-cart-btn ${inCart ? "added" : ""}`}
                      disabled={!item.inStock}
                      onClick={() => handleToggleCart(item.id)}
                    >
                      {inCart ? t.added : t.toCart}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  </div>
</div>
);
}

export default CatalogPage;