import { ArrowUpRight, Camera } from "lucide-react";
import { brandMedia } from "./brand-media";
import { PhotoCarousel } from "./photo-carousel";

export function HaircutGallery() {
  const { instagram, photos } = brandMedia;

  return (
    <section className="haircut-gallery" id="cortes" aria-labelledby="gallery-title">
      <header className="gallery-heading">
        <div>
          <p className="eyebrow"><Camera size={15} strokeWidth={1.8} aria-hidden="true" /> Galería de cortes</p>
          <h2 id="gallery-title">Cortes 4’28</h2>
          <p>Encuentra inspiración para tu próxima cita.</p>
        </div>
        <a className="gallery-link" href={instagram} target="_blank" rel="noopener noreferrer">
          Ver más en Instagram <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </header>
      <PhotoCarousel photos={photos} />
    </section>
  );
}
