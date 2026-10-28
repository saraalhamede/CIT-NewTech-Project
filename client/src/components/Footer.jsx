import {useState} from 'react';
import './Footer.css';
import logo from '../assets/madar-logo.png';

const footerInfo ={
    phone:"",
    whatsapp:"",
    location:"",
    services:"",
    policy:"",
    portfolio:"",
    instagram:"",
    facebook:"",
    youtube:"",
}

const iconPaths = {
  phone:
    'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.79a2 2 0 0 1-.45 2.11L8.09 9.89a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.34 1.83.58 2.79.7A2 2 0 0 1 22 16.92Z',
  pin:
    'M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  external:
    'M15 3h6v6 M10 14 21 3 M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5',
  whatsapp:
    'M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.8A8.5 8.5 0 1 1 20.5 11.6Z M8 7.5c0 4 3 7 7 8l1.5-2-3-1-1 1a8 8 0 0 1-3-3l1-1-1-3Z',
  instagram:
    'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M17.5 6.5h.01',
  facebook:
    'M14 22V12h3l.5-4H14V6c0-1.2.4-2 2-2h2V.5A24 24 0 0 0 15 0c-3 0-5 1.8-5 5v3H7v4h3v10Z',
  youtube:
    'M21.6 7.2a3 3 0 0 0-2.1-2.1C17.6 4.6 12 4.6 12 4.6s-5.6 0-7.5.5a3 3 0 0 0-2.1 2.1A31 31 0 0 0 2 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.9.5 7.5.5 7.5.5s5.6 0 7.5-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22 12a31 31 0 0 0-.4-4.8Z M10 8.5l6 3.5-6 3.5Z',
}

function FooterIcon({name}) {  /* Component to render an SVG icon based on the provided name */
    return (
        <svg  className="footer-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
            <path d={iconPaths[name]} />
        </svg>
    );
}
function FooterLink({href, children,className='',external=false,label}) {  /* Component to render a link in the footer. If href is not provided, it renders a disabled span instead. */
        if (!href) {
            return (
                <span
                className={`${className} footer-link-disabled`}
                aria-disabled="true"
                aria-label={label}
                title="الرابط غير متاح في النسخة التجريبية"
            >
                {children}
            </span>
            )
        }
        return (
            <a
                href={href}
                className={className}
                aria-label={label}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
            >
                {children}
            </a>
        );
    }

    function FooterSection({id, title, isOpen, onToggle, children}) { /* Component to render a collapsible section in the footer. It takes an id, title, isOpen state, onToggle function, and children content. */
        return(
             <section className={`footer-section${isOpen ? ' is-open' : ''}`}>
      <h2 className="footer-section-heading">
        <span className="footer-desktop-title">{title}</span>

        <button
          className="footer-section-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls={`${id}-content`}
          onClick={onToggle}
        >
          <span>{title}</span>
          <span className="footer-toggle-symbol" aria-hidden="true">
            {isOpen ? '−' : '+'}
          </span>
        </button>
      </h2>

      <div id={`${id}-content`} className="footer-section-content">
        {children}
      </div>
    </section>
        )
    }
    export default function Footer() {
  const [openSection, setOpenSection] = useState(null)

  function toggleSection(section) {
    setOpenSection((current) => (
      current === section ? null : section
    ))
  }

  const socialLinks = [
    { name: 'instagram', label: 'إنستغرام' },
    { name: 'facebook', label: 'فيسبوك' },
    { name: 'youtube', label: 'يوتيوب' },
  ]

  return (
    <footer className="footer" dir="rtl">
      <div className="footer-container">
        <a
          className="footer-logo"
          href="/"
          aria-label="مدار للتعلّم — الرئيسية"
        >
          <img src={logo} alt="مدار للتعلّم" />
        </a>

        <div className="footer-grid">
          <FooterSection
            id="footer-contact"
            title="تواصل معنا"
            isOpen={openSection === 'contact'}
            onToggle={() => toggleSection('contact')}
          >
            <FooterLink
              href={footerInfo.phone ? `tel:${footerInfo.phone}` : ''}
              className="footer-contact-link"
            >
              <FooterIcon name="phone" />
              <bdi dir="ltr">{footerInfo.phone || '000-000-0000'}</bdi>
            </FooterLink>

            <FooterLink
              href={footerInfo.whatsapp}
              className="footer-whatsapp"
              external
            >
              <FooterIcon name="whatsapp" />
              <span>تواصل عبر واتساب</span>
            </FooterLink>
          </FooterSection>

          <FooterSection
            id="footer-location"
            title="موقع المركز"
            isOpen={openSection === 'location'}
            onToggle={() => toggleSection('location')}
          >
            <p className="footer-address">
              <FooterIcon name="pin" />
              <span>عنوان تجريبي للمركز</span>
            </p>

            <FooterLink
              href={footerInfo.location}
              className="footer-text-link"
              external
            >
              <span>عرض الموقع على الخريطة</span>
              <FooterIcon name="external" />
            </FooterLink>
          </FooterSection>

          <FooterSection
            id="footer-links"
            title="روابط تهمّك"
            isOpen={openSection === 'links'}
            onToggle={() => toggleSection('links')}
          >
            <FooterLink
              href={footerInfo.services}
              className="footer-text-link"
            >
              خدمات المركز
            </FooterLink>

            <FooterLink
              href={footerInfo.policy}
              className="footer-text-link"
            >
              سياسة المركز
            </FooterLink>
          </FooterSection>

          <section className="footer-social-section">
            <h2 className="footer-section-heading">تابعونا</h2>

            <div className="footer-social-links">
              {socialLinks.map(({ name, label }) => (
                <FooterLink
                  key={name}
                  href={footerInfo[name]}
                  className="footer-social-link"
                  label={label}
                  external
                >
                  <FooterIcon name={name} />
                </FooterLink>
              ))}
            </div>
          </section>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © مدار للتعلّم — 2026
          </p>

          <p className="footer-demo">
            نسخة تجريبية — جميع البيانات وهمية
          </p>

          <p className="footer-credit">
            <span>صُنع بواسطة</span>

            <FooterLink
              href={footerInfo.portfolio}
              className="footer-text-link"
              external
            >
              <span>سارة الحميدي</span>
              <FooterIcon name="external" />
            </FooterLink>
          </p>
        </div>
      </div>
    </footer>
  )
}
