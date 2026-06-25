const LANG_KEY = 'esb1-lang';

function getLang() {
  return localStorage.getItem(LANG_KEY) || 'zh';
}

function setLang(lang) {
  localStorage.setItem(LANG_KEY, lang);
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  applyI18n();
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

function t(key) {
  const lang = getLang();
  const val = UI[key];
  if (!val) return key;
  return val[lang] || val.zh || key;
}

function tr(obj, field) {
  if (!obj) return '';
  const lang = getLang();
  const v = obj[field];
  if (v && typeof v === 'object') return v[lang] || v.zh || '';
  if (lang === 'en' && obj[field + 'En']) return obj[field + 'En'];
  if (lang === 'en' && field === 'zh' && obj.en) return obj.en;
  return obj[field] || '';
}

const UI = {
  'nav.home': { zh: '首页', en: 'Home' },
  'nav.travel': { zh: '旅行实用', en: 'Travel' },
  'nav.listening': { zh: '听力练习', en: 'Listening' },
  'nav.dele': { zh: 'DELE 备考', en: 'DELE Prep' },
  'nav.culture': { zh: '西班牙文化', en: 'Culture' },
  'nav.grammar': { zh: '语法词汇', en: 'Grammar' },
  'nav.plan': { zh: '学习计划', en: 'Study Plan' },
  'nav.menu': { zh: '菜单', en: 'Menu' },

  'footer.tagline': { zh: '¡Mucho ánimo con tu español!', en: 'Keep going with your Spanish!' },
  'footer.wish': { zh: '祝 DELE B1 考试顺利，西班牙之旅愉快 🎉', en: 'Good luck on DELE B1 and enjoy your trip to Spain! 🎉' },
  'footer.travel': { zh: '¡Buen viaje!', en: 'Have a great trip!' },
  'footer.dele': { zh: '¡Mucha suerte en el examen!', en: 'Best of luck on the exam!' },
  'footer.culture': { zh: '¡Viva España!', en: 'Long live Spain!' },
  'footer.grammar': { zh: '¡Sigue practicando!', en: 'Keep practicing!' },
  'footer.plan': { zh: '¡Tú puedes!', en: 'You can do it!' },
  'footer.listening': { zh: '¡Buena escucha!', en: 'Happy listening!' },

  'home.title': { zh: '¡Hola! 欢迎来到 España B1', en: '¡Hola! Welcome to España B1' },
  'home.subtitle': { zh: '专为 B1 学习者打造 — 旅行实用、DELE 备考、西班牙文化，一站搞定。', en: 'Built for B1 learners — travel phrases, DELE prep, and Spanish culture in one place.' },
  'home.badge1': { zh: '🗺️ 3 周西班牙旅行', en: '🗺️ 3-week Spain trip' },
  'home.badge2': { zh: '📝 DELE B1 备考', en: '📝 DELE B1 prep' },
  'home.badge3': { zh: '🎭 文化沉浸', en: '🎭 Cultural immersion' },
  'home.start': { zh: '开始学习', en: 'Start Learning' },
  'home.startSub': { zh: '选择模块，开始你的西班牙语 B1 之旅', en: 'Pick a module and begin your B1 journey' },
  'home.daily': { zh: '今日推荐', en: 'Daily Pick' },
  'home.dailySub': { zh: '每天学一点，积少成多', en: 'A little every day adds up' },
  'home.phrase': { zh: '💡 今日短语：', en: '💡 Phrase of the day: ' },
  'home.phraseText': { zh: '¿Puede hablar más despacio, por favor? — 请您说慢一点好吗？', en: '¿Puede hablar más despacio, por favor? — Could you speak more slowly, please?' },
  'home.phraseTip': { zh: '在西班牙旅行时最实用的一句话，大胆说出来！', en: 'One of the most useful phrases while traveling in Spain — say it with confidence!' },
  'home.cultureTip': { zh: '📌 文化小贴士：', en: '📌 Culture tip: ' },
  'home.cultureText': { zh: '西班牙人晚餐通常在 21:00 之后。如果 19:00 去餐厅，可能还没开门哦。', en: 'Dinner in Spain is usually after 21:00. At 19:00, many restaurants may still be closed.' },
  'home.btnFlash': { zh: '开始词汇闪卡 →', en: 'Start flashcards →' },
  'home.btnQuiz': { zh: '文化小测验 →', en: 'Culture quiz →' },
  'home.btnListen': { zh: '听力练习 →', en: 'Listening practice →' },

  'card.travel.title': { zh: '旅行实用', en: 'Travel Essentials' },
  'card.travel.desc': { zh: '机场、交通、餐厅、购物、紧急情况 — 22 句实用表达，出发前必看。', en: 'Airport, transport, dining, shopping, emergencies — 22 must-know phrases before you go.' },
  'card.travel.tag': { zh: '出发前必看', en: 'Before you leave' },
  'card.dele.title': { zh: 'DELE B1 备考', en: 'DELE B1 Prep' },
  'card.dele.desc': { zh: '阅读、听力、写作、口语四项详解，附备考技巧和写作模板。', en: 'Reading, listening, writing, and speaking — tips and writing templates included.' },
  'card.dele.tag': { zh: '4 个月冲刺', en: '4-month sprint' },
  'card.culture.title': { zh: '西班牙文化', en: 'Spanish Culture' },
  'card.culture.desc': { zh: '用餐时间、节日、饮食、礼仪 — 了解文化才能融入当地生活。', en: 'Mealtimes, festivals, food, etiquette — culture helps you fit in.' },
  'card.culture.tag': { zh: '文化测验', en: 'Culture quiz' },
  'card.grammar.title': { zh: '语法与词汇', en: 'Grammar & Vocab' },
  'card.grammar.desc': { zh: 'B1 核心语法讲解 + 主题词汇闪卡，支持发音和自测。', en: 'B1 grammar explained + themed flashcards with pronunciation.' },
  'card.grammar.tag': { zh: '闪卡练习', en: 'Flashcards' },
  'card.plan.title': { zh: '学习计划', en: 'Study Plan' },
  'card.plan.desc': { zh: '4 个月 DELE 倒计时，分阶段学习路线，旅行准备清单。', en: '4-month DELE countdown, phased roadmap, and travel checklist.' },
  'card.plan.tag': { zh: '进度追踪', en: 'Track progress' },
  'card.listening.title': { zh: '听力练习', en: 'Listening Practice' },
  'card.listening.desc': { zh: 'DELE B1 风格听力训练，可调语速，模拟真实考试场景。', en: 'DELE B1-style listening drills with adjustable speed.' },
  'card.listening.tag': { zh: '🎧 专项训练', en: '🎧 Skill builder' },

  'travel.title': { zh: '🗺️ 旅行实用', en: '🗺️ Travel Essentials' },
  'travel.subtitle': { zh: '3 周西班牙之旅 — 机场、交通、餐厅、购物、紧急用语', en: '3 weeks in Spain — airport, transport, dining, shopping & emergencies' },
  'travel.tip': { zh: '💡 使用提示：', en: '💡 Tip: ' },
  'travel.tipText': { zh: '点击 🔊 按钮可以听发音。出发前建议把每个场景的句子过一遍。', en: 'Tap 🔊 to hear pronunciation. Review each scenario before your trip.' },
  'travel.tab.all': { zh: '全部', en: 'All' },
  'travel.cities': { zh: '🏙️ 城市速览', en: '🏙️ City Guide' },
  'travel.citiesSub': { zh: '了解你即将到访的城市', en: 'Get to know your destinations' },
  'travel.checklist': { zh: '✅ 出发前清单', en: '✅ Pre-trip Checklist' },
  'travel.checklistSub': { zh: '打勾表示已完成，进度会自动保存', en: 'Check items off — progress is saved automatically' },

  'listening.title': { zh: '🎧 听力练习', en: '🎧 Listening Practice' },
  'listening.subtitle': { zh: 'DELE B1 风格听力训练 — 听录音，选答案，模拟真实考试', en: 'DELE B1-style listening — hear, answer, simulate the real exam' },
  'listening.tip': { zh: '💡 考试提示：', en: '💡 Exam tip: ' },
  'listening.tipText': { zh: 'DELE 听力录音通常只播放一遍。练习时可先慢速听，再切换到正常语速。', en: 'DELE audio usually plays once. Start slow, then switch to normal speed.' },
  'listening.speed': { zh: '语速', en: 'Speed' },
  'listening.play': { zh: '▶ 播放录音', en: '▶ Play audio' },
  'listening.replay': { zh: '↺ 再听一遍', en: '↺ Replay' },
  'listening.playsLeft': { zh: '剩余播放次数', en: 'Plays left' },
  'listening.showTranscript': { zh: '显示原文', en: 'Show transcript' },
  'listening.hideTranscript': { zh: '隐藏原文', en: 'Hide transcript' },
  'listening.next': { zh: '下一题 →', en: 'Next →' },
  'listening.finish': { zh: '查看结果', en: 'See results' },
  'listening.correct': { zh: '✓ 正确！', en: '✓ Correct!' },
  'listening.wrong': { zh: '✗ 正确答案：', en: '✗ Correct answer: ' },
  'listening.done': { zh: '练习完成！得分：', en: 'Practice complete! Score: ' },
  'listening.restart': { zh: '再来一次', en: 'Try again' },
  'listening.question': { zh: '第', en: 'Question' },
  'listening.of': { zh: '/', en: 'of' },
  'listening.context': { zh: '场景', en: 'Setting' },
  'listening.selectExercise': { zh: '选择练习', en: 'Choose exercise' },

  'dele.title': { zh: '📝 DELE B1 备考', en: '📝 DELE B1 Prep' },
  'dele.subtitle': { zh: '阅读 · 听力 · 写作 · 口语 — 四项考试全攻略', en: 'Reading · Listening · Writing · Speaking — full exam guide' },
  'dele.about': { zh: '关于 DELE B1：', en: 'About DELE B1: ' },
  'dele.aboutText': { zh: 'DELE 是西班牙官方西班牙语水平考试。B1 对应 CEFR 中级，总分 100 分，四项各 25 分，每项需达到 30%（7.5 分）且总分 ≥ 60 分才算通过。', en: 'DELE is Spain\'s official Spanish exam. B1 is CEFR intermediate: 100 points total, 25 per skill. You need ≥30% per skill (7.5 pts) and ≥60 overall to pass.' },
  'dele.writing': { zh: '✍️ 写作邮件模板', en: '✍️ Email Writing Template' },
  'dele.writingSub': { zh: 'DELE B1 写作第一题常用格式，背下来考场直接用', en: 'Common format for DELE B1 Writing Task 1 — memorize for exam day' },
  'dele.grammarQuiz': { zh: '🧠 语法小测验', en: '🧠 Grammar Quiz' },
  'dele.grammarQuizSub': { zh: '检验 B1 核心语法掌握情况', en: 'Test your grasp of core B1 grammar' },

  'culture.title': { zh: '🎭 西班牙文化', en: '🎭 Spanish Culture' },
  'culture.subtitle': { zh: '了解文化，才能真正融入西班牙生活', en: 'Understanding culture helps you truly fit into Spanish life' },
  'culture.media': { zh: '🎬 影视推荐', en: '🎬 Film & TV Picks' },
  'culture.mediaSub': { zh: '通过影视作品感受西班牙文化，同时练听力', en: 'Experience culture through film and TV while practicing listening' },
  'culture.quiz': { zh: '🧠 文化小测验', en: '🧠 Culture Quiz' },
  'culture.quizSub': { zh: '测测你对西班牙文化了解多少', en: 'How much do you know about Spanish culture?' },

  'grammar.title': { zh: '📖 语法与词汇', en: '📖 Grammar & Vocabulary' },
  'grammar.subtitle': { zh: 'B1 核心语法 + 主题词汇闪卡', en: 'Core B1 grammar + themed vocabulary flashcards' },
  'grammar.flashcards': { zh: '🃏 词汇闪卡', en: '🃏 Vocabulary Flashcards' },
  'grammar.flashcardsSub': { zh: '点击卡片翻转，支持发音', en: 'Tap to flip — pronunciation included' },
  'grammar.selectTopic': { zh: '选择主题：', en: 'Choose topic: ' },
  'grammar.core': { zh: '📐 B1 核心语法', en: '📐 Core B1 Grammar' },
  'grammar.coreSub': { zh: 'DELE B1 必考语法点，附例句', en: 'Must-know grammar for DELE B1 with examples' },
  'grammar.flip': { zh: '点击翻转', en: 'Tap to flip' },
  'grammar.prev': { zh: '← 上一个', en: '← Previous' },
  'grammar.next': { zh: '下一个 →', en: 'Next →' },
  'grammar.speak': { zh: '🔊 发音', en: '🔊 Speak' },
  'grammar.topic.viaje': { zh: '旅行词汇', en: 'Travel vocab' },
  'grammar.topic.comida': { zh: '饮食词汇', en: 'Food vocab' },
  'grammar.topic.dele': { zh: 'DELE 高频词', en: 'DELE high-frequency' },

  'plan.title': { zh: '📅 学习计划', en: '📅 Study Plan' },
  'plan.subtitle': { zh: '4 个月 DELE B1 备考路线 + 旅行准备', en: '4-month DELE B1 roadmap + trip prep' },
  'plan.countdown': { zh: '距离 DELE B1 考试还有（天）', en: 'Days until DELE B1 exam' },
  'plan.setDate': { zh: '设置考试日期：', en: 'Set exam date: ' },
  'plan.roadmap': { zh: '🗓️ 4 个月学习路线', en: '🗓️ 4-Month Roadmap' },
  'plan.roadmapSub': { zh: '从现在到考试，分阶段突破', en: 'Phase by phase from now until exam day' },
  'plan.daily': { zh: '📋 每日学习建议', en: '📋 Daily Study Tips' },
  'plan.dailySub': { zh: '每天 1–1.5 小时，坚持就是胜利', en: '1–1.5 hours daily — consistency wins' },
  'plan.resources': { zh: '🔗 推荐资源', en: '🔗 Recommended Resources' },
  'plan.resourcesSub': { zh: '配合本站使用的优质外部资源', en: 'Great external resources to use alongside this site' },

  'quiz.done': { zh: '🎉 测验完成！得分：', en: '🎉 Quiz done! Score: ' },
  'quiz.restart': { zh: '再来一次', en: 'Try again' },
  'quiz.next': { zh: '下一题 →', en: 'Next →' },
  'quiz.correct': { zh: '✓ 正确！', en: '✓ Correct!' },
  'quiz.wrong': { zh: '✗ 正确答案：', en: '✗ Correct answer: ' },
  'quiz.q': { zh: '第', en: 'Q' },
};

function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (el.tagName === 'INPUT' && el.type === 'submit') el.value = val;
    else if (el.dataset.i18nAttr) el.setAttribute(el.dataset.i18nAttr, val);
    else if (el.tagName === 'OPTION') el.textContent = val;
    else if (!el.classList.contains('nav-toggle')) el.textContent = val;
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === getLang());
  });
}

function initLangToggle() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
  document.documentElement.lang = getLang() === 'en' ? 'en' : 'zh-CN';
  applyI18n();
}
