"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { HaircutPhoto } from "./brand-media";

const dragThreshold = 5;

export function PhotoCarousel({ photos }: { photos: readonly HaircutPhoto[] }) {
  const [edge, setEdge] = useState<"start" | "end" | null>("start");
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const dragged = useRef(false);
  // Quick clicks count from where the running scroll will stop, not from its current position.
  const destination = useRef<number | null>(null);

  function move(direction: 1 | -1) {
    const element = track.current;
    if (!element) return;
    const [first, second] = element.children as HTMLCollectionOf<HTMLElement>;
    const step = second.offsetLeft - first.offsetLeft;
    const from = (destination.current ?? element.scrollLeft) / step;
    const index = direction === 1 ? Math.floor(from + 0.05) + 1 : Math.ceil(from - 0.05) - 1;
    const left = Math.min(Math.max(index * step, 0), element.scrollWidth - element.clientWidth);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    destination.current = left;
    element.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
  }

  function handleScroll() {
    const element = track.current;
    if (!element) return;
    const { scrollLeft, scrollWidth, clientWidth } = element;
    if (destination.current !== null && Math.abs(scrollLeft - destination.current) < 2) destination.current = null;
    setEdge(scrollLeft < 2 ? "start" : scrollLeft > scrollWidth - clientWidth - 2 ? "end" : null);
  }

  function startDrag(event: PointerEvent<HTMLUListElement>) {
    destination.current = null;
    dragged.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft };
  }

  function continueDrag(event: PointerEvent<HTMLUListElement>) {
    if (!drag.current) return;
    const element = event.currentTarget;
    const distance = event.clientX - drag.current.x;
    if (!dragged.current) {
      if (Math.abs(distance) < dragThreshold) return;
      dragged.current = true;
      element.setPointerCapture(event.pointerId);
    }
    element.scrollTo({ left: drag.current.left - distance, behavior: "instant" });
  }

  function endDrag() {
    drag.current = null;
  }

  function ignoreClickAfterDrag(event: MouseEvent) {
    if (!dragged.current) return;
    event.preventDefault();
    dragged.current = false;
  }

  return (
    <div className="carousel" role="group" aria-roledescription="carrusel" aria-label="Fotos de cortes">
      <ul
        className="carousel-track"
        ref={track}
        onScroll={handleScroll}
        onWheel={() => { destination.current = null; }}
        onPointerDown={startDrag}
        onPointerMove={continueDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={ignoreClickAfterDrag}
        onDragStart={(event) => event.preventDefault()}
      >
        {photos.map(({ file, title, alt }) => (
          <li key={file}>
            <a className="carousel-card" href="#cita">
              <span className="carousel-photo">
                <Image src={`/galeria/${file}.webp`} width={768} height={1024} alt={alt} unoptimized />
                <span className="carousel-action">Agendar cita</span>
              </span>
              <span className="carousel-title">{title}</span>
            </a>
          </li>
        ))}
      </ul>
      <Button type="button" size="icon-lg" className="carousel-arrow carousel-previous" onClick={() => move(-1)} disabled={edge === "start"} aria-label="Fotos anteriores"><ChevronLeft /></Button>
      <Button type="button" size="icon-lg" className="carousel-arrow carousel-next" onClick={() => move(1)} disabled={edge === "end"} aria-label="Fotos siguientes"><ChevronRight /></Button>
    </div>
  );
}
