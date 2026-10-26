import "./Header.css";
import logo from "../assets/madar-logo.png"; // import the logo image from the assets folder

export default function Header(){
    return(
        <header className="header"> {/* the header element that contains the logo, navigation links, and login link */}
            <div className="header-container">{/*  a container for the header content */}
                <a className="header-logo" href="/" aria-label="Madar for Learning-Logo">  {/* a link to the home page with the logo and brand name */}
                    <img src={logo} alt="Madar for Learning Logo" />
                </a>
                <nav className="header-nav" aria-label="التنقل الرئيسي"> {/* a set of links for the main navigation */}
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