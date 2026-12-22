# design/system: the code of the Sift design system
1. Two levels of tokens, not three: primitive (raw values) and semantic (colour roles). A component reads colour only through a role; geometry comes straight from the primitive, and an off-scale literal is declared on its page and in `DESIGN.md`.
2. Two roles = two tokens even at one value today; but one single use is not yet a role.
3. New appears HERE first and on a screen second, never the other way round. A screen carries no style of its own. A block on one screen goes to `one-off.css` (no page); a second occurrence makes it a component.
4. A new component = its css here + its page in `design/kit/` + its `_nav.js` entry with its level + its row in `design/kit/docs/inventory.md` WITH its level + an `@import` in its level group of `index.css`, never at the end.
5. A state is a token, never a style in a class, and it never moves the element; a role or state token has a value in BOTH themes (`:root`, which is light, and `[data-theme="dark"]`), or it is a defect.
6. Adaptation lives in a token, a component (`@container`, its place declared by the placer), a pattern or the shell (`@media`, the one point 37.5rem); `@media` in a screen file is forbidden.
7. A pattern exists from three screens of the product (counted on the colour corpus since Stage 13; grey until Stage 12), is built from the components here with no style of its own, lives in `patterns/` and is imported after the components.
8. Motion lives in a token, a component or a pattern, on a state that exists and for one of three jobs; in a screen file `transition`, `animation`, `@keyframes` and motion by script are forbidden, and a new duration is the owner's decision.
9. One script, `threads.js`: it draws threads from numbers already in the markup and moves them (motion.md section 9; still under less motion), and a page without it still shows every name, number and link. Colour names a theme and never carries the meaning alone.
Details: `design/kit/docs/architecture.md`, "Contributing to the system". No em dash in any file here.
- After a change of a component, a token or the set of screens run `python3 scripts/kit/sync.py`: it writes the
  counts, the places and the token tables of the showcase. Never edit those by hand.
