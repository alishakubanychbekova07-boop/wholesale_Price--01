import React from "react";
import { CartIcon } from "../ui/UiIcons";

const CARD_TEXT = {
  ru: {
    currency: "сом",
    addToCart: "В корзину",
    inCart: "В корзине",
  },
  kg: {
    currency: "сом",
    addToCart: "Себетке",
    inCart: "Себетте",
  },
  en: {
    currency: "som",
    addToCart: "Add to cart",
    inCart: "In cart",
  },
};

function getTitle(product, lang = "ru") {
  const raw = product?.title ?? product?.name ?? "";
  if (typeof raw === "string") return raw;
  return raw?.[lang] || raw?.ru || raw?.en || "";
}

function ProductCard({ product, lang = "ru", inCart = false, onToggleCart, onOpen }) {
  const t = CARD_TEXT[lang] || CARD_TEXT.ru;
  const title = getTitle(product, lang);
  const price = Number(product?.price) || 0;
  const img = product?.image || product?.image_url  ||"";

  return (
    <article className="product-card" data-testid="product-card">
      <div className="product-img-box" onClick={() => onOpen && onOpen(product)}>
        {img && <img src={img} alt={title} className="product-img" loading="lazy" />}
      </div>
      <div className="product-body">
        {product?.brand && <div className="product-brand">{product.brand}</div>}
        <h3 className="product-title" onClick={() => onOpen && onOpen(product)}>
          {title}
        </h3>
        <div className="product-price">
          {price} {t.currency}
        </div>
        <button
          type="button"
          data-testid="cart-add"
          className={inCart ? "add-cart-btn added" : "add-cart-btn"}
          onClick={() => onToggleCart && onToggleCart(product)}
        >
          <CartIcon />
          <span>{inCart ? t.inCart : t.addToCart}</span>
        </button>
      </div>
    </article>
  );
}

export default ProductCard;