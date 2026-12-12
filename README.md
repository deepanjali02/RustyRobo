# RustyRobo — Full-Service IT & Digital Technology Website

Homepage for **RustyRobo**, a full-service IT services and digital technology company, featuring the interactive 3D robot mascot in its glass pod and the continuous S-shaped glass pipe across 12 scroll-linked sections.

## Run locally

```bash
cd site
npm install
npx vite --port 5179     # http://localhost:5179
npx vite build           # production build in site/dist
```

## Deploy to Render

This repository includes `render.yaml` configured as a Render Static Site (`rootDir: site`, `buildCommand: npm install && npm run build`, `staticPublishPath: dist`).

## Project structure

| Path | What it is |
|---|---|
| `site/src/components/PipeWorld.jsx` | Fixed WebGL layer: the S pipe (built from `[data-pipe]` / `[data-lane]` markers) and the robot's journey, gestures and faces |
| `site/src/three/robot.js` | Robot rig: materials, blink, expressions, LED visor banner |
| `site/src/lib/` | `scroll.js` (Lenis + unified RAF loop), `font5.js` (5×7 dot-matrix font), `site.js` (services, capabilities, industries, tech stack & placeholder data) |
| `site/src/components/` | Homepage sections: Hero, Services, Capabilities, Featured Work, Industries, Why RustyRobo, Process, Tech Stack, Testimonials, About Us, Insights, FAQ, Final CTA & Footer |
| `site/public/models/robot.glb` | Robot exported from Blender (Draco-compressed) |
| `render.yaml` | Render Blueprint configuration for static deployment |

Phones and tablets (under 1024px) render a responsive stacked layout with the standalone hero robot inside the glass pod.
