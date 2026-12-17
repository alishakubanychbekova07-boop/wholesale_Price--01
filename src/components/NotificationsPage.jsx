import React, { useEffect, useState } from "react";
import "./CatalogPage.css";
import "./NotificationsPage.css";

const NOTIF_ICONS = {
promo: (
<svg
width="20"
height="20"
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
strokeWidth="1.8"
strokeLinecap="round"
strokeLinejoin="round"
>
<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
<line x1="7" y1="7" x2="7.01" y2="7" />
</svg>
),
store: (
<svg
width="20"
height="20"
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
strokeWidth="1.8"
strokeLinecap="round"
strokeLinejoin="round"
>
<path d="M3 9l1.5-5h15L21 9" />
<path d="M4 9v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9" />
<path d="M9 21V12h6v9" />
</svg>
),
order: (
<svg
width="20"
height="20"
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
strokeWidth="1.8"
strokeLinecap="round"
strokeLinejoin="round"
>
<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
<polyline points="3.27 6.96 12 12.01 20.73 6.96" />
<line x1="12" y1="22.08" x2="12" y2="12" />
</svg>
),
new: (
<svg
width="20"
height="20"
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
strokeWidth="1.8"
strokeLinecap="round"
strokeLinejoin="round"
>
<path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z" />
</svg>
),
bell: (
<svg
width="28"
height="28"
viewBox="0 0 24 24"
fill="none"
stroke="currentColor"
strokeWidth="1.6"
strokeLinecap="round"
strokeLinejoin="round"
>
<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
<path d="M13.73 21a2 2 0 0 1-3.46 0" />
</svg>
),
};

const INITIAL_NOTIFICATIONS = [
{
id: "promo-december",
category: "promos",
icon: NOTIF_ICONS.promo,
time: {
ru: "Сегодня, 11:20",
kg: "Бүгүн, 11:20",
en: "Today, 11:20",
},
title: {
ru: "Скидки до 30% на хиты ухода и парфюмерии",
kg: "Кам көрүү жана парфюмерия хиттерине 30% чейин арзандатуу",
en: "Up to 30% off best-selling skincare & fragrances",
},
message: {
ru: "Специальные оптовые цены в разделе «Акции» действуют во всех 5 магазинах в Бишкеке и при онлайн-заказе.",
kg: "«Акциялар» бөлүмүндөгү атайын дүң баалар Бишкектеги бардык 5 дүкөндө жана онлайн буйрутмада иштейт.",
en: "Special wholesale prices in Promotions are available across all 5 Bishkek stores and online.",
},
actionTarget: "promotions",
},
{
id: "store-hours-update",
category: "stores",
icon: NOTIF_ICONS.store,
time: {
ru: "Вчера, 18:45",
kg: "Кечээ, 18:45",
en: "Yesterday, 18:45",
},
title: {
ru: "Актуальный график работы филиалов в Бишкеке",
kg: "Бишкектеги филиалдардын актуалдуу иш тартиби",
en: "Updated opening hours for Bishkek branches",
},
message: {
ru: "Проверьте адреса и часы работы точек на Гражданской, Киевской, Ахунбаева и Дуйшеева перед визитом или самовывозом.",
kg: "Келерден же өзү алып кетерден мурун Гражданская, Киевская, Ахунбаев жана Дүйшеев көчөлөрүндөгү дүкөндөрдүн даректерин жана убактысын текшериңиз.",
en: "Check addresses and hours for Grazhdanskaya, Kievskaya, Akhunbaeva, and Duisheyeva before visiting or picking up.",
},
actionTarget: "shops",
},
{
id: "order-reservation-tip",
category: "orders",
icon: NOTIF_ICONS.order,
time: {
ru: "2 дня назад",
kg: "2 күн мурун",
en: "2 days ago",
},
title: {
ru: "Удобная бронь и доставка по Кыргызстану",
kg: "Ыңгайлуу брондоо жана Кыргызстан боюнча жеткирүү",
en: "Easy store reservation & delivery across Kyrgyzstan",
},
message: {
ru: "Добавляйте товары в корзину, выбирайте самовывоз в день заказа или доставку — статус и история появятся в разделе «Заказы».",
kg: "Товарларды себетке кошуп, ошол эле күнү алып кетүүнү же жеткирүүнү тандаңыз — статусу жана тарыхы «Буйрутмалар» бөлүмүндө көрүнөт.",
en: "Add items to your cart and choose same-day pickup or delivery — status and history will appear in Orders.",
},
actionTarget: "orders",
},
{
id: "new-arrivals",
category: "promos",
icon: NOTIF_ICONS.new,
time: {
ru: "3 дня назад",
kg: "3 күн мурун",
en: "3 days ago",
},
title: {ru: "Пополнение ассортимента в каталоге",
kg: "Каталогдогу ассортимент жаңыртылды",
en: "New arrivals added to the catalog",
},
message: {
ru: "Новые позиции по уходу за кожей, декоративной косметике и товарам для дома уже доступны для фильтрации по брендам и категориям.",
kg: "Териге кам көрүү, декоративдик косметика жана үй буюмдары боюнча жаңы товарлар бренд жана категория боюнча чыпкалоого ачык.",
en: "New skincare, makeup, and home items are ready to browse and filter by brand and category.",
},
actionTarget: "catalog",
},
];

const FILTERS = [
{ id: "all", label: { ru: "Все", kg: "Баары", en: "All" } },
{ id: "promos", label: { ru: "Акции", kg: "Акциялар", en: "Promos" } },
{ id: "orders", label: { ru: "Заказы", kg: "Буйрутмалар", en: "Orders" } },
{ id: "stores", label: { ru: "Магазины", kg: "Дүкөндөр", en: "Stores" } },
];

const textByLang = {
ru: {
back: "Назад",
title: "Уведомления",
subtitle: "Важные новости сети, акции и статусы ваших заказов",
unreadBadge: "Непрочитанных",
markAllRead: "Прочитать все",
markRead: "Отметить прочитанным",
markUnread: "Пометить непрочитанным",
emptyTitle: "Уведомлений пока нет",
emptyDesc: "В выбранной категории сейчас пусто — попробуйте переключить фильтр.",
openAction: {
promotions: "Смотреть акции",
shops: "Наши магазины",
orders: "Мои заказы",
catalog: "В каталог",
},
},
kg: {
back: "Артка",
title: "Билдирмелер",
subtitle: "Тармактын маанилүү жаңылыктары, акциялар жана буйрутмалар",
unreadBadge: "Окула элек",
markAllRead: "Баарын окулган деп белгилөө",
markRead: "Окулду деп белгилөө",
markUnread: "Окула элек деп белгилөө",
emptyTitle: "Азырынча билдирмелер жок",
emptyDesc: "Тандалган категорияда эч нерсе жок — башка чыпканы тандап көрүңүз.",
openAction: {
promotions: "Акцияларды көрүү",
shops: "Биздин дүкөндөр",
orders: "Буйрутмаларым",
catalog: "Каталогго өтүү",
},
},
en: {
back: "Back",
title: "Notifications",
subtitle: "Store updates, promotions, and order alerts in one place",
unreadBadge: "Unread",
markAllRead: "Mark all as read",
markRead: "Mark as read",
markUnread: "Mark as unread",
emptyTitle: "No notifications yet",
emptyDesc: "Nothing in this filter right now — try switching to another tab.",
openAction: {
promotions: "View promos",
shops: "Our stores",
orders: "My orders",
catalog: "Go to catalog",
},
},
};

const STORAGE_KEY = "opt01_read_notifications_v1";

function NotificationsPage({
lang = "ru",
onBack,
onGoToCatalog,
onGoToPromotions,
onGoToShops,
onGoToOrders,
}) {
const t = textByLang[lang] || textByLang.ru;
const [activeFilter, setActiveFilter] = useState("all");
const [readIds, setReadIds] = useState(() => {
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
localStorage.setItem(STORAGE_KEY, JSON.stringify(readIds));
} catch {
// игнорируем ошибки хранилища
}
}, [readIds]);

const unreadCount = INITIAL_NOTIFICATIONS.filter(
(item) => !readIds.includes(item.id)
).length;

const filteredItems =
activeFilter === "all"
? INITIAL_NOTIFICATIONS
: INITIAL_NOTIFICATIONS.filter((item) => item.category === activeFilter);

const toggleRead = (id) => {
setReadIds((prev) =>
prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
);
};

const handleMarkAllRead = () => {
setReadIds(INITIAL_NOTIFICATIONS.map((item) => item.id));
};

const handleAction = (target) => {
if (target === "promotions" && onGoToPromotions) return onGoToPromotions();
if (target === "shops" && onGoToShops) return onGoToShops();
if (target === "orders" && onGoToOrders) return onGoToOrders();
if (target === "catalog" && onGoToCatalog) return onGoToCatalog();
};

return (
<div className="catalog-page notif-page">
<div className="catalog-wrap">
<button
type="button"
className="back-btn"
onClick={() => (onBack ? onBack() : window.history.back())}
>
← {t.back}
</button>

    <div className="notif-header">
      <div>
        <div className="notif-title-row">
          <h1 className="notif-title">{t.title}</h1>
          {unreadCount > 0 && (<span className="notif-unread-pill">
              {t.unreadBadge}: {unreadCount}
            </span>
          )}
        </div>
        <p className="notif-subtitle">{t.subtitle}</p>
      </div>

      {unreadCount > 0 && (
        <button
          type="button"
          className="notif-mark-all-btn"
          onClick={handleMarkAllRead}
        >
          ✓ {t.markAllRead}
        </button>
      )}
    </div>

    <div className="notif-filters">
      {FILTERS.map((filter) => {
        const isActive = activeFilter === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            className={`notif-filter-btn ${isActive ? "is-active" : ""}`}
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.label[lang] || filter.label.ru}
          </button>
        );
      })}
    </div>

    {filteredItems.length === 0 ? (
      <div className="notif-empty-card">
        <div className="notif-empty-icon">{NOTIF_ICONS.bell}</div>
        <h2 className="notif-empty-title">{t.emptyTitle}</h2>
        <p className="notif-empty-desc">{t.emptyDesc}</p>
      </div>
    ) : (
      <div className="notif-list">
        {filteredItems.map((item) => {
          const isRead = readIds.includes(item.id);
          const actionLabel = t.openAction[item.actionTarget];

          return (
            <article
              key={item.id}
              className={`notif-card ${isRead ? "is-read" : "is-unread"}`}
            >
              <div className="notif-icon-box">{item.icon}</div>

              <div className="notif-body">
                <div className="notif-top-line">
                  <h2 className="notif-card-title">
                    {item.title[lang] || item.title.ru}
                  </h2>
                  <span className="notif-time">
                    {item.time[lang] || item.time.ru}
                  </span>
                </div>

                <p className="notif-message">
                  {item.message[lang] || item.message.ru}
                </p>

                <div className="notif-card-actions">
                  {actionLabel && (
                    <button
                      type="button"
                      className="notif-primary-btn"
                      onClick={() => handleAction(item.actionTarget)}
                    >
                      {actionLabel}
                    </button>
                  )}

                  <button
                    type="button"
                    className="notif-secondary-btn"
                    onClick={() => toggleRead(item.id)}
                  >
                    {isRead ? t.markUnread : t.markRead}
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

export default NotificationsPage;