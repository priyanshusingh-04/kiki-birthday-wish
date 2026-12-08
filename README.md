# BirthdayWish — Kiki's birthday page

A responsive birthday microsite built with React and Vite. It includes:

- A passcode entrance (`KIKI`).
- A soft-pink floral layout with subtle falling petals and flower illustrations.
- An optional original soft instrumental loop, started only after the visitor presses **Play music**.
- A Kiki trivia mini-game.
- The supplied four-leaf clover image, shown pale at first and coloured one leaf at a time over four clicks.
- A full-screen confetti and balloon celebration, followed by a candle and a make-a-wish interaction.
- A birthday wish machine with 50 distinct English wishes and a **Shuffle** button.
- The inbox at the bottom, with the complete personal letter revealed when opened.

## Run locally

Install Node.js 20 or newer, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Enter `KIKI` at the passcode screen.

To create a production build:

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch.
2. In the repository, open **Settings → Pages**.
3. Set the build/deployment source to **GitHub Actions**.
4. Push to `main`. The included workflow builds the site and publishes `dist` to GitHub Pages.

The workflow sets the Vite base path from the repository name automatically.

## Important password note

The `KIKI` screen is a front-end passcode gate. Because GitHub Pages serves static files publicly, this does **not** provide real confidentiality: someone with technical knowledge can inspect the JavaScript or assets and bypass the screen. Do not put sensitive/private information in this version. For real access control, host the site behind an authenticated service such as Cloudflare Access, or add a server-side password check before deployment.

## Music

`public/music/soft-instrumental.mp3` is an original soft instrumental loop created for this page. Playback starts only after the visitor taps the music control.

## Clover artwork

`public/images/clover-reference.webp` is the supplied clover reference. The interactive clover uses the image itself in a layered SVG: it begins muted and reveals each of the four green leaves in sequence as the visitor clicks.
