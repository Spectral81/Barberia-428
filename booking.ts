export const shop = {
  name: "Barbería 4’28",
  address: "Av. Pie de la Cuesta 334",
  neighborhood: "Unidad Nacional, Querétaro, Qro.",
  mapsUrl: "https://maps.app.goo.gl/cNncRNtJM67WYAnA8",
  whatsapp: "524423209925",
  phoneLabel: "442 320 9925",
  timeZone: "America/Mexico_City",
};

export const services = [
  { id: "corte", name: "Corte de cabello", duration: 30 },
  { id: "barba", name: "Perfilado de barba", duration: 30 },
  { id: "combo", name: "Corte + barba", duration: 60 },
] as const;

export type Service = (typeof services)[number];

export const openingHours = [
  { label: "Lun – Vie", days: [1, 2, 3, 4, 5], open: 600, close: 1260 },
  { label: "Sábado", days: [6], open: 600, close: 1020 },
  { label: "Domingo", days: [0], open: 600, close: 960 },
];

export const daysPerPage = 7;
export const bookingDays = 28;

const localClock = new Intl.DateTimeFormat("en-CA", {
  timeZone: shop.timeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function shopClock(now: Date) {
  const parts = Object.fromEntries(localClock.formatToParts(now).map(({ type, value }) => [type, value]));
  return {
    day: `${parts.year}-${parts.month}-${parts.day}`,
    minute: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

function dayAnchor(day: string) {
  return new Date(`${day}T12:00:00Z`);
}

export function addDays(day: string, count: number) {
  const date = dayAnchor(day);
  date.setUTCDate(date.getUTCDate() + count);
  return date.toISOString().slice(0, 10);
}

export function formatDay(day: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("es-MX", { ...options, timeZone: "UTC" }).format(dayAnchor(day));
}

export function fullDate(day: string) {
  return formatDay(day, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

export function formatTime(minute: number) {
  return `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
}

export function appointmentSlots(day: string, service: Service, now: Date) {
  const clock = shopClock(now);
  if (day < clock.day || day >= addDays(clock.day, bookingDays)) return [];

  const hours = openingHours.find(({ days }) => days.includes(dayAnchor(day).getUTCDay()));
  if (!hours) return [];

  const slots: number[] = [];
  for (let minute = hours.open; minute + service.duration <= hours.close; minute += 30) {
    if (day !== clock.day || minute > clock.minute) slots.push(minute);
  }
  return slots;
}

export function firstBookingDay(service: Service, now: Date) {
  const { day } = shopClock(now);
  for (let offset = 0; offset < bookingDays; offset++) {
    const candidate = addDays(day, offset);
    if (appointmentSlots(candidate, service, now).length > 0) return candidate;
  }
  return day;
}

export type Appointment = {
  service: Service;
  day: string;
  minute: number;
  name: string;
  note: string;
};

export function cleanField(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export function whatsappUrl(appointment?: Appointment) {
  const base = `https://wa.me/${shop.whatsapp}`;
  if (!appointment) return base;

  const { name, service, day, minute, note } = appointment;
  const message = [
    `¡Hola, ${shop.name}! Quisiera solicitar una cita.`,
    "",
    `Nombre: ${cleanField(name)}`,
    `Servicio: ${service.name}`,
    `Fecha: ${fullDate(day)}`,
    `Hora: ${formatTime(minute)} (hora de Querétaro)`,
    ...(cleanField(note) ? [`Nota: ${cleanField(note)}`] : []),
    "",
    "¿Me podrían confirmar si tienen disponibilidad? ¡Gracias!",
  ].join("\n");

  return `${base}?text=${encodeURIComponent(message)}`;
}
