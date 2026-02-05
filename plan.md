# Wedding Invite 3D – Development Plan

POC requirement: Not required (no third‑party integrations; 3D + audio use local libraries). Proceed directly to MVP, then test and polish.

## 1) Objectives
- Deliver a mobile‑first single‑page invite with natural 3D book flip (A5 → A4 → A5) opening right‑to‑left.
- Apply a refined rose–gold theme with subtle sacred geometry background per design_guidelines.md (<20% gradient area).
- Provide romantic background music and page‑turn SFX with discrete, accessible controls (no autoplay before user gesture).
- Ensure accessibility and performance: >50fps on modern phones, ≤3s initial load on 4G, reduced‑motion fallback, data‑testids on interactive UI.

## 2) Implementation Steps
- Design tokens & typography
  - Import Google Fonts (Playfair Display + Figtree) in public/index.html.
  - Add CSS variables from design_guidelines.md to src/index.css (:root) and utility classes (rings, glass, elevation).
- Dependencies (yarn only)
  - yarn add three @react-three/fiber @react-three/drei @use-gesture/react howler framer-motion
- Assets
  - Place provided images into /frontend/public/images as imagen-frontal-a4.png and imagen-trasera-a4.png (optimize to ~1400px height, q≈80, maintain 1:1.414 when displayed).
  - Add /frontend/public/audio/romantic-bgm.mp3 and /frontend/public/audio/page-turn.mp3 (CC‑licensed, loop bgm, single‑shot sfx).
- 3D module (Book3D)
  - R3F Canvas within shadcn AspectRatio (1/1.414). Two planes for front/back textures. Smooth rotation on Y driven by progress (tap/drag). Slight curvature via sin(progress) for realism.
  - Reversible on tap; drag gesture with @use-gesture/react. DPR [1,2], ambient light + soft env. Respect prefers‑reduced‑motion.
- UI modules
  - Header: names + date using Playfair Display; spacing per layout tokens.
  - AudioTray: shadcn Sheet + Slider + Switch + Button + Tooltip controlling Howler (play/pause, mute, per‑channel volumes). Toast on play start.
  - Sacred geometry overlay: gold SVG (low opacity) positioned behind Canvas; parallax ≤12px (disabled on reduced motion).
- Testability & states
  - Add data-testid to all interactive elements; provide loading/error states for audio init.
- Validation & performance
  - Lint/build check (esbuild bundle). Optimize textures (1024–2048), lazy‑load audio. Tune lights/easing for FPS.
- Testing agent
  - After MVP, call testing_agent_v3 to validate: flip gestures, responsive ratios, audio controls, reduced‑motion fallback, a11y focus rings.

## 3) Phase Breakdown (with User Stories)

### Phase 1 – MVP (Animation + Audio) [In Progress]
- Build Book3D with flip (tap and drag), integrate images, layout + AspectRatio.
- Implement AudioTray (bgm + sfx; user‑initiated start), sacred geometry background.
- User Stories (≥5)
  1. As a guest, I tap the card to open it with a smooth 3D flip.
  2. As a guest, I tap again to close the card naturally.
  3. As a guest, I see a refined rose–gold background with subtle sacred geometry.
  4. As a guest, I can start/pause romantic music from a discrete bottom sheet.
  5. As a guest, I hear a page‑turn sound when the card flips.
  6. As a guest on mobile, the card fills most of my screen keeping its aspect ratio.

### Phase 2 – Testing & Refinement
- Run testing_agent_v3 E2E; fix issues (gestures, focus, fps, audio init on iOS). Ensure data‑testids coverage and reduced‑motion fallback.
- User Stories (≥5)
  1. As a guest with reduced motion, I see a static preview with an option to view animation.
  2. As a guest, audio controls have clear labels and visible focus rings.
  3. As a guest, flipping works reliably with one thumb on small screens.
  4. As a guest, the background pattern never distracts from card text.
  5. As a guest, the page loads quickly on 4G and animations remain stutter‑free.

### Phase 3 – Polish & Mobile Optimization
- Micro‑interactions (buttons), improved glassmorphism, parallax finesse; compress assets further; preload key images; add native share; meta/OG tags.
- User Stories (≥5)
  1. As a guest, the audio tray slides up smoothly with a spring feel.
  2. As a guest, I can share the invite via the device share sheet.
  3. As a guest, the animation feels responsive without tearing or jitter.
  4. As a guest, controls adapt to light/dark modes while card images remain pristine.
  5. As an organizer, I can replay the animation instantly from an action button.

## 4) Next Actions (Immediate)
- Add fonts link and tokens to index.css; ensure palette uses --rose-* and --gold-* variables.
- yarn add required libs (three, fiber, drei, gesture, howler, framer‑motion).
- Save provided images to /public/images and CC‑licensed bgm/sfx to /public/audio.
- Implement Book3D + AudioTray per design_guidelines.md with data‑testids.
- Run esbuild check, then testing_agent_v3 for MVP.

## 5) Success Criteria
- Natural right‑to‑left flip A5→A4 and back; drag supported; easing with slight curvature.
- Rose–gold sacred geometry background is elegant and subtle (<20% viewport gradient coverage).
- Audio works after first interaction; discrete controls; iOS autoplay restrictions respected.
- Mobile‑first layout maintains A‑series ratio; >50fps in motion; ≤3s initial load on 4G.
- All interactive elements have data‑testids; reduced‑motion fallback available; a11y focus rings visible.
