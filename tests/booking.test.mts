import assert from "node:assert/strict";
import { test } from "node:test";
import { addDays, appointmentSlots, firstBookingDay, services, shop, shopClock, whatsappUrl } from "../booking.ts";
import { googleReviews } from "../reviews.ts";

test("the booking calendar uses Querétaro dates rather than UTC or the visitor's zone", () => {
  const now = new Date("2026-07-12T03:30:00Z");
  assert.deepEqual(shopClock(now), { day: "2026-07-11", minute: 1290 });
  assert.equal(firstBookingDay(services[0], now), "2026-07-12");
  assert.equal(addDays("2026-12-29", 7), "2027-01-05");
});

test("same-day options start in the future and leave time to finish the service", () => {
  const now = new Date("2026-12-29T23:00:00Z");
  assert.deepEqual(appointmentSlots("2026-12-29", services[2], now), [1050, 1080, 1110, 1140, 1170, 1200]);
  assert.equal(appointmentSlots("2026-12-29", services[0], now).at(-1), 1230);
});

test("weekend options respect the earlier closing and the four-week horizon", () => {
  const now = new Date("2026-12-29T12:00:00Z");
  assert.equal(appointmentSlots("2027-01-02", services[2], now).at(-1), 960);
  assert.equal(appointmentSlots("2027-01-03", services[2], now).at(-1), 900);
  assert.deepEqual(appointmentSlots("2026-12-28", services[0], now), []);
  assert.ok(appointmentSlots("2027-01-25", services[0], now).length > 0);
  assert.deepEqual(appointmentSlots("2027-01-26", services[0], now), []);
});

test("the WhatsApp link targets the shop and preserves Spanish text and punctuation", () => {
  const url = new URL(whatsappUrl({
    name: "  Alex García & familia  ",
    service: services[2],
    day: "2027-01-02",
    minute: 690,
    note: "Con tijera\n& barba",
  }));
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/524423209925");
  assert.equal(url.searchParams.size, 1);
  const text = url.searchParams.get("text")!;
  assert.match(text, /Nombre: Alex García & familia\n/);
  assert.match(text, /Servicio: Corte \+ barba/);
  assert.match(text, /sábado, 2 de enero de 2027/);
  assert.match(text, /11:30 \(hora de Querétaro\)/);
  assert.match(text, /Nota: Con tijera & barba/);
  assert.match(text, /confirmar si tienen disponibilidad/);
});

test("a blank optional note is omitted", () => {
  const text = new URL(whatsappUrl({
    name: "Alex",
    service: services[0],
    day: "2027-01-02",
    minute: 600,
    note: "   ",
  })).searchParams.get("text")!;
  assert.doesNotMatch(text, /Nota:/);
});

test("Google Maps quotes keep the public rating and the shop listing", () => {
  assert.equal(googleReviews.mapsUrl, shop.mapsUrl);
  assert.equal(googleReviews.rating, 4.8);
  assert.equal(googleReviews.count, 96);
  assert.equal(googleReviews.quotes.length, 5);
  assert.ok(googleReviews.quotes.every(({ stars }) => stars === 5));
  assert.match(googleReviews.quotes[0].text, /10 de 10/);
  assert.match(googleReviews.quotes[4].text, /Dany es un muy buen barbero/);
});
