# Six-Layer Premium Card

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/six-layer-premium-card/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete, responsive, interactive recreation of the 52.3-second uploaded video.

## What the video shows

The video builds a premium payment-card visual in six layers:

1. **Layer 1 / The Base — “A deep gradient.”** Three gradient stops.
2. **Layer 2 / The Pattern — “Barely there.”** Pattern at 8% opacity.
3. **Layer 3 / The Content — “Only four things.”** Chip, contactless mark, card number and cardholder name; aligned to one left edge.
4. **Layer 4 / The Rim Light — “A rim of light.”** 1px rim at 28% white.
5. **Layer 5 / The Glare — “Light that moves.”** 18% white glare that follows tilt.
6. **Layer 6 / The Shadow — “Two shadows.”** 8px + 30px shadows.

The card mockup in the recording displays the name ALEX MORGAN and final digits 4821. These are reproduced as decorative sample details only.

## Included interactions

- Move your pointer over the card to tilt it in 3D.
- The glare shifts in response to pointer position.
- Toggle each of the six layers independently to inspect its effect.
- Responsive layout for desktop and mobile.
- Reduced-motion preference support.

## Run locally

No dependencies or build step are required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project files

- `index.html` — markup for the card and six-layer controls
- `styles.css` — gradients, pattern, rim, glare, shadows and responsive layout
- `app.js` — pointer tilt and layer toggles

## Source accuracy note

The uploaded video shows a visual design breakdown and layer specifications, not the original HTML/CSS/JavaScript source code. This project implements the visible design and behaviors as a runnable recreation; it is not an extraction of original source code. The displayed card details are fictional demo content and are not a real payment card.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
