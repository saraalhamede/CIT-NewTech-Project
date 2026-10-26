import { useState } from "react";
import "./Header.css";
import logo from "../assets/madar-logo.png";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className={`header${menuOpen ? " header--menu-open" : ""}`}>
      <div className="header-container">
        <a className="header-logo" href="/" aria-label="مدار للتعلم - الرئيسية">
          <img src={logo} alt="مدار للتعلم" />
        </a>

        <nav
          className={`header-nav${menuOpen ? " header-nav--open" : ""}`}
          id="primary-navigation"
          aria-label="التنقل الرئيسي"
        >
          <a href="/" className="nav-link" aria-current="page" onClick={closeMenu}>
            الرئيسية
          </a>
          <a href="/courses" className="nav-link" onClick={closeMenu}>
            الدورات
          </a>
          <a href="/departments" className="nav-link" onClick={closeMenu}>
            الأقسام
          </a>
          <a href="/staff" className="nav-link" onClick={closeMenu}>
            طاقم المركز
          </a>
        </nav>

        <a href="/login" className="login-link">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13 5H19V19H13M5 12H16M5 12L9 8M5 12L9 16"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>تسجيل الدخول</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 5L19 19M19 5L5 19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 6H21M3 12H21M3 18H21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
