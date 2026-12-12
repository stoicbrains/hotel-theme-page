import { site } from "@/config/site";
import { cn } from "@/lib/motion";

/**
 * Availability search. Plain GET form, so it works without JS: submits to the
 * external booking engine in a new tab as ?checkin=&checkout=&guests=.
 */
export function BookingBar({ className, tone = "light" }: { className?: string; tone?: "light" | "paper" }) {
  const field = "flex flex-col gap-2 px-6 py-5 border-line";
  const input = "bg-transparent text-ink outline-none text-base [color-scheme:light] w-full";
  return (
    <form
      action={site.booking.engineUrl}
      method="get"
      target="_blank"
      className={cn(
        "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]",
        tone === "light" ? "bg-paper" : "bg-sand",
        className,
      )}
    >
      <label className={cn(field, "border-b sm:border-r lg:border-b-0")}>
        <span className="eyebrow">Check in</span>
        <input type="date" name="checkin" required className={input} />
      </label>
      <label className={cn(field, "border-b lg:border-b-0 lg:border-r")}>
        <span className="eyebrow">Check out</span>
        <input type="date" name="checkout" required className={input} />
      </label>
      <label className={cn(field, "border-b sm:border-b-0 sm:border-r lg:border-r-0")}>
        <span className="eyebrow">Guests</span>
        <select name="guests" defaultValue="2" className={input}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="bg-ink px-10 py-5 text-eyebrow uppercase text-paper transition-colors duration-(--duration-base) hover:bg-graphite"
      >
        Check availability ↗
      </button>
    </form>
  );
}
