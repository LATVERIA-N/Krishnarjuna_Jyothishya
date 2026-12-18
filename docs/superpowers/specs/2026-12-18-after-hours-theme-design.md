# After Hours theme for Krishnarjuna Jyothisha

Status: approved 2026-12-18

## Intent
Restyle the page after https://latveria-n.github.io/Portfolio-gitskins-afterhours/ with the 150 Krishna/Arjuna
frames as the background. Assumed purpose: get visitors to book on WhatsApp.

## Approaches
1. **Scrolling page, frames fixed behind everything (picked).** Scrolling plays the whole transformation, and all content has room.
2. One fixed screen like the reference. Closer to the original, but frames would autoplay and 10 services, 5 prices and contact would be cramped.

## Design
- Frames: fixed full-screen canvas; whole-page scroll progress maps to frames 1-150.
- Opening: name as a glowing gold sign, quote, WhatsApp button.
- Light: warm glow follows the cursor; gentle dimming so Krishna and the text stay clear.
- About: tilted paper note with the mantra beside it.
- Services: 10 tilted polaroid-style cards (English + Kannada), draggable, speech bubble on hover.
- Fees: five sticky notes; each opens WhatsApp with duration and price pre-typed.
- Contact: phone-shaped WhatsApp button, UPI and Instagram cards.
- Always visible: Book, Lights, Plain view.
- Phones: cards swipe sideways; the glow drifts by itself.

## Constraints
- Existing wording, prices and numbers unchanged; only short hover lines are added.
- Plain HTML/CSS/JS on GitHub Pages, no build step. Frame filenames unchanged.
- Nothing pushed without asking.

## Builder's calls
- Reduced motion starts in Plain view, as in the reference.
- Without JavaScript all content stays readable over the first frame.
- Drag is mouse/pen only, so touch keeps native swiping and scrolling.
- Fonts: Anton for Latin display and Inter for body, self-hosted as in the reference; system Kannada fonts.
