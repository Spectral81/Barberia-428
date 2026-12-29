"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import {
  ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, ChevronLeft,
  ChevronRight, Clock3, Info, Scissors, Sparkles,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  addDays, appointmentSlots, bookingDays, cleanField, daysPerPage,
  firstBookingDay, formatDay, formatTime, fullDate, services, shop,
  shopClock, whatsappUrl, type Appointment, type Service,
} from "@/booking";
import { WhatsAppIcon } from "./whatsapp-icon";

const serviceIcons = { corte: Scissors, barba: Beard, combo: Sparkles };
const initialSlotCount = 8;

function Beard({ size = 22 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 12c-1.6-2.6-4.9-2.5-6.3-.2C4.6 13.6 3.2 14 2 13.1c.3 2.8 2.1 4.1 4.8 4 2.4-.1 4.3-1.2 5.2-2.7.9 1.5 2.8 2.6 5.2 2.7 2.7.1 4.5-1.2 4.8-4-1.2.9-2.6.5-3.7-1.3-1.4-2.3-4.7-2.4-6.3.2Z" />
    </svg>
  );
}

function subscribeToClock(callback: () => void) {
  const timer = window.setInterval(callback, 15_000);
  window.addEventListener("focus", callback);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", callback);
  };
}

function currentMinute() {
  return Math.floor(Date.now() / 60_000);
}

function serverMinute() {
  return null;
}

export function BookingForm() {
  const minute = useSyncExternalStore(subscribeToClock, currentMinute, serverMinute);
  const now = minute === null ? null : new Date(minute * 60_000);
  const today = now ? shopClock(now).day : null;
  const [service, setService] = useState<Service>(services[0]);
  const [week, setWeek] = useState(0);
  const [date, setDate] = useState<string | null>(null);
  const [hour, setHour] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [error, setError] = useState<{ field: "hour" | "name"; text: string } | null>(null);
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [reviewOpen, setReviewOpen] = useState(false);
  const hourGroup = useRef<HTMLFieldSetElement>(null);
  const submitButton = useRef<HTMLButtonElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const firstDay = today ? addDays(today, week * daysPerPage) : null;
  const dates = firstDay ? Array.from({ length: daysPerPage }, (_, i) => addDays(firstDay, i)) : [];
  const lastDay = dates.at(-1);
  const activeDate = date && dates.includes(date) ? date : (now && week === 0 ? firstBookingDay(service, now) : firstDay);
  const slots = activeDate && now ? appointmentSlots(activeDate, service, now) : [];
  const activeHour = hour !== null && activeDate === date && slots.includes(hour) ? hour : null;
  const shownSlots = showAll ? slots : slots.slice(0, initialSlotCount);
  const monthLabel = firstDay && lastDay ? [
    formatDay(firstDay, { month: "long" }),
    ...(firstDay.slice(0, 7) === lastDay.slice(0, 7) ? [] : [formatDay(lastDay, { month: "long" })]),
  ].join(" / ") : "Calendario";

  function chooseService(next: Service) {
    setService(next);
    if (hour !== null && activeDate && now && !appointmentSlots(activeDate, next, now).includes(hour)) {
      setHour(null);
    }
    if (error?.field === "hour") setError(null);
  }

  function chooseDay(next: string) {
    setDate(next);
    setHour(null);
    setShowAll(false);
    if (error?.field === "hour") setError(null);
  }

  function moveWeek(delta: number) {
    setWeek(week + delta);
    setDate(null);
    setHour(null);
    setShowAll(false);
    if (error?.field === "hour") setError(null);
  }

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = cleanField(String(form.get("name") ?? ""));
    if (!activeDate || activeHour === null || !appointmentSlots(activeDate, service, new Date()).includes(activeHour)) {
      setError({ field: "hour", text: "Elige un horario futuro para tu cita." });
      hourGroup.current?.focus();
      return;
    }
    if (!name) {
      setError({ field: "name", text: "Escribe tu nombre para continuar." });
      nameInput.current?.focus();
      return;
    }
    setError(null);
    setAppointment({ service, day: activeDate, minute: activeHour, name, note: cleanField(String(form.get("note") ?? "")) });
    setReviewOpen(true);
  }

  function checkBeforeOpening(event: React.MouseEvent<HTMLAnchorElement>) {
    if (appointment && !appointmentSlots(appointment.day, appointment.service, new Date()).includes(appointment.minute)) {
      event.preventDefault();
      setReviewOpen(false);
      setHour(null);
      setError({ field: "hour", text: "Ese horario ya pasó. Elige otro para tu cita." });
    }
  }

  return (
    <section className="booking-card" id="cita" aria-labelledby="booking-title">
      <header className="booking-heading">
        <p className="eyebrow"><CalendarDays size={15} strokeWidth={1.8} aria-hidden="true" /> Agenda en línea</p>
        <h1 id="booking-title">Agenda tu cita</h1>
        <p>Elige tu servicio y horario. Confirmaremos tu cita por WhatsApp.</p>
      </header>

      <noscript>
        <p className="booking-fallback">Activa JavaScript para elegir un horario o <a href={whatsappUrl()}>solicita tu cita por WhatsApp</a>.</p>
      </noscript>

      <form className="booking-form" onSubmit={review} noValidate>
        <fieldset className="booking-step">
          <legend className="step-title"><span>01</span> Elige tu servicio</legend>
          <div className="service-grid">
            {services.map((item) => {
              const Icon = serviceIcons[item.id];
              return (
                <label key={item.id} className="service-option">
                  <input className="sr-only" type="radio" name="service" value={item.id} checked={service.id === item.id} onChange={() => chooseService(item)} />
                  <span className="service-icon"><Icon size={20} aria-hidden="true" /></span>
                  <span className="service-check" aria-hidden="true"><Check size={10} strokeWidth={3} /></span>
                  <span className="service-name">{item.name}</span>
                  <span className="service-duration">Aprox. {item.duration} min</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="booking-step">
          <legend className="step-title"><span>02</span> Elige fecha y hora</legend>
          <div className="calendar-label">
            <p aria-live="polite">{monthLabel}</p>
            <div className="calendar-controls">
              <Button type="button" variant="outline" size="icon-sm" onClick={() => moveWeek(-1)} disabled={week === 0} aria-label="Semana anterior"><ChevronLeft /></Button>
              <Button type="button" variant="outline" size="icon-sm" onClick={() => moveWeek(1)} disabled={!today || (week + 1) * daysPerPage >= bookingDays} aria-label="Semana siguiente"><ChevronRight /></Button>
            </div>
          </div>
          {now ? (
            <div className="date-grid" role="group" aria-label="Día de la cita">
              {dates.map((day) => (
                <label key={day} className="date-option" title={fullDate(day)}>
                  <input
                    className="sr-only"
                    type="radio"
                    name="day"
                    value={day}
                    checked={activeDate === day}
                    disabled={appointmentSlots(day, service, now).length === 0}
                    onChange={() => chooseDay(day)}
                    aria-label={fullDate(day)}
                  />
                  <span>{formatDay(day, { weekday: "short" }).replace(".", "")}</span>
                  <strong>{Number(day.slice(-2))}</strong>
                </label>
              ))}
            </div>
          ) : <p className="calendar-loading" role="status">Cargando calendario…</p>}
          <fieldset className="hour-group" ref={hourGroup} tabIndex={-1} aria-describedby={error?.field === "hour" ? "hour-error" : undefined}>
            <legend className="sr-only">Horario de la cita</legend>
            <div className="hour-label">
              <p><Clock3 size={14} aria-hidden="true" /> Hora preferida <span>· Hora de Querétaro</span></p>
              {slots.length > initialSlotCount && (
                <Button type="button" variant="link" className="more-hours" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
                  {showAll ? "Ver menos" : "Más horas"} <ChevronDown className={showAll ? "rotate-180" : ""} />
                </Button>
              )}
            </div>
            <div className="hour-grid">
              {shownSlots.map((time) => (
                <label className="hour-option" key={time}>
                  <input className="sr-only" type="radio" name="hour" value={time} checked={activeHour === time} onChange={() => {
                    setDate(activeDate);
                    setHour(time);
                    if (error?.field === "hour") setError(null);
                  }} />
                  {formatTime(time)}
                </label>
              ))}
            </div>
            {now && !slots.length && <p className="empty-hours">No quedan horarios para este día. Elige otra fecha.</p>}
            {!showAll && activeHour !== null && !shownSlots.includes(activeHour) && <p className="hidden-selection">Hora elegida: {formatTime(activeHour)}</p>}
            {error?.field === "hour" && <p id="hour-error" className="field-error" role="alert">{error.text}</p>}
          </fieldset>
        </fieldset>

        <fieldset className="booking-step">
          <legend className="step-title"><span>03</span> Tus datos</legend>
          <div className="personal-fields">
            <div>
              <label htmlFor="client-name">Tu nombre</label>
              <Input ref={nameInput} id="client-name" name="name" autoComplete="name" required maxLength={70} placeholder="Ej. Alex García" aria-invalid={error?.field === "name"} aria-describedby={error?.field === "name" ? "name-error" : undefined} onChange={() => {
                if (error?.field === "name") setError(null);
              }} />
              {error?.field === "name" && <p id="name-error" className="field-error" role="alert">{error.text}</p>}
            </div>
            <div>
              <label htmlFor="client-note">Nota <span>(opcional)</span></label>
              <Input id="client-note" name="note" maxLength={140} placeholder="Ej. Corte con tijera" />
            </div>
          </div>
        </fieldset>

        <div className="booking-action">
          <Button className="primary-action" type="submit" disabled={!now} ref={submitButton}>
            <WhatsAppIcon /><span>Preparar solicitud</span><ArrowRight data-icon="inline-end" aria-hidden="true" />
          </Button>
          <p><Info size={14} aria-hidden="true" /> La cita queda pendiente hasta que el barbero te confirme.</p>
        </div>
      </form>

      <Dialog open={reviewOpen} onOpenChange={setReviewOpen}>
        <DialogContent className="review-dialog" showCloseButton={false} finalFocus={submitButton}>
          <DialogHeader>
            <p className="eyebrow"><WhatsAppIcon /> Solicitud de cita</p>
            <DialogTitle>Revisa tu cita</DialogTitle>
            <DialogDescription>Abre WhatsApp y toca Enviar. La barbería confirmará si hay lugar para ese horario.</DialogDescription>
          </DialogHeader>
          {appointment && (
            <>
              <dl className="review-summary">
                <div><dt>Nombre</dt><dd>{appointment.name}</dd></div>
                <div><dt>Servicio</dt><dd>{appointment.service.name}</dd></div>
                <div><dt>Fecha</dt><dd>{fullDate(appointment.day)}</dd></div>
                <div><dt>Hora</dt><dd>{formatTime(appointment.minute)} · Querétaro</dd></div>
                {appointment.note && <div><dt>Nota</dt><dd>{appointment.note}</dd></div>}
              </dl>
              <a className={buttonVariants({ className: "primary-action" })} href={whatsappUrl(appointment)} target="_blank" rel="noopener noreferrer" onClick={checkBeforeOpening}>
                <WhatsAppIcon /> <span>Abrir WhatsApp</span> <ArrowUpRight aria-hidden="true" />
              </a>
              <p className="review-number">Para {shop.name} · {shop.phoneLabel}</p>
            </>
          )}
          <DialogClose render={<Button type="button" variant="ghost" className="review-edit" />}>Volver a editar</DialogClose>
        </DialogContent>
      </Dialog>
    </section>
  );
}
