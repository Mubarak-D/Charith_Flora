# Placeholders — real content needed before launch

This sample uses **no invented product names, prices, testimonials, awards, or delivery
promises**. Everything below is a placeholder the shop owner must fill in with real
information. Swap the data and photos; you should not need to touch the components.

## 0. Sample vs placeholder data — IMPORTANT
To make the demo look populated, items **b1–b5** are seeded with SAMPLE names, SAMPLE prices, and
**AI-generated photos** (`*.webp` in `public/images/`). They are illustrative only and are NOT the
shop's real products or prices. Items **b6–b8** are left as blank placeholders. Before launch,
replace every b1–b5 name, price and photo with the shop's real products, and fill in b6–b8 (or
delete them). The AI sample photos must not be presented as the shop's actual arrangements.

## 1. Products — `src/app/catalog.json`
Each item needs:

| Field | Placeholder now | Replace with |
|-------|-----------------|--------------|
| `name` | `[BOUQUET NAME 1]` … | Real product name (EN, or EN + Sinhala) |
| `price` | `null` (shows "LKR ____") | A number, e.g. `4500`. Leave `null` to keep "Price on request" |
| `description` | `[SHORT DESCRIPTION …]` | One real line about the arrangement |
| `occasions` | pre-filled | Adjust tags: `birthday`, `anniversary`, `sympathy`, `wedding-car`, `congratulations` |
| `image` | `/images/placeholder-N.svg` | Real photo (see below) |

Add or remove items freely — the grid, filter and cart adapt automatically.

## 2. Product photos — `public/images/`
Replace `placeholder-1.svg` … `placeholder-8.svg` with real photos.
- Use **JPG or WebP**, roughly **square** (e.g. 800×800), each **under ~150 KB** for fast
  loading on mobile data. Keep the same filename, or update the `image` path in `catalog.json`.

## 3. Bank transfer details — `src/app/page.tsx` (Payment section)
- `[BANK NAME]`
- `[ACCOUNT NAME]`
- `[ACCOUNT NUMBER]`
- `[BRANCH]`

## 4. Opening hours — footer in `src/app/page.tsx`
- `Opens 7:30 AM · [CONFIRM OPENING HOURS]` — confirm the real weekly hours.

## 5. Business facts to verify — `SHOP` object at top of `src/app/page.tsx`
These were taken from the public Google/Facebook listing. **Confirm each is correct
and that you may display it** before publishing:
- Address: `9 Main Street, Galle 80000`
- Delivery area: `Galle District`
- Phone (WhatsApp): `077 175 7561` → `wa.me/94771757561`
- Phone (alt): `091 222 4569`
- Google rating `4.7` and review count `728` — these change over time. Update or remove.
- The three testimonial quotes (Fathima Majeed, Nadeeka Darshani, Lahiru Gunawardane) are taken
  verbatim from the shop's public Google reviews. Keep them only with the owner's OK; refresh with
  their current top reviews if preferred. Defined in the `REVIEWS` array in `src/app/page.tsx`.
- Facebook URL `facebook.com/charithflora` and Instagram `instagram.com/charith_flora`
  are best guesses from the listing — **verify the exact handles/URLs**.
- Google Maps link points to a name search — replace with the exact Maps place URL.

## 6. Live site URL — `src/app/layout.tsx`
- `SITE_URL = "https://charith-flora.netlify.app"` — replace with the real deployed URL so
  the WhatsApp/Facebook link preview (Open Graph tags + OG image) resolves correctly.

## 7. Sinhala text — review by a native speaker
All Sinhala labels are provided for convenience. Have the owner confirm wording
(especially product names and the card-message examples) reads naturally.
