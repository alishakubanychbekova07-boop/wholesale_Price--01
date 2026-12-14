import React from "react";
import "./CatalogPage.css";
import "./DeliveryPage.css";

const DELIVERY_METHODS = [
{
id: "pickup",
icon: "🏪",
badge: null,
title: {
ru: "Самовывоз",
kg: "Өзү алып кетүү",
en: "Store Pickup",
},
description: {
ru: "Заберите заказ из любого нашего магазина бесплатно",
kg: "Буйрутманы каалаган дүкөнүбүздөн бекер алып кетиңиз",
en: "Pick up your order for free at any of our stores",
},
points: [
{
icon: "🕒",
text: {
ru: "Готово в день заказа",
kg: "Буйрутма күнү даяр болот",
en: "Ready on the day of order",
},
},
{
icon: "📍",
text: {
ru: "5 магазинов в Бишкеке",
kg: "Бишкекте 5 дүкөн",
en: "5 stores in Bishkek",
},
},
],
},
{
id: "delivery",
icon: "🚚",
badge: {
ru: "Популярный",
kg: "Популярдуу",
en: "Popular",
},
title: {
ru: "Доставка",
kg: "Жеткирүү",
en: "Delivery",
},
description: {
ru: "Доставляем по Бишкеку и другим городам",
kg: "Бишкек жана башка шаарларга жеткиребиз",
en: "We deliver across Bishkek and other cities",
},
points: [
{
icon: "🕒",
text: {
ru: "1–3 рабочих дня",
kg: "1–3 жумушчу күн",
en: "1–3 business days",
},
},
{
icon: "📍",
text: {
ru: "По всему Кыргызстану",
kg: "Бүткүл Кыргызстан боюнча",
en: "Across all of Kyrgyzstan",
},
},
],
},
];

const DETAILED_TERMS = [
{
id: "pickup-hours",
text: {
ru: "Самовывоз из магазинов доступен в рабочее время. При оформлении заказа выберите ближайший к вам магазин.",
kg: "Дүкөндөрдөн өзү алып кетүү иш убактысында жеткиликтүү. Буйрутма берүүдө сизге эң жакын дүкөндү тандаңыз.",
en: "Store pickup is available during working hours. Select the nearest store when placing your order.",
},
},
{
id: "delivery-regions",
text: {
ru: "Доставка осуществляется по городу Бишкек и другим городам Кыргызстана. Стоимость и сроки доставки зависят от вашего местоположения.",
kg: "Жеткирүү Бишкек шаарына жана Кыргызстандын башка шаарларына жүргүзүлөт. Баасы жана мөөнөтү жайгашкан жериңизге жараша болот.",
en: "Delivery is available in Bishkek and other cities of Kyrgyzstan. Cost and timing depend on your location.",
},
},
{
id: "manager-confirm",
text: {
ru: "После оформления заказа с вами свяжется наш менеджер для подтверждения и уточнения деталей доставки.",
kg: "Буйрутма берилгенден кийин менеджерибиз ырастоо жана жеткирүү чоо-жайын тактоо үчүн сиз менен байланышат.",
en: "After placing an order, our manager will contact you to confirm and clarify delivery details.",
},
},
{
id: "payment-method",
text: {
ru: "Оплата производится наличными или переводом при получении товара.",
kg: "Төлөм товарды алганда накталай же которуу аркылуу жүргүзүлөт.",
en: "Payment is made in cash or by transfer upon receiving the order.",
},
},
];

const textByLang = {
ru: {
back: "Назад",
title: "Доставка и самовывоз",
subtitle: "Выберите удобный способ получения заказа",
termsTitle: "Подробные условия",
questionsTitle: "Остались вопросы? Свяжитесь с нами.",
questionsSubtitle: "Наши менеджеры ответят на все ваши вопросы о доставке",
contactBtn: "Связаться с нами",
shopsBtn: "Наши магазины",
},
kg: {
back: "Артка",
title: "Жеткирүү жана өзү алып кетүү",
subtitle: "Буйрутманы алуунун ыңгайлуу жолун тандаңыз",
termsTitle: "Толук шарттар",
questionsTitle: "Суроолоруңуз калдыбы? Биз менен байланышыңыз.",
questionsSubtitle: "Биздин менеджерлер жеткирүү боюнча бардык суроолорго жооп беришет",
contactBtn: "Биз менен байланышуу",
shopsBtn: "Биздин дүкөндөр",
},
en: {
back: "Back",
title: "Delivery & Pickup",
subtitle: "Choose a convenient way to receive your order",
termsTitle: "Detailed Terms",
questionsTitle: "Still have questions? Contact us.",
questionsSubtitle: "Our managers will answer all your questions about delivery",
contactBtn: "Contact us",
shopsBtn: "Our stores",
},
};

function DeliveryPage({ lang = "ru", onBack, onGoToShops }) {
const t = textByLang[lang] || textByLang.ru;

return (
<div className="catalog-page delivery-page">
<div className="catalog-wrap">
<button
type="button"
className="back-btn"
onClick={() => (onBack ? onBack() : window.history.back())}
>
← {t.back}
</button>

    <div className="delivery-header">
      <h1 className="delivery-title">{t.title}</h1>
      <p className="delivery-subtitle">{t.subtitle}</p>
    </div>

    <div className="delivery-methods-grid">
      {DELIVERY_METHODS.map((method) => {
        const title = method.title[lang] || method.title.ru;
        const description = method.description[lang] || method.description.ru;
        const badge = method.badge ? method.badge[lang] || method.badge.ru : null;

        return (
          <article key={method.id} className="delivery-method-card">
            {badge && <span className="delivery-badge">{badge}</span>}

            <div className="delivery-icon-box">{method.icon}</div>

            <h2 className="delivery-card-title">{title}</h2>
            <p className="delivery-card-desc">{description}</p>

            <ul className="delivery-points">
              {method.points.map((point, index) => (
                <li key={index} className="delivery-point-item">
                  <span>{point.icon}</span>
                  <span>{point.text[lang] || point.text.ru}</span>
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </div>

    <section className="delivery-terms-section">
      <h2 className="delivery-terms-title">{t.termsTitle}</h2>

      <div className="delivery-terms-grid">
        {DETAILED_TERMS.map((item) => (
          <div key={item.id} className="delivery-term-card">
            <span className="delivery-check">✓</span>
            <p className="delivery-term-text">{item.text[lang] || item.text.ru}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="delivery-cta-box">
      <div className="delivery-cta-icon">📞</div>
      <h3 className="delivery-cta-title">{t.questionsTitle}</h3>
      <p className="delivery-cta-desc">{t.questionsSubtitle}</p>

      <div className="delivery-cta-actions">
        <a href="tel:+996507675787" className="delivery-primary-btn">
          {t.contactBtn}
        </a>
        {onGoToShops && (
          <button
            type="button"
            className="delivery-secondary-btn"
            onClick={onGoToShops}
          >
            {t.shopsBtn}
          </button>
        )}
      </div>
    </section>
  </div>
</div>
);
}

export default DeliveryPage;