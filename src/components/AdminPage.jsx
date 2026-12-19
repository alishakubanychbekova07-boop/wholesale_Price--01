import React, { useState } from "react";
import "./AdminPage.css";

const CUSTOM_PRODUCTS_KEY = "opt01_custom_products_v1";

const TEXT = {
ru: {
back: "Назад",
deniedTitle: "Доступ запрещён",
deniedDesc:
"Раздел администратора доступен только сотрудникам с правами администратора.",
toProfile: "Перейти в профиль",
title: "Панель администратора",
subtitle: "Управление товарами и витриной «Оптовые цены 01»",
addProductBtn: "+ Добавить товар",
statCustomProducts: "Товаров в базе / списке",
statRole: "Статус доступа",
roleAdmin: "Администратор",
listTitle: "Товары магазина",
emptyList: "Пока нет товаров. Нажмите «+ Добавить товар».",
colName: "Название",
colCategory: "Категория",
colPrice: "Оптовая цена",
colStock: "Остаток",
colActions: "Действие",
editBtn: "Редактировать",
saveBtn: "Сохранить",
cancelBtn: "Отмена",
deleteBtn: "Удалить",
},
kg: {
back: "Артка",
deniedTitle: "Кирүүгө тыюу салынган",
deniedDesc:
"Администратор бөлүмү администратор укугу бар колдонуучуларга гана ачык.",
toProfile: "Профилге өтүү",
title: "Администратор панели",
subtitle: "«Оптовые цены 01» товарларын жана витринасын башкаруу",
addProductBtn: "+ Товар кошуу",
statCustomProducts: "Товарлардын саны",
statRole: "Кирүү статусу",
roleAdmin: "Администратор",
listTitle: "Дүкөндүн товарлары",
emptyList: "Азырынча товарлар жок. «+ Товар кошуу» баскычын басыңыз.",
colName: "Аталышы",
colCategory: "Категория",
colPrice: "Дүң баасы",
colStock: "Калдыгы",
colActions: "Аракет",
editBtn: "Өзгөртүү",
saveBtn: "Сактоо",
cancelBtn: "Жокко чыгаруу",
deleteBtn: "Өчүрүү",
},
en: {
back: "Back",
deniedTitle: "Access denied",
deniedDesc:
"The admin section is available only to users with administrator privileges.",
toProfile: "Go to profile",
title: "Admin panel",
subtitle: "Manage products and storefront for «Оптовые цены 01»",
addProductBtn: "+ Add product",
statCustomProducts: "Products count",
statRole: "Access status",
roleAdmin: "Administrator",
listTitle: "Store products",
emptyList: "No products yet. Click «+ Add product» to create one.",
colName: "Title",
colCategory: "Category",
colPrice: "Wholesale price",
colStock: "Stock",
colActions: "Action",
editBtn: "Edit",
saveBtn: "Save",
cancelBtn: "Cancel",
deleteBtn: "Delete",
},
};

function AdminPage({
lang = "ru",
user,
customProducts = [],
onUpdateProduct,
onDeleteProduct,
onGoToAddProduct,
onGoToProfile,
onBack,
}) {
const t = TEXT[lang] || TEXT.ru;
const isAdmin = user?.role === "admin";

const [editingId, setEditingId] = useState(null);
const [formData, setFormData] = useState({
name: "",
category: "cosmetics",
price: "",
stock: "",
});
const [saving, setSaving] = useState(false);

const handleBack = () => {
if (onBack) return onBack();
window.history.back();
};

const startEdit = (item) => {
const title =
item.title?.[lang] ||
item.title?.ru ||
item.title_ru ||
item.name ||
"";
const stockValue = item.stock ?? (item.in_stock === false ? 0 : 1);

setEditingId(item.id);
setFormData({
  name: title,
  category: item.category || "cosmetics",
  price: String(item.price ?? 0),
  stock: String(stockValue),
});
};

const cancelEdit = () => {
setEditingId(null);
setSaving(false);
};

const handleSave = async (item) => {
if (!onUpdateProduct) return;
setSaving(true);
try {
const nextName = formData.name.trim() ||  item.name || "";
const nextStock = Math.max(0, Number(formData.stock) || 0);
await onUpdateProduct(item.id, {
...item,
name: nextName,
title_ru: nextName,
title_kg: item.title_kg || nextName,
title_en: item.title_en || nextName,
category: formData.category.trim() || item.category || "cosmetics",
price: Math.max(0, Number(formData.price) || 0),
stock: nextStock,
in_stock: nextStock > 0,
});
setEditingId(null);
} finally {
setSaving(false);
}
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
)}<button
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
{"← " + t.back}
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

      {customProducts.length === 0 ? (
        <p className="admin-empty">{t.emptyList}</p>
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
              {customProducts.map((item) => {
                const isEditing = editingId === item.id;
                const title =
                  item.title?.[lang] ||
                  item.title?.ru ||
                  item.title_ru ||
                  item.name ||
                  "";
                const stockValue =
                  item.stock ?? (item.in_stock === false ? 0 : 1);

                return (
                  <tr key={item.id}>
                    <td>
                      {isEditing ? (
                        <input
                          type="text"
                          className="admin-edit-input"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              name: e.target.value,
                            }))
                          }
                        />
                      ) : (
                        title
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          type="text"
                          className="admin-edit-input"
                          value={formData.category}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              category: e.target.value,
                            }))
                          }
                        />
                      ) : (
                        item.category
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          type="number"
                          min="0"
                          className="admin-edit-input"
                          value={formData.price}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              price: e.target.value,
                            }))
                          }
                        />
                 ) : (
  <>{item.price} сом</>
)}
       
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          type="number"
                          min="0"
                          className="admin-edit-input"
                          value={formData.stock}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              stock: e.target.value,
                            }))
                          }
                        />
                      ) : (
                        stockValue
                      )}
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 8 }}>
                        {isEditing ? (
                          <>
                            <button
                              type="button"
                              className="admin-primary-btn"
                              disabled={saving}
                              onClick={() => handleSave(item)}
                            >
                              {t.saveBtn}
                            </button>
                            <button
                              type="button"
                              className="admin-secondary-btn"
                              disabled={saving}
                              onClick={cancelEdit}
                            >
                              {t.cancelBtn}
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              className="admin-secondary-btn"
                              onClick={() => startEdit(item)}
                            >
                              {t.editBtn}
                            </button>
                            <button
                              type="button"
                              className="admin-delete-btn"
                              onClick={() =>
                                onDeleteProduct && onDeleteProduct(item.id)
                              }
                            >
                              {t.deleteBtn}
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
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