import { ArrowUpRight, Star } from "lucide-react";
import { googleReviews } from "@/reviews";

function Stars({ value }: { value: number }) {
  return (
    <p className="review-stars" aria-label={`${value} de 5 estrellas`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} size={14} fill={index < value ? "currentColor" : "none"} aria-hidden="true" />
      ))}
    </p>
  );
}

export function GoogleReviews() {
  const { rating, count, mapsUrl, retrieved, quotes } = googleReviews;

  return (
    <section className="google-reviews" id="opiniones" aria-labelledby="reviews-title">
      <header className="reviews-heading">
        <div>
          <p className="eyebrow"><Star size={15} strokeWidth={1.8} fill="currentColor" aria-hidden="true" /> Google Maps</p>
          <h2 id="reviews-title">Lo que dicen los clientes</h2>
          <p>Opiniones públicas de la ficha de Google Maps, consultadas el {retrieved}.</p>
        </div>
        <p className="reviews-score">
          <strong>{rating.toFixed(1).replace(".", ",")}</strong>
          <span>de 5 · {count} opiniones</span>
        </p>
      </header>
      <ul className="reviews-grid">
        {quotes.map(({ author, stars, when, text }) => (
          <li key={author}>
            <figure className="review-card">
              <figcaption>
                <Stars value={stars} />
                <strong>{author}</strong>
                <time>{when}</time>
              </figcaption>
              <blockquote>
                <p>{text}</p>
              </blockquote>
            </figure>
          </li>
        ))}
      </ul>
      <a className="gallery-link reviews-more" href={mapsUrl} target="_blank" rel="noopener noreferrer">
        Ver las {count} opiniones en Google Maps <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </section>
  );
}
