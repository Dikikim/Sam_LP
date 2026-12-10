/* We Speak: all page text, prices, photos and links. Edit both ua and en. */
(function () {

const LINKS = {
  booking: 'https://t.me/english_sam7',
  channel: 'https://t.me/english_sam77',
  instagram: 'https://www.instagram.com/english_with_sam7/',
  tiktok: 'https://www.tiktok.com/@sam_englishteacher',
  facebook: 'https://www.facebook.com/share/1JaHwCmzrp/',
}

// Founder photos, same order as COPY.*.founders.items (left, right).
// cutout: a transparent PNG standing on a colour block (shown whole); otherwise the photo fills the frame.
// pos: object-position of the crop, so the face stays in view.
const FOUNDER_PHOTOS = [
  { src: 'assets/img/sam.png', webp: 'assets/img/sam.webp', w: 1400, h: 1378, cutout: true },
  { src: 'assets/img/liza.jpg', w: 900, h: 1200, pos: '50% 25%' },
]

// Teacher card photos, same order as COPY.*.teachers.items. null = placeholder.
// Web copies live in assets/img/ (Photo/ holds the originals and is not in git).
const TEACHER_PHOTOS = [
  { src: 'assets/img/anna.jpg', w: 1094, h: 1200, pos: '50% 30%' },
  { src: 'assets/img/liza.jpg', w: 900, h: 1200, pos: '50% 10%' },
]

// Teacher videos, shown when a teacher card is unfolded. Same order as TEACHER_PHOTOS.
// A YouTube link or a path to an .mp4 file; null = "coming soon" frame.
const TEACHER_VIDEOS = [null, null]

// Review photos, same order as COPY.*.reviews.items. null or a missing file = the initial letter.
const REVIEW_PHOTOS = [null, null, null, null]

// Pictures for "How learning works", same order as COPY.*.steps.items. null = empty frame.
// Prompts to generate them: IMAGE-PROMPTS.md. Files live in Photo/photos/ (kept in git, see .gitignore).
const STEP_IMAGES = [
  'Photo/photos/Складаємо план під вашу мету та рівень.jpg',
  'Photo/photos/Вчимо лексику й граматику, потрібні саме вам.jpg',
  'Photo/photos/Розбираємо ваше домашнє завдання та помилки.jpg',
  'Photo/photos/Регулярно перевіряємо ваш прогрес.jpg',
  'Photo/photos/Окремо опрацьовуємо те, що дається вам найважче.jpg',
  'Photo/photos/Увага саме до вас — навіть у парі чи групі.jpg',
]

// Lesson formats in display order (same order as COPY.*.form.options).
// packs: [lessons, price per lesson ₴, lessons per week, valid for N days]
// popular: package tagged "most popular" (yellow card); max: package tagged "best value" (orange card);
// orange: more packages in orange, without a tag. The rest are light blue.
// Totals and savings are worked out in app.js.
const FORMATS = [
  { id: 'solo', perKey: 'perLesson', popular: 8, orange: [12, 24], packs: [[4, 650, '1', 40], [6, 650, '1–2', 45], [8, 650, '2', 45], [12, 600, '3', 60], [24, 570, '2–3', 100]] },
  { id: 'pair', perKey: 'perPerson', popular: 12, max: 16, packs: [[4, 450, '1', 40], [8, 450, '2', 45], [12, 420, '3', 60], [16, 400, '2–3', 75]] },
  { id: 'biz', perKey: 'perLesson', popular: 8, max: 12, packs: [[4, 750, '1', 40], [8, 750, '2', 45], [12, 720, '3', 60]] },
  { id: 'exam', perKey: 'perLesson', popular: 8, max: 16, packs: [[4, 850, '1', 40], [8, 850, '2', 45], [16, 800, '2–3', 75]] },
]
const GOAL_IDS = ['work', 'travel', 'exams', 'life']

const COPY = {
  ua: {
    meta: {
      title: 'We Speak — розмовна американська англійська онлайн',
      description: 'Розмовна англійська, яку використовують носії. Долаємо барʼєри з першого уроку. Перше заняття — безкоштовно.',
    },
    nav: { teachers: 'Викладачі', prices: 'Ціни', reviews: 'Відгуки', faq: 'Питання', cta: 'Безкоштовне пробне' },
    heads: {
      hero: ['Заговоріть англійською', 'вільно з We Speak'],
      goal: ['Для чого вам', 'англійська?'],
      steps: ['Як проходить', 'навчання?'],
      founder: ['Засновники', 'We Speak'],
      teachers: ['Наші', 'викладачі'],
      reviews: ['Відгуки', 'студентів'],
      price: ['Оберіть свій', 'формат'],
      faq: ['Питання', 'про школу'],
    },
    hero: {
      lead: 'Розмовна англійська, яку використовують носії. Долаємо барʼєри з першого уроку.',
      cta: 'Записатися на безкоштовне пробне',
      note: 'Отримайте реальні знання вже на першому занятті',
      second: 'Дізнатися більше',
    },
    cards: {
      talkTitle: '70% практики', talkText: 'часу на занятті говорите ви',
    },
    marquee: ['подорожі', 'робота', 'нові знайомства', 'бізнес', 'ІТ', 'іспити'],
    goal: {
      chipsLabel: 'Для чого вам англійська?',
      lead: 'Оберіть свій напрямок. Кожен план буде сфокусований на ваших цілях та потребах.',
      pre: 'Вам точно сюди, якщо:',
      cta: 'Записатися на безкоштовне пробне',
      labels: { work: 'Робота', travel: 'Подорожі', exams: 'Іспити', life: 'Щоденне життя' },
      fits: {
        work: ['На дзвінках ви пасивний слухач, хоча ідей у вас вагон', 'Хочете легко проходити співбесіду без зайвих переживань', 'Потрібно захищати свою думку англійською перед командою чи клієнтами'],
        travel: ['Хочете замовляти їжу, орендувати авто чи заселятися в готель без Google Translate під рукою', 'Мрієте не просто виживати в поїздці, а легко спілкуватися з місцевими та заводити нових друзів', 'Плануєте відпустку і хочете відчувати свободу, а не напругу від кожного діалогу'],
        exams: ['Хочете тренуватися в реальному форматі іспиту з чітким розбором помилок', 'Теорію та правила знаєте, але не маєте впевненості в результаті', 'Потребуєте зрозумілий план і регулярний фідбек замість хаотичного зубріння'],
        life: ['Дивитесь серіали, YouTube чи TikTok і хочете розуміти оригінал без субтитрів', 'У голові все складно і красиво, але коли треба говорити — вмикається ступор', 'Мрієте легко знаходити спільну мову з людьми з різних куточків світу'],
      },
    },
    steps: {
      start: 'Старт',
      finish: 'Ви говорите!',
      items: [
        'Складаємо план під вашу мету та рівень',
        'Вчимо лексику й граматику, потрібні саме вам',
        'Розбираємо ваше домашнє завдання та помилки',
        'Регулярно перевіряємо ваш прогрес',
        'Окремо опрацьовуємо те, що дається вам найважче',
        'Увага саме до вас — навіть у парі чи групі',
      ],
    },
    // Founders: quote under the photo, "about me" facts, then "Детальніше" unfolds the full bio. **text** = bold
    founders: {
      label: 'Про мене',
      more: 'Детальніше',
      less: 'Згорнути',
      items: [
        {
          name: 'Святослав', role: 'Засновник · founder',
          quote: 'Для мене англійська — це не просто мова, а ресурс для росту, подорожей і крутих знайомств. У We Speak ми відкидаємо все зайве і прокачуємо мову, якою реально спілкуються носії.',
          facts: ['**10+ років** досвіду викладання', 'Рівень **C1** та сертифікат **TEFL/TESOL**', 'Жив у **США** та 2 роки викладав англійську в **Китаї**'],
          about: [
            'Я викладаю англійську мову вже понад 10 років і допомагаю людям впевнено заговорити англійською в реальному житті 🇺🇸🇬🇧',
            'За цей час **200+ студентів** досягли своїх мовних цілей разом зі мною: отримали нову роботу, успішно проходили співбесіди, переїжджали за кордон, подорожували та почали вільніше спілкуватися англійською. 🚀',
            'Майже рік я прожив у США 🇺🇸, де мав можливість щодня спілкуватися англійською та краще зрозуміти американську культуру й живу мову. Також 2 роки викладав англійську в Китаї 🇨🇳. Крім цього, я жив у різних країнах та отримав цінний міжнародний досвід, який допомагає мені краще розуміти людей з різних культур і ефективніше навчати англійської.',
            'Маю міжнародний сертифікат TEFL/TESOL та підтверджений рівень англійської C1.',
            'Я просто обожнюю англійську 🇺🇸🇬🇧 та іноземні мови загалом. Для мене це не просто робота, а справжнє захоплення, яке вже багато років є важливою частиною мого життя.',
          ],
        },
        {
          name: 'Єлизавета', role: 'Співзасновниця · co-founder',
          quote: 'На моїх уроках ми не зубримо правила заради правил, а готуємося до ваших реальних ситуацій: співбесіди з іноземним роботодавцем, листа колезі, small talk на конференції чи розмови з орендодавцем після переїзду. Приходьте на пробний урок: визначимо ваш рівень, зʼясуємо, в яких ситуаціях вам потрібна англійська, і складемо план саме під них.',
          facts: ['Досвід викладання **понад 3 роки**', 'Допомогла **50+ студентам** з різними цілями (переїзд, робота за кордоном, іспити, подорожі)', 'Відповідаю за методику та контроль якості уроків, викладаю **General / Business / IT English**, а також готую до іспитів (**IELTS / CELPIP / НМТ / ЄВІ**)'],
          about: [
            'Привіт! My name’s Єлизавета, я є кофаундеркою онлайн-школи англійської мови We Speak. Моя любов до мови почалася у 2019 році, коли я вперше побувала за кордоном і зрозуміла, що без англійської мови життєвий досвід буде дуже обмеженим. Викладаю вже 3 роки, за цей час допомогла 50+ студентам з різними цілями (переїзд, робота за кордоном, іспити, подорожі). Окрім викладання, я працюю у маркетингу, тож добре розумію, які ключові фрази та розмовна лексика можуть вам знадобитися у Business English або IT. Англійська для мене — робоча мова: я щодня використовую її в листуванні та спілкуванні з іноземцями.',
            'У школі відповідаю за методику та контроль якості уроків, викладаю General / Business / IT English, а також готую до іспитів (IELTS / CELPIP / НМТ / ЄВІ).',
            'На моїх уроках ми не зубримо правила заради правил, а готуємося до ваших реальних ситуацій: співбесіди з іноземним роботодавцем, листа колезі, small talk на конференції чи розмови з орендодавцем після переїзду. Приходьте на пробний урок: визначимо ваш рівень, зʼясуємо, в яких ситуаціях вам потрібна англійська, і складемо план саме під них.',
          ],
        },
      ],
    },
    // A click on a teacher unfolds the card: video (TEACHER_VIDEOS) + "about" paragraphs (**text** = bold)
    teachers: {
      more: 'Детальніше',
      less: 'Згорнути',
      cta: 'Записатися на безкоштовне пробне',
      videoSoon: 'Відео-знайомство з викладачем — незабаром',
      videoTitle: 'Відео-знайомство',
      items: [
        { name: 'Анна', role: 'Викладачка англійської',
          facts: ['Досвід викладання **понад 2,5 роки**', 'Працює зі студентами рівнів **A1–B2+**', 'Викладає **General English**, а також готує до британських іспитів **MOCK** та **GCSE**'],
          about: [
            'Привіт! My name’s Анна, і я викладачка англійської мови. Моя любов до мови почалася у 12 років, коли мені випала нагода пожити разом з американськими підлітками. Саме тоді я на власному досвіді відчула, скільки нових можливостей відкриває знання іноземної мови, і почала вивчати англійську поглиблено.',
            'Викладаю вже більше 2,5 років — працюю зі студентами рівнів A1–B2+ під різні запити: від подолання мовного барʼєра до спілкування в повсякденному житті та подорожах. Зараз я закінчую здобувати освіту в КНУ імені Тараса Шевченка, а англійська давно стала для мене невідʼємною частиною щоденної рутини, навчання та спілкування з іноземцями. Викладаю загальну англійську (General English), а також допомагаю в підготовці до британських іспитів MOCK та GCSE.',
            'Для мене англійська — це не набір сухих правил, а живий інструмент, яким хочеться користуватися щодня. Ми розвиваємо саме ті навички, які потрібні вам тут і зараз: щоб вільно заговорити з іноземцями, почуватися впевнено в поїздках чи успішно скласти тести. Приходьте на пробне заняття — визначимо ваш рівень і прокладемо маршрут до вільного володіння мовою.',
          ] },
        { name: 'Єлизавета', role: 'Співзасновниця We Speak',
          facts: ['Досвід викладання **понад 3 роки**', 'Допомогла **50+ студентам** з різними цілями (переїзд, робота за кордоном, іспити, подорожі)', 'Відповідаю за методику та контроль якості уроків, викладаю **General / Business / IT English**, а також готую до іспитів (**IELTS / CELPIP / НМТ / ЄВІ**)'],
          about: [
            'Привіт! My name’s Єлизавета, я є кофаундеркою онлайн-школи англійської мови We Speak. Моя любов до мови почалася у 2019 році, коли я вперше побувала за кордоном і зрозуміла, що без англійської мови життєвий досвід буде дуже обмеженим. Викладаю вже 3 роки, за цей час допомогла 50+ студентам з різними цілями (переїзд, робота за кордоном, іспити, подорожі). Окрім викладання, я працюю у маркетингу, тож добре розумію, які ключові фрази та розмовна лексика можуть вам знадобитися у Business English або IT. Англійська для мене — робоча мова: я щодня використовую її в листуванні та спілкуванні з іноземцями.',
            'У школі відповідаю за методику та контроль якості уроків, викладаю General / Business / IT English, а також готую до іспитів (IELTS / CELPIP / НМТ / ЄВІ).',
            'На моїх уроках ми не зубримо правила заради правил, а готуємося до ваших реальних ситуацій: співбесіди з іноземним роботодавцем, листа колезі, small talk на конференції чи розмови з орендодавцем після переїзду. Приходьте на пробний урок: визначимо ваш рівень, зʼясуємо, в яких ситуаціях вам потрібна англійська, і складемо план саме під них.',
          ] },
      ],
    },
    // Reviews: \n starts a new paragraph. role may be ''.
    reviews: {
      items: [
        { name: 'Тетяна', role: '', quote: 'Завдяки заняттям із Лізою мені стало значно легше спілкуватися англійською. Вона змогла пояснити складні речі простими словами, допомогла зрозуміти логіку мови, а головне — навчила застосовувати отримані знання на практиці. Для мене це величезний прогрес!\nЯ надзвичайно задоволена своїм викладачем. Особливо ціную її гнучкість, терплячість та професіоналізм.\nЩиро бажаю вашій школі успіхів, розвитку та процвітання! ❤️' },
        { name: 'Лілія', role: '', quote: 'Мені подобається те що урок завжди розпочинається з говоріння, потім виправлення помилок. Ще подобається те що даєте договорити до кінця а вже потім виправляєте, так як іноді мені важко висловити думку то напевно виправлення серед розмови will makes me totally lost 😊' },
        { name: 'Ксенія', role: '', quote: 'Вітаю! В цілому подобається як проходить заняття. Прогресс почне відбуватися коли я буду вчити, та приділяти час. В цілому підхід подобається.\nНе хотілось би друкувати на уроці 🙈 це забирає багато часу мені здається. Так як в мене немає навичок друку та й компʼютер не з найкращих.\nДякую!' },
        { name: 'Анастасія', role: '', quote: 'Ой мені урок сподобався, навіть дуже, Єлизавета як викладач хороша і методика викладання теж мені зайшла)\nЯ так англійською нормально спілкувалася років так 3-4 тому, коли в університеті вона в нас була, теж в зумі, в мене флешбеки, але в позитивному плані.' },
      ],
    },
    price: {
      fmtLabel: 'Формат занять',
      pkgLabel: 'Пакети занять',
      lessons: function (n) {
        var m = n % 10, h = n % 100
        return n + ((m >= 1 && m <= 4) && (h < 11 || h > 14) ? ' заняття' : ' занять')
      },
      perLesson: 'за заняття',
      perPerson: 'з людини за заняття',
      week: 'р./тиж.',
      valid: 'діє # днів',
      save: 'економія',
      popular: 'Найпопулярніший',
      max: 'Макс вигода',
      choose: 'Обрати',
      names: { solo: 'Індивідуальні', pair: 'Парні заняття', biz: 'Бізнес / IT', exam: 'Іспити' },
      lines: {
        solo: ['55 хвилин сам на сам із викладачем', 'План під вашу мету', 'Графік під ваш темп життя'],
        pair: ['55 хвилин, ціна з однієї людини', 'Навчайтеся з другом або партнером', 'Говорити вдвох легше й веселіше'],
        biz: ['55 хвилин, індивідуально', 'Співбесіди, дзвінки, презентації, листи', 'Лексика вашої сфери: бізнес чи IT'],
        exam: ['55 хвилин, індивідуально', 'IELTS, TOEFL, НМТ, ЄВІ, US Citizenship', 'Пробні тести з фідбеком'],
      },
      trialStrong: 'Перше заняття — безкоштовно',
      trial: '(окрім іспитів та бізнес-англійської). Визначаємо рівень, ставимо мету, і ви відчуваєте формат ще до купівлі пакета.',
      terms: 'Не підійшов викладач? Замінимо, а оплачені уроки залишаться у вашому абонементі. Кошти за абонемент не повертаються.',
    },
    faq: {
      items: [
        { q: 'Що відбувається на пробному занятті?', a: 'Ми безкоштовно говоримо [45] хвилин. Визначаємо ваш рівень, зʼясовуємо, для чого вам англійська, і ви отримуєте план на перший місяць.' },
        { q: 'Скільки триває заняття?', a: '55 хвилин онлайн у Zoom або Google Meet. Потрібні лише ноутбук або телефон і навушники.' },
        { q: 'Скільки діє пакет?', a: 'Залежить від пакета: 4 заняття — 40 днів, 6 і 8 занять — 45 днів, 12 занять — 60 днів, 16 занять — 75 днів, 24 заняття — 100 днів.' },
        { q: 'Я зовсім початківець. Мені підійде?', a: 'Так. З початківцями ми теж говоримо з першого заняття, просто короткими й простими реченнями. [Уточни рівні, з якими працюєш.]' },
        { q: 'Чи можна перенести заняття?', a: 'Так, якщо попередите щонайменше за [24 години]. Пізніше заняття вважається проведеним.' },
        { q: 'Ви навчаєте підлітків?', a: 'Так, від [13] років, зокрема підготовка до НМТ та іспитів.' },
        { q: 'Як оплатити?', a: '[Переказ на картку або посилання на оплату, наперед за пакет. Додай свої умови.]' },
        { q: 'Коли я помічу прогрес?', a: 'Найперше — у впевненості: менше пауз, більше сміливості. Кожні [два місяці] ми робимо перевірку й порівнюємо з точкою старту.' },
      ],
    },
    form: {
      h2: 'Перше заняття — безкоштовно',
      lead: 'Залиште контакти, і ми напишемо вам протягом дня, щоб обрати час.',
      name: 'Ваше імʼя',
      handle: 'Telegram або Instagram',
      phone: 'Телефон',
      format: 'Формат занять',
      options: ['Індивідуальні', 'Парні заняття', 'Бізнес / IT', 'Іспити'],
      submit: 'Записатися на безкоштовне пробне',
      thanks: 'Дякуємо! Ми напишемо вам протягом дня.',
      error: 'Не вдалося надіслати заявку. Напишіть нам у Telegram — відповімо швидко.',
      orTelegram: 'Або напишіть нам одразу в Telegram',
    },
    foot: { slogan: ['You ask —', 'we speak'], offer: 'Договір оферти', privacy: 'Політика конфіденційності', social: 'Ми в соцмережах', channel: 'Telegram-канал', top: 'Нагору' },
    mobileCta: 'Записатися на безкоштовне пробне',
    langLabel: 'Мова',
    skip: 'До змісту',
  },
  en: {
    meta: {
      title: 'We Speak — conversational American English online',
      description: 'The conversational English native speakers actually use. We break the barrier from the very first lesson. Your first lesson is free.',
    },
    nav: { teachers: 'Teachers', prices: 'Prices', reviews: 'Reviews', faq: 'Questions', cta: 'Free trial' },
    heads: {
      hero: ['Speak English', 'freely with We Speak'],
      goal: ['What do you need', 'English for?'],
      steps: ['How does', 'learning work?'],
      founder: ['Founders of', 'We Speak'],
      teachers: ['Our', 'teachers'],
      reviews: ['Student', 'reviews'],
      price: ['Pick your', 'format'],
      faq: ['Questions about', 'the school'],
    },
    hero: {
      lead: 'The conversational English native speakers actually use. We break the barrier from the very first lesson.',
      cta: 'Book a free trial lesson',
      note: 'Get real knowledge from your very first lesson',
      second: 'Learn more',
    },
    cards: {
      talkTitle: '70% practice', talkText: 'of the lesson, you do the talking',
    },
    marquee: ['travel', 'work', 'new friends', 'business', 'IT', 'exams'],
    goal: {
      chipsLabel: 'What do you need English for?',
      lead: 'Choose your direction. Every plan is focused on your goals and needs.',
      pre: "You're in the right place if:",
      cta: 'Book a free trial lesson',
      labels: { work: 'Work', travel: 'Travel', exams: 'Exams', life: 'Everyday life' },
      fits: {
        work: ["On calls you just listen, even though you're full of ideas", 'You want to get through job interviews easily, without the extra stress', 'You need to stand up for your point of view in English in front of your team or clients'],
        travel: ['You want to order food, rent a car or check into a hotel without Google Translate at hand', 'You want more than to survive a trip: to chat easily with locals and make new friends', 'You are planning a holiday and want to feel free, not tense in every conversation'],
        exams: ['You want to practise in the real exam format, with a clear review of your mistakes', "You know the theory and the rules but aren't confident about the result", 'You need a clear plan and regular feedback instead of chaotic cramming'],
        life: ['You watch series, YouTube or TikTok and want to understand the original without subtitles', 'In your head it all sounds smart and beautiful, but when it is time to speak you freeze', 'You want to find common ground easily with people from all over the world'],
      },
    },
    steps: {
      start: 'Start',
      finish: "You're speaking!",
      items: [
        'We build a plan around your goal and level',
        'The vocabulary and grammar you actually need',
        'We go through your homework and your mistakes',
        'We check your progress regularly',
        'Extra work on whatever is hardest for you',
        'Attention on you — even in pairs and groups',
      ],
    },
    founders: {
      label: 'About me',
      more: 'More',
      less: 'Show less',
      items: [
        {
          name: 'Sviatoslav', role: 'Founder',
          quote: "For me, English isn't just a language — it's a resource for growth, travel and great connections. At We Speak we drop everything unnecessary and train the English that native speakers actually speak.",
          facts: ['**10+ years** of teaching experience', '**C1** level and a **TEFL/TESOL** certificate', 'Lived in the **USA** and taught English in **China** for 2 years'],
          about: [
            "I've been teaching English for more than 10 years, helping people speak English confidently in real life 🇺🇸🇬🇧",
            'In that time **200+ students** have reached their language goals with me: they got new jobs, passed interviews, moved abroad, travelled and started speaking English more freely. 🚀',
            "I lived in the USA 🇺🇸 for almost a year, speaking English every day and getting to know American culture and the living language. I also taught English in China 🇨🇳 for 2 years. Besides that, I've lived in several countries and gained valuable international experience that helps me understand people from different cultures and teach English more effectively.",
            'I hold an international TEFL/TESOL certificate and a confirmed C1 level of English.',
            "I simply love English 🇺🇸🇬🇧 and foreign languages in general. For me it's not just a job but a real passion that has been an important part of my life for many years.",
          ],
        },
        {
          name: 'Yelyzaveta', role: 'Co-founder',
          quote: "In my lessons we don't memorise rules for the sake of rules — we prepare for your real situations: a job interview with a foreign employer, an email to a colleague, small talk at a conference or a talk with your landlord after a move. Come to a trial lesson: we'll find your level, work out where you need English and build a plan around exactly that.",
          facts: ['**3+ years** of teaching experience', 'Has helped **50+ students** with different goals (moving abroad, working abroad, exams, travel)', 'In charge of methodology and lesson quality; teaches **General / Business / IT English** and prepares students for exams (**IELTS / CELPIP / НМТ / ЄВІ**)'],
          about: [
            "Hi! My name's Yelyzaveta, and I'm a co-founder of the We Speak online English school. My love for the language began in 2019, when I went abroad for the first time and realised that without English my life experience would be very limited. I've been teaching for 3 years and have helped 50+ students with different goals (moving abroad, working abroad, exams, travel). Besides teaching, I work in marketing, so I know which key phrases and conversational vocabulary you may need in Business English or IT. English is my working language: I use it every day in emails and conversations with people from abroad.",
            "At the school I'm in charge of methodology and lesson quality, I teach General / Business / IT English and prepare students for exams (IELTS / CELPIP / НМТ / ЄВІ).",
            "In my lessons we don't memorise rules for the sake of rules — we prepare for your real situations: a job interview with a foreign employer, an email to a colleague, small talk at a conference or a talk with your landlord after a move. Come to a trial lesson: we'll find your level, work out where you need English and build a plan around exactly that.",
          ],
        },
      ],
    },
    teachers: {
      more: 'More',
      less: 'Show less',
      cta: 'Book a free trial lesson',
      videoSoon: 'Meet the teacher — video coming soon',
      videoTitle: 'Meet the teacher',
      items: [
        { name: 'Anna', role: 'English teacher',
          facts: ['**2.5+ years** of teaching experience', 'Works with students at levels **A1–B2+**', 'Teaches **General English** and prepares students for the British **MOCK** and **GCSE** exams'],
          about: [
            "Hi! My name's Anna, and I'm an English teacher. My love for the language began when I was 12 and had the chance to live with American teenagers. That's when I felt first-hand how many new doors a foreign language opens, and I started studying English in depth.",
            "I've been teaching for more than 2.5 years, working with students at levels A1–B2+ on all kinds of goals: from breaking the language barrier to everyday conversation and travel. I'm finishing my degree at Taras Shevchenko National University of Kyiv, and English has long been part of my daily routine, my studies and my conversations with people from abroad. I teach General English and help students prepare for the British MOCK and GCSE exams.",
            "For me, English isn't a set of dry rules but a living tool you want to use every day. We build exactly the skills you need here and now: to talk freely with people from abroad, feel confident when travelling or pass your tests. Come to a trial lesson — we'll find your level and map out the route to fluent English.",
          ] },
        { name: 'Yelyzaveta', role: 'Co-founder of We Speak',
          facts: ['**3+ years** of teaching experience', 'Has helped **50+ students** with different goals (moving abroad, working abroad, exams, travel)', 'In charge of methodology and lesson quality; teaches **General / Business / IT English** and prepares students for exams (**IELTS / CELPIP / НМТ / ЄВІ**)'],
          about: [
            "Hi! My name's Yelyzaveta, and I'm a co-founder of the We Speak online English school. My love for the language began in 2019, when I went abroad for the first time and realised that without English my life experience would be very limited. I've been teaching for 3 years and have helped 50+ students with different goals (moving abroad, working abroad, exams, travel). Besides teaching, I work in marketing, so I know which key phrases and conversational vocabulary you may need in Business English or IT. English is my working language: I use it every day in emails and conversations with people from abroad.",
            "At the school I'm in charge of methodology and lesson quality, I teach General / Business / IT English and prepare students for exams (IELTS / CELPIP / НМТ / ЄВІ).",
            "In my lessons we don't memorise rules for the sake of rules — we prepare for your real situations: a job interview with a foreign employer, an email to a colleague, small talk at a conference or a talk with your landlord after a move. Come to a trial lesson: we'll find your level, work out where you need English and build a plan around exactly that.",
          ] },
      ],
    },
    reviews: {
      items: [
        { name: 'Tetiana', role: '', quote: "Thanks to my lessons with Liza, speaking English has become much easier for me. She explained complex things in simple words, helped me understand the logic of the language and, most importantly, taught me to use what I learned in practice. For me that's huge progress!\nI'm extremely happy with my teacher. I especially value her flexibility, patience and professionalism.\nI sincerely wish your school success, growth and prosperity! ❤️" },
        { name: 'Liliia', role: '', quote: "I like that every lesson starts with speaking, and then we go through the mistakes. I also like that you let me finish before correcting me — sometimes it's hard for me to put a thought into words, so corrections in the middle of a conversation would get me totally lost 😊" },
        { name: 'Kseniia', role: '', quote: "Hello! Overall I like how the lessons go. Progress will come once I study and put in the time. Overall I like the approach.\nI'd rather not type during the lesson 🙈 it seems to take a lot of time, since I can't type fast and my computer isn't the best.\nThank you!" },
        { name: 'Anastasiia', role: '', quote: "Oh, I liked the lesson, really a lot! Yelyzaveta is a good teacher, and the teaching method worked for me too :)\nThe last time I spoke English properly was 3–4 years ago, when we had it at university, also on Zoom. It gave me flashbacks, but in a good way." },
      ],
    },
    price: {
      fmtLabel: 'Lesson format',
      pkgLabel: 'Lesson packages',
      lessons: function (n) { return n + (n === 1 ? ' lesson' : ' lessons') },
      perLesson: 'per lesson',
      perPerson: 'per person per lesson',
      week: '×/week',
      valid: 'valid # days',
      save: 'you save',
      popular: 'Most popular',
      max: 'Best value',
      choose: 'Choose',
      names: { solo: 'One-to-one', pair: 'Pair lessons', biz: 'Business / IT', exam: 'Exams' },
      lines: {
        solo: ['55 minutes, just you and the teacher', 'A plan built around your goal', 'Schedule that moves with you'],
        pair: ['55 minutes, price per person', 'Learn with a friend or partner', 'Talking is easier, and more fun, with two'],
        biz: ['55 minutes, one-to-one', 'Interviews, calls, presentations, emails', 'The vocabulary of your field: business or IT'],
        exam: ['55 minutes, one-to-one', 'IELTS, TOEFL, НМТ, ЄВІ, US Citizenship', 'Mock tests with feedback'],
      },
      trialStrong: 'Your first lesson is free',
      trial: '(not available for exams & business). We find your level, set a goal and you see how lessons feel before buying a package.',
      terms: "Teacher not the right fit? We'll switch you to another one, and your paid lessons stay in your package. Package payments are non-refundable.",
    },
    faq: {
      items: [
        { q: 'What happens on the trial lesson?', a: 'We talk for [45] minutes, free of charge. We check your level as we go, ask what you need English for, and you leave with a plan for the first month.' },
        { q: 'How long is a lesson?', a: '55 minutes, online on Zoom or Google Meet. All you need is a laptop or phone and headphones.' },
        { q: 'How long is a package valid?', a: 'It depends on the package: 4 lessons — 40 days, 6 and 8 lessons — 45 days, 12 lessons — 60 days, 16 lessons — 75 days, 24 lessons — 100 days.' },
        { q: "I'm a total beginner. Is this for me?", a: 'Yes. With beginners we speak from the first lesson too, just in short, simple sentences. [Confirm the levels you teach.]' },
        { q: 'Can I move a lesson?', a: 'Yes, if you let us know at least [24 hours] before. Later than that the lesson counts as taken.' },
        { q: 'Do you teach teenagers?', a: 'Yes, from [13] years old, including НМТ and exam preparation.' },
        { q: 'How do I pay?', a: '[Card transfer or payment link, for the package in advance. Add your real terms.]' },
        { q: 'How fast will I notice progress?', a: 'Most people feel it first in confidence: pausing less, guessing more. Every [two months] we do a check-in and compare against your starting point.' },
      ],
    },
    form: {
      h2: 'Your first lesson is free',
      lead: "Leave your details and we'll write to you within a day to pick a time.",
      name: 'Your name',
      handle: 'Telegram or Instagram',
      phone: 'Phone',
      format: 'Lesson format',
      options: ['One-to-one', 'Pair lessons', 'Business / IT', 'Exams'],
      submit: 'Book a free trial lesson',
      thanks: "Thank you! We'll write to you within a day.",
      error: "Couldn't send the form. Message us on Telegram and we'll reply quickly.",
      orTelegram: 'Or message us on Telegram right away',
    },
    foot: { slogan: ['You ask —', 'we speak'], offer: 'Public offer agreement', privacy: 'Privacy policy', social: 'Find us on social media', channel: 'Telegram channel', top: 'Back to top' },
    mobileCta: 'Book a free trial lesson',
    langLabel: 'Language',
    skip: 'Skip to content',
  },
}

window.EWS = { LINKS, FOUNDER_PHOTOS, TEACHER_PHOTOS, TEACHER_VIDEOS, REVIEW_PHOTOS, STEP_IMAGES, FORMATS, GOAL_IDS, COPY }
})()
