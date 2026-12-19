import React, { useEffect, useMemo, useState } from "react";
import "./CatalogPage.css";
import "./PromotionsPage.css";
import { fetchProducts } from "../lib/db";
import ProductImg2 from "../assets/images (2).jpg";

const DEFAULT_PROMO = {
id: 5,
category: "soap",
brand: "ARIUL",
discountPercent: 26,
oldPrice: 570,
price: 420,
inStock: true,
isPromo: true,
image: ProductImg2,
title: {
ru: "Очищающая пенка Ariul Daily Care",
kg: "Ariul Daily Care тазалоочу көбүгү",
en: "Ariul Daily Care Cleansing Foam",
},
};

const TEXT_BY_LANG = {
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
fallbackNotice: "Показаны локальные акционные товары (в базе пока пусто или нет связи).",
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
fallbackNotice: "Жергиликтүү акциялык товарлар көрсөтүлдү (базада азырынча бош же байланыш жок).",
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
fallbackNotice: "Showing local promotional items (database is empty or unreachable).",
filters: [
{ id: "all", label: "All" },
{ id: "home", label: "For home" },
{ id: "cosmetics", label: "Cosmetics" },
{ id: "soap", label: "Household" },
],
},
};

function getEntryId(entry) {
return typeof entry === "object" && entry !== null
? entry.id != null
? entry.id
: entry.productId
: entry;
}

function normalizePromoProduct(raw) {
const titleObj =
raw && typeof raw.title === "object" && raw.title !== null
? raw.title
: {
ru: raw?.title_ru || raw?.title || DEFAULT_PROMO.title.ru,
kg: raw?.title_kg || raw?.title_ru || raw?.title || DEFAULT_PROMO.title.kg,
en: raw?.title_en ||  raw?.title_ru || raw?.title || DEFAULT_PROMO.title.en,
};

const rawPrice = raw?.price != null && raw?.price !== "" ? Number(raw.price) : DEFAULT_PROMO.price;
const price = Number.isFinite(rawPrice) ? rawPrice : DEFAULT_PROMO.price;

const oldPriceRaw = raw?.old_price ?? raw?.oldPrice ?? null;
const oldPrice =
oldPriceRaw !== null && oldPriceRaw !== "" && Number.isFinite(Number(oldPriceRaw))
? Number(oldPriceRaw)
: null;

const discountRaw = Number(raw?.discount_percent ?? raw?.discountPercent ?? 0);
const computedDiscount =
discountRaw > 0
? discountRaw
: oldPrice && oldPrice > price
? Math.round(((oldPrice - price) / oldPrice) * 100)
: 0;

return {
id: raw?.id != null ? raw.id : DEFAULT_PROMO.id,
category: raw?.category || "cosmetics",
brand: raw?.brand || "BRAND",
discountPercent: computedDiscount,
oldPrice,
price,
inStock: raw?.in_stock ?? raw?.inStock ?? true,
isPromo: Boolean(raw?.is_promo ?? raw?.isPromo ?? computedDiscount > 0),
image: raw?.image_url || raw?.image || ProductImg2,
title: titleObj,
};
}

function PromotionsPage({
lang = "ru",
onBack,
onGoToCatalog,
cart = [],
onCartChange,
}) {
const [selectedFilter, setSelectedFilter] = useState("all");
const [reservedIds, setReservedIds] = useState([]);const [promoProducts, setPromoProducts] = useState([]);
const [loading, setLoading] = useState(true);
const [usedFallback, setUsedFallback] = useState(false);

const t = TEXT_BY_LANG[lang] || TEXT_BY_LANG.ru;

useEffect(() => {
let active = true;

async function loadPromos() {
  setLoading(true);
  try {
    const rows = await fetchProducts();
    if (!active) return;

    const normalized = Array.isArray(rows) ? rows.map(normalizePromoProduct) : [];
    const onlyPromos = normalized.filter(
      (item) => item.isPromo || item.discountPercent > 0
    );

    if (onlyPromos.length > 0) {
      setPromoProducts(onlyPromos);
      setUsedFallback(false);
    } else {
      setPromoProducts([DEFAULT_PROMO]);
      setUsedFallback(true);
    }
  } catch (err) {
    console.error("Failed to load promotions from Supabase:", err);
    if (!active) return;
    setPromoProducts([DEFAULT_PROMO]);
    setUsedFallback(true);
  } finally {
    if (active) setLoading(false);
  }
}

loadPromos();
return () => {
  active = false;
};
}, []);

const items = useMemo(() => {
if (selectedFilter === "all") return promoProducts;
return promoProducts.filter((item) => item.category === selectedFilter);
}, [selectedFilter, promoProducts]);

const isInCart = (id) =>
Array.isArray(cart) &&
cart.some((entry) => String(getEntryId(entry)) === String(id));

const toggleCart = (product) => {
if (!onCartChange) return;

if (isInCart(product.id)) {
  onCartChange(
    cart.filter((entry) => String(getEntryId(entry)) !== String(product.id))
  );
  return;
}

const payload = {
  id: product.id,
  qty: 1,
  price: Number(product.price) || 0,
  oldPrice: product.oldPrice != null ? Number(product.oldPrice) : null,
  brand: product.brand || "Opt01",
  name: product.title,
  image: product.image,
};

onCartChange(cart.concat(payload));
};

const toggleReserve = (id) => {
setReservedIds((prev) =>
prev.some((entry) => String(entry) === String(id))
? prev.filter((entry) => String(entry) !== String(id))
: prev.concat(id)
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
{"← " + t.back}
</button>

    <div className="promo-top-row">
      <div>
        <div className="promo-pill">{"✦ " + t.badge}</div>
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
          className={
            "promo-filter-btn " + (selectedFilter === f.id ? "active" : "")
          }
          onClick={() => setSelectedFilter(f.id)}
        >
          {f.label}
        </button>
      ))}
    </div>

    {usedFallback && !loading && (
      <div className="catalog-notice">{t.fallbackNotice}</div>
    )}

    {loading ? (
      <div className="catalog-empty">...</div>
    ) : items.length === 0 ? (
      <div className="catalog-empty">{t.empty}</div>
    ) : (
      <div className="promo-grid">
        {items.map((item) => {
          const title =
            typeof item.title === "object" && item.title !== null
              ? item.title[lang] || item.title.ru || ""
              : item.title || "";
          const inCart = isInCart(item.id);
          const isReserved = reservedIds.some(
            (entry) => String(entry) === String(item.id)
          );

          return (
            <article key={item.id} className="promo-card">
              <div className="promo-img-panel">
                {item.discountPercent > 0 && (
                  <span className="promo-discount-chip">
                    {"-" + item.discountPercent + "%"}
                  </span>
                )}
                <img src={item.image} alt={title} className="promo-card-img" /></div>

              <div className="promo-card-body">
                <div className="promo-tag-line">
                  <span>{"✦ " + t.discountTag}</span>
                  <span className="promo-brand">{item.brand}</span>
                </div>

                <h2 className="promo-product-title">{title}</h2>

                <div className="promo-price-row">
                  <span className="promo-price-now">
                    {item.price + " " + t.currency}
                  </span>
                  {item.oldPrice && (
                    <span className="promo-price-old">
                      {item.oldPrice + " " + t.currency}
                    </span>
                  )}
                </div>

                <div
                  className={
                    "product-stock " + (item.inStock ? "in" : "out")
                  }
                >
                  {item.inStock ? t.inStock : t.outOfStock}
                </div>

                <div className="promo-actions">
                  <button
                    type="button"
                    className={"add-cart-btn " + (inCart ? "added" : "")}
                    disabled={!item.inStock}
                    onClick={() => toggleCart(item)}
                  >
                    {inCart ? t.added : t.toCart}
                  </button>

                  <button
                    type="button"
                    className={
                      "promo-reserve-btn " +
                      (isReserved ? "is-reserved" : "")
                    }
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