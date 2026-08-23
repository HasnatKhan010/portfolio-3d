# Hasnat Khan — 3D Portfolio

> An interactive 3D portfolio that presents the same professional profile and work as the main portfolio, reimagined as an immersive digital workspace.

**Live Preview:** https://hasnatkhan010.vercel.app/

**Main Portfolio:** https://hasnatkhan.tech

React 18 · TypeScript · Three.js · GSAP · Vite · Vercel

---

## Overview

This project is a second presentation of my portfolio. Instead of a traditional document-style layout, it places the content inside an interactive 3D environment with animation, motion, and a playable chess experience.

Both portfolio experiences are driven by the same central configuration file, [`src/config.ts`](src/config.ts). That keeps the profile, projects, experience, certifications, technology stack, social links, and interactive copy consistent across the two sites.

### Highlights

* Interactive 3D portfolio scene powered by Three.js
* GSAP-based animation and scroll interactions
* Responsive layout with dedicated mobile and desktop behavior
* Project and career content managed from a single configuration source
* Integrated `/play` experience with Stockfish chess
* Optional AI chat assistant powered by Groq
* SEO metadata, Open Graph, Twitter cards, and JSON-LD generated from the same profile data
* Vercel deployment with SPA routing and production caching rules

---

## Live Preview

Visit the deployed experience:

**https://hasnatkhan010.vercel.app/**

The main portfolio is available at:

**https://hasnatkhan.tech**

---

## Tech Stack

| Layer        | Technology           |
| ------------ | -------------------- |
| UI           | React 18             |
| Language     | TypeScript           |
| 3D           | Three.js             |
| Animation    | GSAP + ScrollTrigger |
| Build        | Vite                 |
| Chess Engine | Stockfish 10         |
| AI Assistant | Groq API             |
| Deployment   | Vercel               |

---

## Getting Started

### Prerequisites

* Node.js
* npm

### Install

```bash
npm install
```

### Start development server

```bash
npm run dev
```

### Production build

```bash
npm run build
```

The production build runs `tsc -b && vite build`, so TypeScript errors are caught before deployment.

---

## Optional `/play` AI Assistant

The `/play` area can use a Groq-powered chat assistant grounded in the portfolio's own configuration data.

Create a local environment file from the example:

```bash
cp .env.example .env
```

Then add your key:

```env
GROQ_API_KEY=your_key_here
```

The application also works without a key. In that case, the chat experience remains available but reports that the assistant has not been configured for the deployment.

The key is consumed server-side by [`api/chat.js`](api/chat.js) and is never exposed directly to the browser.

> The endpoint is unauthenticated. Request size and message count are capped, but a public endpoint can still consume API credits. Add an external rate limit if this deployment is intended for broad public use.

---

## Content Architecture

The main source of portfolio content is:

[`src/config.ts`](src/config.ts)

This includes the majority of the information presented across the experience:

* Name and professional roles
* About section
* Career history
* Certifications
* Projects and project metrics
* Technology stack
* Social links
* `/play` assistant copy
* Character color configuration

The same data also feeds the site's metadata and structured data, including the page title, description, social cards, and `Person` JSON-LD. `vite.config.ts` uses the same configuration during the build so the page content and metadata stay aligned.

### Content That Lives Elsewhere

**3D character**

The encrypted model is served from `public/models/character.enc`, while the source model is kept in `model-source/character.glb`. Character logic lives under `src/components/Character/`.

The configuration controls character colors, but not facial geometry or likeness.

**Project visuals**

Project cards can optionally use custom images through the `image` field. When no image is provided, the application generates an SVG-based project card from the project's accent color and headline metric. Missing image files also fall back to the generated card.

**Social preview image**

The Open Graph image is stored at `public/og-image.png` and is generated from `scripts/og-card.html`.

---

## Canonical URL & Social Metadata

The deployment origin is resolved dynamically rather than hardcoded.

`vite.config.ts` checks:

1. `SITE_URL`
2. Vercel's `VERCEL_PROJECT_PRODUCTION_URL`

When neither value exists, the build still succeeds, but canonical and social URL metadata are omitted instead of pointing to an incorrect domain.

For Vercel deployments, make sure system environment variables are exposed when relying on `VERCEL_PROJECT_PRODUCTION_URL`. Alternatively, define `SITE_URL` explicitly.

---

## Deployment

The project is designed for Vercel deployment.

[`vercel.json`](vercel.json) provides:

* SPA rewrites
* Security headers
* Long-lived caching for large fixed-name assets

The large public assets include the Stockfish builds and encrypted character model. They use a 30-day cache rather than `immutable`, because their filenames remain fixed and may be replaced during future updates.

Vite-generated assets use content-hashed filenames and can therefore receive Vercel's longer cache lifetime safely.

---

## Engineering Notes

### Stockfish

The `/play` chess experience uses Stockfish 10. Stockfish is distributed under the GPLv3. The engine is bundled as a separate third-party artifact, with its corresponding license text available at `/stockfish-COPYING.txt` and attribution documented in [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).

The value displayed by the chess interface represents search depth, not an Elo rating.

### AI Assistant

The `/play` assistant is grounded in the same `src/config.ts` data rendered by the portfolio. It is presented as an assistant rather than as a substitute for the portfolio owner, and it keeps the context tied to the published profile and project information.

### Chess Engine Loading

The application prefers the WebAssembly Stockfish build and falls back to the asm.js build when necessary. Engine loading failures are surfaced in the interface rather than leaving the board in an indeterminate state.

### Responsive Behavior

Responsive behavior is centralized in:

[`src/utils/breakpoints.ts`](src/utils/breakpoints.ts)

The current breakpoints control when the 3D character is mounted and when the loading screen is required, preventing tablets and smaller devices from becoming stuck behind the desktop-only 3D loading flow.

### Role Typography

The role line is intentionally constrained because the text uses `white-space: nowrap`. Its responsive sizing is controlled through `--roleSize` in `Landing.css` so longer role strings remain within the available viewport without clipping.

### Stability Fixes

Several production issues have been addressed, including:

* Cleanup of the `mousemove` listener and animation frame used by `SocialIcons`
* Prevention of repeated `ScrollTrigger` refresh listener registration
* Replacement of the invalid résumé `#` target
* Correction of a selector that targeted a `span` while the element was an anchor
* Correct project numbering beyond nine projects
* Removal of an animation targeting markup that was no longer rendered
* Fix for mobile horizontal overflow caused by `.cta-section` sizing

### SEO & Metadata Improvements

The project includes:

* Favicon support
* Meta description
* Open Graph metadata
* Twitter metadata
* `Person` JSON-LD structured data
* Build-time metadata generation from the central portfolio configuration
* Scoped `@types/node` usage so browser-side code does not depend directly on `process`
* Input limits for the chat endpoint

---

## Swapping the 3D Character

The character's face is part of the model geometry, so it cannot be replaced through `src/config.ts`. Configuration can recolor the existing character's skin, hair, shirt, pants, and shoes, but a different likeness requires a different model.

### Replace the Model

Place a rigged GLB at:

```text
model-source/character.glb
```

Then run:

```bash
npm run encrypt-model
```

This regenerates:

```text
public/models/character.enc
```

The encrypted asset uses AES-256-CBC with the IV stored at the front of the file and is decrypted by [`src/components/Character/utils/decrypt.ts`](src/components/Character/utils/decrypt.ts).

The encryption password is present in the client bundle, so this process should be treated as asset obfuscation rather than true model security.

### Model Naming Contract

The current character implementation expects specific animation, bone, mesh, group, and material names. A replacement model with a different naming scheme may load successfully while silently breaking specific animations or recoloring behavior.

Key dependencies include:

| Name                                                                                 | Type                             | Purpose                             |
| ------------------------------------------------------------------------------------ | -------------------------------- | ----------------------------------- |
| `introAnimation`, `Blink`                                                            | Animation clips                  | Intro and eye-blink animations      |
| `spine005`                                                                           | Bone                             | Head movement toward the monitor    |
| `footL`, `footR`                                                                     | Bones                            | Foot placement after model load     |
| Names in [`src/data/boneData.ts`](src/data/boneData.ts)                              | Bones                            | Typing and facial/eyebrow animation |
| `Plane.007`, `Ear.001`, `Neck`, `Hand`, `BODY.SHIRT`, `Pant`, `Shoe`, `Sole`, `hair` | Meshes                           | Character color mapping             |
| `Plane004`, `Material.027`, `screenlight`                                            | Group / material / light element | Monitor and screen effects          |

These names originate from the Blender source model and form part of the runtime contract.

---

## Project Structure

```text
.
├── api/                     # Server-side API endpoints
├── model-source/            # Unserved source 3D model
├── public/                  # Public assets and third-party files
├── scripts/                 # Build and metadata utilities
├── src/
│   ├── components/          # React and 3D components
│   ├── data/                # Animation / character data
│   ├── utils/               # Shared runtime utilities
│   └── config.ts            # Canonical portfolio content
├── vercel.json              # Deployment rules
└── vite.config.ts           # Build-time metadata configuration
```

---

## Licence

This repository is licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0)**.

Third-party components and bundled files retain their respective licenses and notices. See [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md) for third-party licensing information.
