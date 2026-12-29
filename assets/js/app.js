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
  var GIFT = '<span class="gift-icon" aria-hidden="true"><span class="present"><i class="inside"></i><i class="parcel"></i><i class="lid"><i class="strap"></i><i class="strap side"></i></i><i class="glint"></i><i class="bow-l"></i><i class="bow-r"></i><i class="knot"></i></span></span>'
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

  // Founder portraits and captions move into the stack after rendering.
  function renderFounders() {
    var c = t().founders
    var photos = D.FOUNDER_PHOTOS || []
    $('founder-list').innerHTML = c.items.map(function (f, i) {
      var ph = photos[i]
      var open = !!state.founders[i]
      var pic = ph ? photoHtml(ph, f.name + ' — ' + f.role, 'f-photo', true) : '<div class="f-photo is-empty">' + use('i-user') + '</div>'
      return '<article class="founder">' +
        '<figure class="f-paper">' + pic +
        '<figcaption class="f-cap"><h3 class="f-name">' + esc(f.name) + '</h3><span class="f-role">' + esc(f.role) + '</span></figcaption></figure>' +
        '<blockquote class="f-quote">' + use('i-quote', 'f-q') + '<p>' + esc(f.quote) + '</p></blockquote>' +
        '<p class="f-label">' + use('i-spark', 'spark') + '<span>' + esc(c.label) + '</span></p>' +
        factList(f.facts, 'f-facts') +
        '<button type="button" class="more-btn" data-founder="' + i + '" aria-expanded="' + open + '" aria-controls="fnd-' + i + '">' +
        '<span class="more-label">' + esc(open ? c.less : c.more) + '</span>' + PLUS + '</button>' +
        '<div class="f-more" id="fnd-' + i + '"' + (open ? '' : ' hidden') + '>' +
        f.about.map(function (p) { return '<p>' + rich(p) + '</p>' }).join('') + '</div>' +
        '</article>'
    }).join('')
    syncFounders()
  }

  // Teachers: a click unfolds the card (video + longer bio). One open at a time.
  function renderTeachers() {
    var c = t().teachers
    var videos = D.TEACHER_VIDEOS || []
    $('teacher-list').innerHTML = c.items.map(function (tc, i) {
      var photo = (D.TEACHER_PHOTOS || [])[i]
      var open = i === state.teacher
      var pic = photo ? photoHtml(photo, tc.name, 't-pic', true) : use('i-user')
      // the panel is only filled while open, so closed cards load no video
      var panel = open
        ? (videos[i] ? '<div class="video-box">' + videoHtml(videos[i], c.videoTitle + ': ' + tc.name, c.videoSoon) + '</div>' : '') +
          '<div class="t-about">' + (tc.about || []).map(function (p) { return '<p>' + rich(p) + '</p>' }).join('') +
          '<a class="btn btn-sm" href="https://englishclass.adsquiz.io">' + GIFT + esc(c.cta) + ARROW + '</a></div>'
        : ''
      return '<article class="teacher' + (open ? ' is-open' : '') + '">' +
        '<div class="teacher-card">' +
        '<div class="teacher-photo' + (photo ? '' : ' is-empty') + '">' + pic + '</div>' +
        '<div class="teacher-body"><h3>' + esc(tc.name) + '</h3><p class="teacher-role">' + esc(tc.role) + '</p>' +
        factList(tc.facts || [], 't-facts') +
        '<button type="button" class="teacher-more" data-teacher="' + i + '" aria-expanded="' + open + '" aria-controls="tch-' + i + '">' +
        esc(open ? c.less : c.more) + PLUS + '</button>' +
        '</div></div>' +
        '<div class="teacher-panel" id="tch-' + i + '"' + (open ? '' : ' hidden') + '>' + panel + '</div></article>'
    }).join('')
    syncTeachers()
    if (teacherIo) {
      teacherIo.disconnect()
      // watch the unfolded panel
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
    $('review-track').innerHTML = t().reviews.items.map(function (r, i) {
      // the photo covers the initial letter; if the file is missing it removes itself and the letter shows
      var img = photos[i] ? '<img src="' + esc(photos[i]) + '" alt="" width="112" height="112" onerror="this.remove()">' : ''
      // \n in the quote starts a new paragraph
      return '<figure class="rev">' + use('i-quote', 'rev-q') +
        '<blockquote>' + r.quote.split('\n').map(function (p) { return '<p>' + esc(p) + '</p>' }).join('') + '</blockquote>' +
        '<button type="button" class="read-more" aria-haspopup="dialog" aria-controls="review-dialog" hidden>' + esc(t().ui.expand) + '</button>' +
        '<figcaption><span class="rev-ava" aria-hidden="true">' + esc(r.name.replace(/[^\p{L}]/gu, '').charAt(0) || '•') + img + '</span>' +
        '<strong>' + esc(r.name) + '</strong></figcaption></figure>'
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
    syncReviews()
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
    }, { rootMargin: '140px 0px', threshold: 0 })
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
      document.querySelector('[data-goal].on').focus({preventScroll:true})
    } else if (el.hasAttribute('data-fmt')) {
      state.fmt = el.getAttribute('data-fmt')
      renderPricing()
      document.querySelector('[data-fmt].on').focus({preventScroll:true})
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
      if (!ok) {
        btn.disabled = false
        $('form-thanks').hidden = false
        $('form-thanks').querySelector('p').setAttribute('data-i18n','form.error')
        $('form-thanks').querySelector('p').textContent = t().form.error
        return
      }
      $('form-fields').hidden = true
      var box = $('form-thanks')
      box.hidden = false
      box.querySelector('p').textContent = t().form.thanks
      box.querySelector('p').setAttribute('data-i18n', 'form.thanks')
    }
    if (location.protocol === 'file:' || ['localhost','127.0.0.1'].includes(location.hostname)) {
      const draft = ['name','handle','phone','format','package'].map(k=>form.elements.namedItem(k).value.trim()).filter(Boolean).join(' · ')
      window.open(D.LINKS.booking + '?text=' + encodeURIComponent(draft), '_blank', 'noopener')
      btn.disabled = false
      return
    }
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body })
      .then(function (r) { done(r.ok) })
      .catch(function () { done(false) })
  })

  // Highlight the menu link of the section in view
  var SPY = ['about', 'teachers', 'prices', 'reviews', 'faq']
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

  // Pin only after the full-size hero action has cleared the sticky header.
  const pin = $('pinned-trial')
  const trial = document.querySelector('.hero-actions .btn')
  const phone = matchMedia('(max-width: 900px)')
  const booking = $('book-form')
  function positionPin() {
    if (!phone.matches) { pin.hidden = true; return }
    const belowHero = trial.getBoundingClientRect().bottom <= topbar.offsetHeight
    const formRect = booking.getBoundingClientRect()
    const usingForm = formRect.top < window.innerHeight - 76 && formRect.bottom > topbar.offsetHeight
    pin.hidden = !belowHero || usingForm
  }
  let pendingPin = false
  function updatePin() {
    if (pendingPin) return
    pendingPin = true
    requestAnimationFrame(() => {
      pendingPin = false
      positionPin()
    })
  }
  window.addEventListener('scroll',updatePin,{passive:true})
  window.addEventListener('resize',updatePin)
  window.addEventListener('pageshow',updatePin)
  if ('ResizeObserver' in window) new ResizeObserver(updatePin).observe(document.querySelector('main'))
  positionPin()

  const menu = $('main-menu'), toggle = $('menu-toggle')
  toggle.addEventListener('keydown', e => {
    if (e.key === 'Tab' && !e.shiftKey && menu.classList.contains('visible')) {
      e.preventDefault()
      menu.querySelector('a').focus()
    }
  })
  menu.addEventListener('keydown', e => {
    if (e.key === 'Tab' && e.target === menu.lastElementChild && !e.shiftKey) setMenu(false)
  })
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open))
    menu.classList.toggle('visible',open)
  }
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'))
  document.addEventListener('click', e => { if (!toggle.contains(e.target)) setMenu(false) })
  document.addEventListener('focusin', e => { if (!e.target.closest('.topbar')) setMenu(false) })
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('visible')) { setMenu(false); toggle.focus() }
  })
  // In a srcdoc preview a bare fragment otherwise opens the wrapper inside itself.
  // Keep the visible URL on the wrapper and scroll only this document.
  let navigation = window
  if (location.href.startsWith('about:srcdoc')) {
    try {
      if (window.frameElement && window.frameElement.hasAttribute('srcdoc')) navigation = window.parent
    } catch { /* The embedded page can still scroll without access to its parent. */ }
  }
  const destination = hash => {
    if (!hash || !hash.startsWith('#')) return null
    const node = $(hash.slice(1))
    return node && node.matches('main,section') ? node : null
  }
  function goToSection(node, animate, focus) {
    setMenu(false)
    const top = node.id === 'top' || node.id === 'main' ? 0 :
      window.scrollY + node.getBoundingClientRect().top +
      parseFloat(getComputedStyle(node).paddingTop) - topbar.offsetHeight - 20
    if (focus) {
      if (!node.hasAttribute('tabindex')) node.setAttribute('tabindex','-1')
      node.focus({preventScroll:true})
    }
    window.scrollTo({top:Math.max(0,Math.round(top)),behavior:animate && !motion.matches ? 'smooth' : 'instant'})
    updatePin()
  }
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return
    const link = e.target.closest('a[href^="#"]:not([data-legal])')
    if (!link) return
    const hash = link.getAttribute('href')
    const node = destination(hash)
    if (!node) return
    e.preventDefault()
    try {
      if (navigation.location.hash !== hash) navigation.history.pushState(null,'',hash)
    } catch { /* Local file readers may not allow changes to history. */ }
    goToSection(node,true,true)
  })
  function restoreSection() {
    const node = destination(navigation.location.hash || '#top')
    if (node) goToSection(node,false,false)
  }
  navigation.addEventListener('hashchange',restoreSection)
  if (navigation !== window) {
    window.addEventListener('pagehide',()=>navigation.removeEventListener('hashchange',restoreSection),{once:true})
  }
  const initialHash = navigation.location.hash
  if (destination(initialHash)) {
    window.addEventListener('load',async()=>{
      await document.fonts.ready
      if (navigation.location.hash === initialHash) requestAnimationFrame(restoreSection)
    },{once:true})
  }

  $('f-format').addEventListener('change', () => { $('f-package').value = '' })
  // One card on either side of the viewport keeps both directions seamless.
  const rail = $('review-list')
  const track = $('review-track')
  const reviewDialog = $('review-dialog')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let current = 0, step = 0, visible = 1, timer, drag
  let pausedAt = null, onScreen = !('IntersectionObserver' in window)
  const position = x => 'translate3d(' + x + 'px,0,0)'

  function scheduleReviews() {
    clearTimeout(timer)
    const paused = motion.matches || pausedAt !== null
    if (!paused && onScreen && !document.hidden && !drag && !reviewDialog.open) {
      timer = setTimeout(() => moveReviews(1), 5500)
    }
  }

  function pauseReviews() {
    pausedAt = window.scrollY
    scheduleReviews()
  }

  function placeReviews() {
    const cards = Array.from(track.children)
    const n = cards.length
    current = (current + n) % n
    cards.forEach((card,i) => {
      const order = (i - current + n + 1) % n
      card.style.order = order
      card.inert = order === 0 || order > visible
    })
    track.style.transform = position(-step)
    scheduleReviews()
  }

  function syncReviews() {
    if (!track.firstElementChild) return
    track.getAnimations().forEach(animation => animation.cancel())
    drag = null
    visible = Number(getComputedStyle(rail).getPropertyValue('--per'))
    step = track.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap)
    for (const card of track.children) {
      const quote = card.querySelector('blockquote')
      card.querySelector('button').hidden = quote.scrollHeight <= quote.clientHeight + 1
    }
    placeReviews()
  }

  function moveReviews(direction, offset = 0) {
    if (!step) return
    // Reorder immediately so rapid input never waits for a previous animation.
    track.getAnimations().forEach(animation => animation.cancel())
    current += direction
    placeReviews()
    if (motion.matches || !track.animate) return
    track.animate([
      {transform:position(step * (direction - 1) + offset)},
      {transform:position(-step)}
    ], {duration:offset ? 260 : 470, easing:'cubic-bezier(.22,.68,.23,1)'})
  }

  function manualStep(direction) {
    pauseReviews()
    moveReviews(direction)
  }
  rail.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      rail.focus({preventScroll:true})
      manualStep(e.key === 'ArrowRight' ? 1 : -1)
    }
  })
  rail.addEventListener('focusin',e=>{
    if (e.target.matches(':focus-visible')) pauseReviews()
  })
  rail.addEventListener('pointerdown',e=>{
    if (!e.isPrimary || e.button !== 0 || e.target.closest('button')) return
    drag = {id:e.pointerId,x:e.clientX,y:e.clientY,offset:0}
    if (e.isTrusted) rail.setPointerCapture(e.pointerId)
    clearTimeout(timer)
  })
  rail.addEventListener('pointermove',e=>{
    if (!drag || drag.id !== e.pointerId) return
    const dx = e.clientX - drag.x
    if (!drag.moving) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - drag.y)) return
      track.getAnimations().forEach(animation => animation.cancel())
      drag.moving = true
      pauseReviews()
    }
    drag.offset = Math.min(step, Math.max(-step,dx))
    track.style.transform = position(-step + drag.offset)
  })
  function endSwipe(e) {
    if (!drag || drag.id !== e.pointerId) return
    const {offset,moving} = drag
    drag = null
    if (!moving) { scheduleReviews(); return }
    const advance = Math.abs(offset) >= Math.min(50,step * .14) && e.type !== 'pointercancel'
    moveReviews(advance ? -Math.sign(offset) : 0,offset)
  }
  for (const event of ['pointerup','pointercancel','lostpointercapture']) rail.addEventListener(event,endSwipe)
  let wheelUntil = 0
  rail.addEventListener('wheel', e => {
    const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX
    if (!dx || (!e.shiftKey && Math.abs(dx) <= Math.abs(e.deltaY))) return
    e.preventDefault()
    const now = performance.now()
    if (now > wheelUntil) manualStep(Math.sign(dx))
    wheelUntil = now + 230
  },{passive:false})

  rail.addEventListener('click', e => {
    const btn = e.target.closest('.read-more')
    if (!btn) return
    pauseReviews()
    const card = btn.closest('.rev')
    $('review-author').textContent = card.querySelector('strong').textContent
    $('review-body').replaceChildren(card.querySelector('blockquote').cloneNode(true))
    reviewDialog.showModal()
    reviewDialog.scrollTop = 0
  })
  reviewDialog.addEventListener('click',e=>{
    if (e.target === reviewDialog) reviewDialog.close()
  })
  // A swipe holds the selected review until the reader continues down the page.
  // Ignore small vertical drift from a sideways gesture.
  window.addEventListener('scroll', () => {
    if (pausedAt === null || drag || reviewDialog.open) return
    pausedAt = Math.min(pausedAt, window.scrollY)
    if (window.scrollY - pausedAt >= 32) {
      pausedAt = null
      scheduleReviews()
    }
  }, {passive:true})
  document.addEventListener('visibilitychange',scheduleReviews)
  if ('IntersectionObserver' in window) new IntersectionObserver(([entry])=>{
    onScreen = entry.intersectionRatio >= .35
    if (!entry.isIntersecting && !reviewDialog.open) pausedAt = null
    scheduleReviews()
  },{threshold:[0,.35]}).observe(rail)
  if ('ResizeObserver' in window) new ResizeObserver(syncReviews).observe(rail)
  else window.addEventListener('resize',syncReviews)
  motion.addEventListener('change',scheduleReviews)
  document.fonts.ready.then(syncReviews)

  const stage = document.querySelector('.hero-art')
  const replay = stage.querySelector('.mascots')
  const preview = document.documentElement.hasAttribute('data-first-visit')
  const visitKey = 'we-speak-wave-1'
  let welcome = true
  if (!preview) {
    try { welcome = !localStorage.getItem(visitKey) } catch {}
  }
  let endWave
  function wave() {
    welcome = false
    document.removeEventListener('visibilitychange', start)
    clearTimeout(endWave)
    stage.classList.remove('waiting','greet')
    if (motion.matches) return
    void stage.offsetWidth
    stage.classList.add('greet')
    endWave = setTimeout(()=>stage.classList.remove('greet'),1300)
    if (!preview) {
      try { localStorage.setItem(visitKey,'seen') } catch {}
    }
  }
  function start() {
    if (!welcome) return
    if (document.hidden) document.addEventListener('visibilitychange',start)
    else wave()
  }
  replay.addEventListener('click',wave)
  if (welcome && !motion.matches) {
    stage.classList.add('waiting')
    const sheet = new Image()
    sheet.onload = sheet.onerror = start
    sheet.src = document.querySelector('link[as=image]').href
  }

  // The portrait stack shares one grid cell. Only the front profile's details are interactive.
  const profileInterval = 3000
  function makeProfiles(id) {
    const region = $(id)
    const founders = id === 'founder-list'
    let index = 0, timer, drag, ignoreClick = false, wheelUntil = 0
    let visible = !('IntersectionObserver' in window)
    let portraits = [], profiles = [], raf = 0, progress = 0, sign = -1
    const expanded = () => region.querySelector('[aria-expanded="true"]')

    function schedule() {
      clearTimeout(timer)
      if (!visible || motion.matches || document.hidden || drag || expanded() ||
          profiles.length < 2 || region.querySelector(':focus-visible') ||
          region.matches(':focus-visible')) return
      timer = setTimeout(() => move(1), profileInterval)
    }
    function select(i) {
      if (profiles[index]?.contains(document.activeElement) && index !== i) region.focus({preventScroll:true})
      index = i
      profiles.forEach((profile,j)=>{
        profile.inert = j !== i
        portraits[j].setAttribute('aria-hidden',String(j !== i))
        portraits[j].classList.toggle('front',j === i)
      })
    }
    function reset() {
      cancelAnimationFrame(raf)
      raf = 0
      progress = 0
      for (const photo of portraits) {
        photo.style.transform = ''
        photo.style.zIndex = ''
      }
      for (const profile of profiles) profile.style.opacity = ''
    }
    function sync() {
      cancelAnimationFrame(raf)
      drag = null
      profiles = Array.from(region.querySelectorAll(':scope > article'))
      const deck = document.createElement('div')
      deck.className = 'photo-deck'
      portraits = profiles.map((profile,i)=>{
        const photo = profile.querySelector(founders ? '.f-paper' : '.teacher-photo')
        photo.classList.add('profile-print')
        photo.classList.toggle('peach', i === 1)
        deck.append(photo)
        return photo
      })
      const shuffle = document.createElement('button')
      shuffle.type = 'button'
      shuffle.className = 'shuffle-photo'
      shuffle.setAttribute('aria-label',founders ? t().ui.nextFounder : t().ui.nextTeacher)
      deck.append(shuffle)
      region.prepend(deck)
      select(index)
      reset()
      schedule()
    }

    // At mid-shuffle the cards clear one another, then exchange depth and settle.
    function paint(source, target, t) {
      const lift = Math.sin(Math.PI*t)
      const swing = Math.pow(lift,1.4)
      const narrow = region.clientWidth < 560
      const handoff = t >= .5
      const shown = handoff ? target : source
      if (index !== shown) select(shown)
      const pose = (i,back,side)=>{
        const x = -6 + 13*back + side * swing * (narrow ? 39 : 48)
        const y = -1 + 5*back - lift*(side === sign ? 7 : 2)
        const angle = -3 + 10*back + side*swing*(narrow ? 6 : 8)
        const scale = 1 - .055*back - swing*(narrow ? .22 : .135)
        portraits[i].style.transform = 'translate3d('+x+'%,'+y+'%,0) rotate('+angle+'deg) scale('+scale+')'
        portraits[i].style.zIndex = i === shown ? 2 : 1
      }
      pose(source,t,sign)
      pose(target,1-t,-sign)
      profiles[shown].style.opacity = Math.min(1,Math.abs(1-2*t)*2)
      progress = t
    }
    function move(direction) {
      if (profiles.length < 2) return
      if (raf) reset()
      const source = index
      const target = (source + (direction || -sign) + profiles.length) % profiles.length
      if (direction && expanded()) {
        if (founders) { state.founders[source] = false; renderFounders() }
        else { state.teacher = -1; renderTeachers() }
      }
      if (motion.matches) { select(direction ? target : source); reset(); return }
      if (direction) sign = -direction
      const from = progress
      const end = direction ? 1 : 0
      const duration = direction ? (from ? 570 : 880) : 240
      const start = performance.now()
      function frame(now) {
        const k = Math.min(1,Math.max(0,(now-start)/duration))
        const ease = from ? 1-Math.pow(1-k,2) : k*k*(3-2*k)
        paint(source,target,from+(end-from)*ease)
        if (k < 1) raf = requestAnimationFrame(frame)
        else reset()
      }
      // Measure from the gesture or shuffle start so animation time is included.
      schedule()
      raf = requestAnimationFrame(frame)
    }
    region.addEventListener('pointerdown',e=>{
      ignoreClick = false
      if (!e.isPrimary || e.button !== 0 || e.target.closest('a,button:not(.shuffle-photo),.f-more,.teacher-panel')) return
      if (raf) reset()
      clearTimeout(timer)
      // Keep the original touch target. Transferring capture to the region mid-swipe
      // bubbles lostpointercapture from the photo and cancels the gesture.
      drag = {id:e.pointerId,owner:e.target,x:e.clientX,y:e.clientY,offset:0,moving:false}
      if (e.isTrusted) drag.owner.setPointerCapture(e.pointerId)
    })
    function track(e) {
      if (!drag || drag.id !== e.pointerId) return
      const dx = e.clientX - drag.x
      const dy = e.clientY - drag.y
      if (!drag.moving) {
        if (Math.max(Math.abs(dx),Math.abs(dy)) < 8) return
        if (Math.abs(dx) <= Math.abs(dy)) { ignoreClick = true; drag = null; schedule(); return }
        drag.moving = true
        ignoreClick = true
      }
      drag.offset = dx
      sign = dx > 0 ? 1 : -1
      const next = (index-sign+profiles.length)%profiles.length
      if (!motion.matches) paint(index,next,Math.min(.43,Math.abs(dx)/portraits[index].offsetWidth*.74))
    }
    region.addEventListener('pointermove',track)
    function finish(e) {
      if (!drag || drag.id !== e.pointerId) return
      if (e.type === 'lostpointercapture' && e.target !== drag.owner) return
      // A quick flick can end before the last pointermove reaches the page.
      if (e.type === 'pointerup' && Number.isFinite(e.clientX)) track(e)
      if (!drag) return
      const {moving,offset} = drag
      drag = null
      if (!moving) { schedule(); return }
      const threshold = Math.min(36,portraits[index].offsetWidth * .14)
      const accept = e.type === 'pointerup' && Math.abs(offset) >= threshold
      move(accept ? -Math.sign(offset) : 0)
    }
    for (const name of ['pointerup','pointercancel','lostpointercapture']) region.addEventListener(name,finish)
    region.addEventListener('click',e=>{
      const swiped = ignoreClick && e.detail
      ignoreClick = false
      if (swiped) { e.preventDefault(); e.stopImmediatePropagation(); return }
      if (e.target.closest('a,button:not(.shuffle-photo),.f-more,.teacher-panel')) return
      if (!e.target.closest('.photo-deck,article')) return
      e.stopPropagation()
      move(1)
    },true)
    region.addEventListener('keydown',e=>{
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
      e.preventDefault()
      move(e.key === 'ArrowRight' ? 1 : -1)
    })
    region.addEventListener('wheel',e=>{
      const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX
      if (!dx || (!e.shiftKey && Math.abs(dx) <= Math.abs(e.deltaY))) return
      e.preventDefault()
      const now = performance.now()
      if (now > wheelUntil && Math.abs(dx) > 2) move(Math.sign(dx))
      wheelUntil = now + 230
    },{passive:false})
    region.addEventListener('focusin',schedule)
    region.addEventListener('focusout',()=>queueMicrotask(schedule))
    region.addEventListener('click',()=>queueMicrotask(schedule))
    document.addEventListener('visibilitychange',schedule)
    motion.addEventListener('change',schedule)
    if ('IntersectionObserver' in window) new IntersectionObserver(([entry])=>{
      visible = entry.isIntersecting && entry.intersectionRatio >= .25
      schedule()
    },{threshold:[0,.25]}).observe(region)
    return sync
  }
  const syncFounders = makeProfiles('founder-list')
  const syncTeachers = makeProfiles('teacher-list')

  $('year').textContent = new Date().getFullYear()
  renderAll()
})()
