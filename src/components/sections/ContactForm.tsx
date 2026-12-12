"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ease } from "@/lib/motion";

const field = "w-full border-b border-stone bg-transparent py-3 text-ink outline-none transition-colors focus:border-ink placeholder:text-mute";

/** Mock enquiry form. Wire `onSubmit` to your form backend or email service. */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: ease.outExpo }}
          className="flex min-h-[420px] flex-col justify-center border-t border-ink pt-10"
        >
          <p className="font-display text-display-sm text-ink">Thank you. We will reply within a day.</p>
          <button type="button" onClick={() => setSent(false)} className="mt-8 self-start text-eyebrow uppercase text-ink link-underline">
            Send another
          </button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0 }} className="grid gap-8 sm:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="eyebrow">Name</span>
            <input name="name" required autoComplete="name" className={field} />
          </label>
          <label className="flex flex-col gap-2">
            <span className="eyebrow">Email</span>
            <input name="email" type="email" required autoComplete="email" className={field} />
          </label>
          <label className="flex flex-col gap-2">
            <span className="eyebrow">Phone</span>
            <input name="phone" type="tel" autoComplete="tel" className={field} />
          </label>
          <label className="flex flex-col gap-2">
            <span className="eyebrow">Subject</span>
            <select name="subject" defaultValue="Stay" className={field}>
              <option>Stay</option>
              <option>Group or event</option>
              <option>Press</option>
              <option>Something else</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 sm:col-span-2">
            <span className="eyebrow">Message</span>
            <textarea name="message" rows={5} required className={`${field} resize-none`} />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" className="bg-ink px-10 py-4 text-eyebrow uppercase text-paper transition-colors hover:bg-graphite">
              Send enquiry
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
