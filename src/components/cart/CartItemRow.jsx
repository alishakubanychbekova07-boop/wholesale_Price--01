import React from "react";

const ROW_TEXT = {
  ru: {
    currency: "сом",
    remove: "Удалить",
    dec: "Уменьшить количество",
    inc: "Увеличить количество",
  },
  kg: {
    currency: "сом",
    remove: "Өчүрүү",
    dec: "Санын азайтуу",
    inc: "Санын көбөйтүү",
  },
  en: {
    currency: "som",
    remove: "Remove",
    dec: "Decrease quantity",
    inc: "Increase quantity",
  },
};

function getTitle(item, lang = "ru") {
  const raw = item?.title ?? item?.name ?? "";
  if (typeof raw === "string") return raw;
  return raw?.[lang] || raw?.ru || raw?.en || raw?.kg || "";
}

function CartItemRow({
  item,
  lang = "ru",
  t,
  onChangeQty,
  onInc,
  onDec,
  onRemove,
}) {
  const fallbackText = ROW_TEXT[lang] || ROW_TEXT.ru;
  const currency = t?.currency || fallbackText.currency;
  const removeLabel = t?.remove || fallbackText.remove;

  const title = getTitle(item, lang);
  const price = Number(item?.price) || 0;
  const qty = Number(item?.qty ?? item?.quantity) || 1;
  const img = item?.image || item?.image_url || "";

  const handleDec = () => {
    if (onChangeQty) onChangeQty(item.id, -1);
    else if (onDec) onDec(item);
  };

  const handleInc = () => {
    if (onChangeQty) onChangeQty(item.id, 1);
    else if (onInc) onInc(item);
  };

  const handleRemove = () => {
    if (!onRemove) return;
    onRemove(item.id ?? item);
  };

  return (
    <div className="cart-item" data-testid="cart-item">
      {img && <img src={img} alt={title} className="cart-item-img" />}
      <div className="cart-item-info">
        <div className="cart-item-title">{title}</div>
        <div className="cart-item-price">
          {price} {currency}
        </div>
      </div>
      <div className="cart-qty-controls">
        <button
          type="button"
          className="qty-btn"
          aria-label={fallbackText.dec}
          onClick={handleDec}
        >
          -
        </button>
        <span className="cart-qty" data-testid="cart-item-qty">
          {qty}
        </span>
        <button
          type="button"
          className="qty-btn"
          aria-label={fallbackText.inc}
          onClick={handleInc}
        >
          +
        </button>
      </div>
      <button
        type="button"
        className="cart-remove-btn"
        onClick={handleRemove}
      >
        {removeLabel}
      </button>
    </div>
  );
}

export default CartItemRow;