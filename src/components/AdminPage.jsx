import React from "react";
import './AdminPage.css'

const CUSTOM_PRODUCTS_KEY = "opt01_custom_products_v1";

const TEXT = {
ru: {
back: "Назад",
deniedTitle: "Доступ запрещён",
deniedDesc: "Раздел администратора доступен только сотрудникам с правами администратора.",
toProfile: "Перейти в профиль",
title: "Панель администратора",
subtitle: "Управление товарами и витриной «Оптовые цены 01»",
addProductBtn: "+ Добавить товар",
statCustomProducts: "Добавлено товаров",
statRole: "Статус доступа",
roleAdmin: "Администратор",
listTitle: "Пользовательские товары (localStorage)",
emptyList: "Пока нет товаров, добавленных через форму. Нажмите «+ Добавить товар».",
colName: "Название",
colCategory: "Категория",
colPrice: "Оптовая цена",
colStock: "Остаток",
colActions: "Действие",
deleteBtn: "Удалить",
},
kg: {
back: "Артка",
deniedTitle: "Кирүүгө тыюу салынган",
deniedDesc: "Администратор бөлүмү администратор укугу бар колдонуучуларга гана ачык.",
toProfile: "Профилге өтүү",
title: "Администратор панели",
subtitle: "«Оптовые цены 01» товарларын жана витринасын башкаруу",
addProductBtn: "+ Товар кошуу",
statCustomProducts: "Кошулган товарлар",
statRole: "Кирүү статусу",
roleAdmin: "Администратор",
listTitle: "Кошулган товарлар (localStorage)",
emptyList: "Азырынча форма аркылуу кошулган товарлар жок. «+ Товар кошуу» баскычын басыңыз.",
colName: "Аталышы",
colCategory: "Категория",
colPrice: "Дүң баасы",
colStock: "Калдыгы",
colActions: "Аракет",
deleteBtn: "Өчүрүү",
},
en: {
back: "Back",
deniedTitle: "Access denied",
deniedDesc: "The admin section is available only to users with administrator privileges.",
toProfile: "Go to profile",
title: "Admin panel",
subtitle: "Manage products and storefront for «Оптовые цены 01»",
addProductBtn: "+ Add product",
statCustomProducts: "Added products",
statRole: "Access status",
roleAdmin: "Administrator",
listTitle: "Custom products (localStorage)",
emptyList: "No custom products added yet. Click «+ Add product» to create one.",
colName: "Title",
colCategory: "Category",
colPrice: "Wholesale price",
colStock: "Stock",
colActions: "Action",
deleteBtn: "Delete",
},
};

function AdminPage({
lang = "ru",
user,
customProducts = [],
onDeleteProduct,
onGoToAddProduct,
onGoToProfile,
onBack,
}) {
const t = TEXT[lang] || TEXT.ru;
const isAdmin = user?.role === "admin";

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

return (
<section className="admin-page">
<div className="admin-wrap">
<div className="admin-top-bar">
<button
type="button"
className="admin-secondary-btn"
onClick={handleBack}
>
← {t.back}
</button>

      {onGoToAddProduct && (
        <button
          type="button"
          className="admin-primary-btn"
          onClick={onGoToAddProduct}
        >
          {t.addProductBtn}
        </button>
      )}
    </div>

    <div className="admin-header">
      <div>
        <h1 className="admin-title">{t.title}</h1>
        <p className="admin-subtitle">{t.subtitle}</p>
      </div>
    </div>

    <div className="admin-stats-grid">
      <div className="admin-stat-card">
        <span className="admin-stat-label">{t.statCustomProducts}</span>
        <strong className="admin-stat-value">{customProducts.length}</strong>
      </div>
      <div className="admin-stat-card">
        <span className="admin-stat-label">{t.statRole}</span>
        <strong className="admin-stat-value">{t.roleAdmin}</strong>
      </div>
    </div>

    <div className="admin-table-card">
      <h2 className="admin-section-title">{t.listTitle}</h2>

      {customProducts.length === 0 ? (<p className="admin-empty">{t.emptyList}</p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>{t.colName}</th>
                <th>{t.colCategory}</th>
                <th>{t.colPrice}</th>
                <th>{t.colStock}</th>
                <th>{t.colActions}</th>
              </tr>
            </thead>
            <tbody>
              {customProducts.map((item) => (
                <tr key={item.id}>
                  <td>{item.title?.[lang] || item.title?.ru || item.name}</td>
                  <td>{item.category}</td>
                  <td>{item.price} сом</td>
                  <td>{item.stock ?? 1}</td>
                  <td>
                    <button
                      type="button"
                      className="admin-delete-btn"
                      onClick={() => onDeleteProduct && onDeleteProduct(item.id)}
                    >
                      {t.deleteBtn}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  </div>
</section>
);
}

export { CUSTOM_PRODUCTS_KEY };
export default AdminPage;