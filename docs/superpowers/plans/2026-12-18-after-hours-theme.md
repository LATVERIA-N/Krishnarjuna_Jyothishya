# After Hours Theme Implementation Plan

**Goal:** Restyle the page as a lit, scroll-driven scene with draggable objects over the 150 frames.

**Architecture:** One set of markup, two looks. `<html>` carries `studio` (default) or `plain`; studio rules are
scoped under `.studio`. A fixed canvas draws the frame for the whole page's scroll progress.

**Tech Stack:** Plain HTML, CSS, JS. Self-hosted Anton and Inter. Font Awesome CDN (already used).

**Spec:** `docs/superpowers/specs/2026-12-18-after-hours-theme-design.md`

## Global Constraints
- Copy, prices and numbers unchanged. WhatsApp 919449708568, UPI 8147457441.
- Frames `Public/Frames/KAJ_BG-001.jpg` to `KAJ_BG-150.jpg`, names unchanged, case-sensitive.
- No build step. No push without asking.

## Review Focus
- A frame fails or is still loading: draw the nearest loaded frame, never a blank screen.
- Dragging a fee note must not open WhatsApp; a plain click must.
- The UPI number must stay selectable.
- Touch swipes must scroll, never drag cards.
- No sideways page overflow at 360, 390, 768, 1100, 1440 px.

## Tasks
- [x] 1. `index.html`: scenes `#top #about #services #fees #contact`, top bar, fonts in `assets/`.
- [x] 2. `style.css`: shared base, `.studio` scene, `.plain` view, tray layout below 1100px.
- [x] 3. `script.js`: frame player, light, bubble, drag, Lights and Plain view buttons.
- [x] 4. Browser checks of every Review Focus line plus original-copy comparison; screenshots at desktop and phone sizes.
- [x] 5. README: project structure.
