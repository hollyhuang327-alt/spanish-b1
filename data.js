const TRAVEL_PHRASES = [
  { scene: { zh: '机场', en: 'Airport' }, es: '¿Dónde está la recogida de equipaje?', zh: '行李提取处在哪里？', en: 'Where is baggage claim?' },
  { scene: { zh: '机场', en: 'Airport' }, es: 'He perdido mi maleta.', zh: '我的行李箱丢了。', en: 'I lost my suitcase.' },
  { scene: { zh: '机场', en: 'Airport' }, es: '¿A qué hora sale el vuelo?', zh: '航班几点起飞？', en: 'What time does the flight depart?' },
  { scene: { zh: '交通', en: 'Transport' }, es: '¿Dónde puedo comprar un billete?', zh: '在哪里可以买票？', en: 'Where can I buy a ticket?' },
  { scene: { zh: '交通', en: 'Transport' }, es: '¿Cuántas paradas hay hasta el centro?', zh: '到市中心有几站？', en: 'How many stops to the city center?' },
  { scene: { zh: '交通', en: 'Transport' }, es: 'Quisiera un billete de ida y vuelta.', zh: '我想要一张往返票。', en: 'I would like a round-trip ticket.' },
  { scene: { zh: '住宿', en: 'Hotel' }, es: 'Tengo una reserva a nombre de...', zh: '我用……的名字预订了房间。', en: 'I have a reservation under the name of...' },
  { scene: { zh: '住宿', en: 'Hotel' }, es: '¿A qué hora es el check-out?', zh: '退房时间是几点？', en: 'What time is check-out?' },
  { scene: { zh: '住宿', en: 'Hotel' }, es: '¿Hay wifi gratuito?', zh: '有免费 WiFi 吗？', en: 'Is there free WiFi?' },
  { scene: { zh: '餐厅', en: 'Restaurant' }, es: '¿Tiene una mesa para dos personas?', zh: '有两人桌吗？', en: 'Do you have a table for two?' },
  { scene: { zh: '餐厅', en: 'Restaurant' }, es: 'La cuenta, por favor.', zh: '请结账。', en: 'The bill, please.' },
  { scene: { zh: '餐厅', en: 'Restaurant' }, es: 'Soy alérgico/a a los frutos secos.', zh: '我对坚果过敏。', en: 'I am allergic to nuts.' },
  { scene: { zh: '餐厅', en: 'Restaurant' }, es: '¿Qué recomienda?', zh: '您推荐什么？', en: 'What do you recommend?' },
  { scene: { zh: '购物', en: 'Shopping' }, es: '¿Cuánto cuesta esto?', zh: '这个多少钱？', en: 'How much does this cost?' },
  { scene: { zh: '购物', en: 'Shopping' }, es: '¿Tiene esto en otra talla?', zh: '有其他尺码吗？', en: 'Do you have this in another size?' },
  { scene: { zh: '购物', en: 'Shopping' }, es: '¿Aceptan tarjeta de crédito?', zh: '可以刷卡吗？', en: 'Do you accept credit cards?' },
  { scene: { zh: '紧急', en: 'Emergency' }, es: '¡Ayuda! Necesito un médico.', zh: '救命！我需要医生。', en: 'Help! I need a doctor.' },
  { scene: { zh: '紧急', en: 'Emergency' }, es: 'He perdido mi pasaporte.', zh: '我的护照丢了。', en: 'I lost my passport.' },
  { scene: { zh: '紧急', en: 'Emergency' }, es: '¿Dónde está la comisaría más cercana?', zh: '最近的派出所在哪里？', en: 'Where is the nearest police station?' },
  { scene: { zh: '社交', en: 'Social' }, es: 'Mucho gusto. Soy de China.', zh: '很高兴认识你。我来自中国。', en: 'Nice to meet you. I am from China.' },
  { scene: { zh: '社交', en: 'Social' }, es: '¿Puede hablar más despacio, por favor?', zh: '请您说慢一点好吗？', en: 'Could you speak more slowly, please?' },
  { scene: { zh: '社交', en: 'Social' }, es: 'No entiendo. ¿Puede repetir?', zh: '我不明白。您能重复一遍吗？', en: "I don't understand. Could you repeat that?" },
];

const SCENE_KEYS = {
  '机场': 'Airport', '交通': 'Transport', '住宿': 'Hotel', '餐厅': 'Restaurant',
  '购物': 'Shopping', '紧急': 'Emergency', '社交': 'Social',
};

const VOCAB_CARDS = {
  viaje: [
    { es: 'el aeropuerto', zh: '机场', en: 'airport', hint: { zh: '旅行', en: 'Travel' } },
    { es: 'el billete', zh: '票', en: 'ticket', hint: { zh: '旅行', en: 'Travel' } },
    { es: 'la maleta', zh: '行李箱', en: 'suitcase', hint: { zh: '旅行', en: 'Travel' } },
    { es: 'el equipaje', zh: '行李', en: 'luggage', hint: { zh: '旅行', en: 'Travel' } },
    { es: 'el pasaporte', zh: '护照', en: 'passport', hint: { zh: '旅行', en: 'Travel' } },
    { es: 'la reserva', zh: '预订', en: 'reservation', hint: { zh: '旅行', en: 'Travel' } },
    { es: 'el mapa', zh: '地图', en: 'map', hint: { zh: '旅行', en: 'Travel' } },
    { es: 'la estación', zh: '车站', en: 'station', hint: { zh: '旅行', en: 'Travel' } },
  ],
  comida: [
    { es: 'el menú', zh: '菜单', en: 'menu', hint: { zh: '饮食', en: 'Food' } },
    { es: 'la cuenta', zh: '账单', en: 'bill', hint: { zh: '饮食', en: 'Food' } },
    { es: 'las tapas', zh: 'Tapas 小食', en: 'tapas', hint: { zh: '饮食', en: 'Food' } },
    { es: 'la paella', zh: '海鲜饭', en: 'paella', hint: { zh: '饮食', en: 'Food' } },
    { es: 'el jamón', zh: '火腿', en: 'ham', hint: { zh: '饮食', en: 'Food' } },
    { es: 'el vino', zh: '葡萄酒', en: 'wine', hint: { zh: '饮食', en: 'Food' } },
    { es: 'el agua', zh: '水', en: 'water', hint: { zh: '饮食', en: 'Food' } },
    { es: 'la propina', zh: '小费', en: 'tip', hint: { zh: '饮食', en: 'Food' } },
  ],
  dele: [
    { es: 'sin embargo', zh: '然而', en: 'however', hint: { zh: '连接词', en: 'Connector' } },
    { es: 'por lo tanto', zh: '因此', en: 'therefore', hint: { zh: '连接词', en: 'Connector' } },
    { es: 'aunque', zh: '虽然', en: 'although', hint: { zh: '连接词', en: 'Connector' } },
    { es: 'además', zh: '此外', en: 'moreover', hint: { zh: '连接词', en: 'Connector' } },
    { es: 'el medio ambiente', zh: '环境', en: 'environment', hint: { zh: 'B1 主题', en: 'B1 topic' } },
    { es: 'la salud', zh: '健康', en: 'health', hint: { zh: 'B1 主题', en: 'B1 topic' } },
    { es: 'el empleo', zh: '就业', en: 'employment', hint: { zh: 'B1 主题', en: 'B1 topic' } },
    { es: 'la educación', zh: '教育', en: 'education', hint: { zh: 'B1 主题', en: 'B1 topic' } },
  ],
};

const GRAMMAR = [
  {
    title: { zh: '虚拟式现在时 (Presente de Subjuntivo)', en: 'Present Subjunctive (Presente de Subjuntivo)' },
    desc: { zh: '表示愿望、建议、怀疑、情感等。常用于 que + 虚拟式。', en: 'Expresses wishes, suggestions, doubt, emotions. Often used with que + subjunctive.' },
    examples: [
      { es: 'Espero que tengas un buen viaje.', zh: '希望你旅途愉快。', en: 'I hope you have a good trip.' },
      { es: 'Quiero que hables más despacio.', zh: '我希望你说慢一点。', en: 'I want you to speak more slowly.' },
      { es: 'Es posible que llueva mañana.', zh: '明天可能会下雨。', en: 'It might rain tomorrow.' },
    ],
  },
  {
    title: { zh: '条件式 (Condicional)', en: 'Conditional (Condicional)' },
    desc: { zh: '表示礼貌请求、假设、建议。相当于"would"。', en: 'Used for polite requests, hypotheticals, and suggestions — like "would".' },
    examples: [
      { es: '¿Podría ayudarme, por favor?', zh: '您能帮帮我吗？', en: 'Could you help me, please?' },
      { es: 'Me gustaría una paella, por favor.', zh: '我想要一份海鲜饭。', en: 'I would like a paella, please.' },
      { es: 'Si tuviera tiempo, viajaría a España.', zh: '如果有时间，我会去西班牙。', en: 'If I had time, I would travel to Spain.' },
    ],
  },
  {
    title: { zh: '间接引语 (Estilo Indirecto)', en: 'Reported Speech (Estilo Indirecto)' },
    desc: { zh: '转述他人话语时，时态需要相应变化。', en: 'When reporting what someone said, verb tenses shift accordingly.' },
    examples: [
      { es: 'María dijo que llegaría tarde.', zh: 'María 说她会迟到。', en: 'María said she would arrive late.' },
      { es: 'Me preguntó si hablaba español.', zh: '他问我是否会西班牙语。', en: 'He asked me if I spoke Spanish.' },
      { es: 'Dijo que había estado en Madrid.', zh: '他说他曾去过马德里。', en: 'He said he had been to Madrid.' },
    ],
  },
  {
    title: { zh: '关系代词 (Pronombres Relativos)', en: 'Relative Pronouns (Pronombres Relativos)' },
    desc: { zh: 'que（通用）、quien/quienes（人）、donde（地点）、cuyo（所有格）。', en: 'que (general), quien/quienes (people), donde (places), cuyo (possession).' },
    examples: [
      { es: 'La ciudad donde nací es Shanghai.', zh: '我出生的城市是上海。', en: 'The city where I was born is Shanghai.' },
      { es: 'El hombre que habla es mi profesor.', zh: '正在说话的男人是我的老师。', en: 'The man who is speaking is my teacher.' },
      { es: 'La casa cuyo jardín es grande...', zh: '那个花园很大的房子……', en: 'The house whose garden is large...' },
    ],
  },
  {
    title: { zh: '被动语态与 se 无人称句', en: 'Passive Voice & Impersonal se' },
    desc: { zh: 'ser + participio 表被动；se + 动词第三人称表无人称。', en: 'ser + past participle for passive; se + 3rd person verb for impersonal constructions.' },
    examples: [
      { es: 'El libro fue escrito por Cervantes.', zh: '这本书是塞万提斯写的。', en: 'The book was written by Cervantes.' },
      { es: 'Se habla español aquí.', zh: '这里说西班牙语。', en: 'Spanish is spoken here.' },
      { es: 'Se venden entradas en la taquilla.', zh: '售票处在卖票。', en: 'Tickets are sold at the box office.' },
    ],
  },
  {
    title: { zh: '使役结构 (Hacer / Dejar + infinitivo)', en: 'Causative Structures (Hacer / Dejar + infinitivo)' },
    desc: { zh: '表示"让/使某人做某事"。', en: 'Means "to make/let someone do something".' },
    examples: [
      { es: 'Mi madre me hace estudiar mucho.', zh: '我妈妈让我努力学习。', en: 'My mother makes me study a lot.' },
      { es: 'Deja que te ayude.', zh: '让我来帮你。', en: 'Let me help you.' },
      { es: 'El profesor nos hizo repetir la frase.', zh: '老师让我们重复这个句子。', en: 'The teacher made us repeat the sentence.' },
    ],
  },
];

const CULTURE = [
  { title: { zh: '🍽️ 用餐时间', en: '🍽️ Mealtimes' }, content: { zh: '西班牙人用餐时间比中国晚很多。<strong>午餐</strong>通常在 14:00–16:00，<strong>晚餐</strong>在 21:00 之后。很多餐厅下午不营业。早餐（desayuno）通常很简单：咖啡 + 吐司或 churros。', en: 'Spaniards eat much later than in many countries. <strong>Lunch</strong> is usually 14:00–16:00; <strong>dinner</strong> after 21:00. Many restaurants close in the afternoon. Breakfast (desayuno) is often simple: coffee + toast or churros.' } },
  { title: { zh: '👋 打招呼礼仪', en: '👋 Greeting Etiquette' }, content: { zh: '西班牙人见面常行 <strong>dos besos</strong>（贴两侧脸颊），即使初次见面。男性之间通常握手。说再见时说 "¡Hasta luego!" 或 "¡Adiós!"。', en: 'Spaniards often greet with <strong>dos besos</strong> (cheek kisses), even on first meeting. Men usually shake hands. Say "¡Hasta luego!" or "¡Adiós!" when leaving.' } },
  { title: { zh: '💤 La Siesta', en: '💤 La Siesta' }, content: { zh: '传统上下午 14:00–17:00 是小憩时间，部分商店会关门。大城市已不太明显，但在小城镇和南部仍较常见。周日很多商店关门。', en: 'Traditionally 14:00–17:00 is rest time; some shops close. Less visible in big cities, but still common in small towns and the south. Many shops close on Sundays.' } },
  { title: { zh: '🎉 重要节日', en: '🎉 Major Festivals' }, content: { zh: '<strong>Semana Santa</strong>（圣周，复活节前）：塞维利亚等地有盛大游行。<strong>San Fermín</strong>（奔牛节，7月，潘普洛纳）。<strong>Las Fallas</strong>（法雅节，3月，瓦伦西亚）。<strong>La Tomatina</strong>（番茄节，8月，布尼奥尔）。', en: '<strong>Semana Santa</strong> (Holy Week, before Easter): grand processions in Seville and elsewhere. <strong>San Fermín</strong> (Running of the Bulls, July, Pamplona). <strong>Las Fallas</strong> (March, Valencia). <strong>La Tomatina</strong> (Tomato Festival, August, Buñol).' } },
  { title: { zh: '🥘 饮食文化', en: '🥘 Food Culture' }, content: { zh: '<strong>Tapas</strong> 是西班牙饮食灵魂，小份分享。各区域特色：安达卢西亚的 gazpacho（冷汤）、瓦伦西亚的 paella（海鲜饭）、加利西亚的 pulpo（章鱼）、巴斯克的 pintxos。', en: '<strong>Tapas</strong> are the soul of Spanish dining — small shared plates. Regional specialties: gazpacho (Andalusia), paella (Valencia), pulpo (Galicia), pintxos (Basque Country).' } },
  { title: { zh: '💰 小费与服务', en: '💰 Tipping & Service' }, content: { zh: '西班牙<strong>没有强制小费</strong>文化。账单中可能已含服务费。满意的话可以留 5%–10% 或凑整。说 "¡Gracias!" 和微笑很重要。', en: 'Spain has <strong>no mandatory tipping</strong> culture. Service may be included. If happy, leave 5%–10% or round up. Saying "¡Gracias!" with a smile matters.' } },
  { title: { zh: '🗣️ 语言差异', en: '🗣️ Language Varieties' }, content: { zh: '西班牙官方语言是 <strong>castellano</strong>（西班牙语）。加泰罗尼亚地区也说 <strong>catalán</strong>；巴斯克地区有 <strong>euskera</strong>；加利西亚有 <strong>gallego</strong>。安达卢西亚口音较重，习惯省略一些音节。', en: 'Spain\'s official language is <strong>castellano</strong> (Spanish). <strong>Catalán</strong> is spoken in Catalonia; <strong>euskera</strong> in the Basque Country; <strong>gallego</strong> in Galicia. Andalusian accent is strong, with dropped syllables.' } },
  { title: { zh: '⚽ 足球文化', en: '⚽ Football Culture' }, content: { zh: '足球是西班牙国民运动。<strong>Real Madrid</strong> 和 <strong>FC Barcelona</strong> 是最著名的两支球队。"¡Vamos!" 是常用的加油口号。', en: 'Football is Spain\'s national sport. <strong>Real Madrid</strong> and <strong>FC Barcelona</strong> are the most famous clubs. "¡Vamos!" is a common cheer.' } },
];

const CITIES = [
  { name: '马德里 Madrid', tip: { zh: '首都，普拉多博物馆、皇宫、太阳门广场。标准西班牙语发音。地铁发达。', en: 'Capital city — Prado Museum, Royal Palace, Puerta del Sol. Standard Spanish accent. Great metro.' } },
  { name: '巴塞罗那 Barcelona', tip: { zh: '高迪建筑（圣家堂、桂尔公园），海滩，加泰罗尼亚文化。注意防盗。', en: 'Gaudí architecture (Sagrada Família, Park Güell), beaches, Catalan culture. Watch your belongings.' } },
  { name: '塞维利亚 Sevilla', tip: { zh: '弗拉明戈发源地，阿尔卡萨尔王宫，圣周游行壮观。夏天非常热。', en: 'Birthplace of flamenco, Alcázar palace, spectacular Holy Week processions. Very hot in summer.' } },
  { name: '格拉纳达 Granada', tip: { zh: '阿尔罕布拉宫必去，阿拉伯风情浓厚，免费 tapas 文化。', en: 'Must-see Alhambra, strong Moorish heritage, free tapas culture.' } },
  { name: '瓦伦西亚 Valencia', tip: { zh: '正宗 paella 发源地，法雅节，艺术科学城，海滩。', en: 'Birthplace of paella, Las Fallas festival, City of Arts and Sciences, beaches.' } },
  { name: '圣塞巴斯蒂安 San Sebastián', tip: { zh: '美食之都，米其林餐厅众多，pintxos 文化，贝壳海滩。', en: 'Food capital with many Michelin restaurants, pintxos culture, La Concha beach.' } },
];

const DELE_SECTIONS = [
  { icon: '📖', title: { zh: '阅读 Comprensión de lectura', en: 'Reading — Comprensión de lectura' }, time: { zh: '60 分钟', en: '60 min' }, tasks: { zh: '4 个任务', en: '4 tasks' }, tips: [
    { zh: '先快速浏览全文，了解主题和大意', en: 'Skim the full text first for topic and main idea' },
    { zh: '注意题目中的关键词，回原文定位', en: 'Underline keywords in questions and locate them in the text' },
    { zh: '注意同义替换，答案不一定是原词', en: 'Watch for paraphrasing — answers may not use exact words' },
    { zh: '留 5 分钟检查，不要在一题上卡太久', en: 'Save 5 min to review; don\'t get stuck on one question' },
    { zh: '练习时计时，培养时间感', en: 'Practice with a timer to build pacing' },
  ]},
  { icon: '🎧', title: { zh: '听力 Comprensión auditiva', en: 'Listening — Comprensión auditiva' }, time: { zh: '40 分钟', en: '40 min' }, tasks: { zh: '4 个任务', en: '4 tasks' }, tips: [
    { zh: '录音只播放一遍，集中注意力', en: 'Audio plays once — stay focused' },
    { zh: '读题时划出关键词，预测内容', en: 'Underline keywords while reading questions; predict content' },
    { zh: '注意说话者的语气和态度', en: 'Pay attention to tone and attitude' },
    { zh: '没听清不要慌，继续听后面的', en: 'If you miss something, stay calm and keep listening' },
    { zh: '多接触真实语速：播客、新闻、电视剧', en: 'Expose yourself to real speed: podcasts, news, TV series' },
  ]},
  { icon: '✍️', title: { zh: '写作 Expresión e interacción escrita', en: 'Writing — Expresión e interacción escrita' }, time: { zh: '60 分钟', en: '60 min' }, tasks: { zh: '2 个任务', en: '2 tasks' }, tips: [
    { zh: '第一题通常是邮件/论坛帖，注意格式（称呼、正文、落款）', en: 'Task 1 is usually an email/forum post — mind the format' },
    { zh: '第二题是议论文（150–180 词），需要明确立场', en: 'Task 2 is an essay (150–180 words) with a clear position' },
    { zh: '使用连接词：sin embargo, además, por lo tanto', en: 'Use connectors: sin embargo, además, por lo tanto' },
    { zh: '留时间检查拼写和动词变位', en: 'Save time to check spelling and verb conjugations' },
    { zh: '练习常用邮件模板和议论文结构', en: 'Practice email templates and essay structures' },
  ]},
  { icon: '🗣️', title: { zh: '口语 Expresión e interacción oral', en: 'Speaking — Expresión e interacción oral' }, time: { zh: '20 分钟（含 15 分钟准备）', en: '20 min (incl. 15 min prep)' }, tasks: { zh: '3 个任务', en: '3 tasks' }, tips: [
    { zh: 'Task 1：自我介绍 + 考官提问（个人经历、喜好）', en: 'Task 1: self-intro + examiner questions (experience, preferences)' },
    { zh: 'Task 2：看图片/monólogo（描述图片并表达观点）', en: 'Task 2: picture description/monologue with opinions' },
    { zh: 'Task 3：与另一位考生对话（模拟情景讨论）', en: 'Task 3: dialogue with another candidate (role-play discussion)' },
    { zh: '准备时间写好关键词，不要写完整句子', en: 'During prep, write keywords only — not full sentences' },
    { zh: '多说连接词，展示 B1 语法：虚拟式、条件式', en: 'Use connectors and show B1 grammar: subjunctive, conditional' },
  ]},
];

const QUIZZES = {
  culture: [
    { q: { zh: '西班牙人通常几点吃晚餐？', en: 'When do Spaniards usually eat dinner?' }, options: [{ zh: '18:00–19:00', en: '18:00–19:00' }, { zh: '19:00–20:00', en: '19:00–20:00' }, { zh: '21:00 以后', en: 'After 21:00' }, { zh: '12:00–13:00', en: '12:00–13:00' }], answer: 2, explain: { zh: '西班牙晚餐通常在 21:00 之后，午餐则在 14:00–16:00。', en: 'Dinner is usually after 21:00; lunch is 14:00–16:00.' } },
    { q: { zh: '西班牙人见面时常见的问候方式是？', en: 'Common Spanish greeting when meeting?' }, options: [{ zh: '鞠躬', en: 'Bow' }, { zh: '握手', en: 'Handshake' }, { zh: '贴两侧脸颊', en: 'Cheek kisses' }, { zh: '拥抱', en: 'Hug' }], answer: 2, explain: { zh: '西班牙人行 dos besos，贴两侧脸颊，即使初次见面。', en: 'Spaniards do dos besos — cheek kisses, even on first meeting.' } },
    { q: { zh: 'Paella 的发源地是？', en: 'Where did paella originate?' }, options: [{ zh: '马德里', en: 'Madrid' }, { zh: '塞维利亚', en: 'Seville' }, { zh: '瓦伦西亚', en: 'Valencia' }, { zh: '巴塞罗那', en: 'Barcelona' }], answer: 2, explain: { zh: 'Paella 起源于瓦伦西亚地区，是西班牙最具代表性的菜肴之一。', en: 'Paella originated in Valencia — one of Spain\'s most iconic dishes.' } },
    { q: { zh: '在西班牙，小费？', en: 'Tipping in Spain?' }, options: [{ zh: '必须给 20%', en: 'Must give 20%' }, { zh: '没有强制小费文化', en: 'No mandatory tipping culture' }, { zh: '只给现金', en: 'Cash only' }, { zh: '必须给 15%', en: 'Must give 15%' }], answer: 1, explain: { zh: '西班牙没有强制小费文化，满意的话可以留 5%–10% 或凑整。', en: 'No mandatory tipping; 5%–10% or round up if satisfied.' } },
    { q: { zh: 'Las Fallas 法雅节在哪个城市？', en: 'Las Fallas festival is in which city?' }, options: [{ zh: '塞维利亚', en: 'Seville' }, { zh: '潘普洛纳', en: 'Pamplona' }, { zh: '瓦伦西亚', en: 'Valencia' }, { zh: '格拉纳达', en: 'Granada' }], answer: 2, explain: { zh: '法雅节每年 3 月在瓦伦西亚举行，以焚烧巨型人偶著称。', en: 'Las Fallas is held every March in Valencia, famous for burning giant figures.' } },
  ],
  grammar: [
    { q: { zh: 'Espero que tú ___ (venir) mañana.', en: 'Espero que tú ___ (venir) mañana.' }, options: [{ zh: 'vienes', en: 'vienes' }, { zh: 'vengas', en: 'vengas' }, { zh: 'vendrás', en: 'vendrás' }, { zh: 'viniste', en: 'viniste' }], answer: 1, explain: { zh: 'espero que 后接虚拟式现在时，venir → vengas。', en: 'After espero que, use present subjunctive: venir → vengas.' } },
    { q: { zh: '¿Podría darme la cuenta? 中的 Podría 是什么语气？', en: 'What mood is Podría in ¿Podría darme la cuenta?' }, options: [{ zh: '命令式', en: 'Imperative' }, { zh: '条件式', en: 'Conditional' }, { zh: '虚拟式', en: 'Subjunctive' }, { zh: '直陈式过去时', en: 'Past indicative' }], answer: 1, explain: { zh: '条件式用于礼貌请求，poder 的条件式是 podría。', en: 'Conditional for polite requests; poder → podría.' } },
    { q: { zh: 'La ciudad ___ vivo es muy bonita. (关系代词)', en: 'La ciudad ___ vivo es muy bonita. (relative pronoun)' }, options: [{ zh: 'que', en: 'que' }, { zh: 'quien', en: 'quien' }, { zh: 'donde', en: 'donde' }, { zh: 'cuyo', en: 'cuyo' }], answer: 2, explain: { zh: 'donde 引导地点关系从句，= en la que。', en: 'donde introduces a place clause (= en la que).' } },
    { q: { zh: 'Se ___ español en muchos países. (无人称句)', en: 'Se ___ español en muchos países. (impersonal)' }, options: [{ zh: 'habla', en: 'habla' }, { zh: 'hablan', en: 'hablan' }, { zh: 'hablas', en: 'hablas' }, { zh: 'hablo', en: 'hablo' }], answer: 0, explain: { zh: 'se + 动词第三人称单数构成无人称句：Se habla español。', en: 'se + 3rd person singular: Se habla español.' } },
    { q: { zh: 'María dijo que ___ (llegar) tarde.', en: 'María dijo que ___ (llegar) tarde.' }, options: [{ zh: 'llega', en: 'llega' }, { zh: 'llegó', en: 'llegó' }, { zh: 'llegaría', en: 'llegaría' }, { zh: 'llegue', en: 'llegue' }], answer: 2, explain: { zh: '间接引语中，原话将来时变为条件式：llegará → llegaría。', en: 'In reported speech, future → conditional: llegará → llegaría.' } },
  ],
};

const STUDY_PLAN = [
  { period: { zh: '第 1 个月（现在 → 出发前）', en: 'Month 1 (now → before trip)' }, title: { zh: '旅行准备 + 语法复习', en: 'Trip prep + grammar review' }, tasks: [
    { zh: '掌握 50 句旅行实用表达', en: 'Master 50 travel phrases' },
    { zh: '复习 B1 核心语法（虚拟式、条件式）', en: 'Review core B1 grammar (subjunctive, conditional)' },
    { zh: '每天 20 个旅行主题词汇', en: '20 travel vocab words daily' },
    { zh: '看 1 集西班牙电视剧（带字幕）', en: 'Watch 1 episode of a Spanish TV series (with subtitles)' },
  ]},
  { period: { zh: '旅行 3 周（在西班牙）', en: '3-week trip (in Spain)' }, title: { zh: '实战沉浸', en: 'Real-world immersion' }, tasks: [
    { zh: '每天用西班牙语点餐、购物、问路', en: 'Order food, shop, ask directions in Spanish daily' },
    { zh: '记录每天学到的新词（至少 5 个）', en: 'Log at least 5 new words per day' },
    { zh: '和当地人聊天，不怕犯错', en: 'Chat with locals — don\'t fear mistakes' },
    { zh: '参观博物馆、参加当地活动', en: 'Visit museums and join local activities' },
  ]},
  { period: { zh: '第 2 个月（旅行后）', en: 'Month 2 (after trip)' }, title: { zh: '阅读 + 听力专项', en: 'Reading + listening focus' }, tasks: [
    { zh: '每周 2 套 DELE 阅读真题', en: '2 DELE reading practice tests per week' },
    { zh: '每天听 20 分钟西班牙语播客/新闻', en: '20 min of Spanish podcasts/news daily' },
    { zh: '整理旅行中记录的词汇', en: 'Organize vocab collected during the trip' },
    { zh: '做听力填空练习', en: 'Do listening gap-fill exercises' },
  ]},
  { period: { zh: '第 3 个月', en: 'Month 3' }, title: { zh: '写作 + 口语专项', en: 'Writing + speaking focus' }, tasks: [
    { zh: '每周写 2 篇 DELE 格式作文', en: 'Write 2 DELE-format essays per week' },
    { zh: '练习口语 Task 2 图片描述', en: 'Practice Speaking Task 2 picture description' },
    { zh: '找语伴或语言交换练习对话', en: 'Find a language partner for conversation' },
    { zh: '背诵议论文常用连接词和模板', en: 'Memorize essay connectors and templates' },
  ]},
  { period: { zh: '第 4 个月（考前冲刺）', en: 'Month 4 (final sprint)' }, title: { zh: '模拟考 + 查漏补缺', en: 'Mock exams + review weak spots' }, tasks: [
    { zh: '每两周 1 次全真模拟考试', en: '1 full mock exam every two weeks' },
    { zh: '重点复习错题和薄弱语法', en: 'Review wrong answers and weak grammar' },
    { zh: '口语每天练习 15 分钟', en: '15 min of speaking practice daily' },
    { zh: '调整作息，保持考试状态', en: 'Adjust routine; stay in exam-ready shape' },
  ]},
];

const TRAVEL_CHECKLIST = [
  { zh: '掌握 20 句机场/交通用语', en: 'Master 20 airport/transport phrases' },
  { zh: '掌握 15 句餐厅点餐用语', en: 'Master 15 restaurant phrases' },
  { zh: '了解西班牙用餐时间（午餐晚、晚餐更晚）', en: 'Know Spanish mealtimes (late lunch, later dinner)' },
  { zh: '知道如何叫出租车/买地铁票', en: 'Know how to get a taxi / buy metro tickets' },
  { zh: '记住紧急电话：112（欧盟通用）', en: 'Remember emergency number: 112 (EU-wide)' },
  { zh: '准备常用语卡片或离线翻译 App', en: 'Prepare phrase cards or offline translation app' },
  { zh: '了解目的城市的文化特色', en: 'Learn about your destination cities' },
  { zh: '练习用西班牙语自我介绍', en: 'Practice self-introduction in Spanish' },
  { zh: '知道如何说"请说慢一点"', en: 'Know how to say "speak more slowly"' },
  { zh: '了解 dos besos 打招呼方式', en: 'Know the dos besos greeting' },
];

const DELE_WRITING_TEMPLATE = `Estimado/a [nombre]:

Me pongo en contacto con usted para [motivo].

[Desarrollo: 2-3 párrafos con detalles y argumentos]

Sin más, le agradezco su atención y quedo a su disposición.

Atentamente,
[Tu nombre]`;

const LISTENING_EXERCISES = [
  {
    id: 'restaurant',
    title: { zh: '餐厅预订', en: 'Restaurant Reservation' },
    context: { zh: '一段电话对话：顾客预订餐厅', en: 'A phone call: customer books a restaurant' },
    audioText: 'Buenas tardes, restaurante La Rosa. ¿En qué puedo ayudarle? Hola, quisiera reservar una mesa para dos personas para el sábado por la noche. ¿A qué hora? A las nueve, por favor. Perfecto. ¿A nombre de quién? A nombre de Laura García. Muy bien, mesa para dos, sábado a las nueve de la noche, a nombre de Laura García. ¿Alguna alergia alimentaria? Sí, mi acompañante es alérgico a los mariscos. Anotado. Le esperamos el sábado. Muchas gracias. Hasta luego.',
    maxPlays: 3,
    questions: [
      {
        q: { zh: '顾客想预订几人桌？', en: 'For how many people?' },
        options: [{ zh: '1 人', en: '1 person' }, { zh: '2 人', en: '2 people' }, { zh: '4 人', en: '4 people' }, { zh: '6 人', en: '6 people' }],
        answer: 1,
        explain: { zh: '顾客说 "una mesa para dos personas"。', en: 'The customer says "una mesa para dos personas".' },
      },
      {
        q: { zh: '预订时间是几点？', en: 'What time is the reservation?' },
        options: [{ zh: '20:00', en: '20:00' }, { zh: '21:00', en: '21:00' }, { zh: '22:00', en: '22:00' }, { zh: '19:00', en: '19:00' }],
        answer: 1,
        explain: { zh: '顾客说 "A las nueve" — 晚上 9 点。', en: 'Customer says "A las nueve" — 9 PM.' },
      },
      {
        q: { zh: '有什么过敏信息？', en: 'What allergy was mentioned?' },
        options: [{ zh: '坚果', en: 'Nuts' }, { zh: '海鲜', en: 'Seafood' }, { zh: '鸡蛋', en: 'Eggs' }, { zh: '没有', en: 'None' }],
        answer: 1,
        explain: { zh: '顾客说同伴 "es alérgico a los mariscos"（对海鲜过敏）。', en: 'Companion is "alérgico a los mariscos" (allergic to seafood).' },
      },
    ],
  },
  {
    id: 'airport',
    title: { zh: '机场问路', en: 'At the Airport' },
    context: { zh: '旅客在机场询问登机口', en: 'A traveler asks for the boarding gate' },
    audioText: 'Perdón, ¿dónde está la puerta de embarque B32? Está en la planta segunda. Tome el ascensor a su derecha y siga las señales. ¿Cuánto tiempo se tarda en llegar? Unos cinco minutos. Mi vuelo sale a las tres y cuarto. ¿Tiene tiempo suficiente? Sí, pero le recomiendo ir pronto. La seguridad puede tardar. Muchas gracias por la ayuda. De nada, ¡buen viaje!',
    maxPlays: 3,
    questions: [
      {
        q: { zh: '登机口在几楼？', en: 'Which floor is the gate on?' },
        options: [{ zh: '一楼', en: '1st floor' }, { zh: '二楼', en: '2nd floor' }, { zh: '三楼', en: '3rd floor' }, { zh: '地下', en: 'Basement' }],
        answer: 1,
        explain: { zh: '"Está en la planta segunda" = 二楼。', en: '"Está en la planta segunda" = 2nd floor.' },
      },
      {
        q: { zh: '大约需要几分钟到达？', en: 'How many minutes to get there?' },
        options: [{ zh: '3 分钟', en: '3 min' }, { zh: '5 分钟', en: '5 min' }, { zh: '10 分钟', en: '10 min' }, { zh: '15 分钟', en: '15 min' }],
        answer: 1,
        explain: { zh: '"Unos cinco minutos" = 大约 5 分钟。', en: '"Unos cinco minutos" = about 5 minutes.' },
      },
      {
        q: { zh: '航班几点起飞？', en: 'What time does the flight depart?' },
        options: [{ zh: '3:00', en: '3:00' }, { zh: '3:15', en: '3:15' }, { zh: '3:30', en: '3:30' }, { zh: '4:15', en: '4:15' }],
        answer: 1,
        explain: { zh: '"Mi vuelo sale a las tres y cuarto" = 3:15。', en: '"sale a las tres y cuarto" = departs at 3:15.' },
      },
    ],
  },
  {
    id: 'hotel',
    title: { zh: '酒店入住', en: 'Hotel Check-in' },
    context: { zh: '客人在酒店前台办理入住', en: 'Guest checks in at hotel reception' },
    audioText: 'Buenas tardes, bienvenido al Hotel Sol. ¿Tiene reserva? Sí, tengo una reserva a nombre de Chen Wei, para tres noches. Un momento... Sí, habitación doble con desayuno incluido. ¿Necesita el wifi? Sí, por favor. La contraseña está en la tarjeta de la habitación. El desayuno se sirve de siete a diez en el primer piso. ¿A qué hora es el check-out? Hasta las doce del mediodía. Perfecto, muchas gracias.',
    maxPlays: 3,
    questions: [
      {
        q: { zh: '客人预订了几晚？', en: 'How many nights?' },
        options: [{ zh: '1 晚', en: '1 night' }, { zh: '2 晚', en: '2 nights' }, { zh: '3 晚', en: '3 nights' }, { zh: '5 晚', en: '5 nights' }],
        answer: 2,
        explain: { zh: '"para tres noches" = 三晚。', en: '"para tres noches" = for three nights.' },
      },
      {
        q: { zh: '早餐几点供应？', en: 'When is breakfast served?' },
        options: [{ zh: '6:00–9:00', en: '6:00–9:00' }, { zh: '7:00–10:00', en: '7:00–10:00' }, { zh: '8:00–11:00', en: '8:00–11:00' }, { zh: '不含早餐', en: 'No breakfast' }],
        answer: 1,
        explain: { zh: '"de siete a diez" = 7 点到 10 点。', en: '"de siete a diez" = from 7 to 10.' },
      },
      {
        q: { zh: '退房时间是？', en: 'Check-out time?' },
        options: [{ zh: '10:00', en: '10:00' }, { zh: '11:00', en: '11:00' }, { zh: '12:00', en: '12:00' }, { zh: '14:00', en: '14:00' }],
        answer: 2,
        explain: { zh: '"Hasta las doce del mediodía" = 中午 12 点。', en: '"Hasta las doce del mediodía" = until noon (12:00).' },
      },
    ],
  },
  {
    id: 'directions',
    title: { zh: '街头问路', en: 'Asking Directions' },
    context: { zh: '游客在街上问路去博物馆', en: 'Tourist asks for directions to a museum' },
    audioText: 'Disculpe, ¿sabe dónde está el Museo del Prado? Claro, está muy cerca. Siga recto por esta calle unos diez minutos. Luego gire a la izquierda en la plaza. Verá el museo a su derecha. ¿Está abierto hoy? Sí, abre de diez a ocho, pero los lunes cierra. Hoy es martes, así que no hay problema. Muchas gracias. De nada.',
    maxPlays: 3,
    questions: [
      {
        q: { zh: '直走大约多久？', en: 'How long straight ahead?' },
        options: [{ zh: '5 分钟', en: '5 min' }, { zh: '10 分钟', en: '10 min' }, { zh: '15 分钟', en: '15 min' }, { zh: '20 分钟', en: '20 min' }],
        answer: 1,
        explain: { zh: '"unos diez minutos" 直走。', en: '"unos diez minutos" straight ahead.' },
      },
      {
        q: { zh: '在广场往哪边转？', en: 'Which way to turn at the plaza?' },
        options: [{ zh: '右转', en: 'Right' }, { zh: '左转', en: 'Left' }, { zh: '直走', en: 'Straight' }, { zh: '掉头', en: 'Turn around' }],
        answer: 1,
        explain: { zh: '"gire a la izquierda en la plaza" = 在广场左转。', en: '"gire a la izquierda" = turn left at the plaza.' },
      },
      {
        q: { zh: '博物馆周几闭馆？', en: 'Which day is the museum closed?' },
        options: [{ zh: '周日', en: 'Sunday' }, { zh: '周一', en: 'Monday' }, { zh: '周三', en: 'Wednesday' }, { zh: '周五', en: 'Friday' }],
        answer: 1,
        explain: { zh: '"los lunes cierra" = 周一闭馆。', en: '"los lunes cierra" = closed on Mondays.' },
      },
    ],
  },
];

const MEDIA_PICKS = [
  { icon: '📺', title: 'La Casa de Papel', desc: { zh: '纸钞屋 — 全球爆红的西班牙剧集，语速适中，剧情紧张刺激。', en: 'Money Heist — globally popular Spanish series, moderate pace, thrilling plot.' }, tag: { zh: '悬疑 · Netflix', en: 'Thriller · Netflix' } },
  { icon: '🎬', title: 'El Laberinto del Fauno', desc: { zh: '潘神的迷宫 — 墨西哥导演作品，但西班牙语发音标准，文学性强。', en: 'Pan\'s Labyrinth — standard Spanish, literary and atmospheric.' }, tag: { zh: '奇幻 · 电影', en: 'Fantasy · Film' } },
  { icon: '📺', title: 'Velvet', desc: { zh: '天鹅绒 — 50 年代马德里时尚界背景，浪漫剧情，语速较慢，适合 B1。', en: 'Velvet — 1950s Madrid fashion world, romantic, slower pace, great for B1.' }, tag: { zh: '爱情 · 剧集', en: 'Romance · Series' } },
  { icon: '🎵', title: 'Flamenco', desc: { zh: '推荐 Camarón de la Isla、Paco de Lucía — 感受安达卢西亚灵魂音乐。', en: 'Try Camarón de la Isla, Paco de Lucía — feel Andalusian soul music.' }, tag: { zh: '音乐 · 文化', en: 'Music · Culture' } },
];

const PLAN_DAILY = [
  { icon: '🌅', title: { zh: '早上 20 分钟', en: 'Morning — 20 min' }, desc: { zh: '词汇闪卡 20 个 + 复习昨天的词。用本站的闪卡功能。', en: '20 flashcards + review yesterday\'s words using this site.' } },
  { icon: '☀️', title: { zh: '中午 20 分钟', en: 'Midday — 20 min' }, desc: { zh: '听一段西班牙语播客或新闻。推荐 Radio Nacional de España。', en: 'Listen to a Spanish podcast or news. Try Radio Nacional de España.' } },
  { icon: '🌙', title: { zh: '晚上 30 分钟', en: 'Evening — 30 min' }, desc: { zh: '做 DELE 真题或写一段西班牙语。周末加长到 1 小时。', en: 'DELE practice or write in Spanish. Extend to 1 hour on weekends.' } },
];

const PLAN_RESOURCES = [
  { title: { zh: '官方与考试', en: 'Official & Exam' }, desc: { zh: 'DELE 官网：', en: 'DELE official site: ' }, link: 'https://examenes.cervantes.es', linkText: 'examenes.cervantes.es' },
  { title: { zh: '听力练习', en: 'Listening Practice' }, desc: { zh: 'RNE Podcasts、Notes in Spanish（B1 级别）、Dreaming Spanish YouTube 频道', en: 'RNE Podcasts, Notes in Spanish (B1), Dreaming Spanish on YouTube' } },
  { title: { zh: '语法参考', en: 'Grammar Reference' }, desc: { zh: '《现代西班牙语》第三册、Practica Español 网站、Lingolia 西班牙语语法', en: 'Modern Spanish textbooks, Practica Español, Lingolia Spanish grammar' } },
  { title: { zh: '语伴交换', en: 'Language Exchange' }, desc: { zh: 'HelloTalk、Tandem App — 找西班牙母语者练习口语', en: 'HelloTalk, Tandem — find native speakers for conversation practice' } },
];
