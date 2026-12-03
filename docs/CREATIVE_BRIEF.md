# Creative brief — a world-class personal love letter

## North star
Create a small, memorable digital keepsake that feels crafted rather than templated: a tactile envelope, an intimate reveal, beautiful typography, restrained cinematic pacing, and a letter whose emotional truth comes from the sender.

## Visual direction
- Warm nocturnal palette: ink/espresso, parchment, muted rose, antique brass, deep burgundy.
- Physical metaphor: textured envelope, paper, wax seal, letter unfolding.
- Editorial type hierarchy with a literary serif and restrained small-caps UI labels. Prefer bundled/local fonts only if license and bundle budget permit; otherwise carefully chosen system fallbacks.
- Fine grain, soft shadows, nuanced highlights—not neon gradients, excessive glow, confetti overload, or generic hearts everywhere.
- Responsive composition for narrow Android screens first; desktop should feel like a larger stage, not a stretched phone.

## Interaction choreography
1. Quiet arrival; no autoplay audio.
2. Envelope invites a deliberate tap.
3. Seal/flap responds with tactile motion; letter emerges.
4. Content reveals in readable paced sections, never forcing scroll timing.
5. Optional personal memory/photograph section only when user supplies assets and approves.
6. Gentle ending and replay/close affordance.

## Content ethics
Do not invent relationship history, private memories, promises, or recipient traits. Use neutral scaffold copy until the sender provides facts. The final text should sound like the sender, not a generic AI romance.

## Accessibility
- Keyboard/touch support, visible focus, semantic buttons, contrast, reduced-motion mode.
- No essential information conveyed only by animation.
- Sound off by default and opt-in.
- No flashing effects.

## Performance and distribution
- No runtime network dependency.
- No analytics or trackers.
- Minimize asset count and bytes; SVG/CSS for ornamental geometry.
- Build a self-contained HTML export and test it offline in mobile Chrome.
- Track total output size and first-interaction responsiveness.
