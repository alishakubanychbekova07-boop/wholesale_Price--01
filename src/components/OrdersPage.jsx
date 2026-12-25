import React, { useEffect, useState } from "react";
import "./CatalogPage.css";
import "./OrdersPage.css";
import EmptyState from "./ui/EmptyState";
import Badge from "./ui/Badge";
import Modal from "./ui/Modal";
import Toast from "./ui/Toast";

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

const PLACE_REPLACEMENTS = [
{ ru: "Самовывоз", kg: "Алып кетүү", en: "Store Pickup" },
{ ru: "Доставка", kg: "Жеткирүү", en: "Delivery" },
{ ru: "ул. Гражданская", kg: "Гражданская көч.", en: "Grazhdanskaya St." },
{ ru: "ул. Киевская", kg: "Киевская көч.", en: "Kievskaya St." },
{ ru: "ул. Ахунбаева", kg: "Ахунбаев көч.", en: "Akhunbaeva St." },
{ ru: "ул. Дуйшеева", kg: "Дүйшеев көч.", en: "Duisheyeva St." },
{ ru: "Бишкек", kg: "Бишкек", en: "Bishkek" },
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
confirmCancelTitle: "Отменить заказ?",
confirmCancelText: "Вы уверены, что хотите отменить этот заказ?",
keepOrder: "Оставить",
confirmCancelBtn: "Да, отменить",
orderCancelledToast: "Заказ отменён",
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
confirmCancelTitle: "Буйрутманы жокко чыгарасызбы?",
confirmCancelText: "Бул буйрутманы жокко чыгарууну каалайсызбы?",
keepOrder: "Калтыруу",
confirmCancelBtn: "Ооба, жокко чыгар",
orderCancelledToast: "Буйрутма жокко чыгарылды",
},
en: {
back: "Back",
title: "Orders",
subtitle: "Your order and store pickup reservation history",
currency: "som",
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
confirmCancelTitle: "Cancel order?",
confirmCancelText: "Are you sure you want to cancel this order?",
keepOrder: "Keep order",
confirmCancelBtn: "Yes, cancel",
orderCancelledToast: "Order cancelled",
},
};

function getLocalizedValue(field, lang = "ru") {
if (!field) return "";
if (typeof field === "string") return field;
return field[lang] || field.ru || field.en || field.kg || "";
}

function localizePlace(rawPlace, lang = "ru") {
let result = getLocalizedValue(rawPlace, lang);
if (!result || lang === "ru") return result;

PLACE_REPLACEMENTS.forEach((item) => {
if (result.includes(item.ru)) {
result = result.replaceAll(item.ru, item[lang] || item.ru);
}
});

return result;
}

function OrdersPage({
lang = "ru",
onBack,
onGoToCatalog,
onGoToDelivery,
}) {
const t = textByLang[lang] || textByLang.ru;
const [filter, setFilter] = useState("all");
const [expandedId, setExpandedId] = useState(null);
const [cancelTargetId, setCancelTargetId] = useState(null);
const [toast, setToast] = useState({ visible: false, message: "" });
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

const showToast = (message) => {
setToast({ visible: true, message });
};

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

const handleConfirmCancel = () => {
if (!cancelTargetId) return;
handleCancelOrder(cancelTargetId);
setCancelTargetId(null);
showToast(t.orderCancelledToast);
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
          </button>
        )}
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
            className={"orders-filter-btn" + (isActive ? " is-active" : "")}
            onClick={() => setFilter(item.id)}
          >
            {item.label[lang] || item.label.ru}
          </button>
        );
      })}
    </div>

    {filteredOrders.length === 0 ? (
      <EmptyState
        icon={
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        }
        title={t.emptyTitle}
        description={t.emptyDesc}
        actionLabel={onGoToCatalog ? t.goCatalog : undefined}
        onAction={onGoToCatalog}
      />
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
                    <span className="order-date">{getLocalizedValue(order.date, lang)}</span></div>
                  <p className="order-place">
                    {localizePlace(order.storeOrAddress, lang)}
                  </p>
                </div>

                <div className="order-right-meta">
                  <Badge tone={statusInfo.tone}>
                    {statusInfo.label[lang] || statusInfo.label.ru}
                  </Badge>
                  <div className="order-total">
                    {t.totalLabel}{" "}
                    <strong>
                      {Number(order.total || 0).toLocaleString("ru-RU")}{" "}
                      {t.currency}
                    </strong>
                  </div>
                </div>
              </div>

              {isExpanded && Array.isArray(order.items) && (
                <div className="order-items-box">
                  {order.items.map((item) => (
                    <div key={item.id} className="order-item-row">
                      <span className="order-item-name">
                        {getLocalizedValue(item.name || item.title, lang)}
                      </span>
                      <span className="order-item-meta">
                        {item.qty} {t.pcs} ×{" "}
                        {Number(item.price || 0).toLocaleString("ru-RU")}{" "}
                        {t.currency}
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
                    onClick={() => setCancelTargetId(order.id)}
                  >
                    {t.cancelOrder}
                  </button>
                )}

                {onGoToCatalog && (
                  <button
                    type="button"
                    className="orders-link-btn"
                    onClick={onGoToCatalog}
                  >
                    {t.repeatOrder} →
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    )}
  </div>

  <Modal
    open={Boolean(cancelTargetId)}
    title={t.confirmCancelTitle}
    onClose={() => setCancelTargetId(null)}
    footer={
      <>
        <button
          type="button"
          className="orders-secondary-btn"
          onClick={() => setCancelTargetId(null)}
        >
          {t.keepOrder}
        </button>
        <button
          type="button"
          className="orders-cancel-btn"
          onClick={handleConfirmCancel}
        >
          {t.confirmCancelBtn}
        </button>
      </>
    }
  >
    <p>{t.confirmCancelText}</p>
  </Modal>

  <Toast
    visible={toast.visible}
    message={toast.message}
    onClose={() => setToast((prev) => ({ ...prev, visible: false }))}
  />
</div>
);
}

export default OrdersPage;