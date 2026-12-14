import React from "react";
import "./CatalogPage.css";
import "./ShopPage.css";

const assetModules = import.meta.glob("../assets/*", {
eager: true,
import: "default",
});

const getShopImageByNumber = (num) => {
const entries = Object.entries(assetModules);
const found = entries.find(([path]) => {
const fileName = path.split("/").pop().toLowerCase();
if (!fileName.startsWith("opt")) return false;
return (
fileName.includes("(" + num + ")") ||
fileName.includes(" " + num + ".") ||
fileName.includes("-" + num + ".") ||
fileName.includes("_" + num + ".") ||
fileName === "opt" + num + ".png" ||
fileName === "opt" + num + ".jpg" ||
fileName === "opt" + num + ".jpeg" ||
fileName === "opt" + num + ".webp"
);
});
return found ? found[1] : null;
};

const SHOPS_LIST = [
{
id: "grazhdanskaya",
image: getShopImageByNumber(1),
phoneHref: "tel:+996507675787",
title: {
ru: "Оптовые цены 01 - Гражданская",
kg: "Оптовые цены 01 - Гражданская",
en: "Wholesale Prices 01 - Grazhdanskaya",
},
address: {
ru: "г. Бишкек, ул. Гражданская, 2",
kg: "Бишкек ш., Гражданская көч., 2",
en: "Bishkek, Grazhdanskaya St., 2",
},
phone: "+996 507 675 787",
hours: {
ru: "Ежедневно: 09:00–23:30",
kg: "Күн сайын: 09:00–23:30",
en: "Daily: 09:00–23:30",
},
},
{
id: "kievskaya",
image: getShopImageByNumber(2),
phoneHref: "tel:+996706270596",
title: {
ru: "Оптовые цены 01 - Киевская",
kg: "Оптовые цены 01 - Киевская",
en: "Wholesale Prices 01 - Kievskaya",
},
address: {
ru: "г. Бишкек, ул. Киевская, 69",
kg: "Бишкек ш., Киевская көч., 69",
en: "Bishkek, Kievskaya St., 69",
},
phone: "+996 706 270 596",
hours: {
ru: "Ежедневно: 10:00–23:00",
kg: "Күн сайын: 10:00–23:00",
en: "Daily: 10:00–23:00",
},
},
{
id: "akhunbaeva",
image: getShopImageByNumber(3),
phoneHref: "tel:+996220279493",
title: {
ru: "Оптовые цены 01 - Ахунбаева",
kg: "Оптовые цены 01 - Ахунбаева",
en: "Wholesale Prices 01 - Akhunbaeva",
},
address: {
ru: "г. Бишкек, ул. Исы Ахунбаева, 99",
kg: "Бишкек ш., Иса Ахунбаев көч., 99",
en: "Bishkek, Isa Akhunbaev St., 99",
},
phone: "+996 220 27 94 93",
hours: {
ru: "Ежедневно: 09:00–23:00",
kg: "Күн сайын: 09:00–23:00",
en: "Daily: 09:00–23:00",
},
},
{
id: "home",
image: getShopImageByNumber(4),
phoneHref: "tel:+996706270596",
title: {
ru: "Оптовые цены 01 - Home",
kg: "Оптовые цены 01 - Home",
en: "Wholesale Prices 01 - Home",
},
address: {
ru: "г. Бишкек, ул. Исы Ахунбаева, 101/1а",
kg: "Бишкек ш., Иса Ахунбаев көч., 101/1а",
en: "Bishkek, Isa Akhunbaev St., 101/1a",
},
phone: "+996 706 270 596",
hours: {
ru: "Ежедневно: 09:00–23:30",
kg: "Күн сайын: 09:00–23:30",
en: "Daily: 09:00–23:30",
},
},
{
id: "duisheyeva",
image: getShopImageByNumber(5),
phoneHref: "tel:+996706270596",
title: {
ru: "Оптовые цены 01 - Дуйшеева",
kg: "Оптовые цены 01 - Дуйшеева",
en: "Wholesale Prices 01 - Duisheyeva",
},
address: {
ru: "г. Бишкек, ул. Арстанбека Дуйшеева, 6/5",
kg: "Бишкек ш., Арстанбек Дүйшеев көч., 6/5",
en: "Bishkek, Arstanbek Duisheev St., 6/5",
},
phone: "+996 706 270 596",
hours: {
ru: "Ежедневно: 09:00–24:00",
kg: "Күн сайын: 09:00–24:00",
en: "Daily: 09:00–24:00",
},
},
];

const textByLang = {
ru: {
back: "Назад",
title: "Наши магазины",
subtitle: "Посетите нас в Бишкеке",
callBtn: "Позвонить",
catalogBtn: "Перейти в каталог",
noPhoto: "Фото магазина скоро появится",
},
kg: {
back: "Артка",
title: "Биздин дүкөндөр",
subtitle: "Бишкектеги дүкөндөргө келиңиз",
callBtn: "Чалуу",
catalogBtn: "Каталогго өтүү",
noPhoto: "Дүкөндүн сүрөтү жакында кошулат",
},
en: {
back: "Back",
title: "Our Stores",
subtitle: "Visit us in Bishkek",
callBtn: "Call",
catalogBtn: "Go to catalog",
noPhoto: "Store photo coming soon",
},
};

function ShopPage({ lang = "ru", onBack, onGoToCatalog }) {
const t = textByLang[lang] || textByLang.ru;

return (
<div className="catalog-page shops-page">
<div className="catalog-wrap">
<button
type="button"
className="back-btn"
onClick={() => (onBack ? onBack() : window.history.back())}
>
← {t.back}
</button>

    <div className="shops-header">
      <h1 className="shops-title">{t.title}</h1>
      <p className="shops-subtitle">{t.subtitle}</p>
    </div>

    <div className="shops-grid">
      {SHOPS_LIST.map((shop) => {
        const title = shop.title[lang] || shop.title.ru;
        const address = shop.address[lang] || shop.address.ru;
        const hours = shop.hours[lang] || shop.hours.ru;

        return (
          <article key={shop.id} className="shop-card">
            <div className="shop-img-box">
              {shop.image ? (
                <img src={shop.image} alt={title} className="shop-img" />
              ) : (
                <span className="shop-img-placeholder">{t.noPhoto}</span>
              )}
            </div>

            <div className="shop-body">
              <h2 className="shop-name">{title}</h2>

              <div className="shop-meta">
                <div className="shop-meta-row">📍 {address}</div>
                <div className="shop-meta-row">📞 {shop.phone}</div>
                <div className="shop-meta-row">🕒 {hours}</div>
              </div>

              <div className="shop-actions">
                <a href={shop.phoneHref} className="shop-call-btn">
                  {t.callBtn}
                </a>
                <button
                  type="button"
                  className="shop-catalog-btn"
                  onClick={() => onGoToCatalog && onGoToCatalog()}
                >
                  {t.catalogBtn}
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  </div>
</div>
);
}

export default ShopPage;