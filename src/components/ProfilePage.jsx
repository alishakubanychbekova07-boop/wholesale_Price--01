import React, { useEffect, useRef, useState } from "react";
import "./CatalogPage.css";
import "./ProfilePage.css";

const USER_STORAGE_KEY = "opt01_user_v1";
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";
const TELEGRAM_BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN || "";
const TELEGRAM_CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID || "";
const ADMIN_EMAILS = [
"alishakubanychbekova07@gmail.com",
"admin@opt01.kg",
];
const DEMO_GOOGLE_ACCOUNTS = [
{
name: "Alisha",
email: "alishakubanychbekova07@gmail.com",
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
emailPh: "alishakubanychbekova07@gmail.com",
phoneLabel: "Телефон",
phonePh: "+996 700 855 307",
contactLabel: "Телефон или Email",
contactPh: "+996 XXX XXX XXX или email",
passwordLabel: "Пароль",
passwordPh: "Введите пароль",
showPass: "Показать",
hidePass: "Скрыть",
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
roleAdmin: "Администратор",
adminPanelBtn: "Администратор",
addProductBtn: "Добавление товара",
tgTestBtn: "Отправить тест в Telegram",
tgSentOk: "Сообщение отправлено в Telegram.",
tgSentErr:
"Не удалось отправить в Telegram. Проверьте VITE_TELEGRAM_BOT_TOKEN и VITE_TELEGRAM_CHAT_ID в .env.",
phoneLettersErr:
"В номере телефона нельзя использовать буквы — только цифры, пробелы, +, -, ()",
phoneInvalidErr: "Введите корректный номер телефона (минимум 7 цифр).",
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
emailPh: "alishakubanychbekova07@gmail.com",
phoneLabel: "Телефон",
phonePh: "+996 700 855 307",
contactLabel: "Телефон же Email",
contactPh: "+996 XXX XXX XXX же email",
passwordLabel: "Сырсөз",
passwordPh: "Сырсөздү жазыңыз",
showPass: "Көрсөтүү",
hidePass: "Жашыруу",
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
roleAdmin: "Администратор",
adminPanelBtn: "Администратор",
addProductBtn: "Товар кошуу",
tgTestBtn: "Telegram'га тест жөнөтүү",
tgSentOk: "Билдирүү Telegram'га жөнөтүлдү.",
tgSentErr:
"Telegram'га жөнөтүлбөдү. .env файлындагы токен менен chat_id текшериңиз.",
phoneLettersErr:
"Телефон номерине тамга жазууга болбойт — сандар, боштук, +, -, () гана.",
phoneInvalidErr: "Туура телефон номерин жазыңыз (кеминде 7 сан).",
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
emailPh: "alishakubanychbekova07@gmail.com",
phoneLabel: "Phone",
phonePh: "+996 700 855 307",
contactLabel: "Phone or Email",
contactPh: "+996 XXX XXX XXX or email",
passwordLabel: "Password",
passwordPh: "Enter password",
showPass: "Show",
hidePass: "Hide",
forgotPassword: "Forgot password?",
resetNotice: "Recovery instructions have been sent to your contact.",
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
roleAdmin: "Administrator",
adminPanelBtn: "Admin",
addProductBtn: "Add product",
tgTestBtn: "Send test to Telegram",
tgSentOk: "Message sent to Telegram.",
tgSentErr:
"Failed to send to Telegram. Check VITE_TELEGRAM_BOT_TOKEN and VITE_TELEGRAM_CHAT_ID in .env.",
phoneLettersErr:
"Letters are not allowed in phone numbers — use digits, spaces, +, -, () only.",
phoneInvalidErr: "Please enter a valid phone number (at least 7 digits).",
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

function resolveRole(email, existingRole) {
if (existingRole === "admin") return "admin";
const normalized = String(email || "").trim().toLowerCase();
return ADMIN_EMAILS.includes(normalized) ? "admin" : "buyer";
}

function validatePhoneValue(value, t) {
const trimmed = String(value || "").trim();
if (!trimmed) return "";
if (/[a-zA-Zа-яА-ЯёЁңөүҢӨҮ]/.test(trimmed)) {
return t.phoneLettersErr;
}
if (!/^[+\d\s()-]+$/.test(trimmed)) {
return t.phoneLettersErr;
}
const digitsCount = trimmed.replace(/\D/g, "").length;
if (digitsCount < 7) {
return t.phoneInvalidErr;
}
return "";
}

function decodeJwtPayload(token) {
try {
const base64Url = token.split(".")[1];
if (!base64Url) return null;
const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
const jsonPayload = decodeURIComponent(
atob(base64)
.split("")
.map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
.join("")
);
return JSON.parse(jsonPayload);
} catch {
return null;
}
}

export async function sendTelegramNotification(text) {
if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
throw new Error("Missing Telegram env variables");
}
const url =
"https://api.telegram.org/bot" + TELEGRAM_BOT_TOKEN + "/sendMessage";
const response = await fetch(url, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({
chat_id: TELEGRAM_CHAT_ID,
text,
}),
});
const data = await response.json();
if (!response.ok || !data.ok) {
throw new Error(data.description || "Telegram API error");
}
return data;
}

function ProfilePage({
lang = "ru",
logoSrc,
user: externalUser,
onUserChange,
onBack,
onGoToOrders,
onGoToNotifications,
onGoToFavorites,
onGoToAdmin,
onGoToAddProduct,
}) {
const t = TEXT[lang] || TEXT.ru;
const [internalUser, setInternalUser] = useState(readSavedUser);
const user = externalUser !== undefined ? externalUser : internalUser;

const setUser = (nextUser) => {
const resolved =
typeof nextUser === "function" ? nextUser(user) : nextUser;
if (onUserChange) {
onUserChange(resolved);
} else {
setInternalUser(resolved);
}
};

const [mode, setMode] = useState("login");
const [name, setName] = useState("");
const [contact, setContact] = useState("");
const [password, setPassword] = useState("");
const [showPassword, setShowPassword] = useState(false);
const [resetSent, setResetSent] = useState(false);
const [authError, setAuthError] = useState("");

const [googleModalOpen, setGoogleModalOpen] = useState(false);
const [customGoogleMode, setCustomGoogleMode] = useState(false);
const [customGoogleName, setCustomGoogleName] = useState("");
const [customGoogleEmail, setCustomGoogleEmail] = useState("");
const googleBtnContainerRef = useRef(null);

const [activeSubTab, setActiveSubTab] = useState("overview");
const [isEditing, setIsEditing] = useState(false);
const [draftName, setDraftName] = useState("");
const [draftEmail, setDraftEmail] = useState("");
const [draftPhone, setDraftPhone] = useState("");
const [phoneError, setPhoneError] = useState("");
const [savedNotice, setSavedNotice] = useState("");
const [installNotice, setInstallNotice] = useState(false);
const [tgStatus, setTgStatus] = useState(null);

const isAdmin = resolveRole(user?.email, user?.role) === "admin";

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
const normalizedEmail = (
profile.email || "alishakubanychbekova07@gmail.com"
)
.trim()
.toLowerCase();
const fullProfile = {
...profile,
email: normalizedEmail,
role: resolveRole(normalizedEmail, profile.role),
};
setUser(fullProfile);
setDraftName(fullProfile.name || "");
setDraftEmail(fullProfile.email || "");
setDraftPhone(fullProfile.phone || "");
setPhoneError("");
setAuthError("");
setActiveSubTab("overview");
setIsEditing(false);
setGoogleModalOpen(false);
setCustomGoogleMode(false);
setCustomGoogleName("");
setCustomGoogleEmail("");
setPassword("");
setResetSent(false);
};

useEffect(() => {
if (!GOOGLE_CLIENT_ID || user) return;

const handleCredentialResponse = (response) => {
  if (!response?.credential) return;
  const payload = decodeJwtPayload(response.credential);
  if (!payload) return;

  applyLoggedInUser({
    name: payload.name || payload.given_name || "Google User",
    email: payload.email || "",
    phone: "+996 700 855 307",
    picture: payload.picture || "",
    provider: "google",
  });
};

const initGoogle = () => {
  if (!window.google?.accounts?.id) return;
  window.google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    callback: handleCredentialResponse,
  });
  if (googleBtnContainerRef.current) {
    googleBtnContainerRef.current.innerHTML = "";
    window.google.accounts.id.renderButton(googleBtnContainerRef.current, {
      theme: "outline",
      size: "large",
      text: "continue_with",
      width: 320,
    });
  }
};

if (window.google?.accounts?.id) {
  initGoogle();
  return;
}

const existingScript = document.querySelector(
  'script[src="https://accounts.google.com/gsi/client"]'
);
if (existingScript) {
  existingScript.addEventListener("load", initGoogle);
  return () => existingScript.removeEventListener("load", initGoogle);}

const script = document.createElement("script");
script.src = "https://accounts.google.com/gsi/client";
script.async = true;
script.defer = true;
script.onload = initGoogle;
document.head.appendChild(script);
}, [user]);
const buildUserProfile = (rawName, rawContact) => {
const clean = rawContact.trim();
const isEmail = clean.includes("@");
const fallbackName = isEmail ? clean.split("@")[0] : clean;
const email = isEmail ? clean : "alishakubanychbekova07@gmail.com";
return {
name: (rawName || fallbackName ||  "Alisha").trim(),
email,
phone: !isEmail && clean ? clean : "+996 700 855 307",
role: resolveRole(email),
};
};

const handleAuthSubmit = (e) => {
e.preventDefault();
setAuthError("");
const cleanContact = contact.trim();
if (!cleanContact || !password.trim()) return;

if (!cleanContact.includes("@")) {
  const err = validatePhoneValue(cleanContact, t);
  if (err) {
    setAuthError(err);
    return;
  }
}

applyLoggedInUser(buildUserProfile(name, cleanContact));
};

const handleSelectGoogleAccount = (acc) => {
applyLoggedInUser({
name: acc.name,
email: acc.email,
phone: acc.phone || "+996 700 855 307",
provider: "google-demo",
});
};

const handleCustomGoogleSubmit = (e) => {
e.preventDefault();
const enteredEmail = customGoogleEmail.trim();
if (!enteredEmail) return;
const derivedName =
customGoogleName.trim() || enteredEmail.split("@")[0] || "Google User";
applyLoggedInUser({
name: derivedName,
email: enteredEmail,
phone: "+996 700 855 307",
provider: "google-demo",
});
};

const handleLogout = () => {
setUser(null);
setMode("login");
setPassword("");
setResetSent(false);
setAuthError("");
setIsEditing(false);
setSavedNotice("");
setTgStatus(null);
};

const startEditing = () => {
if (!user) return;
setDraftName(user.name || "");
setDraftEmail(user.email || "");
setDraftPhone(user.phone || "");
setPhoneError("");
setIsEditing(true);
setSavedNotice("");
};

const handleDraftPhoneChange = (e) => {
const val = e.target.value;
setDraftPhone(val);
setPhoneError(validatePhoneValue(val, t));
};

const handleSaveProfile = (e) => {
e.preventDefault();
const err = validatePhoneValue(draftPhone, t);
if (err) {
setPhoneError(err);
return;
}
const updatedEmail = (draftEmail.trim() || user.email).toLowerCase();
const updated = {
...user,
name: draftName.trim() || user.name,
email: updatedEmail,
phone: draftPhone.trim() || user.phone,
role: resolveRole(updatedEmail, user.role),
};
setUser(updated);
setIsEditing(false);
setActiveSubTab("overview");
setSavedNotice(t.settingsSaved);
};

const handleSendTelegramTest = async () => {
setTgStatus(null);
try {
await sendTelegramNotification(
"Оптовые цены 01: уведомление из профиля (" +
(user?.name || "Пользователь") +
", " +
(user?.email || "") +
")"
);
setTgStatus({ ok: true, text: t.tgSentOk });
} catch {
setTgStatus({ ok: false, text: t.tgSentErr });
}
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
              <span>01</span>
              <span>{t.navOrders}</span>
            </button>

            <button
              type="button"
              className="account-menu-item"
              onClick={() =>
                onGoToNotifications? onGoToNotifications()
                  : setActiveSubTab("overview")
              }
            >
              <span>02</span>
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
              <span>03</span>
              <span>{t.navSettings}</span>
            </button>

            <button
              type="button"
              className="account-menu-item"
              onClick={() =>
                onGoToFavorites
                  ? onGoToFavorites()
                  : setActiveSubTab("overview")
              }
            >
              <span>04</span>
              <span>{t.navFavorites}</span>
            </button>

            {isAdmin && onGoToAdmin && (
              <button
                type="button"
                className="account-menu-item"
                onClick={onGoToAdmin}
              >
                <span>05</span>
                <span>{t.adminPanelBtn}</span>
              </button>
            )}

            {isAdmin && onGoToAddProduct && (
              <button
                type="button"
                className="account-menu-item"
                onClick={onGoToAddProduct}
              >
                <span>06</span>
                <span>{t.addProductBtn}</span>
              </button>
            )}

            <button
              type="button"
              className="account-menu-item is-logout"
              onClick={handleLogout}
            >
              <span>07</span>
              <span>{t.navLogout}</span>
            </button>
          </nav>

          <div className="install-card">
            <div className="install-card-top">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt="Opt01"
                  className="install-card-logo"
                />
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
              {t.installBtn}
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
                {t.editProfile}
              </button>
            )}
          </div>

          {savedNotice && (
            <p className="profile-saved-note">{savedNotice}</p>
          )}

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
                  className="auth-input"value={draftEmail}
                  onChange={(e) => setDraftEmail(e.target.value)}
                />
              </div>

              <div className="auth-field">
                <label className="auth-label">{t.phoneLabel}</label>
                <input
                  type="tel"
                  className="auth-input"
                  value={draftPhone}
                  onChange={handleDraftPhoneChange}
                />
                {phoneError && <p className="auth-error">{phoneError}</p>}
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
                    setPhoneError("");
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
                    <span>Email:</span>
                    <span>{user.email}</span>
                  </div>
                  <div className="account-contact-line">
                    <span>Tel:</span>
                    <span>{user.phone}</span>
                  </div>
                  <span className="account-role-pill">
                    {isAdmin ? t.roleAdmin : t.roleBuyer}
                  </span>
                </div>
              </div>

              <div className="account-info-section">
                <h3 className="account-info-heading">
                  {t.accountInfoTitle}
                </h3>

                <div className="account-info-row">
                  <span className="account-info-key">
                    {t.accountTypeLabel}
                  </span>
                  <span className="account-info-val">
                    {isAdmin ? t.roleAdmin : t.roleBuyer}
                  </span>
                </div>

                <div className="account-info-row">
                  <span className="account-info-key">{t.cityLabel}</span>
                  <span className="account-info-val">{t.cityValue}</span>
                </div>

                <div className="account-tg-row">
                  <button
                    type="button"
                    className="profile-cancel-btn"
                    onClick={handleSendTelegramTest}
                  >
                    {t.tgTestBtn}
                  </button>
                  {tgStatus && (
                    <p
                      className={
                        tgStatus.ok ? "profile-saved-note" : "auth-error"
                      }
                    >
                      {tgStatus.text}
                    </p>
                  )}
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

          <form className="auth-form" onSubmit={handleAuthSubmit}></form>{mode === "register" && (
              <div className="auth-field">
                <label className="auth-label">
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
                onChange={(e) => {
                  setContact(e.target.value);
                  if (authError) setAuthError("");
                }}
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
                  aria-label={showPassword ? t.hidePass : t.showPass}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? t.hidePass : t.showPass}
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

            {authError && <p className="auth-error">{authError}</p>}

            <button type="submit" className="auth-submit-btn">
              {mode === "login" ? t.loginBtn : t.registerBtn}
            </button>
{GOOGLE_CLIENT_ID ? (
            <div
              ref={googleBtnContainerRef}
              className="google-gsi-button-wrap"
            />
          ) : (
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
          )}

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
                    setAuthError("");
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
                    setAuthError("");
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

    {googleModalOpen && !GOOGLE_CLIENT_ID && (
      <div
        className="google-modal-backdrop"
        onClick={() => setGoogleModalOpen(false)}
      >
        <div
          className="google-modal-card"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="google-modal-top">
            <span className="google-modal-g">G</span>
            <h2 className="google-modal-title">{t.googleModalTitle}</h2>
            <p className="google-modal-sub">{t.googleModalSub}</p>
          </div>

          {customGoogleMode ? (
            <form
              className="auth-form"
              onSubmit={handleCustomGoogleSubmit}
            >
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
                  </span><span className="google-acc-text">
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