import React, { useState } from "react";
import "./CatalogPage.css";
import "./AboutPage.css";

const VALUES = [
{
id: "quality",
icon: "💎",
title: {
ru: "Качество",
kg: "Сапат",
en: "Quality",
},
text: {
ru: "Только сертифицированная и оригинальная продукция от проверенных поставщиков.",
kg: "Текшерилген жеткирүүчүлөрдөн алынган сертификатталган жана оригиналдуу продукция гана.",
en: "Only certified and authentic products from verified suppliers.",
},
},
{
id: "trust",
icon: "🤝",
title: {
ru: "Доверие",
kg: "Ишеним",
en: "Trust",
},
text: {
ru: "Тысячи довольных клиентов, которые возвращаются к нам снова и снова.",
kg: "Бизге кайра-кайра кайрылган миңдеген ыраазы кардарлар.",
en: "Thousands of happy customers who come back to us again and again.",
},
},
{
id: "expertise",
icon: "✨",
title: {
ru: "Экспертиза",
kg: "Экспертиза",
en: "Expertise",
},
text: {
ru: "Наши консультанты — внимательные эксперты в мире красоты и ухода.",
kg: "Биздин консультанттар — сулуулук жана кам көрүү дүйнөсүндөгү кунт коюп уккан адистер.",
en: "Our consultants are attentive experts in beauty and care.",
},
},
{
id: "accessibility",
icon: "🏷️",
title: {
ru: "Доступность",
kg: "Жеткиликтүүлүк",
en: "Accessibility",
},
text: {
ru: "Лучшие мировые бренды по выгодным оптовым ценам для каждого.",
kg: "Ар бир кардар үчүн пайдалуу дүң баадагы мыкты дүйнөлүк бренддер.",
en: "Top global brands at favorable wholesale prices for everyone.",
},
},
];

const BUYER_MODES = [
{
id: "personal",
highlightValueId: "expertise",
label: {
ru: "Для себя",
kg: "Өзүм үчүн",
en: "For myself",
},
tip: {
ru: "Подберём уход, декоративную косметику и парфюмерию под ваши задачи — удобно забрать в ближайшем магазине в Бишкеке или заказать доставку.",
kg: "Сиздин муктаждыгыңызга жараша кам көрүү каражаттарын, косметика жана парфюмерияны тандап беребиз — Бишкектеги дүкөндөн алып кетсеңиз же жеткиртсеңиз болот.",
en: "We will help match skincare, makeup, and fragrance to your needs — pick up at a Bishkek store or order delivery.",
},
},
{
id: "family",
highlightValueId: "trust",
label: {
ru: "Для дома и семьи",
kg: "Үй-бүлө жана үй үчүн",
en: "For home & family",
},
tip: {
ru: "Выгодные наборы и средства повседневного спроса для всей семьи по честным оптовым ценам без лишних наценок.",
kg: "Бүт үй-бүлө үчүн күнүмдүк керектелүүчү каражаттар жана топтомдор ашыкча үстөксүз адилет дүң баада.",
en: "Everyday essentials and value bundles for the whole family at fair wholesale prices with zero markup bloat.",
},
},
{
id: "wholesale",
highlightValueId: "accessibility",
label: {
ru: "Оптом / партнёрам",
kg: "Дүңүнөн / өнөктөштөргө",
en: "Wholesale / partners",
},
tip: {
ru: "Прямые поставки и прозрачные оптовые условия: менеджер поможет сформировать заказ и уточнит наличие на складах и в филиалах.",
kg: "Түз жеткирүүлөр жана ачык дүң шарттар: менеджер буйрутманы түзүүгө жана филиалдардагы калдыктарды тактоого жардам берет.",
en: "Direct supply and clear wholesale terms: our manager will help build your order and check stock across branches.",
},
},
];

const textByLang = {
ru: {
back: "Назад",
title: "ОПТОВЫЕ ЦЕНЫ 01",
subtitle: "ОПТОВЫЕ ЦЕНЫ — ваш надёжный партнёр",
storyTitle: "Наша история",
storyP1:
"ОПТОВЫЕ ЦЕНЫ — это сеть магазинов косметики и парфюмерии, работающая в Бишкеке и Кыргызстане. Мы предлагаем широкий ассортимент оригинальной продукции ведущих мировых брендов по доступным ценам.",
storyP2:
"Наша миссия — сделать качественную косметику и парфюмерию доступной каждому жителю Кыргызстана. Мы работаем напрямую с официальными дистрибьюторами, что позволяет нам предлагать конкурентные цены без ущерба для качества.",
valuesTitle: "Наши ценности",
modeLabel: "Ваш сценарий покупки:",
catalogBtn: "Перейти в каталог",
shopsBtn: "Наши магазины",
},
kg: {
back: "Артка",
title: "ОПТОВЫЕ ЦЕНЫ 01",
subtitle: "ОПТОВЫЕ ЦЕНЫ — сиздин ишенимдүү өнөктөшүңүз",
storyTitle: "Биздин тарыхыбыз",
storyP1:
"ОПТОВЫЕ ЦЕНЫ — Бишкекте жана Кыргызстанда иштеген косметика жана парфюмерия дүкөндөрүнүн тармагы.Биз алдыңкы дүйнөлүк бренддердин оригиналдуу продукциясынын кеңири тандоосун жеткиликтүү баада сунуштайбыз.",
storyP2:
"Биздин миссиябыз — сапаттуу косметика жана парфюмерияны Кыргызстандын ар бир тургунуна жеткиликтүү кылуу. Расмий дистрибьюторлор менен түз иштешип, сапатты түшүрбөстөн атаандаш бааларды беребиз.",
valuesTitle: "Биздин баалуулуктар",
modeLabel: "Соода кылуу ыңгайы:",
catalogBtn: "Каталогго өтүү",
shopsBtn: "Биздин дүкөндөр",
},
en: {
back: "Back",
title: "WHOLESALE PRICES 01",
subtitle: "WHOLESALE PRICES — your reliable partner",
storyTitle: "Our Story",
storyP1:
"WHOLESALE PRICES is a cosmetics and perfumery retail chain operating in Bishkek and across Kyrgyzstan. We offer a wide assortment of authentic products from leading global brands at accessible prices.",
storyP2:
"Our mission is to make quality cosmetics and perfumery accessible to every resident of Kyrgyzstan. Working directly with official distributors lets us offer competitive prices without compromising quality.",
valuesTitle: "Our Values",
modeLabel: "Your shopping mode:",
catalogBtn: "Go to catalog",
shopsBtn: "Our stores",
},
};

function AboutPage({ lang = "ru", onBack, onGoToCatalog, onGoToShops }) {
const [selectedModeId, setSelectedModeId] = useState("personal");
const t = textByLang[lang] || textByLang.ru;

const activeMode =
BUYER_MODES.find((mode) => mode.id === selectedModeId) || BUYER_MODES[0];

return (
<div className="catalog-page about-page">
<div className="catalog-wrap">
<button
type="button"
className="back-btn"
onClick={() => (onBack ? onBack() : window.history.back())}
>
← {t.back}
</button>

    <div className="about-hero">
      <h1 className="about-title">{t.title}</h1>
      <p className="about-subtitle">{t.subtitle}</p>
    </div>

    <section className="about-story-card">
      <h2 className="about-story-title">{t.storyTitle}</h2>
      <p className="about-story-text">{t.storyP1}</p>
      <p className="about-story-text">{t.storyP2}</p>
    </section>

    <section className="about-values-section">
      <h2 className="about-values-title">{t.valuesTitle}</h2>

      <div className="about-mode-bar">
        <span className="about-mode-label">{t.modeLabel}</span>
        <div className="about-mode-pills">
          {BUYER_MODES.map((mode) => {
            const isActive = mode.id === selectedModeId;
            return (
              <button
                key={mode.id}
                type="button"
                className={`about-mode-pill ${isActive ? "is-active" : ""}`}
                onClick={() => setSelectedModeId(mode.id)}
              >
                {mode.label[lang] || mode.label.ru}
              </button>
            );
          })}
        </div>
      </div>

      <div className="about-values-grid">
        {VALUES.map((item) => {
          const isHighlighted = activeMode.highlightValueId === item.id;
          return (
            <article
              key={item.id}
              className={`about-value-card ${isHighlighted ? "is-highlighted" : ""}`}
            >
              <div className="about-value-icon">{item.icon}</div>
              <h3 className="about-value-name">
                {item.title[lang] || item.title.ru}
              </h3>
              <p className="about-value-desc">
                {item.text[lang] || item.text.ru}
              </p>
            </article>
          );
        })}
      </div>

      <div className="about-tip-banner">
        <span className="about-tip-dot" aria-hidden="true">
          ✦
        </span>
        <p className="about-tip-text">
          {activeMode.tip[lang] || activeMode.tip.ru}
        </p>
      </div>
    </section>

    <div className="about-bottom-actions">
      {onGoToCatalog && (
        <button
          type="button"
          className="about-primary-btn"
          onClick={onGoToCatalog}
        >
          {t.catalogBtn}
        </button>
      )}
      {onGoToShops && (
        <button
          type="button"
          className="about-secondary-btn"
          onClick={onGoToShops}
        >
          {t.shopsBtn}</button>
      )}
    </div>
  </div>
</div>
);
}

export default AboutPage;