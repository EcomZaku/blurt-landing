(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Nav ---------- */
  const nav = $('#nav');
  const navLinks = $('#navLinks');
  const navToggle = $('#navToggle');
  const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setMenu = (open) => {
    navLinks.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  navToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('is-open')));
  navLinks.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------- Hero demo ---------- */
  const samples = [
    {
      app: 'Ad copy',
      raw: 'ok so um the hook is i bought four of these blenders and uh returned three guess which one i kept',
      clean: 'I bought four of these blenders and returned three. Guess which one I kept.',
    },
    {
      app: 'Team chat',
      raw: 'can someone uh pause the broad ad set no wait the retargeting one before it eats the budget',
      clean: 'Can someone pause the retargeting ad set before it eats the budget?',
    },
    {
      app: 'Creative brief',
      raw: 'three things for the editor um open on the unboxing cut the intro to two seconds and uh end on the bundle offer',
      clean: 'For the editor:\n1. Open on the unboxing\n2. Cut the intro to two seconds\n3. End on the bundle offer',
    },
    {
      app: 'Support inbox',
      raw: 'hi dana sorry about the wait um your order shipped this morning and you know tracking will hit your email today',
      clean: 'Hi Dana, sorry about the wait! Your order shipped this morning, and tracking will hit your email today.',
    },
  ];

  const demoApp = $('#demoApp');
  const demoRaw = $('#demoRaw');
  const demoClean = $('#demoClean');
  const wave = $('#wave');
  const bars = Array.from({ length: 28 }, () => wave.appendChild(document.createElement('i')));
  demoClean.style.whiteSpace = 'pre-line';

  let waveTimer = null;
  const setWave = (on) => {
    wave.classList.toggle('is-idle', !on);
    clearInterval(waveTimer);
    if (!on) return;
    waveTimer = setInterval(() => {
      bars.forEach((bar) => { bar.style.height = `${12 + Math.random() * 88}%`; });
    }, 110);
  };

  const showClean = (text) => {
    demoClean.textContent = text;
    demoClean.classList.remove('is-fresh');
    void demoClean.offsetWidth;
    demoClean.classList.add('is-fresh');
  };

  async function runDemo() {
    if (reduceMotion) {
      demoApp.textContent = samples[0].app;
      demoRaw.textContent = samples[0].raw;
      demoClean.textContent = samples[0].clean;
      setWave(false);
      return;
    }
    for (let i = 0; ; i = (i + 1) % samples.length) {
      const { app, raw, clean } = samples[i];
      demoApp.textContent = app;
      demoRaw.textContent = '';
      demoClean.style.opacity = '0.25';
      setWave(true);
      const words = raw.split(' ');
      for (let w = 0; w < words.length; w++) {
        demoRaw.textContent += (w ? ' ' : '') + words[w];
        await sleep(95 + Math.random() * 90);
      }
      setWave(false);
      await sleep(350);
      demoClean.style.opacity = '1';
      showClean(clean);
      await sleep(3200);
    }
  }
  runDemo();

  /* ---------- Speed race ---------- */
  const WORDS = 60;
  const SPEEDUP = 12;
  const lanes = [
    { wpm: 40, fill: $('#typeFill'), time: $('#typeTime'), words: $('#typeWords') },
    { wpm: 150, fill: $('#speakFill'), time: $('#speakTime'), words: $('#speakWords') },
  ];
  const raceFoot = $('#raceFoot');
  let raceFrame = null;

  const paintLane = (lane, simSeconds) => {
    const total = (WORDS / lane.wpm) * 60;
    const t = Math.min(simSeconds, total);
    const done = Math.min(WORDS, Math.floor((t / total) * WORDS));
    lane.fill.style.width = `${(t / total) * 100}%`;
    lane.time.textContent = `${Math.round(t)}s`;
    lane.words.textContent = `${done} / ${WORDS} words`;
    return t >= total;
  };

  function runRace() {
    cancelAnimationFrame(raceFrame);
    const slowest = (WORDS / Math.min(...lanes.map((l) => l.wpm))) * 60;
    if (reduceMotion) {
      lanes.forEach((lane) => paintLane(lane, slowest));
      raceFoot.textContent = 'Typing: 90 seconds. Speaking: 24. That is 66 seconds back on every message.';
      return;
    }
    raceFoot.textContent = 'Clock sped up 12× so you don\'t have to sit through it.';
    const start = performance.now();
    const tick = (now) => {
      const sim = ((now - start) / 1000) * SPEEDUP;
      const finished = lanes.map((lane) => paintLane(lane, sim));
      if (finished.every(Boolean)) {
        raceFoot.textContent = 'Typing: 90 seconds. Speaking: 24. That is 66 seconds back on every message.';
        return;
      }
      raceFrame = requestAnimationFrame(tick);
    };
    raceFrame = requestAnimationFrame(tick);
  }
  $('#raceBtn').addEventListener('click', runRace);
  if ('IntersectionObserver' in window) {
    const raceIo = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { runRace(); raceIo.disconnect(); }
    }, { threshold: 0.4 });
    raceIo.observe($('#race'));
  } else {
    runRace();
  }

  /* ---------- Use-case tabs ---------- */
  const useCases = [
    {
      title: 'Twenty variations while the last test is still spending',
      body: 'Talk out new hooks, primary text and headlines as fast as you can think of them. Name the ad sets and log what you learned while you are at it.',
      list: ['Hook and headline batches by voice', 'Test notes logged as you go', 'Knows ROAS from CPA from CTR'],
    },
    {
      title: 'Get the long ad out of your head in one take',
      body: 'Story ads read best when they sound spoken. So speak them. Talk the draft start to finish, then tighten it with a keyboard.',
      list: ['Paragraphs break themselves', 'Keeps your voice, drops the ums', 'First drafts in minutes, not mornings'],
    },
    {
      title: 'Run the store without living in the keyboard',
      body: 'Product descriptions, supplier messages, agency feedback, the update to your team. Say it between tasks and move on.',
      list: ['Product pages described out loud', 'Supplier and agency replies', 'Works inside your store admin'],
    },
    {
      title: 'Answer more tickets without sounding rushed',
      body: 'Speak a full, friendly reply in the time a canned response takes to find. Snippets cover the parts you repeat.',
      list: ['Shipping and returns by voice snippet', 'Product names spelled right', 'Works inside your help desk'],
    },
    {
      title: 'Brief the editor before the idea goes stale',
      body: 'Watch a winning ad, talk through what to borrow and what to change, and the brief is written by the time the video ends.',
      list: ['Shot lists that format themselves', 'Feedback on cuts in seconds', 'Shared snippets for the whole team'],
    },
  ];
  const tabButtons = $$('[role="tab"]');
  const selectTab = (index) => {
    const item = useCases[index];
    tabButtons.forEach((btn, i) => btn.setAttribute('aria-selected', String(i === index)));
    $('#tabTitle').textContent = item.title;
    $('#tabBody').textContent = item.body;
    $('#tabList').replaceChildren(...item.list.map((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    }));
  };
  tabButtons.forEach((btn) => btn.addEventListener('click', () => selectTab(Number(btn.dataset.tab))));
  selectTab(0);

  /* ---------- Pricing toggle ---------- */
  const billButtons = $$('[data-bill]');
  billButtons.forEach((btn) => btn.addEventListener('click', () => {
    billButtons.forEach((b) => b.classList.toggle('is-on', b === btn));
    $$('.plan__price b[data-monthly]').forEach((el) => { el.textContent = el.dataset[btn.dataset.bill]; });
  }));

  /* ---------- Live "try it" demo (Web Speech API) ---------- */
  const micBtn = $('#micBtn');
  const micLabel = $('#micLabel');
  const tryText = $('#tryText');
  const tryNote = $('#tryNote');
  const copyBtn = $('#copyBtn');
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let finalText = '';

  const FILLERS = /\b(um+|uh+|erm+|hmm+|you know|i mean|kind of|sort of)\b,?\s*/gi;
  const tidy = (text) => {
    let out = text.replace(FILLERS, '').replace(/\s+/g, ' ').trim();
    if (!out) return '';
    out = out.charAt(0).toUpperCase() + out.slice(1);
    out = out.replace(/\bi\b/g, 'I');
    if (!/[.!?]$/.test(out)) out += '.';
    return out;
  };

  const renderTry = (interim = '') => {
    tryText.replaceChildren();
    if (!finalText && !interim) {
      const ph = document.createElement('span');
      ph.className = 'try__placeholder';
      ph.textContent = 'Your words show up here…';
      tryText.append(ph);
    } else {
      tryText.append(finalText);
      if (interim) {
        const span = document.createElement('span');
        span.className = 'interim';
        span.textContent = (finalText ? ' ' : '') + interim;
        tryText.append(span);
      }
    }
    copyBtn.disabled = !finalText;
  };

  const setListening = (on) => {
    micBtn.setAttribute('aria-pressed', String(on));
    micLabel.textContent = on ? 'Stop' : (finalText ? 'Go again' : 'Start talking');
  };

  if (Recognition) {
    const rec = new Recognition();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = navigator.language || 'en-US';
    let listening = false;
    let heard = '';

    rec.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const chunk = event.results[i][0].transcript;
        if (event.results[i].isFinal) heard += ' ' + chunk;
        else interim += chunk;
      }
      finalText = heard.trim();
      renderTry(interim);
    };
    rec.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        tryNote.textContent = 'Microphone access was blocked. Allow it in your browser to try the demo.';
      } else if (event.error !== 'aborted' && event.error !== 'no-speech') {
        tryNote.textContent = 'Speech recognition hit a snag. Give it another go.';
      }
    };
    rec.onend = () => {
      listening = false;
      finalText = tidy(heard);
      renderTry();
      setListening(false);
    };
    micBtn.addEventListener('click', () => {
      if (listening) { rec.stop(); return; }
      heard = '';
      finalText = '';
      renderTry();
      try {
        rec.start();
        listening = true;
        setListening(true);
      } catch (err) {
        tryNote.textContent = 'Could not start the microphone. Give it another go.';
      }
    });
  } else {
    // No speech recognition in this browser: play a scripted example instead.
    tryNote.textContent = 'Your browser has no built-in speech recognition, so this plays a sample instead. Try Chrome, Edge or Safari for the live version.';
    micLabel.textContent = 'Play a sample';
    let playing = false;
    micBtn.addEventListener('click', async () => {
      if (playing) return;
      playing = true;
      setListening(true);
      micLabel.textContent = 'Listening…';
      const raw = 'um so i think we should uh move the sale to thursday you know to give the new creatives one more day';
      finalText = '';
      const words = raw.split(' ');
      let heard = '';
      for (const word of words) {
        heard += (heard ? ' ' : '') + word;
        renderTry(heard);
        await sleep(reduceMotion ? 0 : 130);
      }
      await sleep(reduceMotion ? 0 : 400);
      finalText = tidy(raw);
      renderTry();
      setListening(false);
      micLabel.textContent = 'Play it again';
      playing = false;
    });
  }

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(finalText);
      copyBtn.textContent = 'Copied';
    } catch (err) {
      copyBtn.textContent = 'Copy failed';
    }
    setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1500);
  });
})();
