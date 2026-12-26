// =========================================================
// Coach Entesar Elsawy — Interactive UI & Animations
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll progress bar
  const scrollProgress = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    scrollProgress.style.width = `${Math.min(100, Math.max(0, scrolled))}%`;
  }, { passive: true });

  // 2. Scroll reveal observer
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // 3. Theme cycler (Cream → Dark → Parchment → New Year ❄️)
  const themes = [
    { id: 'cream', label: 'دافئ' },
    { id: 'dark', label: 'ليلي' },
    { id: 'parchment', label: 'ورقي' },
    { id: 'newyear', label: 'رأس السنة' },
  ];
  let themeIdx = 0;
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  const nyToggle = document.getElementById('nyToggle');
  const coffeeHint = document.getElementById('coffeeHint');
  const snowLayer = document.getElementById('snowLayer');
  let snowTimer = null;

  function setSnowActive(on) {
    clearInterval(snowTimer);
    if (!on) {
      if (snowLayer) snowLayer.innerHTML = '';
      if (coffeeHint) coffeeHint.textContent = 'ارتشف لحظة هدوء ☕';
      nyToggle?.setAttribute('aria-pressed', 'false');
      return;
    }
    nyToggle?.setAttribute('aria-pressed', 'true');
    if (coffeeHint) coffeeHint.textContent = 'هوت شوكليت دافئ 🍫';
    const flakes = ['❄', '❅', '❆', '•'];
    const spawnFlake = () => {
      if (!snowLayer) return;
      const f = document.createElement('span');
      f.className = 'snowflake';
      f.textContent = flakes[Math.floor(Math.random() * flakes.length)];
      f.style.left = `${Math.random() * 98}%`;
      f.style.fontSize = `${10 + Math.random() * 16}px`;
      f.style.setProperty('--sway', `${(Math.random() - 0.5) * 90}px`);
      const dur = 5.5 + Math.random() * 5;
      f.style.animationDuration = `${dur}s`;
      snowLayer.appendChild(f);
      setTimeout(() => f.remove(), (dur + 0.3) * 1000);
    };
    for (let i = 0; i < 16; i++) setTimeout(spawnFlake, i * 160);
    snowTimer = setInterval(spawnFlake, 260);
  }

  function applyTheme(idx) {
    themeIdx = idx;
    const t = themes[themeIdx];
    const isNY = t.id === 'newyear';
    document.documentElement.setAttribute('data-theme', t.id);
    if (themeLabel) themeLabel.textContent = t.label;
    setSnowActive(isNY);
    // When Christmas / New Year mode is enabled, disable Joy mode automatically
    if (isNY && typeof setJoyActive === 'function') {
      setJoyActive(false, false);
    } else if (!isNY && typeof setJoyActive === 'function') {
      setJoyActive(true, false);
    }
  }

  themeToggle?.addEventListener('click', () => {
    applyTheme((themeIdx + 1) % themes.length);
  });

  nyToggle?.addEventListener('click', () => {
    const isNY = document.documentElement.getAttribute('data-theme') === 'newyear';
    applyTheme(isNY ? 0 : 3);
  });

  // 4. Mobile menu drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  mobileDrawer?.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // 5. Interactive A/B Self-Awareness Challenge
  const quizData = [
    {
      scenario: 'موقف 1 من 3: عندما يتجاهلك شخص قريب منك أثناء نقاش صعب...',
      a: 'أصعّد الموقف أو أرسل رسائل طويلة متتالية حتى يرد عليّ فوراً.',
      b: 'ألاحظ توتري وأمنح نفسي مساحة هدوء، ثم أعبّر عن شعوري بوضوح لاحقاً.',
      correct: 'B',
      title: 'أحسنت! الاستجابة الواعية تحفظ كرامتك وتقلل التصعيد.',
      desc: 'عندما تهدأ جهازك العصبي أولاً، تتحول من رد الفعل الدفاعي إلى تواصل صادق يضع حدوداً واضحة.',
    },
    {
      scenario: 'موقف 2 من 3: عند ارتكاب خطأ بسيط في العمل أو الحياة اليومية...',
      a: 'أقول لنفسي: أنا إنسان أتعلم، أستطيع إصلاح الموقف بهدوء دون جلد الذات.',
      b: 'أكرر لنفسي أنني دائماً أفشل وأسترجع الموقف طوال اليوم بقلق.',
      correct: 'A',
      title: 'جميل جداً! اللطف مع الذات هو أساس التعافي.',
      desc: 'النقد القاسي يستنزف طاقتك، بينما المساءلة الهادئة تفتح أمامك باب التطوير الحقيقي.',
    },
    {
      scenario: 'موقف 3 من 3: عندما يطلب منك أحدهم معروفاً وأنت مرهق تماماً...',
      a: 'أوافق رغماً عني ثم أشعر بالضيق والاستياء طوال الأسبوع.',
      b: 'أعتذر بلطف ووضوح وأقترح وقتاً بديلاً إن أمكن.',
      correct: 'B',
      title: 'رائع! وضع الحدود الصحية يحمي العلاقات على المدى الطويل.',
      desc: 'قول «لا» في الوقت المناسب يعني قول «نعم» لاتزانك النفسي وصدقك مع الآخرين.',
    },
  ];
  let quizIdx = 0;
  const quizScenario = document.getElementById('quizScenario');
  const abCardA = document.getElementById('abCardA');
  const abCardB = document.getElementById('abCardB');
  const abBodyA = document.getElementById('abBodyA');
  const abBodyB = document.getElementById('abBodyB');
  const abBadgeA = document.getElementById('abBadgeA');
  const abBadgeB = document.getElementById('abBadgeB');
  const abFeedback = document.getElementById('abFeedback');
  const abFeedbackTitle = document.getElementById('abFeedbackTitle');
  const abFeedbackDesc = document.getElementById('abFeedbackDesc');
  const abNextBtn = document.getElementById('abNextBtn');

  function renderQuiz() {
    const q = quizData[quizIdx];
    quizScenario.textContent = q.scenario;
    abBodyA.textContent = q.a;
    abBodyB.textContent = q.b;
    [abCardA, abCardB].forEach((c) => {
      c.disabled = false;
      c.classList.remove('is-right', 'is-wrong');
    });
    abBadgeA.textContent = '';
    abBadgeB.textContent = '';
    abFeedback.hidden = true;
  }

  function handleQuizChoice(choice) {
    const q = quizData[quizIdx];
    abCardA.disabled = true;
    abCardB.disabled = true;
    const isACorrect = q.correct === 'A';
    abCardA.classList.add(isACorrect ? 'is-right' : 'is-wrong');
    abCardB.classList.add(!isACorrect ? 'is-right' : 'is-wrong');
    abBadgeA.textContent = isACorrect ? '✓ استجابة واعية' : '✕ نمط دفاعي';
    abBadgeB.textContent = !isACorrect ? '✓ استجابة واعية' : '✕ نمط دفاعي';
    abFeedbackTitle.textContent = choice === q.correct ? q.title : `ملاحظة كوتشينج: ${q.title}`;
    abFeedbackDesc.textContent = q.desc;
    abFeedback.hidden = false;
  }

  abCardA?.addEventListener('click', () => handleQuizChoice('A'));
  abCardB?.addEventListener('click', () => handleQuizChoice('B'));
  abNextBtn?.addEventListener('click', () => {
    quizIdx = (quizIdx + 1) % quizData.length;
    renderQuiz();
  });
  renderQuiz();

  // 6. Auto-advancing 3-Step Coaching Loop
  const stageData = [
    {
      tag: 'المرحلة 1 · الفهم والتفكيك',
      title: 'مساحة آمنة للاستماع العميق',
      body: 'نسمي المشاعر الحقيقية ونفصل بين الحدث الواقعي وبين القصة التي يرويها العقل أثناء الضغط.',
      chips: ['سرية تامة', 'بدون أحكام', 'تفكيك التحديات'],
    },
    {
      tag: 'المرحلة 2 · البصيرة وإعادة التأطير',
      title: 'رؤية الصورة بوضوح جديد',
      body: 'نكتشف الأنماط المتكررة في علاقاتك وقراراتك، ونفهم الاحتياجات غير الملبّاة خلف التوتر.',
      chips: ['وعي بالأنماط', 'فهم الاحتياجات', 'إعادة تأطير'],
    },
    {
      tag: 'المرحلة 3 · خطة عمل ومتابعة',
      title: 'خطوات صغيرة تصنع فرقاً كبيراً',
      body: 'تخرج من الجلسة بخطة مخصصة وتدريبات عملية قابلة للتطبيق فوراً مع متابعة مستمرة.',
      chips: ['تدريبات عملية', 'حدود واضحة', 'اتزان مستدام'],
    },
  ];
  let loopIdx = 0;
  let loopPaused = false;
  const loopSteps = document.querySelectorAll('.loop-step');
  const stageTag = document.getElementById('stageTag');
  const stageCanvas = document.getElementById('stageCanvas');

  function renderLoop(idx) {
    loopIdx = idx;
    const d = stageData[idx];
    loopSteps.forEach((b, i) => b.classList.toggle('active', i === idx));
    stageTag.textContent = d.tag;
    stageCanvas.innerHTML = `
      <div class="stage-pill-card">
        <strong>${d.title}</strong>
        <p style="margin:0; opacity:0.9; font-size:14.5px;">${d.body}</p>
      </div>
      <div class="stage-checklist">
        ${d.chips.map((c) => `<span>✓ ${c}</span>`).join('')}
      </div>
    `;
  }
  loopSteps.forEach((btn) => {
    btn.addEventListener('click', () => {
      loopPaused = true;
      renderLoop(Number(btn.dataset.step));
    });
  });
  renderLoop(0);
  setInterval(() => {
    if (!loopPaused) renderLoop((loopIdx + 1) % stageData.length);
  }, 4800);

  // 7. Curved Wavy SVG Roadmap
  const roadmapData = [
    {
      eyebrow: 'المحطة 1 من 5',
      title: 'الوعي بالمشاعر وتسميتها',
      desc: 'نتعلم كيف نلاحظ الإشارات الداخلية في اللحظة دون كبت أو تهويل، مما يمنحك هدوءاً وقدرة على الاختيار.',
      tags: ['تنظيم المشاعر', 'الاستماع للذات', 'تهدئة القلق'],
      exTitle: 'تمرين تطبيقي:',
      exText: 'اسأل نفسك اليوم 3 مرات: «ماذا أشعر الآن؟ وما الذي أحتاجه حقاً في هذه اللحظة؟»',
      offset: 100,
    },
    {
      eyebrow: 'المحطة 2 من 5',
      title: 'فهم الذات والاحتياجات',
      desc: 'نغوص في قيمك الأساسية ومعتقداتك حول نفسك لتعرف ما يمنحك الطاقة وما يستنزفك بصمت.',
      tags: ['اكتشاف القيم', 'اللطف مع الذات', 'رفع التقدير'],
      exTitle: 'تمرين تطبيقي:',
      exText: 'اكتب 3 مواقف شعرت فيها بأنك حقيقي ومرتاح، واستخرج القيمة المشتركة بينها.',
      offset: 75,
    },
    {
      eyebrow: 'المحطة 3 من 5',
      title: 'بناء الحدود الصحية',
      desc: 'الحدود ليست جدراناً تمنع الحب، بل جسور تحمي احترامك لنفسك وتجعل علاقاتك أكثر أماناً ووضوحاً.',
      tags: ['قول لا بلطف', 'حماية الطاقة', 'وضوح التوقعات'],
      exTitle: 'تمرين تطبيقي:',
      exText: 'اختر حداً واحداً صغيراً هذا الأسبوع وعبّر عنه بجملة قصيرة ومباشرة دون اعتذار مفرط.',
      offset: 50,
    },
    {
      eyebrow: 'المحطة 4 من 5',
      title: 'إدارة العلاقات والتواصل',
      desc: 'نستبدل اللوم والتخمين بحوار واعٍ ومهارات تواصل واضحة تعالج جذور الخلافات وتحفظ الود.',
      tags: ['الإنصات الفعّال', 'التعبير عن الاحتياج', 'إدارة الخلاف'],
      exTitle: 'تمرين تطبيقي:',
      exText: 'جرّب صياغة «أنا أشعر بـ... عندما يحدث... وأحتاج إلى...» بدلاً من «أنت دائماً...».',
      offset: 25,
    },
    {
      eyebrow: 'المحطة 5 من 5',
      title: 'الاتزان والتعافي المستدام',
      desc: 'نحوّل ما تعلمته إلى عادات يومية ثابتة تعينك على مواصلة الطريق بثقة ووضوح حتى في أوقات التقلب.',
      tags: ['روتين الاتزان', 'المتابعة الذاتية', 'ثقة مستدامة'],
      exTitle: 'تمرين تطبيقي:',
      exText: 'خصص 10 دقائق نهاية كل أسبوع لمراجعة: ما الذي نجح معي؟ وما الخطوة الصغيرة القادمة؟',
      offset: 0,
    },
  ];
  const waveNodes = document.querySelectorAll('.wave-node');
  const wavyActivePath = document.getElementById('wavyActivePath');
  const roadmapCard = document.getElementById('roadmapCard');

  function renderRoadmap(idx) {
    const r = roadmapData[idx];
    waveNodes.forEach((n, i) => {
      n.classList.toggle('active', i === idx);
      n.classList.toggle('passed', i < idx);
    });
    wavyActivePath.style.strokeDashoffset = String(r.offset);
    roadmapCard.innerHTML = `
      <div>
        <span class="eyebrow">${r.eyebrow}</span>
        <h3>${r.title}</h3>
        <p>${r.desc}</p>
        <div class="roadmap-tags">${r.tags.map((t) => `<span>${t}</span>`).join('')}</div>
      </div>
      <div class="roadmap-exercise">
        <strong>${r.exTitle}</strong>
        <span>${r.exText}</span>
      </div>
    `;
  }
  waveNodes.forEach((n) => n.addEventListener('click', () => renderRoadmap(Number(n.dataset.node))));
  renderRoadmap(0);

  // 8. Interactive Breathing Widget (Bento Card 3)
  const breathBtn = document.getElementById('breathBtn');
  const breathCircle = document.getElementById('breathCircle');
  const breathText = document.getElementById('breathText');
  const breathTimer = document.getElementById('breathTimer');
  let breathInterval = null;
  let breathRunning = false;

  breathBtn?.addEventListener('click', () => {
    if (breathRunning) {
      clearInterval(breathInterval);
      breathRunning = false;
      breathBtn.textContent = 'ابدأ التمرين';
      breathText.textContent = 'جاهز؟';
      breathCircle.className = 'breath-circle';
      breathTimer.textContent = '04:00';
      return;
    }
    breathRunning = true;
    breathBtn.textContent = 'إيقاف';
    let phase = 0; // 0 inhale, 1 hold, 2 exhale
    let count = 4;
    const labels = ['شهيق عميق', 'ثبات بهدوء', 'زفير بطيء'];
    const applyPhase = () => {
      breathText.textContent = labels[phase];
      breathCircle.className = phase === 0 ? 'breath-circle inhale' : phase === 2 ? 'breath-circle exhale' : 'breath-circle';
      breathTimer.textContent = `0${count}:00`;
    };
    applyPhase();
    breathInterval = setInterval(() => {
      count -= 1;
      if (count <= 0) {
        phase = (phase + 1) % 3;
        count = 4;
      }
      applyPhase();
    }, 1000);
  });

  // 9. FAQ Accordion
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const answer = item.querySelector('.faq-a');
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : '0px';
    });
  });

  // 10. Footer Affirmation Art Canvas
  const affirmations = [
    { quote: '«ألمك حقيقي، وطلبك للدعم حق أصيل، وشفاؤك أمل ممكن.»', source: 'من كتاب برشامة طبطبة', bg: '#1d1a14' },
    { quote: '«كل إنسان يمتلك القوة الداخلية لتغيير مسار حياته وبناء علاقات صحية.»', source: 'كوتش انتصار الصاوي', bg: '#5c4e05' },
    { quote: '«الوعي هو أول خطوة حقيقية نحو التعافي واستعادة الاتزان النفسي.»', source: 'من كورس فهم الذات', bg: '#1f5a42' },
    { quote: '«صباح الخير أيها العالم.. أنا إنسان جميل.»', source: 'رسالتنا اليومية', bg: '#b03030' },
  ];
  const artCanvas = document.getElementById('artCanvas');
  const artBadge = document.getElementById('artBadge');
  const artQuote = document.getElementById('artQuote');
  const artSource = document.getElementById('artSource');
  const artDots = document.querySelectorAll('#artDots button');

  artDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.art);
      const a = affirmations[idx];
      artDots.forEach((d, i) => d.classList.toggle('active', i === idx));
      artBadge.textContent = `تأمل ${idx + 1} / ${affirmations.length}`;
      artQuote.textContent = a.quote;
      artSource.textContent = a.source;
      artCanvas.style.backgroundColor = a.bg;
    });
  });

  // 11. Draggable Sticker Playground
  const playground = document.getElementById('playground');
  const draggables = playground?.querySelectorAll('.draggable-note, .draggable-sticker') || [];
  draggables.forEach((el) => {
    let dragging = false;
    let startX = 0, startY = 0, origLeft = 0, origTop = 0;

    el.addEventListener('pointerdown', (e) => {
      dragging = true;
      el.setPointerCapture(e.pointerId);
      const rect = el.getBoundingClientRect();
      const parentRect = playground.getBoundingClientRect();
      origLeft = rect.left - parentRect.left;
      origTop = rect.top - parentRect.top;
      startX = e.clientX;
      startY = e.clientY;
      el.style.right = 'auto';
      el.style.left = `${origLeft}px`;
      el.style.top = `${origTop}px`;
    });

    el.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const parentRect = playground.getBoundingClientRect();
      const nx = Math.max(0, Math.min(parentRect.width - el.offsetWidth, origLeft + (e.clientX - startX)));
      const ny = Math.max(0, Math.min(parentRect.height - el.offsetHeight, origTop + (e.clientY - startY)));
      el.style.left = `${nx}px`;
      el.style.top = `${ny}px`;
    });

    el.addEventListener('pointerup', () => { dragging = false; });
  });

  // 12. Modals (Course & Student Auth)
  const openModal = (id) => {
    const m = document.getElementById(id);
    if (m) m.hidden = false;
  };
  const closeModal = (id) => {
    const m = document.getElementById(id);
    if (m) m.hidden = true;
  };
  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openModal));
  });
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll('.modal-backdrop').forEach((bg) => {
    bg.addEventListener('click', (e) => { if (e.target === bg) bg.hidden = true; });
  });

  document.getElementById('addToCartBtn')?.addEventListener('click', () => {
    document.getElementById('cartFeedback').hidden = false;
  });

  const authTabs = document.querySelectorAll('.auth-tab');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const authNotice = document.getElementById('authNotice');
  authTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      authTabs.forEach((t) => t.classList.toggle('active', t === tab));
      const isLogin = tab.dataset.authTab === 'login';
      loginForm.hidden = !isLogin;
      registerForm.hidden = isLogin;
      authNotice.hidden = true;
    });
  });
  [loginForm, registerForm].forEach((f) => {
    f?.addEventListener('submit', (e) => {
      e.preventDefault();
      authNotice.hidden = false;
    });
  });

  // 13. Contact Form
  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('formSuccess').hidden = false;
    e.target.reset();
  });

  // 14. Joy Mode — Auto-on by default, icons fall BEHIND text & images
  const joyToggle = document.getElementById('joyToggle');
  const joyLayer = document.getElementById('joyLayer');
  const youCursor = document.getElementById('youCursor');
  let joyTimer = null;
  const emojis = ['✨', '🤍', '🌿', '☀️', '💛', '🕊️', '🌸'];

  const moveYouCursor = (e) => {
    youCursor.style.left = `${e.clientX + 12}px`;
    youCursor.style.top = `${e.clientY + 12}px`;
  };

  function setJoyActive(active, showCursor = false) {
    joyToggle?.setAttribute('aria-pressed', String(active));
    clearInterval(joyTimer);
    if (active) {
      if (showCursor) {
        youCursor.classList.add('active');
        window.addEventListener('pointermove', moveYouCursor);
      }
      const spawnJoy = () => {
        const s = document.createElement('span');
        s.className = 'joy-shape';
        s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        s.style.left = `${Math.random() * 96}%`;
        const dur = 5.5 + Math.random() * 4.5;
        s.style.animationDuration = `${dur}s`;
        joyLayer.appendChild(s);
        setTimeout(() => s.remove(), (dur + 0.3) * 1000);
      };
      for (let i = 0; i < 6; i++) setTimeout(spawnJoy, i * 240);
      joyTimer = setInterval(spawnJoy, 520);
    } else {
      youCursor.classList.remove('active');
      window.removeEventListener('pointermove', moveYouCursor);
      joyLayer.innerHTML = '';
    }
  }

  // Start Joy mode automatically on page load (behind content)
  setJoyActive(true, false);

  joyToggle?.addEventListener('click', () => {
    const active = joyToggle.getAttribute('aria-pressed') === 'true';
    setJoyActive(!active, !active);
  });

  // Lightweight Web Audio API sound effects (no external audio files needed)
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playPageFlipSound() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const dur = 0.24;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      const env = Math.sin(t * Math.PI) * (1 - t * 0.35);
      data[i] = (Math.random() * 2 - 1) * env * 0.55;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(2400, ctx.currentTime + dur * 0.55);
    filter.frequency.exponentialRampToValueAtTime(1100, ctx.currentTime + dur);
    filter.Q.value = 1.2;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.28, ctx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start();
  }

  function playCupClinkSound() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Soft ceramic "tek" + warm lift pop
    [980, 1480].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.045);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.88, now + i * 0.045 + 0.09);
      gain.gain.setValueAtTime(0.001, now + i * 0.045);
      gain.gain.linearRampToValueAtTime(i === 0 ? 0.22 : 0.14, now + i * 0.045 + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.045 + 0.12);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + i * 0.045);
      osc.stop(now + i * 0.045 + 0.13);
    });
  }

  function playLampSound(lit) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (lit) {
      // Magical warm "idea ding" chime (two gentle rising bell notes)
      [587.33, 880, 1174.66].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const start = now + i * 0.055;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(i === 2 ? 0.1 : 0.14, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.42);
        osc.connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.45);
      });
    } else {
      // Soft switch-off click
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.07);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    }
  }

  // 15. Interactive Floating Book Icon (Opens, flips page with sound & shows rotating quote bubble)
  const floatingBook = document.getElementById('floatingBook');
  const bookBubble = document.getElementById('bookBubble');
  const bookHint = document.getElementById('bookHint');
  const bookQuotes = [
    'من حقي أكون بخير.. واطلب الدعم وقت ما أحتاج 💛',
    'الهدوء قوة، ووضع الحدود الصحية احترام للنفس ✨',
    'ألمك حقيقي، وشفاؤك أمل ممكن في كل يوم جديد 🌿',
    'كل بداية كبيرة بتبدأ بخطوة واحدة هادية وصادقة 🤍',
    'صباح الخير أيها العالم.. أنا إنسان جميل ☀️',
  ];
  let bookQuoteIdx = 0;

  floatingBook?.addEventListener('click', () => {
    playPageFlipSound();
    const isOpen = floatingBook.classList.toggle('is-open');
    floatingBook.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      floatingBook.classList.remove('flipping');
      void floatingBook.offsetWidth;
      floatingBook.classList.add('flipping');
      if (bookBubble) {
        bookBubble.textContent = bookQuotes[bookQuoteIdx];
        bookBubble.hidden = false;
      }
      bookQuoteIdx = (bookQuoteIdx + 1) % bookQuotes.length;
      if (bookHint) bookHint.textContent = 'اضغط لإغلاق الكتاب 💡';
    } else {
      floatingBook.classList.remove('flipping');
      if (bookBubble) bookBubble.hidden = true;
      if (bookHint) bookHint.textContent = 'اضغط على الكتاب لفتحه ✨';
    }
  });

  // 16. Interactive Floating Coffee Cup (Lift & sip animation + "tek" sound + warm bubble + hearts)
  const floatingCoffee = document.getElementById('floatingCoffee');
  const coffeeBubble = document.getElementById('coffeeBubble');
  const coffeeHearts = document.getElementById('coffeeHearts');
  const coffeeMessages = [
    'خذ نفساً عميقاً.. واستمتع بلحظتك ☕',
    'روّق بالك.. كل شيء سيمر بهدوء 💛',
    'دقيقة واحدة لنفسك بتفرق كتير ✨',
    'قهوتك ووعيك.. بداية يوم جميل 🌿',
  ];
  let coffeeMsgIdx = 0;
  let coffeeHideTimer = null;

  floatingCoffee?.addEventListener('click', () => {
    playCupClinkSound();
    floatingCoffee.classList.remove('sip');
    void floatingCoffee.offsetWidth;
    floatingCoffee.classList.add('sip');

    coffeeBubble.textContent = coffeeMessages[coffeeMsgIdx];
    coffeeMsgIdx = (coffeeMsgIdx + 1) % coffeeMessages.length;
    coffeeBubble.hidden = false;

    clearTimeout(coffeeHideTimer);
    coffeeHideTimer = setTimeout(() => { coffeeBubble.hidden = true; }, 3200);

    // Spawn 3 tiny rising warm icons
    ['🤍', '✨', '💛'].forEach((icon, i) => {
      const h = document.createElement('span');
      h.className = 'coffee-heart-pop';
      h.textContent = icon;
      h.style.setProperty('--hx', `${(i - 1) * 26}px`);
      h.style.animationDelay = `${i * 0.08}s`;
      coffeeHearts.appendChild(h);
      setTimeout(() => h.remove(), 1200);
    });
  });

  // 17. Interactive Awareness Lightbulb (Right side — warm chime sound!)
  const floatingLamp = document.getElementById('floatingLamp');
  const lampHint = document.getElementById('lampHint');
  const lampThoughts = [
    'وعيك هو نورك الداخلي ✨',
    'الهدوء بداية كل قرار صح 💛',
    'أنت تستحق علاقات آمنة 🌿',
    'اسمع لنفسك بلطف اليوم 💡',
  ];
  let lampIdx = 0;

  floatingLamp?.addEventListener('click', () => {
    const lit = floatingLamp.classList.toggle('is-lit');
    playLampSound(lit);
    floatingLamp.setAttribute('aria-pressed', String(lit));
    if (lit) {
      lampHint.textContent = lampThoughts[lampIdx];
      lampIdx = (lampIdx + 1) % lampThoughts.length;
    } else {
      lampHint.textContent = 'اضغط لتضيء فكرة 💡';
    }
  });

  // 18. Auto-Drawing Famous Paintings Pixel Mosaic ("بساعدك تفهم الصورة صح")
  const mosaicFrame = document.getElementById('mosaicFrame');
  const mosaicCanvas = document.getElementById('mosaicCanvas');
  const mosaicFullImg = document.getElementById('mosaicFullImg');
  const mosaicCursor = document.getElementById('mosaicCursor');
  const mosaicCaption = document.getElementById('mosaicCaption');
  const mosaicDots = document.querySelectorAll('.mosaic-dots button');
  const mosaicRevealBtn = document.getElementById('mosaicRevealBtn');
  const mosaicShuffleBtn = document.getElementById('mosaicShuffleBtn');

  if (mosaicCanvas) {
    const ctx = mosaicCanvas.getContext('2d');
    const GRID = 42;
    const SIZE = mosaicCanvas.width;
    const CELL = SIZE / GRID;
    const total = GRID * GRID;
    let revealed = new Uint8Array(total);
    let revealedCount = 0;
    let drawOrder = [];
    let drawPtr = 0;
    let boardIdx = 0;
    let autoTimer = null;
    let nextBoardTimer = null;
    let clarityTimer = null;

    const boards = [
      { caption: '<strong>Sunflowers</strong> · by Vincent van Gogh, 1887', src: 'assets/art-sunflowers.jpg' },
      { caption: '<strong>Wheat Field with Cypresses</strong> · by Vincent van Gogh, 1889', src: 'assets/art-cypresses.jpg' },
      { caption: '<strong>Self-Portrait with a Straw Hat</strong> · by Vincent van Gogh, 1887', src: 'assets/art-portrait.jpg' },
    ];

    const basePaper = '#efe6d2';
    const loadedImgs = [];
    let targetColors = new Array(total).fill(basePaper);

    function drawGridBackground() {
      ctx.fillStyle = basePaper;
      ctx.fillRect(0, 0, SIZE, SIZE);
      ctx.strokeStyle = 'rgba(29, 26, 20, 0.08)';
      ctx.lineWidth = 0.6;
      for (let i = 0; i <= GRID; i++) {
        const pos = i * CELL;
        ctx.beginPath();
        ctx.moveTo(pos, 0);
        ctx.lineTo(pos, SIZE);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, pos);
        ctx.lineTo(SIZE, pos);
        ctx.stroke();
      }
    }

    function drawCell(idx) {
      const x = idx % GRID;
      const y = Math.floor(idx / GRID);
      ctx.fillStyle = targetColors[idx];
      ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
      ctx.strokeStyle = 'rgba(29, 26, 20, 0.06)';
      ctx.lineWidth = 0.5;
      ctx.strokeRect(x * CELL, y * CELL, CELL, CELL);
    }

    function buildTargetFromImg(img) {
      const off = document.createElement('canvas');
      off.width = GRID;
      off.height = GRID;
      const octx = off.getContext('2d');
      // Center-crop square cover
      const side = Math.min(img.naturalWidth, img.naturalHeight);
      const sx = (img.naturalWidth - side) / 2;
      const sy = (img.naturalHeight - side) / 2;
      octx.drawImage(img, sx, sy, side, side, 0, 0, GRID, GRID);
      const data = octx.getImageData(0, 0, GRID, GRID).data;
      for (let i = 0; i < total; i++) {
        targetColors[i] = `rgb(${data[i * 4]},${data[i * 4 + 1]},${data[i * 4 + 2]})`;
      }
    }

    function buildRevealOrder() {
      // Reveal organically from center outward with gentle randomness
      const cx = (GRID - 1) / 2;
      const cy = (GRID - 1) / 2;
      drawOrder = Array.from({ length: total }, (_, i) => {
        const x = i % GRID;
        const y = Math.floor(i / GRID);
        return { i, score: Math.hypot(x - cx, y - cy) + Math.random() * 6 };
      })
        .sort((a, b) => a.score - b.score)
        .map((o) => o.i);
      drawPtr = 0;
    }

    function showFullQualityAndAdvance(delayBeforeNext = 4800) {
      clearInterval(autoTimer);
      clearTimeout(clarityTimer);
      clearTimeout(nextBoardTimer);
      if (mosaicFullImg) {
        mosaicFullImg.src = boards[boardIdx].src;
      }
      clarityTimer = setTimeout(() => {
        mosaicFrame?.classList.add('is-clear');
      }, 300);
      nextBoardTimer = setTimeout(() => {
        selectBoard((boardIdx + 1) % boards.length);
      }, delayBeforeNext + 300);
    }

    function startAutoDraw(instant = false) {
      clearInterval(autoTimer);
      clearTimeout(clarityTimer);
      clearTimeout(nextBoardTimer);
      mosaicFrame?.classList.remove('is-clear');
      if (mosaicFullImg) {
        mosaicFullImg.src = boards[boardIdx].src;
      }
      revealed.fill(0);
      revealedCount = 0;
      drawGridBackground();
      buildRevealOrder();

      if (instant) {
        for (let i = 0; i < total; i++) {
          revealed[i] = 1;
          drawCell(i);
        }
        revealedCount = total;
        drawPtr = total;
        showFullQualityAndAdvance(4800);
        return;
      }

      autoTimer = setInterval(() => {
        let count = 0;
        let lastIdx = -1;
        while (drawPtr < total && count < 22) {
          const idx = drawOrder[drawPtr++];
          if (!revealed[idx]) {
            revealed[idx] = 1;
            revealedCount++;
            drawCell(idx);
            lastIdx = idx;
            count++;
          }
        }
        if (lastIdx >= 0) {
          const lx = lastIdx % GRID;
          const ly = Math.floor(lastIdx / GRID);
          mosaicCursor.style.left = `${Math.min(82, Math.max(4, (lx / GRID) * 100))}%`;
          mosaicCursor.style.top = `${Math.min(86, Math.max(6, (ly / GRID) * 100))}%`;
        }
        if (revealedCount >= total || drawPtr >= total) {
          showFullQualityAndAdvance(4800);
        }
      }, 45);
    }

    function selectBoard(idx) {
      boardIdx = idx;
      mosaicDots.forEach((d, i) => d.classList.toggle('active', i === boardIdx));
      mosaicCaption.innerHTML = boards[boardIdx].caption;
      mosaicFrame?.classList.remove('is-clear');
      if (mosaicFullImg) {
        mosaicFullImg.src = boards[boardIdx].src;
      }
      const img = loadedImgs[boardIdx];
      if (img && img.complete && img.naturalWidth > 0) {
        buildTargetFromImg(img);
        startAutoDraw(false);
      } else {
        drawGridBackground();
      }
    }

    function paintAround(clientX, clientY, radius = 3) {
      const rect = mosaicCanvas.getBoundingClientRect();
      const gx = Math.floor(((clientX - rect.left) / rect.width) * GRID);
      const gy = Math.floor(((clientY - rect.top) / rect.height) * GRID);
      if (gx < 0 || gy < 0 || gx >= GRID || gy >= GRID) return;
      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          const nx = gx + dx;
          const ny = gy + dy;
          if (nx >= 0 && ny >= 0 && nx < GRID && ny < GRID && Math.hypot(dx, dy) <= radius + 0.3) {
            const idx = ny * GRID + nx;
            if (!revealed[idx]) {
              revealed[idx] = 1;
              revealedCount++;
              drawCell(idx);
            }
          }
        }
      }
      mosaicCursor.style.left = `${Math.min(82, Math.max(4, ((gx + 0.5) / GRID) * 100))}%`;
      mosaicCursor.style.top = `${Math.min(86, Math.max(6, ((gy + 0.5) / GRID) * 100))}%`;
      if (revealedCount >= total) {
        showFullQualityAndAdvance(4800);
      }
    }

    mosaicCanvas.addEventListener('pointermove', (e) => paintAround(e.clientX, e.clientY, 3));
    mosaicCanvas.addEventListener('pointerdown', (e) => paintAround(e.clientX, e.clientY, 4));

    mosaicRevealBtn?.addEventListener('click', () => {
      clearInterval(autoTimer);
      clearTimeout(clarityTimer);
      clearTimeout(nextBoardTimer);
      for (let i = 0; i < total; i++) {
        if (!revealed[i]) {
          revealed[i] = 1;
          drawCell(i);
        }
      }
      revealedCount = total;
      drawPtr = total;
      showFullQualityAndAdvance(4800);
    });

    mosaicShuffleBtn?.addEventListener('click', () => {
      startAutoDraw(false);
    });

    mosaicDots.forEach((dot) => {
      dot.addEventListener('click', () => selectBoard(Number(dot.dataset.mosaic)));
    });

    drawGridBackground();
    boards.forEach((b, i) => {
      const img = new Image();
      img.onload = () => {
        if (i === boardIdx && drawPtr === 0) {
          buildTargetFromImg(img);
          startAutoDraw(false);
        }
      };
      img.src = b.src;
      loadedImgs[i] = img;
    });
  }

  // 19. Interactive Puzzle Game (3 Van Gogh Levels, Moves, Timer, Best Score, Peek & Confetti!)
  const puzzleGrid = document.getElementById('puzzleGrid');
  const puzzleStatus = document.getElementById('puzzleStatus');
  const puzzleCount = document.getElementById('puzzleCount');
  const puzzleBest = document.getElementById('puzzleBest');
  const puzzleMovesEl = document.getElementById('puzzleMoves');
  const puzzleTimerEl = document.getElementById('puzzleTimer');
  const puzzlePeekBtn = document.getElementById('puzzlePeekBtn');
  const puzzlePeekImg = document.getElementById('puzzlePeekImg');
  const puzzleConfetti = document.getElementById('puzzleConfetti');
  const puzzleArtCredit = document.getElementById('puzzleArtCredit');
  const puzzleSolveBtn = document.getElementById('puzzleSolveBtn');
  const puzzleShuffleBtn = document.getElementById('puzzleShuffleBtn');
  const puzzleNextBtn = document.getElementById('puzzleNextBtn');
  const puzzleLvlBtns = document.querySelectorAll('.puzzle-lvl');

  if (puzzleGrid) {
    const levels = [
      { name: 'Irises', src: 'assets/art-irises.jpg', cols: 3, rows: 2, credit: '🎨 لوحة: <strong>Irises</strong> — Vincent van Gogh (Public Domain · The Met)' },
      { name: 'Sunflowers', src: 'assets/art-sunflowers.jpg', cols: 3, rows: 2, credit: '🎨 لوحة: <strong>Sunflowers</strong> — Vincent van Gogh, 1887 (The Met)' },
      { name: 'Cypresses', src: 'assets/art-cypresses.jpg', cols: 3, rows: 3, credit: '🎨 لوحة: <strong>Wheat Field with Cypresses</strong> — Vincent van Gogh, 1889 (The Met)' },
    ];
    let levelIdx = 0;
    let current = [];
    let selectedSlot = null;
    let dragSlot = null;
    let autoSolveTimer = null;
    let moves = 0;
    let seconds = 0;
    let timerId = null;
    let started = false;
    let peekTimer = null;

    function fmtTime(sec) {
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      return `${m}:${s}`;
    }

    function stopTimer() {
      clearInterval(timerId);
      timerId = null;
    }

    function startTimerIfNeeded() {
      if (started) return;
      started = true;
      timerId = setInterval(() => {
        seconds += 1;
        if (puzzleTimerEl) puzzleTimerEl.textContent = fmtTime(seconds);
      }, 1000);
    }

    function updateBestDisplay() {
      const best = localStorage.getItem(`entesar_puzzle_best_${levelIdx}`);
      if (puzzleBest) puzzleBest.textContent = best ? `أفضل نتيجة: ${best} حركة` : 'أفضل نتيجة: —';
    }

    function fireConfetti() {
      if (!puzzleConfetti) return;
      const icons = ['✨', '💛', '🎉', '🌿', '⭐', '🤍'];
      for (let i = 0; i < 18; i++) {
        const bit = document.createElement('span');
        bit.className = 'confetti-bit';
        bit.textContent = icons[i % icons.length];
        const angle = (Math.PI * 2 * i) / 18;
        const dist = 90 + Math.random() * 110;
        bit.style.setProperty('--cx', `${Math.cos(angle) * dist}px`);
        bit.style.setProperty('--cy', `${Math.sin(angle) * dist}px`);
        puzzleConfetti.appendChild(bit);
        setTimeout(() => bit.remove(), 1150);
      }
    }

    function bgPosFor(pieceId, cols, rows) {
      const col = pieceId % cols;
      const row = Math.floor(pieceId / cols);
      const x = cols > 1 ? (col / (cols - 1)) * 100 : 0;
      const y = rows > 1 ? (row / (rows - 1)) * 100 : 0;
      return `${x}% ${y}%`;
    }

    function loadLevel(idx) {
      levelIdx = idx;
      const lv = levels[levelIdx];
      puzzleLvlBtns.forEach((b, i) => b.classList.toggle('active', i === levelIdx));
      puzzleGrid.classList.toggle('cols-3x3', lv.rows === 3);
      if (puzzlePeekImg) puzzlePeekImg.src = lv.src;
      if (puzzleArtCredit) puzzleArtCredit.innerHTML = lv.credit;
      updateBestDisplay();
      shufflePuzzle();
    }

    function shufflePuzzle() {
      clearInterval(autoSolveTimer);
      stopTimer();
      started = false;
      moves = 0;
      seconds = 0;
      selectedSlot = null;
      if (puzzleMovesEl) puzzleMovesEl.textContent = '0';
      if (puzzleTimerEl) puzzleTimerEl.textContent = '00:00';
      if (puzzleNextBtn) puzzleNextBtn.hidden = true;

      const total = levels[levelIdx].cols * levels[levelIdx].rows;
      current = Array.from({ length: total }, (_, i) => i).sort(() => Math.random() - 0.5);
      if (current.every((id, idx) => id === idx)) {
        [current[0], current[1]] = [current[1], current[0]];
      }
      renderPuzzle();
    }

    function swapSlots(a, b, countMove = true) {
      if (a === b || a === null || b === null) return;
      if (countMove) {
        startTimerIfNeeded();
        moves += 1;
        if (puzzleMovesEl) puzzleMovesEl.textContent = String(moves);
      }
      [current[a], current[b]] = [current[b], current[a]];
      const placedRight = current[a] === a || current[b] === b;
      const solved = current.every((id, idx) => id === idx);
      if (solved) {
        stopTimer();
        playLampSound(true);
        fireConfetti();
        if (countMove) {
          const key = `entesar_puzzle_best_${levelIdx}`;
          const prev = Number(localStorage.getItem(key) || Infinity);
          if (moves < prev) localStorage.setItem(key, String(moves));
          updateBestDisplay();
        }
        if (puzzleNextBtn) puzzleNextBtn.hidden = false;
      } else if (placedRight) {
        playCupClinkSound();
      }
      renderPuzzle();
    }

    function renderPuzzle() {
      const lv = levels[levelIdx];
      const total = lv.cols * lv.rows;
      let correctTotal = 0;
      const solvedCheck = current.every((id, idx) => id === idx);
      puzzleGrid.classList.toggle('solved', solvedCheck);

      puzzleGrid.innerHTML = current.map((pieceId, slot) => {
        const isCorrect = pieceId === slot;
        if (isCorrect) correctTotal++;
        return `
          <button
            type="button"
            class="puzzle-tile ${isCorrect ? 'correct' : ''} ${selectedSlot === slot ? 'selected' : ''}"
            data-slot="${slot}"
            draggable="${!solvedCheck}"
            style="background-image: url('${lv.src}'); background-size: ${lv.cols * 100}% ${lv.rows * 100}%; background-position: ${bgPosFor(pieceId, lv.cols, lv.rows)};"
            aria-label="قطعة ${pieceId + 1}"
          >
            <span class="tile-badge">${isCorrect ? '✓' : pieceId + 1}</span>
          </button>
        `;
      }).join('');

      puzzleCount.textContent = `${correctTotal} / ${total}`;
      puzzleStatus.classList.toggle('solved', solvedCheck);
      puzzleStatus.textContent = solvedCheck
        ? `برافو! أنهيت لوحة ${lv.name} في ${moves} حركة و${fmtTime(seconds)} 💛`
        : selectedSlot !== null
          ? 'اختر قطعة تانية للتبديل معاها ⇄'
          : 'اسحب أي قطعة أو اضغط على قطعتين لتبديل مكانهما';

      puzzleGrid.querySelectorAll('.puzzle-tile').forEach((tile) => {
        const slot = Number(tile.dataset.slot);

        tile.addEventListener('click', () => {
          if (solvedCheck) return;
          if (selectedSlot === null) {
            selectedSlot = slot;
            renderPuzzle();
          } else if (selectedSlot === slot) {
            selectedSlot = null;
            renderPuzzle();
          } else {
            const first = selectedSlot;
            selectedSlot = null;
            swapSlots(first, slot, true);
          }
        });

        tile.addEventListener('dragstart', () => { dragSlot = slot; });
        tile.addEventListener('dragover', (e) => { e.preventDefault(); });
        tile.addEventListener('drop', (e) => {
          e.preventDefault();
          if (dragSlot !== null && dragSlot !== slot) {
            selectedSlot = null;
            swapSlots(dragSlot, slot, true);
          }
          dragSlot = null;
        });
      });
    }

    puzzleLvlBtns.forEach((btn) => {
      btn.addEventListener('click', () => loadLevel(Number(btn.dataset.level)));
    });

    puzzlePeekBtn?.addEventListener('click', () => {
      if (!puzzlePeekImg) return;
      puzzlePeekImg.hidden = false;
      clearTimeout(peekTimer);
      peekTimer = setTimeout(() => { puzzlePeekImg.hidden = true; }, 1600);
    });

    puzzleNextBtn?.addEventListener('click', () => {
      loadLevel((levelIdx + 1) % levels.length);
    });

    puzzleShuffleBtn?.addEventListener('click', shufflePuzzle);
    puzzleSolveBtn?.addEventListener('click', () => {
      clearInterval(autoSolveTimer);
      selectedSlot = null;
      let step = 0;
      autoSolveTimer = setInterval(() => {
        if (step >= current.length) {
          clearInterval(autoSolveTimer);
          return;
        }
        const pos = current.indexOf(step);
        if (pos !== step) {
          swapSlots(step, pos, false);
        }
        step++;
      }, 280);
    });

    loadLevel(0);
  }
});
