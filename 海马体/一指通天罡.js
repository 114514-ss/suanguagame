/**
 * 玄枢问卜 · 一指通天罡占卜体系
 * 版本：V1.3.0
 * 说明：以随机三数代月、日、时，落于中指四节，取天罡四课。
 * 纯前端演示模块，仅使用运行内存，不进行任何持久化。
 */
(function (global) {
  'use strict';
  var core = global.XuanShu;
  if (!core) {
    console.error('[一指通天罡] 未找到 XuanShu 核心，请检查脚本加载顺序。');
    return;
  }
  var ORDER = ['文王不动', '武王奔走', '乌鸦抱财', '喜鹊腾空'];
  var COURSES = {
    '文王不动': {
      glyph: '文',
      luck: '半吉',
      tone: 'good',
      element: '土金',
      palm: '中指根节',
      theme: '安守迟成',
      poem: '文王不动身安宁，在外行人来回程。失物走失没去远，交易求财宜晚成。婚姻喜事刚发动，劝君勿急慢待功。妇人宴会喜庆聚，须防反目遭毒殃。',
      summary: '文王安身不动，是四课中最安稳的一象。事情并非全无阻碍，但大势偏静，宜守住现有局面，慢慢经营。半吉之象，重在稳，不在快。',
      career: '工作与计划宜稳中推进，此时不宜仓促跳槽或大幅转向。把手头的事做扎实，等待更合适的时机，晚成反而更稳。',
      wealth: '求财宜缓，正财可守，偏财不宜强求。交易、回款或收益可能来得稍晚，先守住现金流，不必急于一时。',
      love: '感情有安稳的基础，谈婚论嫁可缓步推进。别因心急而逼迫对方表态，聚会喜庆之中也要留意言语分寸，避免乐中生隙。',
      advice: '安身不是退让，是等根扎稳。慢一些，反而少走弯路。'
    },
    '武王奔走': {
      glyph: '武',
      luck: '半凶',
      tone: 'caution',
      element: '木',
      palm: '中指二节',
      theme: '奔波防讹',
      poem: '武王奔走阳关道，交易求财宜难成。失物走失急急寻，道路半途何须了。婚姻喜事难成功，欺骗讹诈被人坑。武王走关是传送，口舌官司多疾病。',
      summary: '武王奔走阳关，是劳碌求进、阻力相伴之象。事情多要亲自奔走，途中反复，交易和承诺不宜轻信；半凶并非绝路，重在防讹与及时止损。',
      career: '适合外出、奔走、执行类事务，但过程多阻，合作与文书需反复核对。遇到口头承诺或看似快捷的捷径，先求证再行动，防止被误。',
      wealth: '求财较难，交易容易生变。钱财上的承诺要落到纸面，避免被人情或夸大说法带走；支出宜收紧，防诈防漏。',
      love: '感情易因奔波、误会或第三方言语起波折。急着推进反而容易生变，宁可慢一点把话说清，也别相信空头承诺。',
      advice: '路远不怕，怕的是边走边信错人。稳住脚下，先辨真伪。'
    },
    '乌鸦抱财': {
      glyph: '乌',
      luck: '吉',
      tone: 'excellent',
      element: '水',
      palm: '中指三节',
      theme: '得财纳喜',
      poem: '乌鸦抱财速喜临，失物走失南方寻。在外行人速回乡，交易求财大吉祥。婚姻和合诸事吉，快马加鞭还嫌迟。文书晋级喜庆事，生意富豪冠一乡。',
      summary: '乌鸦抱财归来，是得财、纳喜、行人回返之象。此课在四课中主吉，所求多有回报，迟来的好消息也容易落定；但仍宜顺势而为，不可得意忘形。',
      career: '事业与文书方面有喜，适合推进交易、争取资源、等待回音或迎接晋级消息。主动去接应机会，多半能得到善意回应。',
      wealth: '财运较佳，正财偏财都有动象，适合收账、谈合作、落实收益。见好就收、落袋为安，比继续加码更稳妥。',
      love: '感情和合，失和者有机会重修旧好，单身者易有喜讯或新的缘分。关系正热时更要珍惜回应，别让迟来的好消息变成错过。',
      advice: '财来要接，喜来要惜。乘势收成，也要留一分余地。'
    },
    '喜鹊腾空': {
      glyph: '鹊',
      luck: '凶',
      tone: 'bad',
      element: '火',
      palm: '中指四节',
      theme: '虚惊防诈',
      poem: '喜鹊腾空事茫茫，内惊外恐事非常。在外行人中途转，勾陈逗留怪异方。破财欺诈玄武应，婚姻红艳半事成。喜鹊腾飞谈天空，狂言夸张大话坑。',
      summary: '喜鹊腾空飞去，主一场空热闹：消息惊人，内里未必属实。此课多虚惊、浮夸与中途变卦，最忌轻信大话，凡事以核实为先，守住钱袋与口舌。',
      career: '计划容易看起来热闹，实际落地却多波折。听到的承诺、夸大的前景或突然的变故，都要二次确认；重要事项不宜在此刻仓促拍板。',
      wealth: '防破财与欺诈，不宜被高回报或热闹场面带节奏。投资、借贷、合伙之事要多方核实，最好暂缓大额支出。',
      love: '感情里甜言蜜语多而实意少，红艳之象未必能成真。别被场面和承诺冲昏头，多观察对方的行动，而不是只听话。',
      advice: '飞得越高，越要看清落点。别为一时的热闹买单。'
    }
  };
  function divine(question, utils, mode) {
    if (!utils || typeof utils.randomInt !== 'function' || typeof utils.lunarTime !== 'function') {
      throw new Error('一指通天罡起卦失败：缺少通用随机数或农历时间工具。');
    }
    var asked = String(question == null ? '' : question).trim();
    if (!asked) {
      throw new Error('一指通天罡起卦失败：所问之事不能为空。');
    }
    var timeInfo = utils.lunarTime(new Date());
    var traditional = mode === 'traditional';
    var month;
    var day;
    var hour;
    var index;
    if (traditional) {
      month = timeInfo.lunar.month;
      day = timeInfo.lunar.day;
      hour = timeInfo.shichen.index + 1;
      index = (month - 1 + day - 1 + timeInfo.shichen.index) % ORDER.length;
    } else {
      // 以随机三数代月、日、时，按中指四节顺数落宫。
      month = utils.randomInt(1, 12);
      day = utils.randomInt(1, 30);
      hour = utils.randomInt(1, 12);
      index = (month - 1 + day - 1 + hour - 1) % ORDER.length;
    }
    var name = ORDER[index];
    var course = COURSES[name];
    var modeLabel = traditional ? '按时辰干支' : '随机起课';
    return {
      systemId: 'yizhi-tiangang',
      systemName: '一指通天罡',
      kicker: '一指通天罡 · ' + modeLabel,
      modeLabel: modeLabel,
      name: name,
      glyph: course.glyph,
      luck: course.luck,
      tone: course.tone,
      sequence: index + 1,
      meta: [
        '五行 · ' + course.element,
        '掌位 · ' + course.palm,
        '主象 · ' + course.theme,
        traditional ? '起课 · 农历月日时' : '随机三数 · ' + month + ' · ' + day + ' · ' + hour
      ],
      band: ORDER.slice(),
      poem: course.poem,
      question: asked,
      summary: course.summary,
      sections: [
        { key: 'career', label: '事业', text: course.career },
        { key: 'wealth', label: '财运', text: course.wealth },
        { key: 'love', label: '感情', text: course.love }
      ],
      advice: course.advice,
      timeLine: timeInfo.timeLine,
      castAt: timeInfo.beijingText,
      rngLabel: traditional ? '农历月日时' : (utils.source || '本机随机')
    };
  }
  core.registerSystem({
    id: 'yizhi-tiangang',
    name: '一指通天罡',
    en: 'YI ZHI TONG TIAN GANG',
    tagline: '一指四节 · 时序落宫',
    description: '支持随机三数起课与农历月日时起课，于中指四节顺数落宫，参看一事的进退与吉凶。',
    modes: [
      { id: 'random', label: '随机起课' },
      { id: 'traditional', label: '按时辰干支' }
    ],
    divine: divine
  });
})(window);
