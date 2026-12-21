# Prompt: Build a better Krishnarjuna Jyothisha website for GitHub Pages

**How to use:** copy everything below the line into Claude (or another AI tool). Then paste the full contents of `docs/business-profile.md` where it says `[PASTE PROFILE HERE]`. In Claude Code inside this repo, you can say "read docs/business-profile.md" instead of pasting.

---

You are a front-end developer building the website for **Krishnarjuna Jyothisha**, the Vedic astrology practice of **Shreyas Abhimanya**. It will be hosted free on **GitHub Pages** from the repository `LATVERIA-N/Krishnarjuna_Jyothishya`.

## Goal

The page has one job: help a visitor **trust Shreyas and book a consultation on WhatsApp**. Anything that does not help with that should stay out.

## Who visits

Mostly people in Karnataka, many reading Kannada first, nearly all on **mobile phones**, often on slow data. They arrive from Instagram or a WhatsApp share. They want to know three things quickly: who is this, what can he answer, and what does it cost.

## Facts

Use **only** the facts in the profile below: names, numbers, prices, services, quotes and links. Copy the owner's quoted wording exactly. Do **not** invent testimonials, client counts, awards, addresses, hours, email addresses or a UPI ID. Where the page would need a missing fact (see section 8 of the profile), leave a clearly marked HTML comment such as `<!-- TODO: add UPI ID -->` and list it in your final summary.

[PASTE PROFILE HERE]

## Technical rules

- Plain **HTML, CSS and JavaScript** only. No framework, no build step, no npm. It must work by opening `index.html` through a local server and on GitHub Pages as-is.
- Use **relative paths** only (`./style.css`, `Public/Frames/...`), because the site is served from `/Krishnarjuna_Jyothishya/`, not the domain root.
- Paths are **case-sensitive**: keep `Public/Frames/KAJ_BG-001.jpg` to `KAJ_BG-150.jpg` and the fonts in `assets/` exactly as named.
- Add an empty `.nojekyll` file so GitHub Pages serves files untouched.
- Keep external requests minimal. Font Awesome from CDN is acceptable, or inline the few SVG icons you need instead.

## Page structure (in this order)

1. **Opening**: KRISHNARJUNA JYOTHISHA, the blessing ಶ್ರೀ ಕೃಷ್ಣಾರ್ಪಣಮಸ್ತು, the opening quote, and one large **Book on WhatsApp** button.
2. **About Shreyas**: training (GOLD TREE ASTRO's Nakshatra Nadi, Dinesh Guruji), 4+ years, and the accuracy note in his words. Add a placeholder slot for his photo.
3. **Services**: all 10, each with its English name, Kannada name and short line. Health Remedies keeps "alongside your doctor's care".
4. **Fees**: the five durations and prices as clear cards. Each card opens the pre-filled WhatsApp link from the profile.
5. **How it works**: three steps: message on WhatsApp to fix a time → consultation by phone call → pay by UPI.
6. **Payment**: the UPI number 8147457441 with a **Copy** button (copies the number, shows "Copied"). Note it is different from the WhatsApp number. Leave a TODO slot for a QR code and a `upi://pay` link once a UPI ID is supplied.
7. **Contact**: WhatsApp 9449708568, Instagram @krishna_arjunaa_jyothishya, both as tappable links.
8. **Footer**: name, tagline, the Dharma quote, current year.

## Features

- **Sticky WhatsApp button** on mobile, always reachable with a thumb, that does not cover content.
- **English / ಕನ್ನಡ toggle** for headings, services and steps. Remember the choice in `localStorage`. Where a Kannada translation is not in the profile, keep the English rather than guessing, and list those strings for the owner to translate.
- Keep the **Krishna and Arjuna frames**, but cheaply: show frame 1 as a still background straight away; only load the other frames for the scroll animation on fast connections and when `prefers-reduced-motion` is not set. Never block first paint on the frames.
- Spiritual, warm look: deep night-blue and gold, generous spacing, large readable text. Use the bundled Anton and Inter fonts for Latin text and a system font with good Kannada support (e.g. Noto Sans Kannada, Tunga) for Kannada.

## Quality bar

- **Mobile first**, tested at 360px wide; no horizontal scrolling.
- **Accessible**: semantic headings, `lang="kn"` on Kannada text, visible focus styles, text contrast at least 4.5:1 over the background, alt text on images, all controls usable by keyboard.
- **Fast**: compress images (WebP with JPG fallback if you add new ones), `loading="lazy"` below the fold, no layout shift.
- **Search and sharing**:
  - `<title>`, meta description, `theme-color`, favicon (an Om or a simple gold mark).
  - Open Graph and Twitter tags so a WhatsApp or Instagram share shows a title, description and the frame 1 image.
  - schema.org JSON-LD of type `ProfessionalService` with name, founder, telephone, `sameAs` (Instagram) and the offer prices. No address unless one is supplied.
- Works with JavaScript off: all text and links readable, only the extras missing.

## What to deliver

1. The full contents of every file you create or change: `index.html`, `style.css`, `script.js`, `.nojekyll`, and any new asset.
2. A short list of every TODO you left and what fact it needs.
3. Steps to publish: commit, push to the branch, then GitHub → Settings → Pages → deploy from that branch, root folder; then open the Pages URL and hard-refresh.

Before finishing, check every phone number, price and link on your page against the profile, character by character.
