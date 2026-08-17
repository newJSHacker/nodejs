# Creative Web Offline

A local Node.js studio for building creative websites without a network after the first install. The repo includes a Vite multi-page playground, an Express + Socket.IO server, and standalone Node samples.

This is not every package on npm. It is a broad offline kit for 3D, drawing, motion, audio, particles, generative color, physics, images, and realtime work.

## What is inside

| Area | Packages | Sample |
| --- | --- | --- |
| 3D | `three` | `pages/three.html` |
| Drawing | `p5` | `pages/p5.html` |
| Motion | `gsap`, `animejs` | `pages/motion.html` |
| Audio | `tone` | `pages/audio.html` |
| Particles | `@tsparticles/*`, `canvas-confetti` | `pages/particles.html` |
| Generative | `simplex-noise`, `chroma-js` | `pages/generative.html` |
| Physics | `matter-js` | `pages/physics.html` |
| Server | `express`, `socket.io`, `helmet`, `sharp` | `server.js`, `samples/` |

Also installed for later sketches: `pixi.js`, `two.js`, `paper`, `konva`, `fabric`, `roughjs`, `@svgdotjs/svg.js`, `lottie-web`, `cannon-es`, `howler`, `d3`, `lenis`, `swiper`, `lodash`, `axios`, `dayjs`, `uuid`.

## Offline use

1. Download the `nodejs-offline.zip` release asset **or** clone this repo and run `npm install` once while online.
2. After `node_modules` exists, disconnect the network.
3. Run the studio locally. The zip already includes `node_modules` and a built `dist/` folder.

```bash
npm run dev
```

- Frontend: http://127.0.0.1:5173
- API / sockets: http://127.0.0.1:4173

Production-style local serve:

```bash
npm run build
npm start
```

## Extra Node samples

```bash
npm run sample:api
npm run sample:chat
npm run sample:image
npm run sample:color
npm run sample:watch
```

## Scripts

- `npm run dev` — Express API + Vite together
- `npm run build` — static site into `dist/`
- `npm start` — serve the built site and API
- `npm run preview` — Vite preview only
