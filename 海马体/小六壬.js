/**
 * 玄枢问卜 · 小六壬占卜体系
 * 版本：V1.3.0
 * 说明：纯前端演示模块。仅使用运行内存，不写入任何持久化数据。
 */
(function (global) {
  'use strict';
  var core = global.XuanShu;
  if (!core) {
    console.error('[小六壬] 未找到 XuanShu 核心，请检查脚本加载顺序。');
    return;
  }
  var ORDER = ['大安', '留连', '速喜', '赤口', '小吉', '空亡'];
  var PALACES = {
    '大安': {
      glyph: '安',
      luck: '大吉',
      tone: 'excellent',
      deity: '青龙',
      element: '木',
      direction: '东方',
      theme: '静守',
      poem: '大安事事昌，求财在坤方。失物去不远，宅舍保安康。',
      summary: '大安为静守之象，事事多能安稳落定。眼下不宜躁进，宜按部就班，守住已有的根基。',
      career: '局面平稳，适合深耕本职、把手头之事做细。若谋变动，宜先备后动，不必急于一时。',
      wealth: '正财平稳，偏财不显。守成与积累优于冒险投入，账目往来宜清楚，勿因人情轻易借贷。',
      love: '关系安稳，重在陪伴与信任。单身者缘分来得稍慢，多在熟识圈中；有伴者宜多沟通，少试探。',
      advice: '静不是停，是把根扎深。守得住当下，才接得住来日。'
    },
    '留连': {
      glyph: '连',
      luck: '小凶',
      tone: 'caution',
      deity: '玄武',
      element: '水',
      direction: '北方',
      theme: '迟滞',
      poem: '留连事难成，求谋日未明。官事凡宜缓，去者未回程。',
      summary: '留连为迟滞之象，事多反复牵绊，消息与决断都来得慢。急则易乱，缓一步反而看得清。',
      career: '进展偏慢，沟通中易生误解。宜把目标拆小、留出回旋余地，避免在信息不全时贸然拍板。',
      wealth: '财来迟缓，开销多被拖延之事牵动。宜收紧非必要支出，投资先观望，不宜追高冒进。',
      love: '情感中易有犹疑与依赖，旧事或旧人牵动心神。宜把话说明白，不宜用沉默反复试探对方。',
      advice: '困局未必是绝路，先理清缠住你的那根线。等风来，也别忘了修帆。'
    },
    '速喜': {
      glyph: '喜',
      luck: '吉',
      tone: 'good',
      deity: '朱雀',
      element: '火',
      direction: '南方',
      theme: '迅捷',
      poem: '速喜喜来临，求财向南行。失物申未午，逢人路上寻。',
      summary: '速喜为迅捷之象，主消息、转机与小喜。所求之事多有回音，宜趁势而为，莫让机会空过。',
      career: '机会临门，适合主动争取、快速对接。速度之下仍需核对细节，以免忙中出错、喜中生乱。',
      wealth: '偏财有动，短期进项或好消息可期。见好就收，不宜因一时顺遂而加码冒险。',
      love: '心动有应，关系升温较快。单身者宜主动表达；有伴者一份小惊喜胜过许多空口承诺。',
      advice: '喜来时要接得住。趁热做事，也留三分清醒。'
    },
    '赤口': {
      glyph: '口',
      luck: '凶',
      tone: 'bad',
      deity: '白虎',
      element: '金',
      direction: '西方',
      theme: '口舌',
      poem: '赤口主口舌，官非切要防。失物急去寻，行人有惊慌。',
      summary: '赤口为锋利之象，主口舌、争执与是非。事多起于言语，边界、合约与分寸需格外留意。',
      career: '易有意见冲突或文书纰漏。重要沟通宜留痕，避免情绪化表达；签约之前逐条核对。',
      wealth: '钱财上易生争议，借贷、合伙、分账之事尤需白纸黑字。宜收缩不必要的风险敞口。',
      love: '言语最易伤感情，翻旧账、赌气话尤不可取。先降火，再谈事，给彼此留一个缓冲。',
      advice: '口是刀，也是门。少说一句，多留一步。'
    },
    '小吉': {
      glyph: '吉',
      luck: '大吉',
      tone: 'excellent',
      deity: '六合',
      element: '木',
      direction: '东方',
      theme: '和合',
      poem: '小吉最吉昌，路上好商量。阴人来报喜，失物在坤方。',
      summary: '小吉为和合之象，主人缘与顺遂。多有小喜临门，协商、合作与牵线之事尤其有利。',
      career: '合作运佳，适合谈判、牵线与团队协作。主动表达诉求，常能换来善意回应与助力。',
      wealth: '财路平顺，小有进账。与人合作求财较有利，但分成与权责仍宜提前讲清。',
      love: '桃花与和合之象，关系易近一步。单身者不妨赴约与社交；有伴者宜一起规划些小事。',
      advice: '吉不在大，在顺。把善意递出去，路自会替你打开。'
    },
    '空亡': {
      glyph: '空',
      luck: '大凶',
      tone: 'severe',
      deity: '勾陈',
      element: '土',
      direction: '中央',
      theme: '落空',
      poem: '空亡事不祥，阴人多乖张。求财无利益，行人有灾殃。',
      summary: '空亡为落空之象，主虚耗与变数。所谋易生波折，消息未必属实，此刻宜核实、止损、留退路。',
      career: '计划易生变，承诺未必兑现。宜保守行事，重要事项二次确认，暂缓重大投入与仓促决定。',
      wealth: '求财不利，易有空耗或预期落空。守好现金流，勿轻信高回报之说，忌冲动消费。',
      love: '情感中易有落空感或信息不对称。少些猜测，多些求证；缘分未明时，不必强求。',
      advice: '空处能容，也能漏。握紧已有的，放下该放的。'
    }
  };
  function divine(question, utils, mode) {
    if (!utils || typeof utils.randomInt !== 'function' || typeof utils.lunarTime !== 'function') {
      throw new Error('小六壬起卦失败：缺少通用随机数或农历时间工具。');
    }
    var asked = String(question == null ? '' : question).trim();
    if (!asked) {
      throw new Error('小六壬起卦失败：所问之事不能为空。');
    }
    var timeInfo = utils.lunarTime(new Date());
    var traditional = mode === 'traditional';
    var index;
    if (traditional) {
      index = (timeInfo.lunar.month - 1 + timeInfo.lunar.day - 1 + timeInfo.shichen.index) % ORDER.length;
    } else {
      index = utils.randomInt(0, ORDER.length - 1);
    }
    var name = ORDER[index];
    var palace = PALACES[name];
    var modeLabel = traditional ? '传统月日时' : '随机起课';
    return {
      systemId: 'xiaoliuren',
      systemName: '小六壬',
      kicker: '小六壬 · ' + modeLabel,
      modeLabel: modeLabel,
      name: name,
      glyph: palace.glyph,
      luck: palace.luck,
      tone: palace.tone,
      sequence: index + 1,
      meta: [
        palace.deity,
        '五行 · ' + palace.element,
        '方位 · ' + palace.direction,
        palace.theme
      ],
      band: ORDER.slice(),
      poem: palace.poem,
      question: asked,
      summary: palace.summary,
      sections: [
        { key: 'career', label: '事业', text: palace.career },
        { key: 'wealth', label: '财运', text: palace.wealth },
        { key: 'love', label: '感情', text: palace.love }
      ],
      advice: palace.advice,
      timeLine: timeInfo.timeLine,
      castAt: timeInfo.beijingText,
      rngLabel: traditional ? '农历月日时' : (utils.source || '本机随机')
    };
  }
  core.registerSystem({
    id: 'xiaoliuren',
    name: '小六壬',
    en: 'XIAO LIU REN',
    tagline: '六宫掐指 · 一事一占',
    description: '支持随机取宫与农历月日时传统起课，观六宫动静，占断一事吉凶与进退。',
    modes: [
      { id: 'random', label: '随机起课' },
      { id: 'traditional', label: '传统月日时' }
    ],
    divine: divine
  });
})(window);
