# We Speak — landing page

One-page bilingual (UA/EN) site for the We Speak online English school.
Plain HTML, CSS and JavaScript: **no build step, nothing to install**.

## Open it

- Double-click `index.html`, or
- deploy the folder as-is (Netlify, Fly.io, any static host).

## Where to edit

| What | File |
| --- | --- |
| All text (both languages), prices, links | `assets/js/content.js` |
| Page structure | `index.html` |
| Colours, layout, animation, mobile styles | `assets/css/styles.css` |
| Interactive parts (language, goals, steps, prices, form) | `assets/js/app.js` |
| Photos | `assets/img/` (`sam.webp` + `sam.png` fallback) |
| Teacher photos | `TEACHER_PHOTOS` in `assets/js/content.js` (put files in `assets/img/photos/`; `null` = empty frame) |
| "How learning works" pictures | files in `Photo/photos/`, listed in `STEP_IMAGES` in `assets/js/content.js` (prompts: `IMAGE-PROMPTS.md`) |
| Founder video | `FOUNDER_VIDEO` in `assets/js/content.js` (YouTube link or `.mp4` path) |
| Teacher videos and longer bios (shown when a card is clicked) | `TEACHER_VIDEOS` and `teachers.items[].about` in `assets/js/content.js` |
| Offer agreement, privacy policy | `offer.html`, `privacy.html` |
| Achievements, teachers, reviews | `achievements`, `teachers`, `reviews` in `assets/js/content.js` |

## Colours and fonts

- Main colour peach (`--accent`), accent light blue (`--blue`), lemon (`--lemon`) only for the "most popular" package, set at the top of `styles.css`.
- Two font variants: **A** Unbounded + Manrope (default, like SpeakEasy) and **B** Oswald + Open Sans (like SkorykEd).
  Open the page with `?font=b` to see B. To make B the default, change `var v = 'a'` to `'b'` in the `<head>` script of `index.html`.

The original 43 MB photo in `Photo/` is kept out of git; the site uses the
web-sized copies in `assets/img/`.

## Deploy

- **Netlify:** `netlify.toml` publishes the folder with no build.
  The booking form uses **Netlify Forms**: submissions appear in the Netlify
  dashboard under *Forms → trial* (turn on form detection in site settings
  if it is off, and add an email notification there).
- **Fly.io:** `Dockerfile` serves `index.html` + `assets/` on port 8080.

## Before launch

- Fill in everything still in `[brackets]` in `assets/js/content.js`
  (trial length, cancellation rule, age, payment terms, achievements, teachers, student reviews).
- The trial lesson is free (except exams & business).
