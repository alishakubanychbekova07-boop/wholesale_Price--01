import React from "react";

const SUMMARY_TEXT = {
  ru: {
    itemsCount: "Товаров:",
    total: "Итого:",
    currency: "сом",
    checkout: "Оформить заказ",
    clearCart: "Очистить корзину",
  },
  kg: {
    itemsCount: "Товарлар:",
    total: "Жалпы:",
    currency: "сом",
    checkout: "Буйрутма берүү",
    clearCart: "Себетти тазалоо",
  },
  en: {
    itemsCount: "Items:",
    total: "Total:",
    currency: "som",
    checkout: "Place order",
    clearCart: "Clear cart",
  },
};

function CartSummary({
  lang = "ru",
  t,
  itemsCount,
  total,
  totalCount = 0,
  totalPrice = 0,
  onCheckout,
  onClear,
  checkoutLabel,
}) {
  const fallback = SUMMARY_TEXT[lang] || SUMMARY_TEXT.ru;
  const count = itemsCount ?? totalCount;
  const sum = total ?? totalPrice;
  const currency = t?.currency || fallback.currency;
  const itemsLabel = t?.itemsCount || fallback.itemsCount;
  const totalLabel = t?.total || fallback.total;
  const submitLabel = checkoutLabel || t?.checkout ||  fallback.checkout;
  const clearLabel = t?.clear || fallback.clearCart;

  return (
    <aside className="cart-summary" data-testid="cart-summary">
      <div className="cart-summary-row">
        <span>{itemsLabel}</span>
        <strong data-testid="cart-count">{count}</strong>
      </div>
      <div className="cart-summary-row cart-summary-total">
        <span>{totalLabel}</span>
        <strong data-testid="cart-total">
          {sum} {currency}
        </strong>
      </div>
      <button
        type="button"
        className="cart-checkout-btn"
        data-testid="cart-checkout"
        disabled={count === 0}
        onClick={() => onCheckout && onCheckout()}
      >
        {submitLabel}
      </button>
      {onClear && count > 0 && (
        <button
          type="button"
          className="cart-clear-btn"
          onClick={() => onClear()}
        >
          {clearLabel}
        </button>
      )}
    </aside>
  );
}

export default CartSummary;