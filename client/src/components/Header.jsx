import "./Header.css";
export default function Header(){
    return(
        <header className="header">
            <div className="header-container">
                <a className="header-logo" href="/" aria-label="Madar for Learning-Logo">
                 <span className="brand-name">مدار للتعلم</span>
                 <span className="brand-description">منصة تعليمية متكاملة</span>
                </a>
                <nav className="haeder-nav" aria-label="التنقل الرئيسي">
                    <a href="/" className="nav-link" aria-current="page">الرئيسية</a>
                    <a href="/courses" className="nav-link">الدورات</a>
                    <a href="/departments" className="nav-link">الأقسام</a>
                    <a href="/staff" className="nav-link">طاقم المركز</a>
                </nav>
                <a href="/login" className="login-link">تسجيل الدخول</a>
            </div>
        </header>
    );
}