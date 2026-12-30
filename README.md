# We Speak

A Ukrainian and English landing page in plain HTML, CSS and JavaScript. No build step is required. Serve the project root locally with `python -m http.server 8462 --bind 127.0.0.1` or open index.html.

The latest local release is `WeSpeak-Netlify-updated.zip`. The earlier `WeSpeak-Netlify.zip` is unchanged. Both archives are snapshots. Rebuild the release after further edits.

## Sending a client preview

Send `WeSpeak.html` by itself. Save it to disk and open it in a browser with JavaScript enabled. Built-in attachment viewers may disable the interactions. All site images, fonts, styles, scripts and both legal documents are embedded. Only external links and Telegram require internet access. No client form submissions go to Netlify in this copy.

Run `node tools/export-client.cjs` from the project folder to rebuild the single HTML file after editing the source. Keep the standalone file separate from the hosting ZIP.

## Editing

- `index.html` contains the page structure, SVG drawings and Netlify form.
- `assets/js/content.js` contains both languages, teacher profiles, reviews, package prices, social links, examples and lesson photos. Each price row contains lesson count, price per lesson per person, weekly frequency and days of validity. Each review highlight must be an exact excerpt of the first paragraph. The two founder cards and two teacher cards share three biographies. The three earlier reviews in `reviews.profiles` have matching images in `Photo/Feedbacks/`. The four in `reviews.items` have no avatar. The project contains generation prompts for the three earlier portraits, so verify the testimonials and photo permissions before publishing.
- To add a teacher introduction, replace the matching null entry in `videos` with a local video path in portrait order. The profile only shows the player when a video is available. Include those files in the release.
- `assets/css/styles.css` contains the brand palette, responsive layout and animations. Motion follows the operating system’s reduced motion setting.
- `assets/js/app.js` controls language selection, lesson panels, profiles, reviews, pricing, FAQ and booking.
- `assets/img/` holds portraits and the favicon. Keep both the original JPEGs and the transparent PNGs for Liza and Anna. The founders, teachers and profile dialogs use the transparent PNGs directly in both the web and offline versions. Copies are in `Photo/Liza.png` and `Photo/Anna.png`. The practice section uses the original 2×2 image in `assets/img/practice/everyday-moments.webp`. Its four quadrants match the goal order of work, travel, exams and everyday conversation. The original booking mascot is in `assets/img/practice/mascot.jpg`. Six lesson photos are in `Photo/photos/`.
- `offer.html` and `privacy.html` contain the original Ukrainian legal text.

Use `?lang=ua` or `?lang=en` to open a specific language. The switch also stores the choice locally when the browser allows it.

## Booking

Teacher preference and package choice follow the visitor between languages. Changing the format clears an incompatible package. Booking from a teacher profile selects the preferred teacher, which can also be changed in the form.

On a .netlify.app hostname the trial form submits to Netlify Forms. Enable form detection in the site settings and check delivery in Forms under trial. On other hosts, including Sites and local previews, the button opens an unsent draft for @english_sam7 in Telegram. The visitor sends it manually. To use Netlify Forms on a custom Netlify domain, include that hostname in the netlify check in app.js.

## Deployment and review

The static deployment needs the three HTML files, assets/css, assets/js, the favicon, assets/fonts, portraits, mascot and practice image in assets/img, Photo/photos and Photo/Feedbacks. Exclude private project files and unused originals. Manrope, Caveat and Unbounded are stored locally as variable WOFF2 files from Fontsource. Their licenses are included in assets/fonts/fonts.css.

Confirm the minimum purchase size before the next public release. The published rates include four and six lessons while the supplied agreement in section 5.3 refers to prepayment for at least eight.
