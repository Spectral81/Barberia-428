"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { HaircutPhoto } from "./brand-media";

export function PhotoSlideshow({ photos }: { photos: readonly HaircutPhoto[] }) {
  const [current, setCurrent] = useState(0);
  const track = useRef<HTMLUListElement>(null);
  // While a button-driven scroll is running, passing slides must not become the current one.
  const destination = useRef<number | null>(null);

  function show(index: number) {
    const next = (index + photos.length) % photos.length;
    const element = track.current;
    if (!element || next === current) return;
    destination.current = next;
    setCurrent(next);
    element.scrollTo({ left: next * element.clientWidth });
  }

  function syncWithScroll() {
    const element = track.current;
    if (!element) return;
    const position = element.scrollLeft / element.clientWidth;
    if (destination.current !== null) {
      if (Math.abs(position - destination.current) < 0.02) destination.current = null;
      return;
    }
    setCurrent(Math.round(position));
  }

  function releaseDestination() {
    destination.current = null;
  }

  function handleKeys(event: KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    show(current + (event.key === "ArrowRight" ? 1 : -1));
  }

  return (
    <div className="slideshow" role="group" aria-roledescription="presentación" aria-label="Fotos de cortes" onKeyDown={handleKeys}>
      <ul
        className="slideshow-track"
        ref={track}
        tabIndex={0}
        aria-label="Fotos; usa las flechas para cambiar"
        onScroll={syncWithScroll}
        onPointerDown={releaseDestination}
        onWheel={releaseDestination}
      >
        {photos.map(({ file, alt }, index) => (
          <li key={file} aria-hidden={index !== current}>
            <Image src={`/galeria/${file}.webp`} width={768} height={1024} alt={alt} unoptimized />
          </li>
        ))}
      </ul>
      <div className="slideshow-panel">
        <div className="slideshow-status">
          <div aria-live="polite" aria-atomic="true">
            <p className="slideshow-count">{current + 1} de {photos.length}</p>
            <h3>{photos[current].title}</h3>
          </div>
          <div className="slideshow-controls">
            <Button type="button" variant="outline" size="icon-lg" onClick={() => show(current - 1)} aria-label="Foto anterior"><ChevronLeft /></Button>
            <Button type="button" variant="outline" size="icon-lg" onClick={() => show(current + 1)} aria-label="Foto siguiente"><ChevronRight /></Button>
          </div>
        </div>
        <ul className="slideshow-thumbs">
          {photos.map(({ file, title }, index) => (
            <li key={file}>
              <button type="button" onClick={() => show(index)} aria-label={`Ver foto ${index + 1}: ${title}`} aria-current={index === current}>
                <Image src={`/galeria/miniaturas/${file}.webp`} width={240} height={320} alt="" unoptimized />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
