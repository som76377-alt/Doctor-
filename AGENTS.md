# Project Rules & Architecture Guardrails

## 1. Project Goal
This is a lightweight, mobile-first digital love letter web app for my wife. It must load quickly on a smartphone browser and keep the interface responsive without unnecessary work.

## 2. Repository Structure
- Keep exactly these four project files at the repository root: `AGENTS.md`, `index.html`, `style.css`, and `fireworks.js`.
- Do not add frameworks, package managers, dependencies, build steps, generated assets, or extra project files unless explicitly instructed.
- Keep HTML, CSS, and JavaScript small, readable, semantic, and mobile-first.
- Read and obey this file before every project change.

## 3. STRICT DO-NOT-TOUCH ZONES (Fireworks Engine)
The fireworks rendering engine in `fireworks.js` is COMPLETE and LOCKED.
- NEVER rewrite, refactor, reformat, or optimize its physics, particle pool, batching, rendering loop, or event handling unless explicitly instructed to change a specific part.
- NEVER change particle counts, pool size, timing, colors, gravity, drag, decay, or launch behavior without explicit permission.
- NEVER use `ctx.shadowBlur`.
- NEVER use `desynchronized: true` on the canvas context.
- NEVER replace batched `ctx.stroke()` calls with individual per-particle `stroke()` calls.
- UI features may call the existing `window.launchFirework(x, y, style)` API; do not modify the engine to add UI behavior.

## 4. UI & Love Letter Guidelines
- Keep all UI in semantic HTML/CSS above the canvas.
- Keep `#sky` behind the interface and `#ui-layer` above it.
- Use `pointer-events: none` on the full-screen UI layer and `pointer-events: auto` only on interactive UI surfaces, so taps on empty sky reach the canvas.
- Animate interface elements with lightweight CSS transitions using `transform` and `opacity` only.
- Avoid animation loops, layout-thrashing JavaScript, external libraries, remote fonts, and unnecessary network requests.
- Respect safe-area insets and reduced-motion preferences.

## 5. Prohibited Tools & Output
- Do not use Python sandboxes, image generators, or static preview files.
- Make changes directly in the browser project files using clean HTML, CSS, and JavaScript.
- Keep responses concise. Provide the exact change or result without long apologies, theory essays, or excuses.
