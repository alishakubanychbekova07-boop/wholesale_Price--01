import React, { useEffect, useState } from "react";
import "./CatalogPage.css";
import "./OrdersPage.css";

const STORAGE_KEY = "opt01_orders_v1";

const STATUS_META = {
ready: {
label: {
ru: "Готов к выдаче",
kg: "Алууга даяр",
en: "Ready for pickup",
},
tone: "ready",
},
delivering: {
label: {
ru: "В пути",
kg: "Жолдо",
en: "In transit",
},
tone: "active",
},
delivered: {
label: {
ru: "Получен",
kg: "Алынды",
en: "Delivered",
},
tone: "done",
},
cancelled: {
label: {
ru: "Отменён",
kg: "Жокко чыгарылды",
en: "Cancelled",
},
tone: "cancelled",
},
};

const FILTERS = [
{ id: "all", label: { ru: "Все", kg: "Баары", en: "All" } },
{ id: "active", label: { ru: "Активные", kg: "Активдүү", en: "Active" } },
{ id: "delivered", label: { ru: "Завершённые", kg: "Аяктаган", en: "Completed" } },
{ id: "cancelled", label: { ru: "Отменённые", kg: "Жокко чыгарылган", en: "Cancelled" } },
];

const textByLang = {
ru: {
back: "Назад",
title: "Заказы",
subtitle: "История ваших заказов и броней в магазинах сети",
currency: "сом",
pcs: "шт.",
totalLabel: "Итого:",
showItems: "Состав заказа",
hideItems: "Скрыть состав",
cancelOrder: "Отменить заказ",
repeatOrder: "В каталог",
deliveryInfoBtn: "Условия доставки",
emptyTitle: "У вас пока нет заказов",
emptyDesc:
"Здесь будут отображаться ваши заказы и брони в магазинах. Перейдите в каталог, чтобы выбрать товары.",
goCatalog: "Перейти в каталог",
},
kg: {
back: "Артка",
title: "Буйрутмалар",
subtitle: "Тармак дүкөндөрүндөгү буйрутмаларыңыздын жана брондоолоруңуздун тарыхы",
currency: "сом",
pcs: "дана",
totalLabel: "Жалпы:",
showItems: "Буйрутманын курамы",
hideItems: "Курамын жашыруу",
cancelOrder: "Жокко чыгаруу",
repeatOrder: "Каталогго",
deliveryInfoBtn: "Жеткирүү шарттары",
emptyTitle: "Сизде азырынча буйрутмалар жок",
emptyDesc:
"Бул жерде сиздин буйрутмаларыңыз жана дүкөндөрдөгү брондоолоруңуз көрүнөт. Товар тандоо үчүн каталогго өтүңүз.",
goCatalog: "Каталогго өтүү",
},
en: {
back: "Back",
title: "Orders",
subtitle: "Your order and store pickup reservation history",
currency: "KGS",
pcs: "pcs",
totalLabel: "Total:",
showItems: "Order items",
hideItems: "Hide items",
cancelOrder: "Cancel order",
repeatOrder: "Browse catalog",
deliveryInfoBtn: "Delivery terms",
emptyTitle: "You have no orders yet",
emptyDesc:
"Your orders and store reservations will show up here. Explore the catalog to pick your items.",
goCatalog: "Go to catalog",
},
};

function OrdersPage({
lang = "ru",
onBack,
onGoToCatalog,
onGoToDelivery,
}) {
const t = textByLang[lang] || textByLang.ru;
const [filter, setFilter] = useState("all");
const [expandedId, setExpandedId] = useState(null);
const [orders, setOrders] = useState(() => {
try {
const raw = localStorage.getItem(STORAGE_KEY);
const parsed = raw ? JSON.parse(raw) : [];
return Array.isArray(parsed) ? parsed : [];
} catch {
return [];
}
});

useEffect(() => {
try {
localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
} catch {
// игнорируем ошибки хранилища
}
}, [orders]);

const filteredOrders = orders.filter((order) => {
if (filter === "all") return true;
if (filter === "active") {
return order.status === "ready" || order.status === "delivering";
}
return order.status === filter;
});

const handleToggleExpand = (id) => {
setExpandedId((prev) => (prev === id ? null : id));
};

const handleCancelOrder = (id) => {
setOrders((prev) =>
prev.map((order) =>
order.id === id ? { ...order, status: "cancelled" } : order
)
);
};

return (
<div className="catalog-page orders-page">
<div className="catalog-wrap">
<button
type="button"
className="back-btn"
onClick={() => (onBack ? onBack() : window.history.back())}
>
← {t.back}
</button>

    <div className="orders-header">
      <div>
        <h1 className="orders-title">{t.title}</h1>
        <p className="orders-subtitle">{t.subtitle}</p>
      </div>

      <div className="orders-top-actions">
        {onGoToDelivery && (
          <button
            type="button"
            className="orders-secondary-btn"
            onClick={onGoToDelivery}
          >
            {t.deliveryInfoBtn}
          </button>)}
        {onGoToCatalog && (
          <button
            type="button"
            className="orders-primary-btn"
            onClick={onGoToCatalog}
          >
            {t.goCatalog}
          </button>
        )}
      </div>
    </div>

    <div className="orders-filters">
      {FILTERS.map((item) => {
        const isActive = filter === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`orders-filter-btn ${isActive ? "is-active" : ""}`}
            onClick={() => setFilter(item.id)}
          >
            {item.label[lang] || item.label.ru}
          </button>
        );
      })}
    </div>

    {filteredOrders.length === 0 ? (
      <div className="orders-empty-card">
        <div className="orders-empty-icon">📦</div>
        <h2 className="orders-empty-title">{t.emptyTitle}</h2>
        <p className="orders-empty-desc">{t.emptyDesc}</p>
        {onGoToCatalog && (
          <button
            type="button"
            className="orders-primary-btn"
            onClick={onGoToCatalog}
          >
            {t.goCatalog}
          </button>
        )}
      </div>
    ) : (
      <div className="orders-list">
        {filteredOrders.map((order) => {
          const statusInfo = STATUS_META[order.status] || STATUS_META.ready;
          const isExpanded = expandedId === order.id;
          const canCancel =
            order.status === "ready" || order.status === "delivering";

          return (
            <article key={order.id} className="order-card">
              <div className="order-card-top">
                <div>
                  <div className="order-id-row">
                    <h2 className="order-id">#{order.id}</h2>
                    <span className="order-date">
                      {order.date[lang] || order.date.ru}
                    </span>
                  </div>
                  <p className="order-place">
                    {order.storeOrAddress[lang] || order.storeOrAddress.ru}
                  </p>
                </div>

                <div className="order-right-meta">
                  <span className={`order-status tone-${statusInfo.tone}`}>
                    {statusInfo.label[lang] || statusInfo.label.ru}
                  </span>
                  <div className="order-total">
                    {t.totalLabel}{" "}
                    <strong>
                      {order.total.toLocaleString("ru-RU")} {t.currency}
                    </strong>
                  </div>
                </div>
              </div>

              {isExpanded && (
                <div className="order-items-box">
                  {order.items.map((item) => (
                    <div key={item.id} className="order-item-row">
                      <span className="order-item-name">
                        {item.name[lang] || item.name.ru}
                      </span>
                      <span className="order-item-meta">
                        {item.qty} {t.pcs} ×{" "}
                        {item.price.toLocaleString("ru-RU")} {t.currency}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="order-card-actions">
                <button
                  type="button"
                  className="orders-secondary-btn"
                  onClick={() => handleToggleExpand(order.id)}
                >
                  {isExpanded ? t.hideItems : t.showItems}
                </button>

                {canCancel && (
                  <button
                    type="button"
                    className="orders-cancel-btn"
                    onClick={() => handleCancelOrder(order.id)}
                  >
                    {t.cancelOrder}
                  </button>
                )}

                {onGoToCatalog && (
                  <button
                    type="button"
                    className="orders-link-btn"
                    onClick={onGoToCatalog}
                  >{t.repeatOrder} →
                  </button>
                )}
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

export default OrdersPage;