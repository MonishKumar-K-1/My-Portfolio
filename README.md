# Monish Kumar K — Portfolio / Ignition Edition

Original React + Vite portfolio with Tailwind CSS, Framer Motion and Lucide icons. The entrance is an original, minimalist analog/digital instrument cluster inspired by motorcycle self-check sweeps, not a reproduction of manufacturer artwork.

## Run locally
Node 20+ recommended.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Production: `npm run build` then `npm run preview`.

## Ignition sweep
- 0.00–0.15 s: fade and power-on indicator self-check.
- 0.15–0.95 s: -120° to +120° needle sweep, luminous arc and 00–100% readout.
- 0.95–1.25 s: brisk return to idle, READY indicator.
- 1.25–1.65 s: overlay fades out while hero elements begin their staggered reveal.
- Click or press any key to skip. Reduced-motion users bypass the overlay entirely.
- Session storage key: `monish-speedo-entrance-v1`. To replay during development, remove that key in the browser's session storage and reload, or open a new independent browser session.

Standalone component:
```jsx
import SpeedoEntrance from './SpeedoEntrance'

// speed=1 is the default; speed=1.2 runs faster.
// enabled=false bypasses the entrance.
<SpeedoEntrance
  speed={1}
  enabled={true}
  onReveal={() => setHeroRevealed(true)}
  onComplete={() => setEntranceVisible(false)}
/>
```

The needle rotates via a native SVG transform around the shared hub coordinates; Framer Motion drives its numeric angle without applying a CSS transform to the needle. The tightly framed viewBox renders an approximately 282px outer dial at a normal 300px cluster width, with responsive limits for narrow or short screens.

The default palette is warm cream / sky blue. The optional dark theme persists using a separate editorial theme key; its startup background matches the dark canvas to avoid a bright flash.

## Customize
- `src/SpeedoEntrance.jsx`: animation component, sequencing, event handling.
- `src/ignitionGeometry.js`: SVG geometry, phase timings, session preference.
- `src/data.js`: contact information, skill matrix, experience and project records.
- `src/main.jsx`: sections, integration, project case study dialogs, clock, theme and copy feedback.
- `src/styles.css`: design tokens, entrance reveal, visual previews and responsiveness.

## Tests
```sh
npm test
```
Runs 5 dependency-free Node tests for timing, dial geometry, native pivot invariance throughout the sweep, actual rendered dial sizing, and reduced-motion/session decisions. These do not render or test the live animations.

The project illustrations are labeled concept previews, not screenshots of the actual applications. Specific repository/live demo URLs and a resume PDF were not supplied, so each project links to the GitHub profile and the hero copies the email. The clock uses Asia/Kolkata.
