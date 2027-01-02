import { ArrowUpRight, Camera } from "lucide-react";
import { brandMedia } from "./brand-media";
import { PhotoSlideshow } from "./photo-slideshow";

export function HaircutGallery() {
  const { instagram, photos, posts } = brandMedia;

  return (
    <section className="haircut-gallery" id="cortes" aria-labelledby="gallery-title">
      <header className="gallery-heading">
        <div>
          <p className="eyebrow"><Camera size={15} strokeWidth={1.8} aria-hidden="true" /> Galería de cortes</p>
          <h2 id="gallery-title">Cortes 4’28</h2>
          <p>Encuentra inspiración para tu próxima cita.</p>
        </div>
        <a className="gallery-link" href={instagram} target="_blank" rel="noopener noreferrer">
          Ver cortes en Instagram <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </header>
      {photos.length > 0 && <PhotoSlideshow photos={photos} />}
      {posts.length > 0 && (
        <ul className="gallery-embeds">
          {posts.map(({ kind, shortcode, title }) => {
            const permalink = `https://www.instagram.com/${kind}/${shortcode}/`;

            return (
              <li className="gallery-embed" key={permalink}>
                <iframe
                  src={`${permalink}embed/`}
                  title={`${title} · Instagram de Barbería 4’28`}
                  loading="lazy"
                  allow="fullscreen"
                  allowFullScreen
                  referrerPolicy="no-referrer"
                />
                <div className="gallery-embed-caption">
                  <h3>{title}</h3>
                  <a href={permalink} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${title} en Instagram`}>
                    Abrir en Instagram <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
