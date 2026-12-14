import React, { useEffect, useState } from "react";
import "./CatalogPage.css";
import "./ProfilePage.css";

const USER_STORAGE_KEY = "opt01_user_v1";
const DEMO_GOOGLE_ACCOUNTS = [
{
name: "Alisha",
email: "Alisha@gmail.com",
phone: "+996 700 855 307",
},
{
name: "Бегимай Чекирова",
email: "begymai.k@gmail.com",
phone: "+996 555 412 890",
},
];
const TEXT = {
ru: {
back: "Назад",
loginTitle: "Войти в аккаунт",
loginSubtitle: "Добро пожаловать!",
registerTitle: "Создать аккаунт",
registerSubtitle: "Зарегистрируйтесь для быстрых заказов и броней",
nameLabel: "Имя",
namePh: "Например: Alisha",
emailLabel: "Email",
emailPh: "Alisha@gmail.com",
phoneLabel: "Телефон",
phonePh: "+996 700 855 307",
contactLabel: "Телефон или Email",
contactPh: "+996 XXX XXX XXX или email",
passwordLabel: "Пароль",
passwordPh: "Введите пароль",
forgotPassword: "Забыли пароль?",
resetNotice: "Инструкция по восстановлению отправлена на указанный контакт.",
loginBtn: "Войти",
registerBtn: "Зарегистрироваться",
googleBtn: "Войти через Google",
googleModalTitle: "Выберите аккаунт",
googleModalSub: "чтобы продолжить работу с «Оптовые цены 01»",
useAnotherAccount: "Использовать другой аккаунт",
googleContinueBtn: "Продолжить",
cancelBtn: "Отмена",
noAccount: "Нет аккаунта?",
toRegister: "Зарегистрироваться",
hasAccount: "Уже есть аккаунт?",
toLogin: "Войти",
profileTitle: "Профиль",
roleBuyer: "Покупатель",
navOrders: "Мои заказы",
navNotifications: "Уведомления",
navSettings: "Настройки профиля",
navFavorites: "Избранное",
navLogout: "Выйти",
editProfile: "Изменить профиль",
saveProfile: "Сохранить",
cancelEdit: "Отмена",
accountInfoTitle: "Информация об аккаунте",
accountTypeLabel: "Тип аккаунта",
accountTypeValue: "Покупатель",
cityLabel: "Город",
cityValue: "Бишкек",
installTitle: "Оптовые цены 01",
installDesc: "Установите приложение для быстрого доступа",
installBtn: "Установить",
installDone: "Ярлык добавлен в сохранённые настройки браузера.",
settingsSaved: "Данные профиля обновлены.",
},
kg: {
back: "Артка",
loginTitle: "Аккаунтка кирүү",
loginSubtitle: "Кош келиңиз!",
registerTitle: "Аккаунт түзүү",
registerSubtitle: "Тез буйрутма жана брондоо үчүн катталыңыз",
nameLabel: "Аты",
namePh: "Мисалы: Alisha",
emailLabel: "Email",
emailPh: "Alisha@gmail.com",
phoneLabel: "Телефон",
phonePh: "+996 700 855 307",
contactLabel: "Телефон же Email",
contactPh: "+996 XXX XXX XXX же email",
passwordLabel: "Сырсөз",
passwordPh: "Сырсөздү жазыңыз",
forgotPassword: "Сырсөздү унуттуңузбу?",
resetNotice: "Калыбына келтирүү маалыматы көрсөтүлгөн байланышка жөнөтүлдү.",
loginBtn: "Кирүү",
registerBtn: "Катталуу",
googleBtn: "Google аркылуу кирүү",
googleModalTitle: "Аккаунтту тандаңыз",
googleModalSub: "«Оптовые цены 01» сервисине өтүү үчүн",
useAnotherAccount: "Башка аккаунтту колдонуу",
googleContinueBtn: "Улантуу",
cancelBtn: "Жабуу",
noAccount: "Аккаунтуңуз жокпу?",
toRegister: "Катталуу",
hasAccount: "Аккаунтуңуз барбы?",
toLogin: "Кирүү",
profileTitle: "Профиль",
roleBuyer: "Сатып алуучу",
navOrders: "Буйрутмаларым",
navNotifications: "Билдирмелер",
navSettings: "Профиль жөндөөлөрү",
navFavorites: "Тандалгандар",
navLogout: "Чыгуу",
editProfile: "Профилди өзгөртүү",
saveProfile: "Сактоо",
cancelEdit: "Жокко чыгаруу",
accountInfoTitle: "Аккаунт жөнүндө маалымат",
accountTypeLabel: "Аккаунт түрү",
accountTypeValue: "Сатып алуучу",
cityLabel: "Шаар",
cityValue: "Бишкек",
installTitle: "Оптовые цены 01",
installDesc: "Тез кирүү үчүн тиркемени орнотуңуз",
installBtn: "Орнотуу",
installDone: "Маалымат сакталды.",
settingsSaved: "Профиль маалыматтары жаңыртылды.",
},
en: {
back: "Back",
loginTitle: "Sign in to account",
loginSubtitle: "Welcome back!",
registerTitle: "Create an account",
registerSubtitle: "Sign up for faster orders and store reservations",
nameLabel: "Name",
namePh: "e.g. Alisha",
emailLabel: "Email",
emailPh: "Alisha@gmail.com",
phoneLabel: "Phone",
phonePh: "+996 700 855 307",
contactLabel: "Phone or Email",
contactPh: "+996 XXX XXX XXX or email",
passwordLabel: "Password",
passwordPh: "Enter password",
forgotPassword: "Forgot password?",resetNotice: "Recovery instructions have been sent to your contact.",
loginBtn: "Sign in",
registerBtn: "Sign up",
googleBtn: "Continue with Google",
googleModalTitle: "Choose an account",
googleModalSub: "to continue to «Оптовые цены 01»",
useAnotherAccount: "Use another account",
googleContinueBtn: "Continue",
cancelBtn: "Cancel",
noAccount: "Don't have an account?",
toRegister: "Sign up",
hasAccount: "Already have an account?",
toLogin: "Sign in",
profileTitle: "Profile",
roleBuyer: "Buyer",
navOrders: "My orders",
navNotifications: "Notifications",
navSettings: "Profile settings",
navFavorites: "Favorites",
navLogout: "Sign out",
editProfile: "Edit profile",
saveProfile: "Save",
cancelEdit: "Cancel",
accountInfoTitle: "Account information",
accountTypeLabel: "Account type",
accountTypeValue: "Buyer",
cityLabel: "City",
cityValue: "Bishkek",
installTitle: "Оптовые цены 01",
installDesc: "Install the app for quick access",
installBtn: "Install",
installDone: "Quick access note saved.",
settingsSaved: "Profile details updated.",
},
};

function readSavedUser() {
try {
const raw = localStorage.getItem(USER_STORAGE_KEY);
return raw ? JSON.parse(raw) : null;
} catch {
return null;
}
}

function ProfilePage({
lang = "ru",
logoSrc,
onBack,
onGoToOrders,
onGoToNotifications,
onGoToFavorites,
}) {
const t = TEXT[lang] || TEXT.ru;
const [user, setUser] = useState(readSavedUser);
const [mode, setMode] = useState("login");
const [name, setName] = useState("");
const [contact, setContact] = useState("");
const [password, setPassword] = useState("");
const [showPassword, setShowPassword] = useState(false);
const [resetSent, setResetSent] = useState(false);

const [googleModalOpen, setGoogleModalOpen] = useState(false);
const [customGoogleMode, setCustomGoogleMode] = useState(false);
const [customGoogleName, setCustomGoogleName] = useState("");
const [customGoogleEmail, setCustomGoogleEmail] = useState("");

const [activeSubTab, setActiveSubTab] = useState("overview");
const [isEditing, setIsEditing] = useState(false);
const [draftName, setDraftName] = useState("");
const [draftEmail, setDraftEmail] = useState("");
const [draftPhone, setDraftPhone] = useState("");
const [savedNotice, setSavedNotice] = useState("");
const [installNotice, setInstallNotice] = useState(false);

useEffect(() => {
try {
if (user) {
localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
} else {
localStorage.removeItem(USER_STORAGE_KEY);
}
} catch {}
}, [user]);

const applyLoggedInUser = (profile) => {
setUser(profile);
setDraftName(profile.name);
setDraftEmail(profile.email);
setDraftPhone(profile.phone);
setActiveSubTab("overview");
setIsEditing(false);
setGoogleModalOpen(false);
setCustomGoogleMode(false);
setCustomGoogleName("");
setCustomGoogleEmail("");
setPassword("");
setResetSent(false);
};
const buildUserProfile = (rawName, rawContact) => {
const clean = rawContact.trim();
const isEmail = clean.includes("@");
const fallbackName = isEmail ? clean.split("@")[0] : clean;
return {
name: (rawName || fallbackName || "Alisha").trim(),
  email: isEmail ? clean : "Alisha@gmail.com",
  phone: !isEmail && clean ? clean : "+996 700 855 307",
};
};

const handleAuthSubmit = (e) => {
e.preventDefault();
if (!contact.trim() || !password.trim()) return;
applyLoggedInUser(buildUserProfile(name, contact));
};

const handleSelectGoogleAccount = (acc) => {
applyLoggedInUser({
name: acc.name,
email: acc.email,
phone: acc.phone || "+996 700 855 307",
});
};

const handleCustomGoogleSubmit = (e) => {
    e.preventDefault();
    const googleEmail = customGoogleEmail.trim();
    if (!googleEmail) return;
    const derivedName =
      customGoogleName.trim() || googleEmail.split("@")[0] || "Google User";
    applyLoggedInUser({
      name: derivedName,
      email: googleEmail,
      phone: "+996 700 855 307",
    });
  };

const handleLogout = () => {
setUser(null);
setMode("login");
setPassword("");
setResetSent(false);
setIsEditing(false);
setSavedNotice("");
};

const startEditing = () => {
if (!user) return;
setDraftName(user.name || "");
setDraftEmail(user.email || "");
setDraftPhone(user.phone || "");
setIsEditing(true);setSavedNotice("");
};

const handleSaveProfile = (e) => {
e.preventDefault();
const updated = {
name: draftName.trim() || user.name,
email: draftEmail.trim() || user.email,
phone: draftPhone.trim() || user.phone,
};
setUser(updated);
setIsEditing(false);
setActiveSubTab("overview");
setSavedNotice(t.settingsSaved);
};

return (
<div className="catalog-page profile-page">
<div className="catalog-wrap">
<button
type="button"
className="back-btn"
onClick={() => (onBack ? onBack() : window.history.back())}
>
← {t.back}
</button>

    {user ? (
      <div className="account-layout">
        <aside className="account-sidebar">
          <div className="account-mini-card">
            <div className="account-mini-avatar">
              {(user.name || "U").slice(0, 1).toUpperCase()}
            </div>
            <div className="account-mini-meta">
              <div className="account-mini-name">{user.name}</div>
              <div className="account-mini-phone">{user.phone}</div>
            </div>
          </div>

          <nav className="account-menu">
            <button
              type="button"
              className="account-menu-item"
              onClick={() =>
                onGoToOrders ? onGoToOrders() : setActiveSubTab("overview")
              }
            >
              <span>📦</span>
              <span>{t.navOrders}</span>
            </button>

            <button
              type="button"
              className="account-menu-item"
              onClick={() =>
                onGoToNotifications
                  ? onGoToNotifications()
                  : setActiveSubTab("overview")
              }
            >
              <span>🔔</span>
              <span>{t.navNotifications}</span>
            </button>

            <button
              type="button"
              className={`account-menu-item ${
                activeSubTab === "settings" ? "is-active" : ""
              }`}
              onClick={() => {
                setActiveSubTab("settings");
                startEditing();
              }}
            >
              <span>⚙️</span>
              <span>{t.navSettings}</span>
            </button>

            <button
              type="button"
              className="account-menu-item"
              onClick={() =>
                onGoToFavorites ? onGoToFavorites() : setActiveSubTab("overview")
              }
            >
              <span>♡</span>
              <span>{t.navFavorites}</span>
            </button>

            <button
              type="button"
              className="account-menu-item is-logout"
              onClick={handleLogout}
            >
              <span>↪</span>
              <span>{t.navLogout}</span>
            </button>
          </nav>

          <div className="install-card">
            <div className="install-card-top">
              {logoSrc ? (
                <img src={logoSrc} alt="Opt01" className="install-card-logo" />
              ) : (
                <span className="install-card-badge">01</span>
              )}
              <div>
                <div className="install-card-title">{t.installTitle}</div>
                <div className="install-card-desc">{t.installDesc}</div>
              </div>
            </div>
            <button
              type="button"
              className="install-card-btn"
              onClick={() => setInstallNotice(true)}
            >
              ↓ {t.installBtn}
            </button>
            {installNotice && (
              <p className="install-card-note">{t.installDone}</p>
            )}
          </div>
        </aside>

        <section className="account-main-card">
          <div className="account-main-header">
            <h1 className="account-page-title">{t.profileTitle}</h1>

            {!isEditing && (
              <button
                type="button"
                className="edit-profile-btn"
                onClick={startEditing}
              >
                ✎ {t.editProfile}
              </button>
            )}
          </div>{savedNotice && <p className="profile-saved-note">{savedNotice}</p>}

          {isEditing || activeSubTab === "settings" ? (
            <form className="profile-edit-form" onSubmit={handleSaveProfile}>
              <div className="auth-field">
                <label className="auth-label">{t.nameLabel}</label>
                <input
                  type="text"
                  className="auth-input"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  required
                />
              </div>

              <div className="auth-field">
                <label className="auth-label">{t.emailLabel}</label>
                <input
                  type="email"
                  className="auth-input"
                  value={draftEmail}
                  onChange={(e) => setDraftEmail(e.target.value)}
                />
              </div>

              <div className="auth-field">
                <label className="auth-label">{t.phoneLabel}</label>
                <input
                  type="text"
                  className="auth-input"
                  value={draftPhone}
                  onChange={(e) => setDraftPhone(e.target.value)}
                />
              </div>

              <div className="profile-edit-actions">
                <button type="submit" className="auth-submit-btn">
                  {t.saveProfile}
                </button>
                <button
                  type="button"
                  className="profile-cancel-btn"
                  onClick={() => {
                    setIsEditing(false);
                    setActiveSubTab("overview");
                  }}
                >
                  {t.cancelEdit}
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="account-hero-row">
                <div className="account-big-avatar">
                  {(user.name || "U").slice(0, 1).toUpperCase()}
                </div>
                <div className="account-hero-details">
                  <h2 className="account-user-name">{user.name}</h2>
                  <div className="account-contact-line">
                    <span>✉</span>
                    <span>{user.email}</span>
                  </div>
                  <div className="account-contact-line">
                    <span>📞</span>
                    <span>{user.phone}</span>
                  </div>
                  <span className="account-role-pill">○ {t.roleBuyer}</span>
                </div>
              </div>

              <div className="account-info-section">
                <h3 className="account-info-heading">{t.accountInfoTitle}</h3>

                <div className="account-info-row">
                  <span className="account-info-key">{t.accountTypeLabel}</span>
                  <span className="account-info-val">{t.accountTypeValue}</span>
                </div>

                <div className="account-info-row">
                  <span className="account-info-key">{t.cityLabel}</span>
                  <span className="account-info-val">{t.cityValue}</span>
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    ) : (
      <div className="profile-auth-center">
        <div className="auth-card">
          <div className="auth-brand-top">
            {logoSrc ? (
              <img src={logoSrc} alt="Opt01" className="auth-logo-img" />
            ) : (
              <span className="auth-logo-badge">01</span>
            )}
            <h1 className="auth-title">
              {mode === "login" ? t.loginTitle : t.registerTitle}
            </h1>
            <p className="auth-subtitle">
              {mode === "login" ? t.loginSubtitle : t.registerSubtitle}
            </p>
          </div>

          <form className="auth-form" onSubmit={handleAuthSubmit}>
            {mode === "register" && (
              <div className="auth-field"><label className="auth-label">
                  {t.nameLabel} <span className="auth-req">*</span>
                </label>
                <input
                  type="text"
                  className="auth-input"
                  placeholder={t.namePh}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="auth-field">
              <label className="auth-label">
                {t.contactLabel} <span className="auth-req">*</span>
              </label>
              <input
                type="text"
                className="auth-input"
                placeholder={t.contactPh}
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label className="auth-label">
                {t.passwordLabel} <span className="auth-req">*</span>
              </label>
              <div className="auth-password-wrap">
                <input
                  type={showPassword ? "text" : "password"}
                  className="auth-input auth-password-input"
                  placeholder={t.passwordPh}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "🙈" : "👁"}
                </button>
              </div>

              {mode === "login" && (
                <div className="auth-forgot-row">
                  <button
                    type="button"
                    className="auth-link-btn"
                    onClick={() => setResetSent(true)}
                  >
                    {t.forgotPassword}
                  </button>
                </div>
              )}

              {resetSent && <p className="auth-notice">{t.resetNotice}</p>}
            </div>

            <button type="submit" className="auth-submit-btn">
              {mode === "login" ? t.loginBtn : t.registerBtn}
            </button>
          </form>

          <button
            type="button"
            className="auth-google-btn"
            onClick={() => {
              setCustomGoogleMode(false);
              setGoogleModalOpen(true);
            }}
          >
            <span className="auth-google-g">G</span>
            <span>{t.googleBtn}</span>
          </button>

          <div className="auth-switch-row">
            {mode === "login" ? (
              <>
                <span>{t.noAccount}</span>
                <button
                  type="button"
                  className="auth-link-btn is-bold"
                  onClick={() => {
                    setMode("register");
                    setResetSent(false);
                  }}
                >
                  {t.toRegister}
                </button>
              </>
            ) : (
              <>
                <span>{t.hasAccount}</span>
                <button
                  type="button"
                  className="auth-link-btn is-bold"
                  onClick={() => {
                    setMode("login");
                    setResetSent(false);
                  }}
                >
                  {t.toLogin}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    )}

    {googleModalOpen && (
      <div
        className="google-modal-backdrop"
        onClick={() => setGoogleModalOpen(false)}
      >
        <div
          className="google-modal-card"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="google-modal-top"><span className="google-modal-g">G</span>
            <h2 className="google-modal-title">{t.googleModalTitle}</h2>
            <p className="google-modal-sub">{t.googleModalSub}</p>
          </div>

          {customGoogleMode ? (
            <form className="auth-form" onSubmit={handleCustomGoogleSubmit}>
              <div className="auth-field">
                <label className="auth-label">{t.nameLabel}</label>
                <input
                  type="text"
                  className="auth-input"
                  placeholder={t.namePh}
                  value={customGoogleName}
                  onChange={(e) => setCustomGoogleName(e.target.value)}
                />
              </div>
              <div className="auth-field">
                <label className="auth-label">
                  {t.emailLabel} <span className="auth-req">*</span>
                </label>
                <input
                  type="email"
                  className="auth-input"
                  placeholder="user@gmail.com"
                  value={customGoogleEmail}
                  onChange={(e) => setCustomGoogleEmail(e.target.value)}
                  required
                />
              </div>
              <div className="google-modal-actions">
                <button type="submit" className="auth-submit-btn">
                  {t.googleContinueBtn}
                </button>
                <button
                  type="button"
                  className="profile-cancel-btn"
                  onClick={() => setCustomGoogleMode(false)}
                >
                  {t.back}
                </button>
              </div>
            </form>
          ) : (
            <div className="google-accounts-list">
              {DEMO_GOOGLE_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  className="google-account-row"
                  onClick={() => handleSelectGoogleAccount(acc)}
                >
                  <span className="google-acc-avatar">
                    {acc.name.slice(0, 1).toUpperCase()}
                  </span>
                  <span className="google-acc-text">
                    <strong className="google-acc-name">{acc.name}</strong>
                    <span className="google-acc-email">{acc.email}</span>
                  </span>
                </button>
              ))}

              <button
                type="button"
                className="google-account-row is-another"
                onClick={() => setCustomGoogleMode(true)}
              >
                <span className="google-acc-avatar is-alt">+</span>
                <span className="google-acc-text">
                  <strong className="google-acc-name">
                    {t.useAnotherAccount}
                  </strong>
                </span>
              </button>
            </div>
          )}

          <button
            type="button"
            className="google-modal-close"
            onClick={() => setGoogleModalOpen(false)}
          >
            {t.cancelBtn}
          </button>
        </div>
      </div>
    )}
  </div>
</div>
);
}

export default ProfilePage;