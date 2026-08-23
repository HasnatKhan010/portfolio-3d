# Hasnat Khan — 3D portfolio

A second portfolio: the same work as [my main site](https://hasnatkhan.tech),
told through a 3D scene instead of a document. Content for both comes from one
place — `src/config.ts` here — so the two cannot drift apart.

React 18 · TypeScript · Three.js · GSAP · Vite · deployed on Vercel.

---

## Run it

```bash
npm install
npm run dev
```

```bash
npm run build
```

The build is `tsc -b && vite build` — types are checked, so a type error fails
the build rather than shipping.

### Optional: the `/play` chat assistant

Copy `.env.example` to `.env` and add a [Groq](https://console.groq.com/keys)
key:

```bash
GROQ_API_KEY=your_key_here
```

Without a key everything still works — the board plays, and the chat replies
that it isn't configured on this deployment. The key is read server-side in
`api/chat.js` and never reaches the browser. Note that the endpoint is
unauthenticated: it caps message count and length per request, but anyone who
finds it can spend tokens on your account. Put a rate limit in front of it if
that matters to you.

---

## Where the content lives

**Almost everything is in [`src/config.ts`](src/config.ts).** Name, roles,
about text, the six career entries, the fourteen certifications, the fifteen
projects with their metrics and caveats, the tech stack rows, the socials, the
`/play` copy. Edit that file and the site follows — including the `<title>`,
meta description, social cards and JSON-LD, which `vite.config.ts` generates
from the same object at build time so the head can't drift from the page.

Two things it doesn't cover:

- **The 3D character** — served as `public/models/character.enc` and driven by
  `src/components/Character/`. The plaintext source lives in
  `model-source/character.glb`, outside the served directory. Its colours come
  from `config.ts`; its face does not. See
  [Swapping the character](#swapping-the-character).
- **Project screenshots** — optional, and currently unused: no project sets
  `image`, so every card on the landing scroller and `/myworks` renders the
  generated SVG from `src/components/ProjectCard.tsx`, built from the project's
  accent colour and headline metric. Set `image` to a public-root-absolute path
  (`/images/work/foo.png`) and it's used instead; if the file turns out to be
  missing the `onError` falls back to the same SVG card, so a typo can't ship a
  broken image. Note that card width feeds `Work.tsx`'s horizontal scroll
  distance, so if you add screenshots to the scroller, add them for all five
  projects at a consistent 4:3 — mixing images and SVG cards changes the pin
  length.
- **The social card** — `public/og-image.png`, 1200x630, generated from
  `scripts/og-card.html` (that file's comment has the one-line Chrome command
  and the font caveat). It only reaches the built HTML when the origin is known;
  see below.

### The canonical URL

`vite.config.ts` reads the origin from the environment rather than hardcoding a
domain: `SITE_URL` if set, else Vercel's `VERCEL_PROJECT_PRODUCTION_URL`. With
neither, the canonical, `og:url` and `og:image` tags are omitted rather than
pointing at a guess, and `twitter:card` degrades from `summary_large_image` to
`summary` so the card doesn't render as a broken box.

That gate is worth knowing about, because it fails quietly: a build with no
origin succeeds and the site works, but shared links get no preview image.
`VERCEL_PROJECT_PRODUCTION_URL` only reaches `process.env` when the project has
"Automatically expose System Environment Variables" enabled — if it doesn't, set
`SITE_URL` yourself.

---

## Deploying

Vercel, with `vercel.json` handling the SPA rewrite, four security headers, and
a 30-day `Cache-Control` on the four large unhashed files in `public/` — the
three Stockfish builds (2.2 MB together) and the encrypted model (1.5 MB).
Vite's own assets get content-hashed filenames and are cached for a year by
Vercel automatically; these four can't be, because their names are fixed.

They're deliberately *not* marked `immutable`: replacing the model or bumping
the Stockfish version reuses the same filename, and `immutable` would leave
returning visitors on the old file with no way to revalidate. 30 days gets
nearly all of the repeat-visit benefit without that trap.

If you add a `"comment"` key or any other property to a `headers`/`rewrites`
entry, the deploy fails schema validation — `vercel.json` allows no unknown
properties. Explanations go here instead.

---

## Engineering notes

Decisions and fixes worth knowing about before changing things:

- **The chess engine is Stockfish, and says so.** `/play` runs Stockfish 10,
  which is GPLv3 — a bundled artifact, not a linked library, so it keeps its
  own terms regardless of the AGPL-3.0 licence on this repository's source. The
  GPL text is served at `/stockfish-COPYING.txt` and the credit sits under the
  board. See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md). The number shown
  in the UI is search depth, not an ELO rating.
- **The `/play` chatbot says what it is.** It's an assistant grounded in the
  same `config.ts` data the page renders — not a stand-in for a person — and it
  gives the caveat whenever it quotes a headline number.
- **The engine prefers WebAssembly**, with the asm.js build as a fallback,
  rather than always loading the 1.5 MB asm.js file. A failed engine load
  surfaces in the status line instead of freezing the board.
- **Responsive gating lives in one place.** [`src/utils/breakpoints.ts`](src/utils/breakpoints.ts)
  is the single source of truth for the two thresholds that matter: the 3D
  character mounts above 1024px, and the loading screen is shown only when the
  character is what's loading. Splitting those two answers is what previously
  left tablets stuck at "Loading 0%" with the page unreachable behind it.
- **The role-line type is capped, not fixed.** `--roleSize` in `Landing.css`
  scales with the viewport because the lines are `white-space: nowrap`; a fixed
  size overflows and clips mid-word. The size budget is documented at the top
  of that file — read it before changing a font-size or adding a longer role
  string.
- **Fixed:** a `mousemove` listener and `requestAnimationFrame` loop that both
  leaked on unmount in `SocialIcons`; a `ScrollTrigger` refresh listener that
  re-registered itself on every resize; a résumé button pointing at `#`; a
  `div.resume-button span` rule that never matched because the element is an
  `<a>`; project numbering that rendered "010" past nine; a role animation that
  animated elements the markup never rendered; `.cta-section` sitting 40px
  wider than the viewport on phones because of `content-box` sizing.
- **Added:** favicon, meta description, Open Graph and Twitter tags, JSON-LD
  `Person`, `@types/node` scoped so browser code can't reach for `process`, and
  input caps on the chat endpoint.

---

## Swapping the character

The face is geometry, not a texture, so no value in `config.ts` will change it.
`config.character` recolours meshes at load time — skin, hair, shirt, pants,
shoes — and that is the whole of what configuration can do. Getting a different
face means a different model.

**The mechanics are two commands.** Put a rigged `.glb` at
`model-source/character.glb`, then:

```bash
npm run encrypt-model
```

That rewrites `public/models/character.enc` (AES-256-CBC, IV prepended, read
back off the front by `src/components/Character/utils/decrypt.ts`). The password
is hardcoded in `character.ts`, so anyone reading the bundle can recover the
`.glb` — this is obfuscation against casual asset scraping, not security. Treat
the model as public.

**The hard part is the contract.** The scene reaches into the model by string
name in a dozen places, and three.js returns `undefined` for a name that isn't
there rather than throwing. A replacement with a different rig doesn't crash the
page — it silently loses whatever it doesn't match. What has to exist:

| Name | Kind | Used for |
| --- | --- | --- |
| `introAnimation`, `Blink` | animation clips | the seated intro and the eye blink (`animationUtils.ts`) |
| `spine005` | bone | the head tilt toward the monitor (`GsapScroll.ts`) |
| `footL`, `footR` | bones | pinned to `y = 3.36` after load, or the feet sink through the floor |
| the 52 names in [`src/data/boneData.ts`](src/data/boneData.ts) | bones | the typing and eyebrow animations — `thighL`, `forearmR`, `f_pinky02L` and the rest |
| `Plane.007`, `Ear.001`, `Neck`, `Hand`, `BODY.SHIRT`, `Pant`, `Shoe`, `Sole`, `hair` | meshes | the `config.character` colour map |
| `Plane004` (group), `Material.027` (its monitor material), `screenlight` | mesh / material | the screen fading up and the flickering monitor glow |

Those names come from the original Blender file, which is why they read like
`Plane.007` rather than `Head`. Matching them by hand in Blender is possible but
tedious; the realistic options are to commission or generate a rig built to this
naming, or to keep this model and accept a colour match rather than a likeness.

**Why the colour match exists at all.** The skin and hair tones are sampled from
the portrait on the main site, area-weighted over the face region, so both
portfolios show the same person instead of a stock grey figure. It stops at
colour: the eyes and eyebrows are separate meshes sitting in front of the head,
so even a photo texture wouldn't line up with them.

---


## Licence

Licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0)**. Third-party files retain their respective notices.
