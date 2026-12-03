# Image prompts for Nano Banana

Pictures for the six cards in «Як проходить навчання». Until a picture is set, each card shows an empty frame.

## Adding a picture

1. Generate it at **3:2 landscape** (about 1200×800).
2. Save it as `assets/img/steps/step-1.webp` … `step-6.webp` (JPG works too).
3. In `assets/js/content.js`, put the paths into `STEP_IMAGES`, in step order:
   `const STEP_IMAGES = ['assets/img/steps/step-1.webp', 'assets/img/steps/step-2.webp', ...]`

Cards 1, 4 and 5 are dark navy and the others are white. The cream background below works on both.

Tip: generate step 1 first. Then attach it to each next prompt and add *"same style, same palette, same lighting as the attached image"*, so all six look like one set.

## Shared style (add to the end of every prompt)

> Soft 3D clay-style illustration, rounded friendly shapes, matte pastel materials. Colour palette: peach #F6BA93 and light blue #B9D6EE as the main colours, lemon #F8E68A as a small accent, warm cream background #FBF8F2, a few deep navy #172437 details. Soft diffused studio light, gentle shadows, clean minimal composition with plenty of empty space around the subject. No text, no letters, no numbers, no logos, no watermark. 3:2 landscape.

If you'd rather have photos, swap the style for:

> Bright natural-light lifestyle photo, real people, peach and soft light-blue tones in clothes and decor, cream background, shallow depth of field, calm and friendly mood. No text, no logos. 3:2 landscape.

## The six prompts

**1. «Складаємо план під вашу мету та рівень»**
> A friendly young adult sitting at a laptop next to a large floating roadmap card: a winding dotted path with three round checkpoints and a small peach flag at the end, a calendar page and a round target with an arrow in the centre. + shared style

**2. «Вчимо лексику й граматику, потрібні саме вам»**
> An open laptop with rounded word cards and speech bubbles floating out of the screen; each card carries a small icon (a suitcase, a coffee cup, a briefcase, a paper plane); in front, two puzzle pieces clicking together. + shared style

**3. «Розбираємо ваше домашнє завдання та помилки»**
> An open notebook with a homework page of blank ruled lines (no readable writing), a peach pencil drawing a soft circle around one line, a light-blue magnifying glass beside it and a few small check-mark stickers. + shared style

**4. «Регулярно перевіряємо ваш прогрес»**
> A rising staircase of rounded blocks in peach, light blue and lemon, a small cheerful character standing on the top step with arms raised, a big round check-mark badge floating above. + shared style

**5. «Окремо опрацьовуємо те, що дається вам найважче»**
> Two hands gently untangling a knotted peach rope that becomes a smooth straight line, a small glowing light bulb above the hands. + shared style

**6. «Увага саме до вас — навіть у парі чи групі»**
> A laptop showing a video call with three student tiles and one teacher tile; one student tile glows with a peach outline and a small sparkle, the teacher waves warmly. + shared style

---

# Student photos for «Відгуки студентів»

Photos for the three review cards. They live in `Photo/Feedbacks/` and are listed in `REVIEW_PHOTOS` in `assets/js/content.js`. About 400×400 is plenty, since they're shown as small round avatars.

## Realism block (add to the end of every prompt)

> Candid smartphone photo that looks like an ordinary person's profile picture, taken as a selfie or by a friend. Natural available light, slightly uneven exposure, a little digital noise, natural skin texture with small imperfections, no retouching, ordinary everyday clothes. Real, slightly cluttered background, a bit out of focus. Not a studio portrait: no professional lighting, no perfect bokeh, no posed symmetry, no model look. Head and shoulders, face clearly visible, looking at the camera with a relaxed natural smile. Square 1:1. No text, no logos, no watermark.

## The three prompts

**review-1.jpg — Олена К., project manager in IT**
> A Ukrainian woman around 29 with shoulder-length dark-blond hair, wearing a knit sweater, sitting at a kitchen table at home; an open laptop and a mug are behind her, wired earphones hang around her neck, daylight comes from a window on one side. + realism block

**review-2.jpg — Андрій М., moving to Canada**
> A Ukrainian man around 34 with short brown hair and light stubble, wearing a dark puffer jacket, standing on a city street on a grey autumn day; cars and shop windows are blurred behind him, photo taken by a friend at arm's length. + realism block

**review-3.jpg — Марія Д., IELTS 7.0**
> A Ukrainian young woman around 20 with long dark hair in a loose ponytail, wearing an oversized hoodie, sitting in a small café with an open notebook and a coffee cup on the table, warm indoor light, a little movement in the background. + realism block
