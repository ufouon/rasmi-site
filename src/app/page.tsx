
import Image from "next/image";
import Footer from "../components/Footer";
import LinkButton from "../components/LinkButton";
import WorldMap from "../components/WorldMap";
import { BaleIcon, SendIcon, SupportIcon, TelegramIcon } from "../components/Icons";
import { LINKS, SITE_DESCRIPTION } from "../lib/links";

export default function Home() {
  return (
    <>
      <WorldMap />
      <main className="page">
        <header className="hero">
          <h1 className="logo-wrap rise" style={{ "--i": 0 } as React.CSSProperties}>
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/rasmi-logo.webp`}
              alt="Rasmi | رسانه رسمی"
              width={368}
              height={192}
              priority
              sizes="(max-width: 640px) 220px, 280px"
              className="logo"
            />
          </h1>
          <p className="tagline rise" style={{ "--i": 1 } as React.CSSProperties}>
            {SITE_DESCRIPTION}
          </p>
        </header>

        <div className="column">
          <nav className="links" aria-label="ارتباط با رسانه رسمی">
            <div className="rise" style={{ "--i": 3 } as React.CSSProperties}>
              <LinkButton href={LINKS.telegram} variant="telegram" icon={<TelegramIcon />}>
                ورود به کانال تلگرام
              </LinkButton>
            </div>
            <div className="rise" style={{ "--i": 4 } as React.CSSProperties}>
              <LinkButton href={LINKS.support} variant="support" icon={<SupportIcon />}>
                پشتیبانی کانال
              </LinkButton>
            </div>
            <div className="rise" style={{ "--i": 5 } as React.CSSProperties}>
              <LinkButton href={LINKS.collab} variant="collab" icon={<SendIcon />}>
                ارسال سوژه و همکاری
              </LinkButton>
            </div>
          </nav>

          <section className="domestic rise" style={{ "--i": 6 } as React.CSSProperties} aria-labelledby="domestic-title">
            <h2 id="domestic-title" className="domestic-title">
              <span>رسانه رسمی در پلتفرم‌های داخلی</span>
            </h2>
            <LinkButton href={LINKS.bale} variant="bale" icon={<BaleIcon />}>
              دنبال کردن در «بله»
            </LinkButton>
            <p className="note">
              اگر اینترنت بین‌الملل دچار اختلال یا قطعی شد، کانال ما در بله را داشته باشید.
            </p>
          </section>
        </div>

        <Footer />
      </main>
    </>
  );
}
