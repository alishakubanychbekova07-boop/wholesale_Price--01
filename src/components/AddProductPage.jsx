import React, { useState } from "react";
import "./AddProductPage.css";

const TEXT = {
ru: {
back: "Назад в админку",
deniedTitle: "Доступ запрещён",
deniedDesc: "Добавлять товары может только администратор.",
toProfile: "Перейти в профиль",
title: "Добавление товара",
subtitle: "Новый товар сохранится в общей базе и появится у всех пользователей",
nameLabel: "Название товара",
namePh: "Например: Сыворотка с витамином C (опт)",
categoryLabel: "Категория",
catCosmetics: "Косметика",
catHome: "Для дома",
catSoap: "Мыломойка",
priceLabel: "Оптовая цена (сом)",
pricePh: "Например: 450",
stockLabel: "Количество / остаток (шт.)",
stockPh: "Например: 20",
imageLabel: "Ссылка на фото (URL)",
imagePh: "https://... или оставьте пустым",
descLabel: "Описание",
descPh: "Краткое описание товара и условий опта",
submitBtn: "Сохранить товар",
savingBtn: "Сохранение...",
savedMsg: "Товар добавлен и сохранён.",
errName: "Введите название товара.",
errPrice: "Укажите корректную положительную цену.",
errSave: "Не удалось сохранить товар. Проверьте подключение и права в базе.",
},
kg: {
back: "Админ панелге кайтуу",
deniedTitle: "Кирүүгө тыюу салынган",
deniedDesc: "Товар кошуу укугу администратордо гана бар.",
toProfile: "Профилге өтүү",
title: "Товар кошуу",
subtitle: "Жаңы товар жалпы базага сакталып, баарына көрүнөт",
nameLabel: "Товардын аталышы",
namePh: "Мисалы: С витаминдүү сыворотка (дүң)",
categoryLabel: "Категория",
catCosmetics: "Косметика",
catHome: "Үй үчүн",
catSoap: "Самын-жуугуч",
priceLabel: "Дүң баасы (сом)",
pricePh: "Мисалы: 450",
stockLabel: "Саны / калдыгы (дана)",
stockPh: "Мисалы: 20",
imageLabel: "Сүрөт шилтемеси (URL)",
imagePh: "https://... же бош калтырыңыз",
descLabel: "Сүрөттөмөсү",
descPh: "Товар жана дүң шарттары тууралуу кыскача маалымат",
submitBtn: "Товарды сактоо",
savingBtn: "Сакталууда...",
savedMsg: "Товар кошулду жана сакталды.",
errName: "Товардын аталышын жазыңыз.",
errPrice: "Туура бааны көрсөтүңүз.",
errSave: "Товарды сактоо мүмкүн болгон жок. Базаны текшериңиз.",
},
en: {
back: "Back to admin",
deniedTitle: "Access denied",
deniedDesc: "Only an administrator can add new products.",
toProfile: "Go to profile",
title: "Add product",
subtitle: "The new item is saved to the shared database for all users",
nameLabel: "Product title",
namePh: "e.g. Vitamin C Serum (Wholesale)",
categoryLabel: "Category",
catCosmetics: "Cosmetics",
catHome: "For home",
catSoap: "Household",
priceLabel: "Wholesale price (som)",
pricePh: "e.g. 450",
stockLabel: "Stock quantity (pcs)",
stockPh: "e.g. 20",
imageLabel: "Image URL",
imagePh: "https://... or leave empty",
descLabel: "Description",
descPh: "Short product description and wholesale notes",
submitBtn: "Save product",
savingBtn: "Saving...",
savedMsg: "Product added and saved.",
errName: "Please enter a product title.",
errPrice: "Please enter a valid positive price.",
errSave: "Failed to save product. Check database connection and permissions.",
},
};

function AddProductPage({
lang = "ru",
user,
onAddProduct,
onGoToProfile,
onBack,
}) {
const t = TEXT[lang] || TEXT.ru;
const isAdmin = user?.role === "admin";

const [productName, setProductName] = useState("");
const [category, setCategory] = useState("cosmetics");
const [price, setPrice] = useState("");
const [stock, setStock] = useState("10");
const [imageUrl, setImageUrl] = useState("");
const [description, setDescription] = useState("");
const [submitting, setSubmitting] = useState(false);
const [errorMsg, setErrorMsg] = useState("");
const [successMsg, setSuccessMsg] = useState("");

const handleBack = () => {
if (onBack) return onBack();
window.history.back();
};

if (!isAdmin) {
return (
<section className="admin-guard-page">
<div className="admin-guard-card">
<h1 className="admin-guard-title">{t.deniedTitle}</h1>
<p className="admin-guard-desc">{t.deniedDesc}</p>
<div className="admin-guard-actions">
{onGoToProfile && (
<button
type="button"
className="admin-primary-btn"
onClick={onGoToProfile}
>
{t.toProfile}
</button>
)}
<button
type="button"
className="admin-secondary-btn"
onClick={handleBack}
>
{t.back}
</button>
</div>
</div>
</section>
);
}

const handleSubmit = async (e) => {
e.preventDefault();
setErrorMsg("");
setSuccessMsg("");

const cleanTitle = productName.trim();
const numericPrice = Number(price);
const numericStock = Math.max(1, Number(stock) || 1);

if (!cleanTitle) {
  setErrorMsg(t.errName);
  return;
}
if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
  setErrorMsg(t.errPrice);
  return;
}

const cleanImage = imageUrl.trim();
const cleanDesc = description.trim();

const newProduct = {
  name: cleanTitle,
  title: {
    ru: cleanTitle,
    kg: cleanTitle,
    en: cleanTitle,
  },
  title_ru: cleanTitle,
  title_kg: cleanTitle,
  title_en: cleanTitle,
  category,
  price: numericPrice,
  stock: numericStock,
  in_stock: numericStock > 0,
  image: cleanImage || null,
  image_url: cleanImage || null,
  description: cleanDesc,
  isCustom: true,
};

try {
  setSubmitting(true);
  if (onAddProduct) {
    await onAddProduct(newProduct);
  }
  setProductName("");
  setPrice("");
  setStock("10");
  setImageUrl("");
  setDescription("");
  setSuccessMsg(t.savedMsg);
} catch (err) {
  console.error("Failed to save product:", err);
  setErrorMsg(err?.message || t.errSave);
} finally {
  setSubmitting(false);
}
};

return (
<section className="admin-page">
<div className="admin-wrap">
<div className="admin-top-bar">
<button
type="button"
className="admin-secondary-btn"
onClick={handleBack}
>
{"← " + t.back}
</button>
</div>

    <div className="admin-form-card">
      <h1 className="admin-title">{t.title}</h1>
      <p className="admin-subtitle">{t.subtitle}</p>

      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="admin-field">
          <label className="admin-label">{t.nameLabel} *</label>
          <input
            type="text"
            className="admin-input"
            placeholder={t.namePh}
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            required
          />
        </div>

        <div className="admin-row-2">
          <div className="admin-field">
            <label className="admin-label">{t.categoryLabel}</label>
            <select
              className="admin-input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="cosmetics">{t.catCosmetics}</option>
              <option value="home">{t.catHome}</option>
              <option value="soap">{t.catSoap}</option>
            </select>
          </div>

          <div className="admin-field">
            <label className="admin-label">{t.priceLabel} *</label>
            <input
              type="number"
              min="1"
              step="any"
              className="admin-input"
              placeholder={t.pricePh}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="admin-row-2">
          <div className="admin-field">
            <label className="admin-label">{t.stockLabel}</label>
            <input
              type="number"
              min="1"
              className="admin-input"
              placeholder={t.stockPh}
              value={stock}
              onChange={(e) => setStock(e.target.value)}
            />
          </div>

          <div className="admin-field">
            <label className="admin-label">{t.imageLabel}</label>
            <input
              type="text"
              className="admin-input"
              placeholder={t.imagePh}
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </div>
        </div>

        <div className="admin-field">
          <label className="admin-label">{t.descLabel}</label>
          <textarea
            rows="3"
            className="admin-input admin-textarea"
            placeholder={t.descPh}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          /></div>

        {errorMsg && <p className="admin-error">{errorMsg}</p>}
        {successMsg && <p className="admin-success">{successMsg}</p>}

        <button
          type="submit"
          className="admin-primary-btn"
          disabled={submitting}
        >
          {submitting ? t.savingBtn : t.submitBtn}
        </button>
      </form>
    </div>
  </div>
</section>
);
}

export default AddProductPage;