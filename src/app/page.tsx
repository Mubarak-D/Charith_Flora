"use client";

import { useMemo, useState } from "react";
import catalog from "./catalog.json";

// --- Real business facts from the shop's public listing. Verify before launch (see PLACEHOLDERS.md). ---
const SHOP = {
  name: "Charith Flora",
  address: "9 Main Street, Galle 80000",
  deliveryArea: "Galle District",
  phoneDisplay: "077 175 7561",
  phoneAlt: "091 222 4569",
  whatsapp: "94771757561", // +94 77 175 7561, digits only for wa.me
  rating: "4.7",
  reviewCount: "728",
  maps: "https://www.google.com/maps/search/?api=1&query=Charith+Flora+Galle",
  facebook: "https://www.facebook.com/charithflora",
  instagram: "https://www.instagram.com/charith_flora",
};

// Real reviews pulled from the shop's public Google listing (attributed, not invented).
// Keep only with the owner's OK — see PLACEHOLDERS.md.
const REVIEWS = [
  {
    quote:
      "Superb service. Found them through Google, didn't even visit the shop. Reasonable, and made it just the way I wanted.",
    name: "Fathima Majeed",
  },
  {
    quote:
      "Needed a flower delivery in Galle. Delivered on time, price was fair, and WhatsApp made it super easy.",
    name: "Nadeeka Darshani",
  },
  {
    quote:
      "Dressed our wedding vehicle with fresh flowers and ribbons. Very attentive, and you can request your own design.",
    name: "Lahiru Gunawardane",
  },
];

const STEPS = [
  { en: "Choose your flowers", si: "මල් තෝරන්න", icon: "flower" },
  { en: "Share delivery details", si: "විස්තර එවන්න", icon: "pin" },
  { en: "We deliver, you pay after", si: "බෙදාහැරලා ගෙවන්න", icon: "truck" },
] as const;

type Occasion =
  | "birthday"
  | "anniversary"
  | "sympathy"
  | "wedding-car"
  | "congratulations";

type Product = {
  id: string;
  name: string;
  price: number | null;
  occasions: Occasion[];
  image: string;
  description: string;
};

const OCCASIONS: { key: Occasion | "all"; en: string; si: string }[] = [
  { key: "all", en: "All", si: "සියල්ල" },
  { key: "birthday", en: "Birthday", si: "උපන්දිනය" },
  { key: "anniversary", en: "Anniversary", si: "සංවත්සරය" },
  { key: "sympathy", en: "Sympathy", si: "ශෝක" },
  { key: "wedding-car", en: "Wedding car", si: "මංගල වාහන" },
  { key: "congratulations", en: "Congratulations", si: "සුබ පැතුම්" },
];

const TIME_WINDOWS = [
  { value: "Morning (7:30 AM – 12 PM)", si: "උදේ" },
  { value: "Afternoon (12 – 4 PM)", si: "දවල්" },
  { value: "Evening (4 – 7 PM)", si: "සවස" },
];

const products = catalog.products as Product[];
const lkr = new Intl.NumberFormat("en-LK");

export default function Page() {
  const [filter, setFilter] = useState<Occasion | "all">("all");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [form, setForm] = useState({
    recipient: "",
    address: "",
    date: "",
    time: TIME_WINDOWS[0].value,
    card: "",
    sender: "",
    anonymous: false,
  });

  const visible = useMemo(
    () =>
      filter === "all"
        ? products
        : products.filter((p) => p.occasions.includes(filter)),
    [filter],
  );

  const selected = useMemo(
    () =>
      products
        .filter((p) => cart[p.id] > 0)
        .map((p) => ({ ...p, qty: cart[p.id] })),
    [cart],
  );

  const itemCount = selected.reduce((n, p) => n + p.qty, 0);
  const hasUnknownPrice = selected.some((p) => p.price == null);
  const numericTotal = selected.reduce((s, p) => s + (p.price ?? 0) * p.qty, 0);

  const totalLabel =
    selected.length === 0
      ? "—"
      : hasUnknownPrice
        ? "Confirm on WhatsApp"
        : `LKR ${lkr.format(numericTotal)}`;

  const add = (id: string) =>
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const dec = (id: string) =>
    setCart((c) => {
      const q = (c[id] ?? 0) - 1;
      const next = { ...c };
      if (q <= 0) delete next[id];
      else next[id] = q;
      return next;
    });

  const message = useMemo(() => {
    const l: string[] = [];
    l.push("*New order — Charith Flora* 🌸");
    l.push("");
    l.push("*Order*");
    selected.forEach((p, i) => {
      const line =
        p.price != null ? `LKR ${lkr.format(p.price * p.qty)}` : "LKR ____";
      l.push(`${i + 1}. ${p.name} × ${p.qty} — ${line}`);
    });
    if (selected.length === 0) l.push("(no items selected yet)");
    l.push("");
    l.push(
      hasUnknownPrice
        ? "*Total:* to be confirmed"
        : `*Total:* LKR ${lkr.format(numericTotal)}`,
    );
    l.push("");
    l.push("*Delivery*");
    l.push(`Recipient: ${form.recipient || "—"}`);
    l.push(`Address: ${form.address || "—"}`);
    l.push(`Date: ${form.date || "—"}`);
    l.push(`Time: ${form.time}`);
    if (form.card.trim()) {
      l.push("");
      l.push("*Card message:*");
      l.push(`"${form.card.trim()}"`);
    }
    l.push("");
    l.push(`*From:* ${form.anonymous ? "Anonymous 🤍" : form.sender || "—"}`);
    l.push("");
    l.push("*Payment:* Bank transfer or confirm on WhatsApp");
    return l.join("\n");
  }, [selected, hasUnknownPrice, numericTotal, form]);

  const waHref = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message)}`;
  const waPlain = `https://wa.me/${SHOP.whatsapp}`;

  const missing: string[] = [];
  if (selected.length === 0) missing.push("at least one flower");
  if (!form.recipient.trim()) missing.push("recipient name");
  if (!form.address.trim()) missing.push("delivery address");
  if (!form.date) missing.push("delivery date");
  const ready = missing.length === 0;

  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-outline/60 bg-ivory/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
          <a href="#top" className="flex items-center gap-2">
            <Mark className="h-7 w-7 text-forest" />
            <span className="font-serif text-[22px] italic leading-none text-forest">
              {SHOP.name}
            </span>
          </a>
          <a
            href={waPlain}
            className="flex items-center gap-1.5 rounded-full border border-rose/40 px-3.5 py-1.5 text-sm font-medium text-rose transition-colors hover:bg-rose hover:text-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Contact
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blush-soft via-ivory to-ivory" />
        <BotanicalSpray className="pointer-events-none absolute -right-16 -top-10 h-[26rem] w-[26rem] text-rose/12" />
        <BotanicalSpray className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rotate-180 text-forest/10" />
        <div className="relative mx-auto max-w-5xl px-5 pb-16 pt-14 sm:pt-20">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.28em] text-rose">
            Fresh flowers · Galle
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-5xl font-medium leading-[1.02] text-forest sm:text-7xl">
            Fresh flowers for every Galle occasion
          </h1>
          <p className="si mt-4 max-w-xl text-lg text-fern">
            ගාල්ල දිස්ත්‍රික්කය පුරා නැවුම් මල් බෙදාහැරීම.
          </p>
          <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-muted">
            Bouquets, wedding car decoration, garlands and baskets — arranged
            fresh and delivered across the Galle District. Build your order and
            send it to us on WhatsApp. No online payment, pay after we confirm.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#order"
              className="flex items-center gap-2 rounded-lg bg-whatsapp px-6 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Order on WhatsApp
            </a>
            <a
              href="#catalog"
              className="rounded-lg border border-forest/25 px-6 py-3.5 font-medium text-forest transition-colors hover:bg-forest hover:text-ivory"
            >
              Browse flowers
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span className="flex items-center gap-1.5">
              <StarRow n={5} className="h-4 w-4" />
              <span className="font-semibold text-ink">{SHOP.rating}</span>
              <span>· {SHOP.reviewCount} Google reviews</span>
            </span>
            <span className="hidden h-4 w-px bg-outline sm:block" />
            <span>🚚 Delivery across {SHOP.deliveryArea}</span>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <main id="catalog" className="mx-auto max-w-5xl px-5 pb-40 pt-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl font-medium text-forest sm:text-4xl">
              Choose your flowers
            </h2>
          </div>
        </div>

        {/* Occasion filter — horizontal rail */}
        <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
          {OCCASIONS.map((o) => {
            const active = filter === o.key;
            return (
              <button
                key={o.key}
                onClick={() => setFilter(o.key)}
                aria-pressed={active}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
                  active
                    ? "border-forest bg-forest text-ivory"
                    : "border-outline bg-white text-forest hover:border-forest/60"
                }`}
              >
                {o.en}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((p) => {
            const qty = cart[p.id] ?? 0;
            return (
              <article
                key={p.id}
                className="flex flex-col overflow-hidden rounded-card border border-outline/70 bg-white shadow-[0_1px_2px_rgba(28,58,42,0.06)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="aspect-square w-full bg-surface-2 object-cover"
                />
                <div className="flex flex-1 flex-col p-3.5">
                  <h3 className="font-serif text-lg font-medium leading-tight text-forest">
                    {p.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                    {p.description}
                  </p>
                  <p className="mt-2 font-semibold text-rose">
                    {p.price != null ? `LKR ${lkr.format(p.price)}` : "LKR ____"}
                  </p>

                  <div className="mt-3">
                    {qty === 0 ? (
                      <button
                        onClick={() => add(p.id)}
                        className="w-full rounded-lg border border-rose/50 py-2 text-sm font-semibold text-rose transition-colors hover:bg-rose hover:text-white"
                      >
                        Add to order
                      </button>
                    ) : (
                      <div className="flex items-center justify-between rounded-lg border border-forest/25 px-1">
                        <button
                          onClick={() => dec(p.id)}
                          aria-label={`Remove one ${p.name}`}
                          className="h-8 w-8 rounded-md text-lg text-forest hover:bg-surface-2"
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center text-sm font-semibold text-forest">
                          {qty}
                        </span>
                        <button
                          onClick={() => add(p.id)}
                          aria-label={`Add one ${p.name}`}
                          className="h-8 w-8 rounded-md text-lg text-forest hover:bg-surface-2"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* How it works */}
        <section className="mt-16 rounded-card bg-surface-2 px-5 py-8 sm:px-8">
          <h2 className="text-center font-serif text-2xl font-medium text-forest sm:text-3xl">
            How ordering works
          </h2>
          <div className="mt-7 grid gap-6 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={s.en} className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-ivory">
                  <StepIcon name={s.icon} className="h-6 w-6" />
                </div>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-rose">
                  Step {i + 1}
                </p>
                <p className="mt-1 font-serif text-lg text-forest">{s.en}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Checkout */}
        <section id="order" className="mt-16 scroll-mt-20">
          <h2 className="font-serif text-3xl font-medium text-forest sm:text-4xl">
            Delivery details
          </h2>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="grid gap-4">
              <Field
                label="Recipient name"
                si="ලබන්නාගේ නම"
                value={form.recipient}
                onChange={(v) => setForm((f) => ({ ...f, recipient: v }))}
                placeholder="Who receives the flowers"
                required
              />
              <Field
                label="Delivery address"
                si="බෙදාහරින ලිපිනය"
                value={form.address}
                onChange={(v) => setForm((f) => ({ ...f, address: v }))}
                placeholder="House / road / area in Galle District"
                textarea
                required
              />
              <div className="grid grid-cols-2 gap-4">
                <Field
                  label="Delivery date"
                  si="දිනය"
                  type="date"
                  value={form.date}
                  onChange={(v) => setForm((f) => ({ ...f, date: v }))}
                  required
                />
                <label className="block">
                  <span className="text-sm font-medium text-forest">
                    Time window
                  </span>
                  <select
                    value={form.time}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, time: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-outline bg-white px-3 py-2.5 text-sm text-forest focus:border-forest focus:outline-none"
                  >
                    {TIME_WINDOWS.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.value}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <Field
                label="Message for the card"
                value={form.card}
                onChange={(v) => setForm((f) => ({ ...f, card: v }))}
                placeholder="e.g. Happy Birthday Amma, with love"
                textarea
              />
              <div>
                <Field
                  label="Your name (sender)"
                  value={form.sender}
                  onChange={(v) => setForm((f) => ({ ...f, sender: v }))}
                  placeholder="Shown on the card"
                  disabled={form.anonymous}
                />
                <label className="mt-2 flex items-center gap-2 text-sm text-muted">
                  <input
                    type="checkbox"
                    checked={form.anonymous}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, anonymous: e.target.checked }))
                    }
                    className="h-4 w-4 accent-rose"
                  />
                  Send anonymously
                </label>
              </div>
            </div>

            {/* Live WhatsApp preview */}
            <div className="lg:sticky lg:top-20 lg:self-start">
              <div className="rounded-card border border-outline/70 bg-white p-4 shadow-sm">
                <p className="text-sm font-semibold text-forest">
                  Order summary
                </p>
                {selected.length === 0 ? (
                  <p className="mt-3 text-sm text-muted">
                    No flowers added yet. Tap “Add” on any bouquet above.
                  </p>
                ) : (
                  <ul className="mt-3 space-y-1.5 text-sm text-ink">
                    {selected.map((p) => (
                      <li key={p.id} className="flex justify-between gap-3">
                        <span>
                          {p.name} × {p.qty}
                        </span>
                        <span className="text-muted">
                          {p.price != null
                            ? `LKR ${lkr.format(p.price * p.qty)}`
                            : "LKR ____"}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-3 flex justify-between border-t border-outline/70 pt-3 text-sm font-semibold text-forest">
                  <span>Total</span>
                  <span>{totalLabel}</span>
                </div>

                <pre className="mt-4 max-h-56 overflow-auto whitespace-pre-wrap rounded-lg bg-surface-2 p-3 text-[11px] leading-relaxed text-muted">
                  {message}
                </pre>

                {!ready && (
                  <p className="mt-3 text-xs text-rose">
                    Still needed: {missing.join(", ")}.
                  </p>
                )}

                <a
                  href={ready ? waHref : undefined}
                  aria-disabled={!ready}
                  onClick={(e) => {
                    if (!ready) e.preventDefault();
                  }}
                  className={`mt-3 flex w-full items-center justify-center gap-2 rounded-lg py-3.5 font-semibold text-white transition-colors ${
                    ready
                      ? "bg-whatsapp hover:bg-whatsapp-hover"
                      : "cursor-not-allowed bg-forest/30"
                  }`}
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Send order on WhatsApp
                </a>
                <p className="si mt-2 text-center text-xs text-muted">
                  WhatsApp හරහා ඇණවුම යවන්න
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Payment */}
        <section className="mt-14 rounded-card border border-outline/70 bg-blush-soft px-5 py-7 sm:px-8">
          <h2 className="font-serif text-2xl font-medium text-forest sm:text-3xl">
            Payment
          </h2>
          <div className="mt-3 grid gap-5 text-sm text-muted sm:grid-cols-2">
            <div>
              <p className="font-semibold text-forest">Bank transfer</p>
              <ul className="mt-1 space-y-0.5">
                <li>Bank: [BANK NAME]</li>
                <li>Account name: [ACCOUNT NAME]</li>
                <li>Account no: [ACCOUNT NUMBER]</li>
                <li>Branch: [BRANCH]</li>
              </ul>
              <p className="mt-2 text-xs">
                Share the payment slip on WhatsApp to confirm your order.
              </p>
            </div>
            <div>
              <p className="font-semibold text-forest">Prefer to talk first?</p>
              <p className="mt-1">
                Send your order on WhatsApp and we will confirm the price,
                delivery and payment before anything is charged. No online
                payment needed.
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials — real Google reviews */}
        <section className="mt-16">
          <h2 className="text-center font-serif text-2xl font-medium text-forest sm:text-3xl">
            Loved across Galle
          </h2>
          <p className="mt-1 text-center text-sm text-muted">
            {SHOP.rating} ★ from {SHOP.reviewCount} Google reviews
          </p>
          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {REVIEWS.map((r) => (
              <figure
                key={r.name}
                className="flex flex-col rounded-card border border-outline/70 bg-white p-5"
              >
                <StarRow n={5} className="h-4 w-4" />
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-3 text-sm font-semibold text-forest">
                  {r.name}
                  <span className="block text-xs font-normal text-muted">
                    Google review
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      {/* Sticky mobile order bar */}
      {itemCount > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-outline/70 bg-ivory/95 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3">
            <div className="text-sm">
              <span className="text-xs uppercase tracking-wide text-muted">
                Total
              </span>
              <div className="font-semibold text-forest">{totalLabel}</div>
            </div>
            <a
              href="#order"
              className="flex items-center gap-2 rounded-lg bg-whatsapp px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
            >
              Review order
            </a>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-forest text-ivory">
        <div className="mx-auto grid max-w-5xl gap-6 px-5 py-11 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <Mark className="h-6 w-6 text-ivory" />
              <p className="font-serif text-lg italic">{SHOP.name}</p>
            </div>
            <p className="mt-2 text-sm text-ivory/70">{SHOP.address}</p>
            <p className="text-sm text-ivory/70">
              Delivery within {SHOP.deliveryArea}
            </p>
          </div>
          <div className="text-sm text-ivory/80">
            <p className="font-semibold text-ivory">Contact</p>
            <p className="mt-1">
              <a href={`tel:+${SHOP.whatsapp}`} className="hover:underline">
                {SHOP.phoneDisplay}
              </a>{" "}
              / {SHOP.phoneAlt}
            </p>
            <p className="mt-1 text-ivory/60">
              Opens 7:30 AM · [CONFIRM OPENING HOURS]
            </p>
          </div>
          <div className="text-sm">
            <p className="font-semibold text-ivory">Find us</p>
            <div className="mt-1 flex flex-col gap-1 text-ivory/80">
              <a href={SHOP.maps} className="hover:underline">
                Google Maps
              </a>
              <a href={SHOP.facebook} className="hover:underline">
                Facebook
              </a>
              <a href={SHOP.instagram} className="hover:underline">
                Instagram
              </a>
            </div>
          </div>
        </div>
        <p className="pb-6 text-center text-xs text-ivory/50">
          Order online · WhatsApp only · No account needed
        </p>
      </footer>
    </>
  );
}

// --- Presentational helpers ---

function Field({
  label,
  si,
  value,
  onChange,
  placeholder,
  type = "text",
  textarea = false,
  required = false,
  disabled = false,
}: {
  label: string;
  si?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
  disabled?: boolean;
}) {
  const base =
    "mt-1 w-full rounded-lg border border-outline bg-white px-3 py-2.5 text-sm text-forest placeholder:text-forest/35 focus:border-forest focus:outline-none disabled:bg-surface-2";
  return (
    <label className="block">
      <span className="text-sm font-medium text-forest">
        {label}
        {si && <span className="si font-normal text-muted"> · {si}</span>}
        {required && <span className="text-rose"> *</span>}
      </span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={2}
          className={base}
        />
      ) : (
        <input
          type={type}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={base}
        />
      )}
    </label>
  );
}

function StarRow({ n, className }: { n: number; className?: string }) {
  return (
    <span className="inline-flex text-gold" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }).map((_, i) => (
        <StarIcon key={i} className={className} />
      ))}
    </span>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2.5l2.9 5.9 6.6.9-4.8 4.6 1.1 6.5L12 18.8l-5.8 3.1 1.1-6.5L2.5 9.3l6.6-.9L12 2.5z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42-.14-.01-.31-.01-.47-.01-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

function StepIcon({ name, className }: { name: string; className?: string }) {
  if (name === "pin")
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
        <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" />
        <circle cx="12" cy="11" r="2.2" />
      </svg>
    );
  if (name === "truck")
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
        <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" />
        <circle cx="7" cy="18" r="1.6" />
        <circle cx="17" cy="18" r="1.6" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <g>
        {[0, 72, 144, 216, 288].map((d) => (
          <ellipse key={d} cx="12" cy="7.5" rx="2.4" ry="4.2" transform={`rotate(${d} 12 12)`} />
        ))}
        <circle cx="12" cy="12" r="2" fill="#1c3a2a" />
      </g>
    </svg>
  );
}

function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="currentColor" className={className} aria-hidden>
      <g transform="translate(20 17)">
        {[0, 60, 120, 180, 240, 300].map((d) => (
          <ellipse key={d} cx="0" cy="-8" rx="4.2" ry="8" transform={`rotate(${d})`} />
        ))}
        <circle r="3.4" fill="#e0a53b" />
      </g>
      <rect x="18.7" y="20" width="2.6" height="14" rx="1.3" />
    </svg>
  );
}

function BotanicalSpray({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="currentColor" className={className} aria-hidden>
      {[
        [100, 60, 0],
        [60, 90, -35],
        [140, 90, 35],
        [80, 130, -20],
        [120, 130, 20],
      ].map(([cx, cy, rot], i) => (
        <g key={i} transform={`translate(${cx} ${cy}) rotate(${rot})`}>
          {[0, 60, 120, 180, 240, 300].map((d) => (
            <ellipse key={d} cx="0" cy="-14" rx="7" ry="16" transform={`rotate(${d})`} />
          ))}
          <circle r="6" />
        </g>
      ))}
    </svg>
  );
}
