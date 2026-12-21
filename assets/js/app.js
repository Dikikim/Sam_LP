/* We Speak: page behaviour. Plain JS, no build step. */
(function () {
  'use strict'

  var D = window.EWS
  var COPY = D.COPY

  // Lesson formats and packages live in content.js, in the same order as the booking form options
  var FORMATS = D.FORMATS

  var state = { lang: initialLang(), goal: 'work', fmt: 'solo', teacher: -1, founders: [] }

  function $(id) { return document.getElementById(id) }
  function t() { return COPY[state.lang] }
  function get(obj, path) {
    return path.split('.').reduce(function (o, k) { return o == null ? o : o[k] }, obj)
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    })
  }
  function use(id, cls) {
    return '<svg class="' + (cls || 'i') + '" aria-hidden="true"><use href="#' + id + '"/></svg>'
  }
  // escape, then turn **text** into bold
  function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>') }
  function money(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₴' }
  var ARROW = ' <span class="arr" aria-hidden="true">→</span>'
  var GIFT = '<span class="emo" aria-hidden="true">🎁</span>'
  var PLUS = '<span class="plus" aria-hidden="true"><span></span><span class="v"></span></span>'

  // Photo from content.js: { src, webp?, w, h, pos?, cutout? }
  function photoHtml(ph, alt, cls, lazy) {
    var img = '<img src="' + esc(ph.src) + '" alt="' + esc(alt) + '" width="' + (ph.w || 800) + '" height="' + (ph.h || 1000) + '"' +
      (lazy ? ' loading="lazy"' : '') + (ph.pos ? ' style="object-position:' + esc(ph.pos) + '"' : '') + '>'
    return '<picture class="' + cls + (ph.cutout ? ' is-cutout' : '') + '">' +
      (ph.webp ? '<source srcset="' + esc(ph.webp) + '" type="image/webp">' : '') + img + '</picture>'
  }
  function factList(items, cls) {
    return '<ul class="' + cls + '">' + items.map(function (x) {
      return '<li>' + use('i-spark', 'spark') + '<span>' + rich(x) + '</span></li>'
    }).join('') + '</ul>'
  }

  function initialLang() {
    try {
      var fromUrl = new URLSearchParams(window.location.search).get('lang')
      if (fromUrl === 'en' || fromUrl === 'ua') return fromUrl
      var saved = window.localStorage.getItem('ews-lang')
      if (saved === 'en' || saved === 'ua') return saved
    } catch (e) { /* storage blocked */ }
    return 'ua'
  }

  /* ---------- Static text ---------- */
  function applyText() {
    var c = t()
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = get(c, el.getAttribute('data-i18n'))
      if (typeof v === 'string') el.textContent = v
    })
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var v = get(c, el.getAttribute('data-i18n-placeholder'))
      if (typeof v === 'string') el.setAttribute('placeholder', v)
    })
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var v = get(c, el.getAttribute('data-i18n-aria'))
      if (typeof v === 'string') el.setAttribute('aria-label', v)
    })
    document.documentElement.lang = state.lang === 'ua' ? 'uk' : 'en'
    document.title = c.meta.title
    var desc = document.querySelector('meta[name="description"]')
    if (desc) desc.setAttribute('content', c.meta.description)
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang
      b.classList.toggle('on', on)
      b.setAttribute('aria-pressed', on ? 'true' : 'false')
    })
  }

  /* ---------- Dynamic blocks ---------- */
  function renderMarquee() {
    var items = t().marquee
    var one = items.map(function (m) { return '<span>' + esc(m) + '</span><i aria-hidden="true">✦</i>' }).join('')
    // Two identical halves, so sliding by -50% loops without a jump
    $('marquee').innerHTML = '<div class="mq-half">' + one + one + '</div><div class="mq-half" aria-hidden="true">' + one + one + '</div>'
    $('marquee-sr').textContent = items.join(', ')
  }

  function renderGoalChips() {
    var c = t()
    $('goal-chips').innerHTML = D.GOAL_IDS.map(function (id) {
      var on = id === state.goal
      return '<button type="button" class="chip' + (on ? ' on' : '') + '" data-goal="' + id +
        '" aria-pressed="' + on + '">' + esc(c.goal.labels[id]) + '</button>'
    }).join('')
  }

  function renderFits() {
    var c = t()
    $('fits').innerHTML = c.goal.fits[state.goal].map(function (s) {
      return '<li class="fit"><span class="fit-ico">' + use('i-check') + '</span><span>' + esc(s) + '</span></li>'
    }).join('')
  }

  // "How it works": puzzle pieces zig-zag left/right, a dashed route links the pins in their notches.
  // Each piece has a picture under its text (STEP_IMAGES in content.js; null = empty frame).
  function renderSteps() {
    var s = t().steps
    var pics = D.STEP_IMAGES || []
    var last = s.items.length - 1
    $('route').innerHTML = '<svg class="route-line" aria-hidden="true"><path/></svg><ol class="pieces">' +
      s.items.map(function (txt, i) {
        var side = i % 2 ? 'piece-r' : 'piece-l'
        var tone = (i % 4 === 0 || i % 4 === 3) ? ' piece-fill' : ''
        var pic = pics[i]
          ? '<figure class="piece-pic"><img src="' + esc(pics[i]) + '" alt="" loading="lazy" width="600" height="400"></figure>'
          : '<figure class="piece-pic is-empty" aria-hidden="true">' + use('i-image') + '</figure>'
        return '<li class="piece ' + side + tone + '">' +
          '<span class="pin" aria-hidden="true">' + (i + 1) + '</span>' +
          use('i-spark', 'spark') + '<p class="piece-text">' + esc(txt) + '</p>' + pic +
          (i === 0 ? '<span class="sticker sticker-start">' + esc(s.start) + '</span>' : '') +
          (i === last ? '<span class="sticker sticker-finish">' + esc(s.finish) + '</span>' : '') +
          '</li>'
      }).join('') + '</ol>'
    drawRoute()
  }

  // Rounded polyline through points [[x, y], ...]
  function roundedPath(pts, r) {
    var d = ''
    function toward(a, b, len) {
      var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1
      return (a[0] + dx / l * len).toFixed(1) + ' ' + (a[1] + dy / l * len).toFixed(1)
    }
    for (var i = 1; i < pts.length; i++) {
      var p = pts[i], prev = pts[i - 1], next = pts[i + 1]
      if (!next) { d += ' L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1); break }
      var rr = Math.min(r, Math.hypot(p[0] - prev[0], p[1] - prev[1]) / 2, Math.hypot(next[0] - p[0], next[1] - p[1]) / 2)
      d += ' L' + toward(p, prev, rr) + ' Q' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ' ' + toward(p, next, rr)
    }
    return d
  }

  function drawRoute() {
    var box = $('route')
    var svg = box && box.querySelector('.route-line')
    if (!svg) return
    var b = box.getBoundingClientRect()
    var pins = [].map.call(box.querySelectorAll('.pin'), function (pin) {
      var r = pin.getBoundingClientRect(), li = pin.parentNode.getBoundingClientRect()
      return {
        x: r.left + r.width / 2 - b.left, y: r.top + r.height / 2 - b.top,
        l: li.left - b.left, r: li.right - b.left, t: li.top - b.top, bot: li.bottom - b.top,
      }
    })
    var d = ''
    pins.forEach(function (Q, i) {
      if (!i) { d = 'M' + Q.x.toFixed(1) + ' ' + Q.y.toFixed(1); return }
      var A = pins[i - 1]
      if (A.r <= Q.l || Q.r <= A.l) {
        // pieces side by side (desktop): S-curve through the gap between them
        var k = (Q.x - A.x) * 0.6
        d += ' C' + (A.x + k).toFixed(1) + ' ' + A.y.toFixed(1) + ' ' + (Q.x - k).toFixed(1) + ' ' + Q.y.toFixed(1) + ' ' + Q.x.toFixed(1) + ' ' + Q.y.toFixed(1)
      } else {
        // pieces stacked (mobile): out to the free side, down, across the gap, into the next notch
        var pinOnRight = A.x > (A.l + A.r) / 2
        var xs = pinOnRight ? (A.r + b.width) / 2 : A.l / 2
        var yg = (A.bot + Q.t) / 2
        d += roundedPath([[A.x, A.y], [xs, A.y], [xs, yg], [Q.x, yg], [Q.x, Q.y]], 18)
      }
    })
    svg.setAttribute('viewBox', '0 0 ' + b.width.toFixed(1) + ' ' + b.height.toFixed(1))
    svg.querySelector('path').setAttribute('d', d)
  }

  // Video: YouTube link -> embedded player, other link -> <video>, null -> "coming soon" frame
  function videoHtml(src, title, soon) {
    if (!src) return '<div class="video-soon"><span class="play-btn" aria-hidden="true"></span><span>' + esc(soon) + '</span></div>'
    var yt = /(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/.exec(src)
    return yt
      ? '<iframe src="https://www.youtube-nocookie.com/embed/' + yt[1] + '" title="' + esc(title) + '" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>'
      : '<video src="' + esc(src) + '" title="' + esc(title) + '" controls preload="metadata" playsinline></video>'
  }

  // Founders: photo pinned on a paper sheet (name + role on its bottom edge), the quote right under it,
  // "about me" facts, then "Детальніше" unfolds the full bio inside the same column.
  function renderFounders() {
    var c = t().founders
    var photos = D.FOUNDER_PHOTOS || []
    $('founder-list').innerHTML = c.items.map(function (f, i) {
      var ph = photos[i]
      var open = !!state.founders[i]
      var pic = ph ? photoHtml(ph, f.name + ' — ' + f.role, 'f-photo', true) : '<div class="f-photo is-empty">' + use('i-user') + '</div>'
      return '<article class="founder">' +
        '<div class="founder-media"><span class="f-mat" aria-hidden="true"></span>' +
        '<figure class="f-paper"><svg class="f-clip" aria-hidden="true"><use href="#i-clip"/></svg>' + pic +
        '<figcaption class="f-cap"><h3 class="f-name">' + esc(f.name) + '</h3><span class="f-role">' + esc(f.role) + '</span></figcaption></figure></div>' +
        '<blockquote class="f-quote">' + use('i-quote', 'f-q') + '<p>' + esc(f.quote) + '</p></blockquote>' +
        '<p class="f-label">' + use('i-spark', 'spark') + '<span>' + esc(c.label) + '</span></p>' +
        factList(f.facts, 'f-facts') +
        '<button type="button" class="more-btn" data-founder="' + i + '" aria-expanded="' + open + '" aria-controls="fnd-' + i + '">' +
        '<span class="more-label">' + esc(open ? c.less : c.more) + '</span>' + PLUS + '</button>' +
        '<div class="f-more" id="fnd-' + i + '"' + (open ? '' : ' hidden') + '>' +
        f.about.map(function (p) { return '<p>' + rich(p) + '</p>' }).join('') + '</div>' +
        '</article>'
    }).join('')
  }

  // Teachers: a click unfolds the card (video + longer bio). One open at a time; the open card spans the row.
  function renderTeachers() {
    var c = t().teachers
    var videos = D.TEACHER_VIDEOS || []
    $('teacher-list').innerHTML = c.items.map(function (tc, i) {
      var photo = (D.TEACHER_PHOTOS || [])[i]
      var open = i === state.teacher
      var pic = photo ? photoHtml(photo, tc.name, 't-pic', true) : use('i-user')
      // the panel is only filled while open, so closed cards load no video
      var panel = open
        ? '<div class="video-box">' + videoHtml(videos[i], c.videoTitle + ': ' + tc.name, c.videoSoon) + '</div>' +
          '<div class="t-about">' + (tc.about || []).map(function (p) { return '<p>' + rich(p) + '</p>' }).join('') +
          '<a class="btn btn-sm" href="#book">' + GIFT + esc(c.cta) + ARROW + '</a></div>'
        : ''
      return '<article class="teacher' + (open ? ' is-open' : '') + '">' +
        '<div class="teacher-card" data-teacher="' + i + '">' +
        '<div class="teacher-photo' + (photo ? '' : ' is-empty') + '">' + pic + '</div>' +
        '<div class="teacher-body"><h3>' + esc(tc.name) + '</h3><p class="teacher-role">' + esc(tc.role) + '</p>' +
        factList(tc.facts || [], 't-facts') +
        '<button type="button" class="teacher-more" data-teacher="' + i + '" aria-expanded="' + open + '" aria-controls="tch-' + i + '">' +
        esc(open ? c.less : c.more) + PLUS + '</button>' +
        '</div></div>' +
        '<div class="teacher-panel" id="tch-' + i + '"' + (open ? '' : ' hidden') + '>' + panel + '</div></article>'
    }).join('')
    if (teacherIo) {
      teacherIo.disconnect()
      // watch the unfolded panel (on desktop .teacher has no box of its own: display: contents)
      var openPanel = document.querySelector('.teacher.is-open .teacher-panel')
      if (openPanel) teacherIo.observe(openPanel)
    }
  }

  // An unfolded teacher folds back once its card has scrolled fully out of view (after being seen)
  var teacherIo = 'IntersectionObserver' in window
    ? new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) e.target.setAttribute('data-seen', '')
        else if (e.target.hasAttribute('data-seen')) foldTeacher()
      })
    })
    : null

  // Fold the open teacher. If the list starts above the screen, hold its bottom edge in place
  // so the content being read does not jump.
  function foldTeacher() {
    if (state.teacher === -1) return
    var list = $('teacher-list'), root = document.documentElement
    var keep = list.getBoundingClientRect().top < 0
    var before = list.getBoundingClientRect().bottom
    state.teacher = -1
    if (keep) { root.style.overflowAnchor = 'none'; root.style.scrollBehavior = 'auto' }
    renderTeachers()
    if (keep) {
      window.scrollBy(0, list.getBoundingClientRect().bottom - before)
      root.style.overflowAnchor = ''
      root.style.scrollBehavior = ''
    }
  }

  function renderReviews() {
    var photos = D.REVIEW_PHOTOS || []
    $('review-list').innerHTML = t().reviews.items.map(function (r, i) {
      // the photo covers the initial letter; if the file is missing it removes itself and the letter shows
      var img = photos[i] ? '<img src="' + esc(photos[i]) + '" alt="" loading="lazy" width="112" height="112" onerror="this.remove()">' : ''
      // \n in the quote starts a new paragraph
      return '<figure class="rev">' + use('i-quote', 'rev-q') +
        '<blockquote>' + r.quote.split('\n').map(function (p) { return '<p>' + esc(p) + '</p>' }).join('') + '</blockquote>' +
        '<figcaption><span class="rev-ava" aria-hidden="true">' + esc(r.name.replace(/[^\p{L}]/gu, '').charAt(0) || '•') + img + '</span>' +
        '<span><strong>' + esc(r.name) + '</strong>' + (r.role ? '<small>' + esc(r.role) + '</small>' : '') + '</span></figcaption></figure>'
    }).join('')
  }

  function renderPricing() {
    var p = t().price
    var fmt = FORMATS.filter(function (f) { return f.id === state.fmt })[0]
    $('fmt-chips').innerHTML = FORMATS.map(function (f) {
      var on = f.id === state.fmt
      return '<button type="button" class="chip' + (on ? ' on' : '') + '" data-fmt="' + f.id +
        '" aria-pressed="' + on + '">' + esc(p.names[f.id]) + '</button>'
    }).join('')
    $('fmt-lines').innerHTML = p.lines[fmt.id].map(function (ln) { return '<li>' + esc(ln) + '</li>' }).join('')

    // Compact package cards: yellow = most popular, orange = best value (+ fmt.orange), the rest light blue
    var packs = fmt.packs, n = packs.length, base = packs[0][1]
    var box = $('pkgs')
    box.style.setProperty('--n', n)
    box.setAttribute('data-n', n)
    box.innerHTML = packs.map(function (pk) {
      var count = pk[0], per = pk[1]
      var save = (base - per) * count
      var pct = Math.round(save / (base * count) * 100)
      var tag = count === fmt.max ? 'max' : count === fmt.popular ? 'popular' : ''
      var tone = tag ? ' pkg-' + tag : (fmt.orange || []).indexOf(count) > -1 ? ' pkg-orange' : ''
      return '<div class="pkg' + tone + '">' +
        (tag ? '<p class="pkg-tag">' + esc(p[tag]) + '</p>' : '') +
        '<div class="pkg-info"><p class="pkg-count">' + esc(p.lessons(count)) + '</p>' +
        '<p class="price">' + money(count * per) + '</p>' +
        '<p class="rate">' + money(per) + ' ' + esc(p[fmt.perKey]) + '</p>' +
        '<p class="pkg-valid">' + esc(pk[2] + ' ' + p.week + ' · ' + p.valid.replace('#', pk[3])) + '</p>' +
        (save > 0 ? '<p class="pkg-save">' + esc(p.save) + ' ' + money(save) + ' (' + pct + '%)</p>' : '') +
        '</div><a class="tile-cta" href="#book" data-pick="' + count + '">' + esc(p.choose) + ARROW + '</a></div>'
    }).join('')
  }

  function renderFaq() {
    $('faq-list').innerHTML = t().faq.items.map(function (f) {
      return '<details class="faq reveal" name="faq"><summary>' + esc(f.q) +
        '<span class="plus" aria-hidden="true"><span></span><span class="v"></span></span></summary>' +
        '<p>' + esc(f.a) + '</p></details>'
    }).join('')
  }

  function renderFormOptions() {
    var sel = $('f-format')
    var current = sel.selectedIndex
    sel.innerHTML = t().form.options.map(function (o) { return '<option>' + esc(o) + '</option>' }).join('')
    if (current > 0) sel.selectedIndex = current
  }

  function renderAll() {
    applyText()
    renderMarquee()
    renderGoalChips()
    renderFits()
    renderSteps()
    renderFounders()
    renderTeachers()
    renderReviews()
    renderPricing()
    renderFaq()
    renderFormOptions()
    observeReveal()
  }

  /* ---------- Scroll reveal ---------- */
  var io = 'IntersectionObserver' in window
    ? new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) }
      })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    : null

  function observeReveal() {
    document.querySelectorAll('.reveal:not(.is-in)').forEach(function (el) {
      if (io) io.observe(el)
      else el.classList.add('is-in')
    })
  }

  /* ---------- Events ---------- */
  document.addEventListener('click', function (e) {
    // A click anywhere outside the unfolded teacher (or on a link inside it) folds it back
    if (state.teacher !== -1 && (!e.target.closest('.teacher.is-open, [data-teacher]') || e.target.closest('.teacher-panel a'))) foldTeacher()
    var el = e.target.closest('[data-lang],[data-goal],[data-fmt],[data-pick],[data-teacher],[data-founder]')
    if (!el) return
    if (el.hasAttribute('data-lang')) {
      var lang = el.getAttribute('data-lang')
      if (lang === state.lang) return
      state.lang = lang
      try { window.localStorage.setItem('ews-lang', lang) } catch (err) { /* ignore */ }
      renderAll()
      document.querySelectorAll('#faq-list .reveal').forEach(function (d) { d.classList.add('is-in') })
    } else if (el.hasAttribute('data-goal')) {
      state.goal = el.getAttribute('data-goal')
      renderGoalChips()
      renderFits()
    } else if (el.hasAttribute('data-fmt')) {
      state.fmt = el.getAttribute('data-fmt')
      renderPricing()
    } else if (el.hasAttribute('data-teacher')) {
      // Unfold the clicked teacher (or fold it back), then keep its card in view
      var ti = Number(el.getAttribute('data-teacher'))
      state.teacher = state.teacher === ti ? -1 : ti
      renderTeachers()
      var more = document.querySelector('.teacher-more[data-teacher="' + ti + '"]')
      if (more) {
        more.focus({ preventScroll: true })
        var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (state.teacher === ti) $('tch-' + ti).scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' })
      }
    } else if (el.hasAttribute('data-founder')) {
      // Founder "Детальніше": unfold / fold the full bio in place
      var fi = Number(el.getAttribute('data-founder'))
      var fOpen = state.founders[fi] = !state.founders[fi]
      $('fnd-' + fi).hidden = !fOpen
      el.setAttribute('aria-expanded', String(fOpen))
      el.querySelector('.more-label').textContent = fOpen ? t().founders.less : t().founders.more
    } else if (el.hasAttribute('data-pick')) {
      // Carry the chosen package and format into the booking form
      var idx = FORMATS.map(function (f) { return f.id }).indexOf(state.fmt)
      $('f-format').selectedIndex = idx
      $('f-package').value = t().price.lessons(Number(el.getAttribute('data-pick'))) + ' · ' + t().price.names[state.fmt]
    }
  })

  // Redraw the route whenever its box changes size (resize, fonts loading, language switch)
  if ('ResizeObserver' in window) new ResizeObserver(drawRoute).observe($('route'))
  else window.addEventListener('resize', drawRoute)

  // Booking form: Netlify Forms collects it when the site is on Netlify.
  $('book-form').addEventListener('submit', function (e) {
    e.preventDefault()
    var form = e.target
    var btn = form.querySelector('button[type="submit"]')
    btn.disabled = true
    var body = new URLSearchParams(new FormData(form)).toString()
    var done = function (ok) {
      $('form-fields').hidden = true
      var box = $('form-thanks')
      box.hidden = false
      box.querySelector('p').textContent = ok ? t().form.thanks : t().form.error
      box.querySelector('p').setAttribute('data-i18n', ok ? 'form.thanks' : 'form.error')
    }
    if (window.location.protocol === 'file:') { done(false); return }
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body })
      .then(function (r) { done(r.ok) })
      .catch(function () { done(false) })
  })

  // Reviews: one row that scrolls sideways; the arrows move it by one card
  var revList = $('review-list'), revBtns = $('rev-nav').querySelectorAll('[data-rev]')
  function syncRevNav() {
    var max = revList.scrollWidth - revList.clientWidth
    $('rev-nav').hidden = max < 2
    revBtns[0].disabled = revList.scrollLeft < 2
    revBtns[1].disabled = revList.scrollLeft > max - 2
  }
  revBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var card = revList.querySelector('.rev')
      if (card) revList.scrollBy({ left: Number(b.getAttribute('data-rev')) * (card.offsetWidth + 12) })
    })
  })
  revList.addEventListener('scroll', syncRevNav, { passive: true })
  window.addEventListener('resize', syncRevNav)

  // Autoscroll: one card every 6 s, back to the start after the last one. It waits while the pointer or
  // keyboard focus is on the reviews, for 10 s after a manual scroll, and stays off with reduced motion.
  var revHold = 0
  function holdRev() { revHold = Date.now() + 10000 }
  ;['pointerdown', 'touchmove', 'wheel', 'keydown'].forEach(function (ev) {
    revList.addEventListener(ev, holdRev, { passive: true })
    $('rev-nav').addEventListener(ev, holdRev, { passive: true })
  })
  if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    setInterval(function () {
      var box = revList.getBoundingClientRect()
      var card = revList.querySelector('.rev')
      if (!card || document.hidden || Date.now() < revHold || box.bottom < 0 || box.top > window.innerHeight) return
      if (document.querySelector('#review-list:hover, #rev-nav:hover, #review-list:focus-visible, #rev-nav :focus-visible')) return
      var atEnd = revList.scrollLeft > revList.scrollWidth - revList.clientWidth - 2
      if (atEnd) revList.scrollTo({ left: 0 })
      else revList.scrollBy({ left: card.offsetWidth + 12 })
    }, 6000)
  }

  // Highlight the menu link of the section in view
  var SPY = ['teachers', 'prices', 'reviews', 'faq']
  if ('IntersectionObserver' in window) {
    var links = document.querySelectorAll('.nav-links a')
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id) })
      })
    }, { rootMargin: '-45% 0px -50% 0px' })
    SPY.forEach(function (id) { if ($(id)) spy.observe($(id)) })
  }

  // Mobile sticky button: hide it while the hero or the booking form is on screen
  var cta = document.querySelector('.mobile-cta')
  if (cta && 'IntersectionObserver' in window) {
    var seen = {}
    var ctaIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { seen[e.target.id] = e.isIntersecting })
      cta.classList.toggle('is-hidden', !!(seen.top || seen.book))
    })
    ;['top', 'book'].forEach(function (id) { if ($(id)) ctaIo.observe($(id)) })
  }

  // Pinned header: once the page is scrolled it gets a backdrop and the language switch folds away
  var topbar = document.querySelector('.topbar')
  if (topbar) {
    var stuck = null
    var onScroll = function () {
      var s = window.scrollY > 10
      if (s !== stuck) { stuck = s; topbar.classList.toggle('is-stuck', s) }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  }

  $('year').textContent = new Date().getFullYear()
  renderAll()
  syncRevNav()
})()
