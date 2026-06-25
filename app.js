// ── Navigation ──
function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// ── Tabs ──
function initTabs() {
  document.querySelectorAll('.tabs').forEach(tabGroup => {
    const btns = tabGroup.querySelectorAll('.tab-btn');
    const panels = tabGroup.parentElement.querySelectorAll('.tab-panel');
    btns.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        panels[i].classList.add('active');
      });
    });
  });
}

// ── Text-to-Speech ──
let speechRate = 0.85;

function speak(text, rate) {
  if (!('speechSynthesis' in window)) return Promise.resolve();
  return new Promise(resolve => {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'es-ES';
    utter.rate = rate || speechRate;
    utter.onend = resolve;
    utter.onerror = resolve;
    window.speechSynthesis.speak(utter);
  });
}

function initSpeakButtons() {
  document.querySelectorAll('.speak-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      speak(btn.dataset.text);
    });
  });
}

// ── Flashcards ──
let flashIndex = 0;
let flashDeck = [];

function initFlashcards(containerId, selectId) {
  const container = document.getElementById(containerId);
  const select = document.getElementById(selectId);
  if (!container || !select) return;

  function renderCard() {
    if (!flashDeck.length) return;
    const card = flashDeck[flashIndex];
    const hint = tr(card, 'hint');
    const translation = tr(card, 'zh');
    const otherLang = getLang() === 'en' ? card.zh : card.en;
    container.innerHTML = `
      <div class="flashcard" id="fc">
        <div class="flashcard-inner">
          <div class="flashcard-front">
            <div class="flashcard-word">${card.es}</div>
            <div class="flashcard-hint">${hint} · ${t('grammar.flip')}</div>
          </div>
          <div class="flashcard-back">
            <div class="flashcard-word">${translation}</div>
            <div class="flashcard-hint">${otherLang} · ${card.es}</div>
          </div>
        </div>
      </div>
      <div class="flashcard-nav">
        <button class="btn btn-outline" id="fc-prev">${t('grammar.prev')}</button>
        <button class="btn btn-primary" id="fc-speak">${t('grammar.speak')}</button>
        <button class="btn btn-outline" id="fc-next">${t('grammar.next')}</button>
      </div>
      <div class="flashcard-progress">${flashIndex + 1} / ${flashDeck.length}</div>
    `;
    document.getElementById('fc').addEventListener('click', () => {
      document.getElementById('fc').classList.toggle('flipped');
    });
    document.getElementById('fc-prev').addEventListener('click', () => {
      flashIndex = (flashIndex - 1 + flashDeck.length) % flashDeck.length;
      renderCard();
    });
    document.getElementById('fc-next').addEventListener('click', () => {
      flashIndex = (flashIndex + 1) % flashDeck.length;
      renderCard();
    });
    document.getElementById('fc-speak').addEventListener('click', () => speak(card.es));
  }

  function loadDeck() {
    flashDeck = VOCAB_CARDS[select.value] || [];
    flashIndex = 0;
    renderCard();
  }

  select.addEventListener('change', loadDeck);
  loadDeck();
}

// ── Quiz ──
function initQuiz(containerId, quizKey) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let current = 0;
  let score = 0;

  function render() {
    const questions = QUIZZES[quizKey];
    if (current >= questions.length) {
      container.innerHTML = `
        <div class="quiz-box">
          <div class="quiz-score">${t('quiz.done')}${score} / ${questions.length}</div>
          <div style="text-align:center;margin-top:1.5rem">
            <button class="btn btn-primary" id="quiz-restart">${t('quiz.restart')}</button>
          </div>
        </div>`;
      document.getElementById('quiz-restart').addEventListener('click', () => { current = 0; score = 0; render(); });
      return;
    }

    const q = questions[current];
    container.innerHTML = `
      <div class="quiz-box">
        <div style="color:var(--text-muted);font-size:0.85rem;margin-bottom:0.5rem">
          ${t('quiz.q')} ${current + 1} / ${questions.length}
        </div>
        <div class="quiz-question">${tr(q, 'q')}</div>
        <div class="quiz-options" id="quiz-opts">
          ${q.options.map((o, i) => `<button class="quiz-option" data-i="${i}">${tr(o, 'zh')}</button>`).join('')}
        </div>
        <div id="quiz-fb"></div>
      </div>`;

    document.querySelectorAll('#quiz-opts .quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = parseInt(btn.dataset.i);
        document.querySelectorAll('.quiz-option').forEach(b => {
          b.disabled = true;
          if (parseInt(b.dataset.i) === q.answer) b.classList.add('correct');
          if (parseInt(b.dataset.i) === chosen && chosen !== q.answer) b.classList.add('wrong');
        });
        if (chosen === q.answer) score++;
        const fb = document.getElementById('quiz-fb');
        fb.className = `quiz-feedback ${chosen === q.answer ? 'correct-fb' : 'wrong-fb'}`;
        fb.innerHTML = `${chosen === q.answer ? t('quiz.correct') : t('quiz.wrong') + tr(q.options[q.answer], 'zh')}<br>${tr(q, 'explain')}
          <div style="margin-top:1rem;text-align:center">
            <button class="btn btn-primary" id="quiz-next">${t('quiz.next')}</button>
          </div>`;
        document.getElementById('quiz-next').addEventListener('click', () => { current++; render(); });
      });
    });
  }
  render();
}

// ── Listening ──
let listeningState = {};

function initListening(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  function render() {
    const exId = listeningState.exerciseId || LISTENING_EXERCISES[0].id;
    const ex = LISTENING_EXERCISES.find(e => e.id === exId);
    const qIdx = listeningState.qIdx || 0;
    const playsLeft = listeningState.playsLeft ?? ex.maxPlays;
    const showTranscript = listeningState.showTranscript || false;
    const answered = listeningState.answered || false;
    const q = ex.questions[qIdx];

    container.innerHTML = `
      <div class="listening-panel">
        <label style="font-weight:600;color:var(--navy)">${t('listening.selectExercise')}</label>
        <select class="listening-exercise-select" id="ex-select">
          ${LISTENING_EXERCISES.map(e => `<option value="${e.id}" ${e.id === exId ? 'selected' : ''}>${tr(e, 'title')}</option>`).join('')}
        </select>

        <div class="listening-context">
          <strong>${t('listening.context')}:</strong> ${tr(ex, 'context')}
        </div>

        <div class="listening-controls">
          <button class="btn btn-primary" id="listen-play">${t('listening.play')}</button>
          <button class="btn btn-outline" id="listen-replay" ${playsLeft <= 0 ? 'disabled' : ''}>${t('listening.replay')}</button>
          <div>
            <label>${t('listening.speed')}</label>
            <div class="speed-btns" id="speed-btns">
              <button class="speed-btn ${speechRate === 0.65 ? 'active' : ''}" data-rate="0.65">0.65×</button>
              <button class="speed-btn ${speechRate === 0.85 ? 'active' : ''}" data-rate="0.85">0.85×</button>
              <button class="speed-btn ${speechRate === 1.0 ? 'active' : ''}" data-rate="1.0">1.0×</button>
            </div>
          </div>
          <span class="listening-plays">${t('listening.playsLeft')}: <strong id="plays-count">${playsLeft}</strong></span>
        </div>

        <div class="audio-wave paused" id="audio-wave">
          <span></span><span></span><span></span><span></span><span></span>
        </div>

        <div style="color:var(--text-muted);font-size:0.85rem;margin-bottom:0.5rem">
          ${t('listening.question')} ${qIdx + 1} ${t('listening.of')} ${ex.questions.length}
        </div>
        <div class="quiz-question">${tr(q, 'q')}</div>
        <div class="quiz-options" id="listen-opts">
          ${q.options.map((o, i) => `<button class="quiz-option" data-i="${i}" ${answered ? 'disabled' : ''}>${tr(o, 'zh')}</button>`).join('')}
        </div>
        <div id="listen-fb"></div>

        <div style="text-align:center;margin-top:1rem">
          <button class="btn btn-outline" id="toggle-transcript">
            ${showTranscript ? t('listening.hideTranscript') : t('listening.showTranscript')}
          </button>
        </div>
        ${showTranscript ? `<div class="listening-transcript">${ex.audioText}</div>` : ''}
      </div>`;

    document.getElementById('ex-select').addEventListener('change', e => {
      listeningState = { exerciseId: e.target.value, qIdx: 0, playsLeft: LISTENING_EXERCISES.find(x => x.id === e.target.value).maxPlays };
      render();
    });

    document.getElementById('speed-btns').querySelectorAll('.speed-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        speechRate = parseFloat(btn.dataset.rate);
        document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    async function playAudio() {
      const left = listeningState.playsLeft ?? ex.maxPlays;
      if (left <= 0) return;
      const wave = document.getElementById('audio-wave');
      wave.classList.remove('paused');
      listeningState.playsLeft = left - 1;
      document.getElementById('plays-count').textContent = listeningState.playsLeft;
      if (listeningState.playsLeft <= 0) document.getElementById('listen-replay').disabled = true;
      await speak(ex.audioText, speechRate);
      wave.classList.add('paused');
    }

    document.getElementById('listen-play').addEventListener('click', playAudio);
    document.getElementById('listen-replay').addEventListener('click', playAudio);

    document.getElementById('toggle-transcript').addEventListener('click', () => {
      listeningState.showTranscript = !showTranscript;
      render();
    });

    if (!answered) {
      document.querySelectorAll('#listen-opts .quiz-option').forEach(btn => {
        btn.addEventListener('click', () => {
          const chosen = parseInt(btn.dataset.i);
          listeningState.answered = true;
          document.querySelectorAll('.quiz-option').forEach(b => {
            b.disabled = true;
            if (parseInt(b.dataset.i) === q.answer) b.classList.add('correct');
            if (parseInt(b.dataset.i) === chosen && chosen !== q.answer) b.classList.add('wrong');
          });
          if (!listeningState.score) listeningState.score = 0;
          if (chosen === q.answer) listeningState.score++;
          const fb = document.getElementById('listen-fb');
          fb.className = `quiz-feedback ${chosen === q.answer ? 'correct-fb' : 'wrong-fb'}`;
          const isLast = qIdx >= ex.questions.length - 1;
          fb.innerHTML = `${chosen === q.answer ? t('listening.correct') : t('listening.wrong') + tr(q.options[q.answer], 'zh')}<br>${tr(q, 'explain')}
            <div style="margin-top:1rem;text-align:center">
              <button class="btn btn-primary" id="listen-next">${isLast ? t('listening.finish') : t('listening.next')}</button>
            </div>`;
          document.getElementById('listen-next').addEventListener('click', () => {
            if (isLast) {
              container.innerHTML = `
                <div class="quiz-box">
                  <div class="quiz-score">${t('listening.done')}${listeningState.score} / ${ex.questions.length}</div>
                  <div style="text-align:center;margin-top:1.5rem">
                    <button class="btn btn-primary" id="listen-restart">${t('listening.restart')}</button>
                  </div>
                </div>`;
              document.getElementById('listen-restart').addEventListener('click', () => {
                listeningState = { exerciseId: exId, qIdx: 0, playsLeft: ex.maxPlays, score: 0 };
                render();
              });
            } else {
              listeningState.qIdx = qIdx + 1;
              listeningState.answered = false;
              render();
            }
          });
        });
      });
    }
  }

  listeningState = { exerciseId: LISTENING_EXERCISES[0].id, qIdx: 0, playsLeft: LISTENING_EXERCISES[0].maxPlays };
  render();
}

// ── Countdown ──
function initCountdown() {
  const display = document.getElementById('countdown-days');
  const input = document.getElementById('exam-date');
  if (!display || !input) return;
  const saved = localStorage.getItem('dele-exam-date');
  if (saved) input.value = saved;
  function update() {
    const diff = Math.ceil((new Date(input.value) - new Date().setHours(0,0,0,0)) / 86400000);
    display.textContent = diff > 0 ? diff : 0;
    localStorage.setItem('dele-exam-date', input.value);
  }
  input.addEventListener('change', update);
  if (!saved) {
    const d = new Date(); d.setMonth(d.getMonth() + 4);
    input.value = d.toISOString().split('T')[0];
  }
  update();
}

// ── Checklist ──
function initChecklist(listId, storageKey) {
  const list = document.getElementById(listId);
  if (!list) return;
  const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
  list.querySelectorAll('input[type="checkbox"]').forEach((cb, i) => {
    cb.checked = !!saved[i];
    cb.addEventListener('change', () => { saved[i] = cb.checked; localStorage.setItem(storageKey, JSON.stringify(saved)); });
  });
}

// ── Render helpers ──
const SCENE_FILTER = {
  all: null,
  airport: '机场', transport: '交通', hotel: '住宿',
  restaurant: '餐厅', shopping: '购物', emergency: '紧急', social: '社交',
};

function renderPhrases(containerId, sceneKey) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const sceneZh = SCENE_FILTER[sceneKey];
  const phrases = sceneZh ? TRAVEL_PHRASES.filter(p => p.scene.zh === sceneZh) : TRAVEL_PHRASES;
  const showBoth = true;
  el.innerHTML = phrases.map(p => `
    <div class="phrase-item">
      <div>
        <div class="phrase-scene">${tr(p, 'scene')}</div>
        <div class="phrase-es">${p.es}</div>
        <div class="phrase-zh">${tr(p, 'zh')}</div>
        ${showBoth ? `<div class="phrase-en">${getLang() === 'en' ? p.zh : p.en}</div>` : ''}
      </div>
      <button class="speak-btn" data-text="${p.es}" title="🔊">🔊</button>
    </div>`).join('');
  initSpeakButtons();
}

function renderGrammar(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = GRAMMAR.map(g => `
    <div class="grammar-card">
      <h3>${tr(g, 'title')}</h3>
      <p>${tr(g, 'desc')}</p>
      ${g.examples.map(e => `
        <div class="example">${e.es}
          <div class="example-zh">${tr(e, 'zh')}</div>
          <div class="phrase-en">${getLang() === 'en' ? e.zh : e.en}</div>
        </div>`).join('')}
    </div>`).join('');
}

function renderCulture(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = CULTURE.map(c => `
    <div class="culture-item">
      <div class="culture-item-header">${tr(c, 'title')}</div>
      <div class="culture-item-body"><p>${tr(c, 'content')}</p></div>
    </div>`).join('');
}

function renderCities(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = CITIES.map(c => `
    <div class="city-card"><h4>${c.name}</h4><p class="tip">${tr(c, 'tip')}</p></div>`).join('');
}

function renderDele(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = DELE_SECTIONS.map(s => `
    <div class="dele-section">
      <h3>${s.icon} ${tr(s, 'title')}</h3>
      <div class="dele-meta">
        <span>⏱ ${tr(s, 'time')}</span>
        <span>📝 ${tr(s, 'tasks')}</span>
      </div>
      <ul class="dele-tips">${s.tips.map(tip => `<li>${tr(tip, 'zh')}</li>`).join('')}</ul>
    </div>`).join('');
}

function renderStudyPlan(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = STUDY_PLAN.map(s => `
    <div class="timeline-item">
      <div class="period">${tr(s, 'period')}</div>
      <h3>${tr(s, 'title')}</h3>
      <ul>${s.tasks.map(task => `<li>${tr(task, 'zh')}</li>`).join('')}</ul>
    </div>`).join('');
}

function renderTravelChecklist(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = `<ul class="checklist">${TRAVEL_CHECKLIST.map((item, i) => `
    <li><input type="checkbox" id="tc-${i}"><label for="tc-${i}">${tr(item, 'zh')}</label></li>`).join('')}
  </ul>`;
  initChecklist(containerId, 'travel-checklist');
}

function renderMediaPicks(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = MEDIA_PICKS.map(m => `
    <div class="card" style="cursor:default">
      <div class="card-icon">${m.icon}</div>
      <h3>${m.title}</h3>
      <p>${tr(m, 'desc')}</p>
      <span class="card-tag">${tr(m, 'tag')}</span>
    </div>`).join('');
}

function renderPlanDaily(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = PLAN_DAILY.map(d => `
    <div class="card" style="cursor:default">
      <div class="card-icon">${d.icon}</div>
      <h3>${tr(d, 'title')}</h3>
      <p>${tr(d, 'desc')}</p>
    </div>`).join('');
}

function renderPlanResources(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = PLAN_RESOURCES.map(r => `
    <div class="grammar-card">
      <h3>${tr(r, 'title')}</h3>
      <p>${tr(r, 'desc')}${r.link ? `<a href="${r.link}" target="_blank" rel="noopener">${r.linkText}</a> — ${getLang() === 'zh' ? '报名、样题、考试日期' : 'registration, sample tests, exam dates'}` : ''}</p>
    </div>`).join('');
}

function refreshDynamicContent() {
  if (document.getElementById('phrases-all')) {
    ['all','airport','transport','hotel','restaurant','shopping','emergency','social'].forEach(k => {
      const id = k === 'all' ? 'phrases-all' : `phrases-${k}`;
      if (document.getElementById(id)) renderPhrases(id, k);
    });
    renderCities('cities-list');
    renderTravelChecklist('travel-checklist');
  }
  if (document.getElementById('grammar-list')) renderGrammar('grammar-list');
  if (document.getElementById('culture-grid')) renderCulture('culture-grid');
  if (document.getElementById('dele-sections')) renderDele('dele-sections');
  if (document.getElementById('study-timeline')) renderStudyPlan('study-timeline');
  if (document.getElementById('media-picks')) renderMediaPicks('media-picks');
  if (document.getElementById('plan-daily')) renderPlanDaily('plan-daily');
  if (document.getElementById('plan-resources')) renderPlanResources('plan-resources');
  if (document.getElementById('listening-app')) initListening('listening-app');
  document.querySelectorAll('[data-quiz]').forEach(el => initQuiz(el.id, el.dataset.quiz));
  if (document.getElementById('flashcard-container')) {
    initFlashcards('flashcard-container', 'vocab-category');
  }
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  initLangToggle();
  initNav();
  initTabs();
  initCountdown();
  refreshDynamicContent();
});

document.addEventListener('langchange', refreshDynamicContent);
