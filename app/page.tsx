import Image from "next/image";
import { ArrowDown, ArrowUpRight, Clock3, MapPin, Scissors } from "lucide-react";
import { formatTime, openingHours, shop, whatsappUrl } from "@/booking";
import { brandMedia } from "./brand-media";
import { BookingForm } from "./booking-form";
import { GoogleReviews } from "./google-reviews";
import { HaircutGallery } from "./haircut-gallery";
import { WhatsAppIcon } from "./whatsapp-icon";

function Wordmark() {
  return (
    <span className="wordmark">
      <Image {...brandMedia.logo} alt="" className="wordmark-original" unoptimized />
      <span>
        <span className="wordmark-name">Barbería <span>4’28</span></span>
        <span className="wordmark-city">Querétaro, MX</span>
      </span>
    </span>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header" id="inicio">
        <div className="site-shell header-inner">
          <a className="brand-link" href="#inicio" aria-label={`${shop.name}, inicio`}><Wordmark /></a>
          <nav className="header-nav" aria-label="Navegación principal">
            <a className="header-link header-gallery-link" href="#cortes">Cortes</a>
            <a className="header-link header-reviews-link" href="#opiniones">Opiniones</a>
            <a className="header-link" href={shop.mapsUrl} target="_blank" rel="noopener noreferrer">
              <MapPin size={16} aria-hidden="true" />
              <span>Cómo llegar</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main className="site-shell main-grid">
        <section className="hero" aria-labelledby="hero-title">
          <Image
            src="/ritual-de-barba.webp"
            className="hero-photo"
            alt=""
            fill
            preload
            unoptimized
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow hero-label"><span /> Barbería clásica &amp; moderna</p>
            <div className="hero-copy">
              <p className="hero-rule" aria-hidden="true"><span /> <Scissors size={15} strokeWidth={1.5} /> <span /></p>
              <h2 id="hero-title">Tu estilo,<br /><em>en buenas manos.</em></h2>
              <p>Cortes precisos, barbas bien cuidadas y tiempo para hacerlo bien.</p>
              <a className="hero-jump" href="#cita">Agenda tu cita <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <BookingForm />

        <aside className="visit-card" aria-labelledby="visit-title">
          <div className="visit-heading">
            <div className="visit-icon"><MapPin size={20} strokeWidth={1.6} aria-hidden="true" /></div>
            <div>
              <h2 id="visit-title">Visítanos</h2>
              <p>{shop.address}<br />{shop.neighborhood}</p>
            </div>
            <a href={shop.mapsUrl} aria-label="Ver ubicación en Google Maps" target="_blank" rel="noopener noreferrer" className="map-arrow">
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          </div>
          <div className="visit-hours">
            <p><Clock3 size={15} aria-hidden="true" /> Horario de la barbería</p>
            <dl>
              {openingHours.map(({ label, open, close }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{formatTime(open)} – {formatTime(close)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>

        <HaircutGallery />
        <GoogleReviews />
      </main>

      <footer className="site-footer">
        <div className="site-shell footer-inner">
          <p>{shop.name} <span>·</span> Querétaro, México</p>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Escríbenos por WhatsApp <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
