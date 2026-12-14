import React, { useMemo, useState } from "react";
import "./CatalogPage.css";
import "./PromotionsPage.css";
import ProductImg2 from "../assets/images (2).jpg";

const DEFAULT_PROMO = {
id: 5,
category: "soap",
brand: "ARIUL",
discountPercent: 26,
oldPrice: 570,
price: 420,
inStock: true,
image: ProductImg2,
title: {
ru: "Очищающая пенка Ariul Daily Care",
kg: "Ariul Daily Care тазалоочу көбүгү",
en: "Ariul Daily Care Cleansing Foam",
},
};

const textByLang = {
ru: {
back: "Назад",
badge: "СПЕЦИАЛЬНОЕ ПРЕДЛОЖЕНИЕ",
title: "Акции и скидки",
subtitle: "Специальные предложения и выгодные цены",
viewAll: "Смотреть все →",
discountTag: "СКИДКА",
inStock: "В наличии",
outOfStock: "Нет в наличии",
toCart: "В корзину",
added: "В корзине",
reserveBtn: "Забронировать",
reserved: "Забронировано",
currency: "сом",
empty: "В выбранной категории нет акционных товаров",
filters: [
{ id: "all", label: "Все" },
{ id: "home", label: "Для дома" },
{ id: "cosmetics", label: "Косметика" },
{ id: "soap", label: "Мыломойка" },
],
},
kg: {
back: "Артка",
badge: "АТАЙЫН СУНУШ",
title: "Акциялар жана арзандатуулар",
subtitle: "Атайын сунуштар жана пайдалуу баалар",
viewAll: "Баарын көрүү →",
discountTag: "АРЗАНДАТУУ",
inStock: "Бар",
outOfStock: "Жок",
toCart: "Себетке",
added: "Себетте",
reserveBtn: "Брондоо",
reserved: "Брондолду",
currency: "сом",
empty: "Тандалган категорияда акциялык товарлар жок",
filters: [
{ id: "all", label: "Баары" },
{ id: "home", label: "Үй үчүн" },
{ id: "cosmetics", label: "Косметика" },
{ id: "soap", label: "Самын-жуугуч" },
],
},
en: {
back: "Back",
badge: "SPECIAL OFFER",
title: "Promotions & Discounts",
subtitle: "Special deals and great prices",
viewAll: "View all →",
discountTag: "SALE",
inStock: "In stock",
outOfStock: "Out of stock",
toCart: "Add to cart",
added: "In cart",
reserveBtn: "Reserve",
reserved: "Reserved",
currency: "KGS",
empty: "No promotional items in this category",
filters: [
{ id: "all", label: "All" },
{ id: "home", label: "For home" },
{ id: "cosmetics", label: "Cosmetics" },
{ id: "soap", label: "Household" },
],
},
};

function PromotionsPage({
lang = "ru",
onBack,
onGoToCatalog,
cart = [],
onCartChange,
}) {
const [selectedFilter, setSelectedFilter] = useState("all");
const [reservedIds, setReservedIds] = useState([]);

const t = textByLang[lang] || textByLang.ru;

const promoItem = useMemo(() => {
if (Array.isArray(cart) && cart.length > 0 && typeof cart[0] === "object") {
return { ...DEFAULT_PROMO, ...cart[0] };
}
return DEFAULT_PROMO;
}, [cart]);

const items = useMemo(() => {
if (selectedFilter === "all") return [promoItem];
return promoItem.category === selectedFilter ? [promoItem] : [];
}, [selectedFilter, promoItem]);

const isInCart = (id) =>
Array.isArray(cart) &&
cart.some((x) => (typeof x === "object" ? x?.id === id : x === id));

const toggleCart = (product) => {
if (!onCartChange) return;
if (isInCart(product.id)) {
onCartChange(
cart.filter((x) => (typeof x === "object" ? x?.id !== product.id : x !== product.id))
);
} else {
onCartChange([...cart, product.id]);
}
};

const toggleReserve = (id) => {
setReservedIds((prev) =>
prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
);
};

return (
<div className="catalog-page promo-page">
<div className="catalog-wrap">
<button
type="button"
className="back-btn"
onClick={() => (onBack ? onBack() : window.history.back())}
>
← {t.back}
</button>

    <div className="promo-top-row">
      <div>
        <div className="promo-pill">✦ {t.badge}</div>
        <h1 className="promo-title">{t.title}</h1>
        <p className="promo-subtitle">{t.subtitle}</p>
      </div>

      <button
        type="button"
        className="promo-view-all"
        onClick={() => onGoToCatalog && onGoToCatalog()}
      >
        {t.viewAll}
      </button>
    </div>

   <div className="promo-filters">
  {t.filters.map((f) => (
    <button
      key={f.id}
      type="button"
      className={`promo-filter-btn ${selectedFilter === f.id ? "active" : ""}`}
      onClick={() => setSelectedFilter(f.id)}
    >
      {f.label}
    </button>
  ))}
</div>

    {items.length === 0 ? (
      <div className="catalog-empty">{t.empty}</div>
    ) : (
      <div className="promo-grid">
        {items.map((item) => {
          const title =
            typeof item.title === "object"
              ? item.title[lang] || item.title.ru
              : item.title;
          const inCart = isInCart(item.id);
          const isReserved = reservedIds.includes(item.id);

          return (
            <article key={item.id} className="promo-card">
              <div className="promo-img-panel">
                <span className="promo-discount-chip">
                  -{item.discountPercent || 26}%
                </span>
                <img src={item.image} alt={title} className="promo-card-img" />
              </div>

              <div className="promo-card-body">
                <div className="promo-tag-line">
                  <span>✦ {t.discountTag}</span>
                  <span className="promo-brand">{item.brand}</span>
                </div>

                <h2 className="promo-product-title">{title}</h2>

                <div className="promo-price-row">
                  <span className="promo-price-now">
                    {item.price} {t.currency}
                  </span>
                  {item.oldPrice && (
                    <span className="promo-price-old">
                      {item.oldPrice} {t.currency}
                    </span>
                  )}
                </div>

                <div className={`product-stock ${item.inStock ? "in" : "out"}`}>
                  {item.inStock ? t.inStock : t.outOfStock}
                </div>

                <div className="promo-actions">
                  <button
                    type="button"
                    className={`add-cart-btn ${inCart ? "added" : ""}`}
                    disabled={!item.inStock}
                    onClick={() => toggleCart(item)}
                  >
                    {inCart ? t.added : t.toCart}
                  </button>

                  <button
                    type="button"
                    className={`promo-reserve-btn ${isReserved ? "is-reserved" : ""}`}
                    disabled={!item.inStock}
                    onClick={() => toggleReserve(item.id)}
                  >
                    {isReserved ? t.reserved : t.reserveBtn}
                  </button>
                </div>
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

export default PromotionsPage;