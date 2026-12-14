"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/config/site";

const field = "w-full border-b border-stone bg-transparent py-3 text-ink outline-none transition-colors focus:border-ink placeholder:text-mute";

/**
 * Enquiry form with no backend: builds a WhatsApp message from the fields and
 * opens it in WhatsApp (app or web) addressed to the hotel. The guest taps send there.
 */
export function ContactForm() {
  const [opened, setOpened] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const lines = [`Hello ${site.name}, I would like to make an enquiry.`, "", `Name: ${get("name")}`];
    if (get("phone")) lines.push(`Phone: ${get("phone")}`);
    if (get("checkin")) lines.push(`Check-in: ${get("checkin")}`);
    if (get("checkout")) lines.push(`Check-out: ${get("checkout")}`);
    lines.push(`Guests: ${get("guests")}`, "", get("message"));
    const url = `${site.booking.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setOpened(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-8 sm:grid-cols-2">
      <label className="flex flex-col gap-2">
        <span className="eyebrow">Name</span>
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="flex flex-col gap-2">
        <span className="eyebrow">Phone (optional)</span>
        <input name="phone" type="tel" autoComplete="tel" className={field} />
      </label>
      <label className="flex flex-col gap-2">
        <span className="eyebrow">Check-in (optional)</span>
        <input name="checkin" type="date" className={`${field} [color-scheme:light]`} />
      </label>
      <label className="flex flex-col gap-2">
        <span className="eyebrow">Check-out (optional)</span>
        <input name="checkout" type="date" className={`${field} [color-scheme:light]`} />
      </label>
      <label className="flex flex-col gap-2 sm:col-span-2">
        <span className="eyebrow">Guests</span>
        <select name="guests" defaultValue="2" className={field}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-2 sm:col-span-2">
        <span className="eyebrow">Message</span>
        <textarea name="message" rows={5} required className={`${field} resize-none`} />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="bg-ink px-10 py-4 text-eyebrow uppercase text-paper transition-colors hover:bg-graphite">
          Send on WhatsApp ↗
        </button>
        <p className="mt-5 max-w-copy text-sm text-mute" role="status">
          {opened
            ? "WhatsApp should have opened with your message ready. Tap send there to reach us. If nothing opened, use the WhatsApp button on this page."
            : "This opens WhatsApp with your message ready to send."}
        </p>
      </div>
    </form>
  );
}
