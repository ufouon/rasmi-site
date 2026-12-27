import Image from "next/image";
import Footer from "../components/Footer";
import WorldMap from "../components/WorldMap";
import { BaleIcon, SendIcon, SupportIcon, TelegramIcon } from "../components/Icons";
import { LINKS, SITE_DESCRIPTION } from "../lib/links";

const actions = [
  {
    href: LINKS.support,
    title: "پشتیبانی رسانه",
    description: "ارتباط مستقیم با تیم پشتیبانی",
    icon: <SupportIcon />,
    className: "action-card action-secondary",
  },
  {
    href: LINKS.collab,
    title: "ارسال سوژه و همکاری",
    description: "پیشنهاد خبر، گزارش و همکاری رسانه‌ای",
    icon: <SendIcon />,
    className: "action-card action-secondary",
  },
];

export default function Home() {
  return (
    <>
      <WorldMap />
      <main className="site-shell">
        <header className="topbar rise" style={{ "--i": 0 } as React.CSSProperties}>
          <a className="topbar-brand" href="#home" aria-label="رسانه رسمی">
            <span className="brand-mark">
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/rasmi-logo.png`}
                alt=""
                width={368}
                height={192}
                className="brand-logo"
              />
            </span>
            <span className="brand-name">رسانه رسمی</span>
          </a>
          <span className="topbar-label">
            <span className="status-dot" />
            رسانه خبری فارسی
          </span>
        </header>

        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-logo rise" style={{ "--i": 1 } as React.CSSProperties}>
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/rasmi-logo.png`}
              alt="رسمی"
              width={368}
              height={192}
              priority
              sizes="(max-width: 640px) 190px, 230px"
              className="logo"
            />
          </div>

          <p className="eyebrow rise" style={{ "--i": 2 } as React.CSSProperties}>
            روایت روشن از ایران و جهان
          </p>
          <h1 className="hero-title rise" id="hero-title" style={{ "--i": 3 } as React.CSSProperties}>
            روایت خبر، با نگاه <span>رسمی</span>.
          </h1>
          <p className="hero-description rise" style={{ "--i": 4 } as React.CSSProperties}>
            {SITE_DESCRIPTION}
          </p>
        </section>

        <section className="connect-section rise" style={{ "--i": 5 } as React.CSSProperties} aria-labelledby="connect-title">
          <div className="section-heading">
            <h2 id="connect-title">با رسانه رسمی همراه شوید</h2>
          </div>

          <a href={LINKS.telegram} target="_blank" rel="noopener noreferrer" className="action-card action-primary">
            <span className="action-icon"><TelegramIcon /></span>
            <span className="action-copy">
              <strong>ورود به کانال تلگرام</strong>
              <small>دنبال‌کردن تازه‌ترین خبرها و تحولات</small>
            </span>
            <span className="action-arrow" aria-hidden="true">→</span>
          </a>

          <div className="action-grid">
            {actions.map((action) => (
              <a key={action.title} href={action.href} target="_blank" rel="noopener noreferrer" className={action.className}>
                <span className="action-icon">{action.icon}</span>
                <span className="action-copy">
                  <strong>{action.title}</strong>
                  <small>{action.description}</small>
                </span>
                <span className="action-arrow" aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </section>

        <section className="domestic-card rise" style={{ "--i": 6 } as React.CSSProperties} aria-labelledby="domestic-title">
          <div className="domestic-copy">
            <span className="domestic-kicker">همراه در روزهای اختلال اینترنت</span>
            <h2 id="domestic-title">رسانه رسمی در پلتفرم‌های داخلی</h2>
            <p>برای دسترسی پایدارتر به اخبار، کانال ما در بله را نیز دنبال کنید.</p>
          </div>
          <a href={LINKS.bale} target="_blank" rel="noopener noreferrer" className="bale-link">
            <span className="bale-icon"><BaleIcon /></span>
            <span>دنبال کردن در بله</span>
            <span className="action-arrow" aria-hidden="true">→</span>
          </a>
        </section>

        <Footer />
      </main>
    </>
  );
}
