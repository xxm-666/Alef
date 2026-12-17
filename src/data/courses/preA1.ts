import type {
  CourseDialogueLine,
  CourseStage,
  CourseWordItem,
} from '../../types/hebrew';

const PRE_A1_KTIV_MALE: Record<string, string> = {
  'בֹּקֶר': 'בוקר',
  'בַּבֹּקֶר': 'בבוקר',
  'שֻׁלְחָן': 'שולחן',
  'יֹפִי': 'יופי',
  'נִפָּגֵשׁ': 'ניפגש',
  'שְׁתַּיִם': 'שתיים',
  'שְׁנַיִם': 'שניים',
  'עַכְשָׁו': 'עכשיו',
  'וְעַכְשָׁו': 'ועכשיו',
  'עִפָּרוֹן': 'עיפרון',
  'הָעִפָּרוֹן': 'העיפרון',
  'חִפַּשְׂתִּי': 'חיפשתי',
  'שֵׁרוּתִים': 'שירותים',
  'הַשֵּׁרוּתִים': 'השירותים',
  'הַשְּׁנִיָּה': 'השנייה',
  'לְ־': 'ל־',
};

function stripNiqqud(text: string): string {
  if (PRE_A1_KTIV_MALE[text]) return PRE_A1_KTIV_MALE[text];
  return text
    .split(/(\s+|[,.?!״׳—/()])/)
    .map((tok) => {
      if (PRE_A1_KTIV_MALE[tok]) return PRE_A1_KTIV_MALE[tok];
      return tok.replace(/[\u0591-\u05BD\u05BF\u05C1-\u05C7]/g, '');
    })
    .join('');
}

function vocab(
  hebrew: string,
  transliteration: string,
  meaningZh: string,
  wordId?: string,
  note?: string,
): CourseWordItem {
  return {
    hebrew,
    unpointed: stripNiqqud(hebrew),
    transliteration,
    meaningZh,
    ...(wordId ? { wordId } : {}),
    ...(note ? { note } : {}),
  };
}

function line(
  speaker: string,
  isLearner: boolean,
  hebrew: string,
  meaningZh: string,
  opts?: { transliteration?: string; hint?: string; note?: string },
): CourseDialogueLine {
  return {
    speaker,
    isLearner,
    hebrew,
    unpointed: stripNiqqud(hebrew),
    meaningZh,
    ...(opts?.transliteration ? { transliteration: opts.transliteration } : {}),
    ...(opts?.hint ? { hint: opts.hint } : {}),
    ...(opts?.note ? { note: opts.note } : {}),
  };
}

export const PRE_A1_COURSE: CourseStage = {
  id: 'course_pre_a1',
  code: 'Pre-A1',
  title: 'Pre-A1 初次开口',
  shortTitle: 'Pre-A1 课程',
  subtitle: '零基础整句听说 · 问好、请求重复、点饮品、识词尾与日常应答',
  entryRequirement: '接受完全不认识希伯来字母的零基础学员，从第一次听懂问候开始开口。',
  exitTask:
    '向新朋友问好并自我介绍，没听清时礼貌请对方重说；看图文菜单点饮品，并能介绍一位家人或核对杯数。',
  literacyNote:
    '先听懂有意义的词，再从词中找字母；在 שָׁלוֹם 与 יוֹם 中初识词尾形 ם，逐步过渡到认领名牌与文字菜单。',
  units: [
    // =========================================================================
    // 单元 01 初次见面（第 01–03 课）
    // =========================================================================
    {
      id: 'pre-a1-u01',
      number: 1,
      title: '初次见面',
      summary:
        '社区体验课开始前，领名牌、认识搭档，再去柜台要一杯水。整句听说，从第一句就看希伯来原文。',
      coreWords: [
        vocab('שָׁלוֹם', 'shalom', '你好 / 和平', 'shalom'),
        vocab('שֵׁם', 'shem', '名字', 'shem'),
        vocab('מַיִם', 'mayim', '水', 'mayim'),
      ],
      keyExpressions: [
        'קוֹרְאִים לִי… 我叫……',
        'אֶפְשָׁר שׁוּב? 可以再说一遍吗？',
        'אֶפְשָׁר מַיִם, בְּבַקָּשָׁה? 请给我水，好吗？',
      ],
      unitTask: '换一个说话人、一个名字和一种饮品，完成短对话。',
      linkedAssetNote: '可衔接「情景剧场 · 特拉维夫咖啡馆」与情景短语 p-greet-5 / p-study-3。',
      lessons: [
        {
          id: 'pre-a1-01',
          number: 1,
          title: '领一张写着自己名字的名牌',
          tag: '听说纠错',
          scenario:
            '你扮演新学员林。你知道自己的名字；负责签到的达尼面前摆着「林」和「琳娜」两张卡。先听他叫什么，再告诉他该拿哪一张。',
          speakingFocus:
            '主动用 שָׁלוֹם（你好）和 קוֹרְאִים לִי…（我叫……）。先凭语境听懂问名字的整句。',
          listenQuestion: '第一遍听：签到桌上有「林」和「琳娜」两张卡，达尼第一次举对了吗？',
          activeVocab: [
            vocab('שָׁלוֹם', 'shalom', '你好', 'shalom'),
            vocab('קוֹרְאִים לִי…', 'kor’im li…', '我叫……'),
            vocab('לֹא', 'lo', '不是 / 不', 'lo'),
          ],
          receptiveVocab: [
            vocab('אֵיךְ קוֹרְאִים לְךָ?', 'eich kor’im lecha?', '你叫什么名字？（问男性）'),
            vocab('הִנֵּה', 'hine', '给你 / 在这儿'),
          ],
          recycledVocab: [vocab('תּוֹדָה', 'todah', '谢谢', 'todah')],
          dialogue: [
            line('达尼', false, 'שָׁלוֹם! קוֹרְאִים לִי דָּנִי.', '你好！我叫达尼。', {
              transliteration: 'Shalom! Kor’im li Dani.',
            }),
            line('林', true, 'שָׁלוֹם, דָּנִי.', '你好，达尼。', {
              transliteration: 'Shalom, Dani.',
              hint: 'שָׁלוֹם…',
            }),
            line('达尼', false, 'אֵיךְ קוֹרְאִים לְךָ?', '你叫什么名字？', {
              transliteration: 'Eich kor’im lecha?',
              note: '面对男性用 אֵיךְ קוֹרְאִים לְךָ?（lecha），面对女性用 אֵיךְ קוֹרְאִים לָךְ?（lach）。',
            }),
            line('林', true, 'קוֹרְאִים לִי לִין.', '我叫林。', {
              transliteration: 'Kor’im li Lin.',
              hint: 'קוֹרְאִים לִי…',
              note: '回答「我叫……」男女通用，都说 קוֹרְאִים לִי（kor’im li）。',
            }),
            line('达尼', false, 'לִינָה?', '〔举起一张卡〕琳娜？', {
              transliteration: 'Lina?',
            }),
            line('林', true, 'לֹא, לִין.', '不是，林。', {
              transliteration: 'Lo, Lin.',
              hint: 'לֹא…',
            }),
            line('达尼', false, 'לִין. הִנֵּה.', '〔换一张〕林。给你。', {
              transliteration: 'Lin. Hine.',
            }),
            line('林', true, 'תּוֹדָה!', '谢谢！', {
              transliteration: 'Toda!',
              hint: 'תּוֹדָה!',
            }),
          ],
          grammarNote:
            '回答「我叫……」一律使用 קוֹרְאִים לִי（字面意「大家叫我……」），不区分说话人性别；而提问「你叫什么」需按听话人性别区分 לְךָ（男）与 לָךְ（女）。',
          challengePrompt: '达尼拿着写有「לִינָה（琳娜）」的名牌问你：לִינָה? 请选出正确回应：',
          challengeOptions: [
            { hebrew: 'לֹא, לִין.', meaningZh: '不是，林。', isCorrect: true },
            { hebrew: 'כֵּן, תּוֹדָה.', meaningZh: '对，谢谢。', isCorrect: false },
            { hebrew: 'שָׁלוֹם, לִינָה.', meaningZh: '你好，琳娜。', isCorrect: false },
          ],
          transferTask:
            '把卡片姓名换成你自己的名字。达尼有时第一张就拿对：拿对时说 כֵּן, תּוֹדָה（对，谢谢），拿错才纠正。',
          transferReference: '拿对说 כֵּן, תּוֹדָה!；拿错说 לֹא, קוֹרְאִים לִי [你的名字]。',
          coachingTip:
            '听前先只问「刚才介绍自己的人叫什么？」达尼报完名字就停，先选名牌，再练 שָׁלוֹם 与 קוֹרְאִים לִי 填自己名字。',
        },
        {
          id: 'pre-a1-02',
          number: 2,
          title: '门口太吵，请对方再说一遍名字',
          tag: '遮行开口',
          scenario:
            '签到后，林在门口认识新搭档诺娅。对方报名字时刚好有人关门，名字没听清，得礼貌请她再说一遍。',
          speakingFocus: '主动用 אֶפְשָׁר שׁוּב?（可以再说一遍吗？），顺势接上自我介绍。',
          listenQuestion: '第一遍听：门口关门声盖住了名字，林用哪句话请诺娅重说？',
          activeVocab: [
            vocab('אֶפְשָׁר שׁוּב?', 'efshar shuv?', '可以再说一遍吗？'),
            vocab('סְלִיחָה', 'slicha', '不好意思 / 劳驾', 'slicha'),
          ],
          receptiveVocab: [
            vocab('וְאַתָּה?', 've-ata?', '你呢？（问男性）'),
            vocab('נָעִים מְאוֹד', 'na’im me’od', '很高兴认识你'),
          ],
          recycledVocab: [
            vocab('קוֹרְאִים לִי…', 'kor’im li…', '我叫……'),
            vocab('כֵּן', 'ken', '对 / 可以', 'ken'),
          ],
          dialogue: [
            line('诺娅', false, 'שָׁלוֹם! קוֹרְאִים לִי נוֹעָה.', '你好，我叫诺娅。', {
              transliteration: 'Shalom! Kor’im li Noa.',
            }),
            line('林', true, 'סְלִיחָה, אֶפְשָׁר שׁוּב?', '不好意思，可以再说一遍吗？', {
              transliteration: 'Slicha, efshar shuv?',
              hint: 'סְלִיחָה, אֶפְשָׁר…',
              note: 'אֶפְשָׁר（可以…吗）是贯穿全课程的核心请求句框。',
            }),
            line('诺娅', false, 'כֵּן. נוֹעָה.', '可以。诺娅。', {
              transliteration: 'Ken. Noa.',
            }),
            line('林', true, 'נוֹעָה?', '诺娅？', {
              transliteration: 'Noa?',
              hint: 'נוֹעָה?',
            }),
            line('诺娅', false, 'כֵּן. וְאַתָּה?', '对。你呢？', {
              transliteration: 'Ken. Ve-ata?',
            }),
            line('林', true, 'קוֹרְאִים לִי לִין.', '我叫林。', {
              transliteration: 'Kor’im li Lin.',
              hint: 'קוֹרְאִים לִי…',
            }),
            line('诺娅', false, 'נָעִים מְאוֹד, לִין.', '很高兴认识你，林。', {
              transliteration: 'Na’im me’od, Lin.',
            }),
          ],
          grammarNote:
            'סְלִיחָה 放句首表示礼貌打扰，接 אֶפְשָׁר שׁוּב? 请求重复；听清后重复对方名字（升调 נוֹעָה?）即可自然确认。',
          challengePrompt: '没听清对方刚报的名字，如何礼貌请对方再说一遍？',
          challengeOptions: [
            { hebrew: 'סְלִיחָה, אֶפְשָׁר שׁוּב?', meaningZh: '不好意思，可以再说一遍吗？', isCorrect: true },
            { hebrew: 'נָעִים מְאוֹד, לִין.', meaningZh: '很高兴认识你，林。', isCorrect: false },
            { hebrew: 'תּוֹדָה רַבָּה.', meaningZh: '非常感谢。', isCorrect: false },
          ],
          transferTask:
            '把搭档换成「大卫 (דָּוִד)」，先练习请对方重说一遍名字，再确认无误后介绍自己。',
          transferReference: '听到 דָּוִד 后升调确认 דָּוִד?，再报自己名字 קוֹרְאִים לִי…。',
          coachingTip: '卡住时先提示首词 אֶפְשָׁר（efshár），再给 שׁוּב（shuv）。',
        },
        {
          id: 'pre-a1-03',
          number: 3,
          title: '在柜台要水',
          tag: '句框复用',
          scenario: '林想喝水，店员正给上一位客人倒茶，顺手以为林也要茶。得礼貌告诉店员自己要的是水。',
          speakingFocus: '把上一课的 אֶפְשָׁר（可以……吗）接到 מַיִם（水）前面，再配上礼貌词 בְּבַקָּשָׁה（请）。',
          listenQuestion: '第一遍听：店员误拿了茶壶，林怎样礼貌婉拒茶并要到水？',
          activeVocab: [
            vocab('מַיִם', 'mayim', '水', 'mayim'),
            vocab('בְּבַקָּשָׁה', 'bevakasha', '请 / 给你', 'bevakasha'),
            vocab('תֵּה', 'teh', '茶', 'teh'),
          ],
          receptiveVocab: [vocab('תּוֹדָה רַבָּה', 'toda raba', '非常感谢')],
          recycledVocab: [
            vocab('אֶפְשָׁר', 'efshar', '可以……吗'),
            vocab('לֹא', 'lo', '不是 / 不用', 'lo'),
          ],
          dialogue: [
            line('店员', false, 'שָׁלוֹם!', '你好！', { transliteration: 'Shalom!' }),
            line('林', true, 'שָׁלוֹם. אֶפְשָׁר מַיִם, בְּבַקָּשָׁה?', '你好。请给我水，好吗？', {
              transliteration: 'Shalom. Efshar mayim, bevakasha?',
              hint: 'שָׁלוֹם. אֶפְשָׁר…',
              note: '把上一课的 אֶפְשָׁר שׁוּב? 换成 אֶפְשָׁר מַיִם?，直接复用同一个请求开头。',
            }),
            line('店员', false, 'תֵּה?', '〔拿起茶壶〕茶？', { transliteration: 'Te?' }),
            line('林', true, 'לֹא, מַיִם, בְּבַקָּשָׁה.', '不用茶，请给我水。', {
              transliteration: 'Lo, mayim, bevakasha.',
              hint: 'לֹא, מַיִם…',
            }),
            line('店员', false, 'מַיִם. הִנֵּה.', '〔拿起水壶〕水。给你。', {
              transliteration: 'Mayim. Hine.',
            }),
            line('林', true, 'תּוֹדָה רַבָּה.', '非常感谢。', {
              transliteration: 'Toda raba.',
              hint: 'תּוֹדָה…',
            }),
          ],
          grammarNote:
            'בְּבַקָּשָׁה 既用于提出请求时的「请」，也用于对方递出物品时的「给你 / 请拿好」。',
          challengePrompt: '店员拿起茶壶问 תֵּה?，而你想喝水，该怎么回应？',
          challengeOptions: [
            { hebrew: 'לֹא, מַיִם, בְּבַקָּשָׁה.', meaningZh: '不用茶，我要水，请。', isCorrect: true },
            { hebrew: 'כֵּן, תֵּה.', meaningZh: '好的，要茶。', isCorrect: false },
            { hebrew: 'אֶפְשָׁר שׁוּב?', meaningZh: '可以再说一遍吗？', isCorrect: false },
          ],
          transferTask: '换一张只要「茶 (תֵּה)」的订单，店员先拿水壶，自行决定说 כֵּן 还是 לֹא。',
          transferReference: '先说 אֶפְשָׁר תֵּה, בְּבַקָּשָׁה?；店员问 מַיִם? 时回答 לֹא, תֵּה, בְּבַקָּשָׁה.。',
          coachingTip: '若学员只说 לֹא，店员可追问 מַיִם? 等学员确认后再倒水。',
        },
      ],
    },

    // =========================================================================
    // 单元 02 读出已经会说的词（第 04–06 课）
    // =========================================================================
    {
      id: 'pre-a1-u02',
      number: 2,
      title: '读出已经会说的词',
      summary:
        '把刚听过的声音放回印刷体：从右端找首字母，借 שָׁלוֹם 中的 ם 初识词尾形，再拼读已学字母组成的新音节。',
      coreWords: [
        vocab('אַבָּא', 'aba', '爸爸', 'aba'),
        vocab('דָּג', 'dag', '鱼', 'dag'),
        vocab('יוֹם', 'yom', '日子 / 白天', 'yom'),
      ],
      keyExpressions: ['זֶה דָּג. 这是一条鱼。', 'מָה זֶה? 这是什么？', 'עוֹד פַּעַם 再一次'],
      unitTask: '看见带点熟词能选对图，再试读一个由相同字母和元音组成的新音节。',
      linkedAssetNote: '可衔接「字母」页词尾变形 5 组速查与「规则 · 拼读实验室」。',
      lessons: [
        {
          id: 'pre-a1-04',
          number: 4,
          title: '看图配对希伯来语词卡',
          tag: '音形对应',
          scenario: '桌上有鱼和爸爸两张图片。林手里有对应的希伯来语词卡，帮对面的诺娅把图片和词卡配成对。',
          speakingFocus: '主动说 זֶה…（这是……）。辨认 דָּג（鱼）和 אַבָּא（爸爸）；从词签右端开始找第一个字母。',
          listenQuestion: '第一遍听：诺娅第一次递来的词签写着哪个词，和鱼的图片匹配吗？',
          activeVocab: [
            vocab('דָּג', 'dag', '鱼', 'dag'),
            vocab('אַבָּא', 'aba', '爸爸', 'aba'),
            vocab('זֶה', 'zeh', '这 / 这是（阳性）', 'zeh'),
          ],
          receptiveVocab: [
            vocab('מָה זֶה?', 'ma ze?', '这是什么？'),
            vocab('מַתְאִים', 'mat’im', '合适 / 匹配'),
          ],
          recycledVocab: [
            vocab('כֵּן', 'ken', '对', 'ken'),
            vocab('לֹא', 'lo', '不是', 'lo'),
          ],
          dialogue: [
            line('诺娅', false, 'מָה זֶה?', '这是什么？', { transliteration: 'Ma ze?' }),
            line('林', true, 'זֶה דָּג.', '这是一条鱼。', {
              transliteration: 'Ze dag.',
              hint: 'זֶה…',
              note: '希伯来语从右往左读：דָּג 的第一个字母在最右边，是 ד（d）。',
            }),
            line('诺娅', false, 'זֶה מַתְאִים?', '〔递爸爸的词签〕这张合适吗？', {
              transliteration: 'Ze mat’im?',
            }),
            line('林', true, 'לֹא. זֶה אַבָּא.', '不，这张是「爸爸」。', {
              transliteration: 'Lo. Ze aba.',
              hint: 'לֹא. זֶה…',
            }),
            line('诺娅', false, 'וְעַכְשָׁו?', '〔换词签〕现在呢？', {
              transliteration: 'Ve-achshav?',
            }),
            line('林', true, 'כֵּן. דָּג.', '对。「鱼」。', {
              transliteration: 'Ken. Dag.',
              hint: 'כֵּן…',
            }),
          ],
          grammarNote:
            '希伯来语现在时不用系动词「是」：זֶה דָּג 字面即「这 鱼」，意为「这是一条鱼」。',
          challengePrompt: '看到图片是爸爸，而对方递来 דָּג 的词签，该如何指出不对？',
          challengeOptions: [
            { hebrew: 'לֹא. זֶה דָּג.', meaningZh: '不，这张是「鱼」。', isCorrect: true },
            { hebrew: 'כֵּן. זֶה אַבָּא.', meaningZh: '对，这张是「爸爸」。', isCorrect: false },
            { hebrew: 'מָה זֶה?', meaningZh: '这是什么？', isCorrect: false },
          ],
          transferTask: '把图片换成爸爸，从两张词签中主动取卡；遮住图后指出 דָּג 应从右端开始读。',
          transferReference: '右端首字母为 ד（发 /d/），左端尾字母为 ג（发 /g/）。',
        },
        {
          id: 'pre-a1-05',
          number: 5,
          title: '问候卡被遮住了一半',
          tag: '词尾 ם',
          scenario: '两张卡写着 שָׁלוֹם 和 יוֹם。两张卡左边露出的都是 ם。林看见一张卡的词尾，想知道它是哪一张。',
          speakingFocus: '认出词尾 ם；主动问 זֶה…?（这是……吗）。听懂 בַּסּוֹף（在末尾）即可。',
          listenQuestion: '第一遍听：只看到左边的 ם 能确定是哪张卡吗？揭开右边看到了什么字母？',
          activeVocab: [
            vocab('יוֹם', 'yom', '日子 / 白天', 'yom'),
            vocab('ם', 'mem sofit', '词尾形 Mem（闭合方形）'),
          ],
          receptiveVocab: [
            vocab('בַּסּוֹף', 'basof', '在末尾'),
            vocab('בַּהַתְחָלָה', 'ba-hatchala', '在开头'),
          ],
          recycledVocab: [
            vocab('שָׁלוֹם', 'shalom', '你好', 'shalom'),
            vocab('זֶה', 'zeh', '这', 'zeh'),
          ],
          dialogue: [
            line('林', true, 'זֶה יוֹם?', '这是「日子」吗？', {
              transliteration: 'Ze yom?',
              hint: 'זֶה…?',
            }),
            line('诺娅', false, 'אוּלַי. מָה יֵשׁ בַּסּוֹף?', '有可能。末尾是什么？', {
              transliteration: 'Ulai. Ma yesh basof?',
            }),
            line('林', true, 'מֵם סוֹפִית.', '是词尾形 Mem。', {
              transliteration: 'Mem sofit.',
              hint: 'מֵם…',
              note: '字母 מ 位于词尾时闭合为方形 ם（Mem Sofit），שָׁלוֹם 和 יוֹם 都以它结尾。',
            }),
            line('诺娅', false, 'וּבַהַתְחָלָה?', '〔揭开右边〕开头呢？', {
              transliteration: 'U-va-hatchala?',
            }),
            line('林', true, 'שִׁין! זֶה שָׁלוֹם.', '是 Shin！这是「你好」。', {
              transliteration: 'Shin! Ze shalom.',
              hint: 'שִׁין! זֶה…',
            }),
            line('诺娅', false, 'נָכוֹן. גַּם יוֹם נִגְמָר בְּמֵם.', '对。「日子」也以 Mem 结尾。', {
              transliteration: 'Nachon. Gam yom nigmar be-mem.',
            }),
          ],
          grammarNote:
            '词尾在最左侧（בַּסּוֹף），词首在最右侧（בַּהַתְחָלָה）。遇到相同词尾 ם 时，需要看右端首字母确认整词。',
          challengePrompt: '一张词卡左端露出 ם，揭开右端是字母 שׁ，这张卡写的是什么词？',
          challengeOptions: [
            { hebrew: 'שָׁלוֹם', meaningZh: '你好 / 和平', isCorrect: true },
            { hebrew: 'יוֹם', meaningZh: '日子', isCorrect: false },
            { hebrew: 'דָּג', meaningZh: '鱼', isCorrect: false },
          ],
          transferTask: '第二轮藏的是 יוֹם，先说明还要看右端开头，揭开看到 י 后再完整读出 יוֹם。',
          transferReference: '右端首字母是浮在基线上方的小字母 י（Yod），组合读作 יוֹם (yom)。',
        },
        {
          id: 'pre-a1-06',
          number: 6,
          title: '听音拼出新音节',
          tag: '元音拼读',
          scenario: '先从熟词 דָּג（鱼）入手，把辅音或下面的元音点换一换，看看读音怎么跟着变。',
          speakingFocus: '读出 דָּ、גָּ、גִּ。学会用 עוֹד פַּעַם（再一次）请求重读。音节在本课只练声音。',
          listenQuestion: '第一遍听：把 גָּ 下方的元音换成单点（Hiriq）后，读音变成了什么？',
          activeVocab: [
            vocab('דָּ', 'da', '音节 da（Kamatz 发 /a/）'),
            vocab('גָּ', 'ga', '音节 ga（Kamatz 发 /a/）'),
            vocab('גִּ', 'gi', '音节 gi（Hiriq 单点发 /i/）'),
          ],
          receptiveVocab: [
            vocab('מָה כָּתוּב פֹּה?', 'ma katuv po?', '这里写的是什么？'),
            vocab('אוֹתוֹ צְלִיל?', 'oto tzlil?', '还是同一个音吗？'),
          ],
          recycledVocab: [
            vocab('דָּג', 'dag', '鱼', 'dag'),
            vocab('עוֹד פַּעַם', 'od pa’am', '再一次'),
          ],
          dialogue: [
            line('诺娅', false, 'מָה כָּתוּב פֹּה?', '这里写的是什么？', {
              transliteration: 'Ma katuv po?',
            }),
            line('林', true, 'דָּג.', '鱼。', { transliteration: 'Dag.', hint: 'דָּג.' }),
            line('诺娅', false, 'וְעַכְשָׁו?', '〔遮住末字母〕现在呢？', {
              transliteration: 'Ve-achshav?',
            }),
            line('林', true, 'דָּ.', 'da。', { transliteration: 'Da.', hint: 'דָּ.' }),
            line('诺娅', false, 'אוֹתוֹ צְלִיל?', '〔换成 גָּ〕还是同一个音吗？', {
              transliteration: 'Oto tzlil?',
            }),
            line('林', true, 'לֹא. גָּ.', '不。ga。', { transliteration: 'Lo. Ga.', hint: 'לֹא. גָּ.' }),
            line('诺娅', false, 'וְעַכְשָׁו?', '〔把元音换成一点〕现在呢？', {
              transliteration: 'Ve-achshav?',
            }),
            line('林', true, 'עוֹד פַּעַם, בְּבַקָּשָׁה?', '请再读一次，好吗？', {
              transliteration: 'Od pa’am, bevakasha?',
            }),
            line('诺娅', false, 'גִּ.', 'gi。', {
              transliteration: 'Gi.',
            }),
            line('林', true, 'גִּ.', 'gi。', {
              transliteration: 'Gi.',
              hint: 'גִּ.',
              note: '辅音正下方的一个圆点（Hiriq）发 /i/ 音。',
            }),
          ],
          grammarNote:
            '希伯来语元音点（Niqqud）大多写在辅音下方：T 形小符（Kamatz）发 /a/，单个小点（Hiriq）发 /i/。',
          challengePrompt: '听到音节「gi」，对应下面哪一张音节卡？',
          challengeOptions: [
            { hebrew: 'גִּ', meaningZh: 'gi（ג + 下方单点）', isCorrect: true },
            { hebrew: 'גָּ', meaningZh: 'ga（ג + 下方 Kamatz）', isCorrect: false },
            { hebrew: 'דָּ', meaningZh: 'da（ד + 下方 Kamatz）', isCorrect: false },
          ],
          transferTask: '交换角色，任选 גִּ 或 דִּ 读给同伴听，让对方找出对应音节卡；读不准就先拆开辅音和元音再拼读。',
          transferReference: 'דִּ 读作 di，גִּ 读作 gi，听不清可说 עוֹד פַּעַם（再一次）。',
        },
      ],
    },

    // =========================================================================
    // 单元 03 看懂身边的小卡片（第 07–09 课）
    // =========================================================================
    {
      id: 'pre-a1-u03',
      number: 3,
      title: '看懂身边的小卡片',
      summary:
        '读名牌、文字菜单和饮品订单：不靠图片把人、字和实物对应上，练习复用问候、请求与 לְ…（给……）。',
      coreWords: [
        vocab('קָפֶה', 'kafeh', '咖啡', 'kafeh'),
        vocab('תֵּה', 'teh', '茶', 'teh'),
        vocab('בְּבַקָּשָׁה', 'bevakasha', '请', 'bevakasha'),
      ],
      keyExpressions: ['זֶה שֶׁלְּךָ? 这是你的吗？', 'יֵשׁ מַיִם? 有水吗？', 'קָפֶה לְדָנִי. 给达尼咖啡。'],
      unitTask: '从几张文字卡取对对方点的饮料，并在订单上抄写对应词。',
      lessons: [
        {
          id: 'pre-a1-07',
          number: 7,
          title: '把名牌交还本人',
          tag: '区分词形',
          scenario: '林捡到名牌，只能读出其中一个名字。达尼和大卫在旁边，两人的名字都从 ד 开始。',
          speakingFocus: '主动用 זֶה שֶׁלְּךָ?（这是你的吗，问男性）；比较 דָּנִי 与 דָּוִד 的后半部分。',
          listenQuestion: '第一遍听：林捡到的名牌究竟是达尼的还是大卫的？',
          activeVocab: [
            vocab('זֶה שֶׁלְּךָ?', 'ze shelcha?', '这是你的吗？（问男性）'),
            vocab('דָּוִד', 'David', '大卫', 'david'),
          ],
          receptiveVocab: [vocab('מָה כָּתוּב שָׁם?', 'ma katuv sham?', '上面写着什么？')],
          recycledVocab: [
            vocab('פֹּה', 'po', '这里 / 在这儿'),
            vocab('תּוֹדָה', 'todah', '谢谢', 'todah'),
          ],
          dialogue: [
            line('林', true, 'דָּנִי, זֶה שֶׁלְּךָ?', '达尼，这是你的吗？', {
              transliteration: 'Dani, ze shelcha?',
              hint: 'דָּנִי, זֶה…',
            }),
            line('达尼', false, 'מָה כָּתוּב שָׁם?', '上面写着什么？', {
              transliteration: 'Ma katuv sham?',
            }),
            line('林', true, 'דָּוִד.', '大卫。', {
              transliteration: 'David.',
              hint: 'דָּוִד.',
              note: 'דָּנִי 以 י 结尾，דָּוִד 首尾都是 ד，别只看第一个字母！',
            }),
            line('达尼', false, 'אָז לֹא. דָּוִד פֹּה.', '那不是我的。大卫在这儿。', {
              transliteration: 'Az lo. David po.',
            }),
            line('林', true, 'דָּוִד, זֶה שֶׁלְּךָ?', '大卫，这是你的吗？', {
              transliteration: 'David, ze shelcha?',
              hint: 'דָּוִד, זֶה…',
            }),
            line('大卫', false, 'כֵּן, תּוֹדָה!', '是的，谢谢！', {
              transliteration: 'Ken, toda!',
            }),
          ],
          grammarNote: 'שֶׁלְּךָ（你的，对男性）与 שֶׁלָּךְ（你的，对女性）用于归还物品时确认归属。',
          challengePrompt: '看到两张同以 ד 开头的名牌，哪一张是「大卫 (David)」？',
          challengeOptions: [
            { hebrew: 'דָּוִד', meaningZh: '大卫（首尾皆为 ד）', isCorrect: true },
            { hebrew: 'דָּנִי', meaningZh: '达尼（以 י 结尾）', isCorrect: false },
            { hebrew: 'דָּג', meaningZh: '鱼（以 ג 结尾）', isCorrect: false },
          ],
          transferTask: '改用无点卡 דני，先读给失主听，再判断交给谁。',
          transferReference: '先看左端结尾字母：以 י 结尾读作 דני（达尼）。',
        },
        {
          id: 'pre-a1-08',
          number: 8,
          title: '从文字菜单选饮品',
          tag: '文字菜单',
          scenario: '柜台菜单牌上今天只写着 קָפֶה（咖啡）和 תֵּה（茶），没写水。林得开口问问店员还有没有水。',
          speakingFocus: '主动辨认两张饮品卡，并用 יֵשׁ…?（有……吗）询问。',
          listenQuestion: '第一遍听：今天柜台有水吗？林最后点了什么饮品？',
          activeVocab: [
            vocab('יֵשׁ…?', 'yesh…?', '有……吗？', 'yesh'),
            vocab('קָפֶה', 'kafeh', '咖啡', 'kafeh'),
            vocab('תֵּה', 'teh', '茶', 'teh'),
          ],
          receptiveVocab: [vocab('כָּרֶגַע אֵין', 'karega ein', '暂时没有')],
          recycledVocab: [
            vocab('מַיִם', 'mayim', '水', 'mayim'),
            vocab('בְּבַקָּשָׁה', 'bevakasha', '请 / 给你', 'bevakasha'),
          ],
          dialogue: [
            line('林', true, 'יֵשׁ מַיִם?', '有水吗？', {
              transliteration: 'Yesh mayim?',
              hint: 'יֵשׁ…?',
            }),
            line('店员', false, 'כָּרֶגַע אֵין. יֵשׁ תֵּה וְקָפֶה.', '暂时没有。有茶和咖啡。', {
              transliteration: 'Karega ein. Yesh te ve-kafe.',
            }),
            line('林', true, 'תֵּה, בְּבַקָּשָׁה.', '请给我茶。', {
              transliteration: 'Te, bevakasha.',
              hint: 'תֵּה…',
            }),
            line('店员', false, 'זֶה?', '〔指咖啡词卡〕这个？', { transliteration: 'Ze?' }),
            line('林', true, 'לֹא, זֶה. תֵּה.', '〔指另一张〕不，这个。茶。', {
              transliteration: 'Lo, ze. Te.',
              hint: 'לֹא, זֶה…',
            }),
            line('店员', false, 'בְּבַקָּשָׁה.', '给你。', { transliteration: 'Bevakasha.' }),
          ],
          grammarNote: 'יֵשׁ（有）与 אֵין（没有）是日常最高频存在动词词对，加升调即可发问。',
          challengePrompt: '想问店员「有咖啡吗？」，怎么说最自然？',
          challengeOptions: [
            { hebrew: 'יֵשׁ קָפֶה?', meaningZh: '有咖啡吗？', isCorrect: true },
            { hebrew: 'אֵין קָפֶה.', meaningZh: '没有咖啡。', isCorrect: false },
            { hebrew: 'תֵּה, בְּבַקָּשָׁה.', meaningZh: '请给我茶。', isCorrect: false },
          ],
          transferTask: '打乱 קָפֶה 与 תֵּה 两张卡的位置，由你当店员，根据客人听到的词把对应卡推过去。',
          transferReference: '听到 קָפֶה 推首字母为 ק 的卡，听到 תֵּה 推首字母为 ת 的卡。',
        },
        {
          id: 'pre-a1-09',
          number: 9,
          title: '交班前写清饮品订单',
          tag: '听写订单',
          scenario: '柜台准备交班，两只杯子长得一样。林要把每个人的名字和饮品写在同一行，方便接班的店员出餐。',
          speakingFocus: '复用名字和饮品；主动用 לְ…（给……）的熟词搭配。对照样本抄写或输入一个饮品词。',
          listenQuestion: '第一遍听：咖啡是给谁的，水又是给谁的？',
          activeVocab: [
            vocab('לְ־', 'le-', '给……（前缀直接连在名字前）'),
            vocab('מָה לְ…?', 'ma le-…?', '给……什么？'),
          ],
          receptiveVocab: [vocab('בְּדִיּוּק', 'bediyuk', '正好 / 没错')],
          recycledVocab: [
            vocab('קָפֶה', 'kafeh', '咖啡', 'kafeh'),
            vocab('מַיִם', 'mayim', '水', 'mayim'),
          ],
          dialogue: [
            line('林', true, 'מָה לְדָנִי?', '给达尼什么？', {
              transliteration: 'Ma le-Dani?',
              hint: 'מָה לְ…?',
            }),
            line('诺娅', false, 'קָפֶה לְדָנִי.', '给达尼咖啡。', {
              transliteration: 'Kafe le-Dani.',
            }),
            line('林', true, 'וּלְדָוִד?', '那大卫呢？', {
              transliteration: 'U-le-David?',
              hint: 'וּלְ…?',
              note: '前缀 וּ（和/那）+ לְ（给）直接连写在人名前。',
            }),
            line('诺娅', false, 'מַיִם, בְּבַקָּשָׁה.', '请给他水。', {
              transliteration: 'Mayim, bevakasha.',
            }),
            line('林', true, 'קָפֶה לְדָנִי, מַיִם לְדָוִד?', '〔指填写好的两行〕达尼咖啡，大卫水？', {
              transliteration: 'Kafe le-Dani, mayim le-David?',
              hint: 'קָפֶה לְדָנִי…',
            }),
            line('诺娅', false, 'בְּדִיּוּק. תּוֹדָה.', '没错，谢谢。', {
              transliteration: 'Bediyuk. Toda.',
            }),
          ],
          grammarNote: '介词 לְ־（给）直接粘连在人名或名词前，不留空格，如 לְדָנִי（给达尼）。',
          challengePrompt: '要把「给大卫的水」核对一遍，该怎么说？',
          challengeOptions: [
            { hebrew: 'מַיִם לְדָוִד?', meaningZh: '给大卫水？', isCorrect: true },
            { hebrew: 'קָפֶה לְדָנִי?', meaningZh: '给达尼咖啡？', isCorrect: false },
            { hebrew: 'תֵּה לְדָנִי?', meaningZh: '给达尼茶？', isCorrect: false },
          ],
          transferTask: '私下把两杯饮品对调，修改订单两行文字并口头复核：מַיִם לְדָנִי, קָפֶה לְדָוִד。',
          transferReference: '改订单行时确认人名与饮品一一对应，不能只换杯子不改字。',
        },
      ],
    },

    // =========================================================================
    // 单元 04 身边的人（第 10–12 课）
    // =========================================================================
    {
      id: 'pre-a1-u04',
      number: 4,
      title: '身边的人',
      summary: '用照片和现场介绍家人，辨清指代男性的 זֶה 与指代女性的 זֹאת，区分谁在说话时的亲属称呼。',
      coreWords: [
        vocab('אִמָּא', 'ima', '妈妈', 'ima'),
        vocab('אָח', 'ach', '兄弟', 'ach'),
        vocab('אָחוֹת', 'achot', '姐妹', 'achot'),
      ],
      keyExpressions: ['זֹאת אִמָּא שֶׁלִּי. 这是我妈妈。', 'זֶה אָח שֶׁלִּי. 这是我兄弟。'],
      unitTask: '指对照片并介绍一位家人，说清彼此的关系。',
      lessons: [
        {
          id: 'pre-a1-10',
          number: 10,
          title: '照片里哪一位是妈妈',
          tag: '指人阴阳性',
          scenario: '诺娅给林看一张两位女性的合照。林得先问清哪一位是诺娅的妈妈、哪一位是姐姐。',
          speakingFocus: '主动说 זֹאת אִמָּא שֶׁלִּי（这是我妈妈）。照片里另一位是姐姐；אָחוֹת 可以指姐姐或妹妹。',
          listenQuestion: '第一遍听：诺娅的妈妈在照片的左边还是右边？她叫什么名字？',
          activeVocab: [
            vocab('זֹאת', 'zot', '这位 / 这是（阴性）', 'zot'),
            vocab('אִמָּא', 'ima', '妈妈', 'ima'),
            vocab('אָחוֹת', 'achot', '姐妹', 'achot'),
          ],
          receptiveVocab: [vocab('אֵיךְ קוֹרְאִים לָהּ?', 'eich kor’im la?', '她叫什么名字？')],
          recycledVocab: [vocab('שֶׁלִּי', 'sheli', '我的', 'sheli')],
          dialogue: [
            line('林', true, 'זֹאת אִמָּא שֶׁלָּךְ?', '〔指左边〕这位是你妈妈吗？', {
              transliteration: 'Zot ima shelach?',
              hint: 'זֹאת אִמָּא…?',
              note: '指代女性用 זֹאת（zot），指代男性用 זֶה（ze）。',
            }),
            line('诺娅', false, 'לֹא, זֹאת אָחוֹת שֶׁלִּי.', '不是，这是我姐姐。', {
              transliteration: 'Lo, zot achot sheli.',
            }),
            line('林', true, 'אָז זֹאת אִמָּא?', '〔指右边〕那这位是妈妈？', {
              transliteration: 'Az zot ima?',
              hint: 'אָז זֹאת…?',
            }),
            line('诺娅', false, 'כֵּן. זֹאת אִמָּא שֶׁלִּי.', '对，这是我妈妈。', {
              transliteration: 'Ken. Zot ima sheli.',
            }),
            line('林', true, 'אֵיךְ קוֹרְאִים לָהּ?', '她叫什么名字？', {
              transliteration: 'Eich kor’im la?',
              hint: 'אֵיךְ קוֹרְאִים…?',
            }),
            line('诺娅', false, 'רוּת.', '鲁特。', { transliteration: 'Rut.' }),
          ],
          grammarNote: '希伯来语 אָחוֹת 不分姐姐和妹妹，אָח 不分哥哥和弟弟；介绍女性用 זֹאת。',
          challengePrompt: '想指着照片介绍「这是我妈妈」，该选哪一句？',
          challengeOptions: [
            { hebrew: 'זֹאת אִמָּא שֶׁלִּי.', meaningZh: '这是我妈妈。', isCorrect: true },
            { hebrew: 'זֶה אָח שֶׁלִּי.', meaningZh: '这是我兄弟。', isCorrect: false },
            { hebrew: 'זֹאת אָחוֹת שֶׁלִּי.', meaningZh: '这是我姐妹。', isCorrect: false },
          ],
          transferTask: '把合照左右翻转并打乱指认顺序，按对话关系贴标签并写下妈妈的名字 רוּת。',
          transferReference: '听见 זֹאת אִמָּא שֶׁלִּי 再贴妈妈标签，问名字用 אֵיךְ קוֹרְאִים לָהּ?。',
        },
        {
          id: 'pre-a1-11',
          number: 11,
          title: '谁在门口等你',
          tag: '找人确认',
          scenario: '门外站着阿米尔和大卫。诺娅只说她的兄弟来接她，林要找到正确的人。',
          speakingFocus: '主动说 אָח שֶׁלִּי（我的兄弟）或 אָחוֹת שֶׁלִּי（我的姐妹），复用问名字。',
          listenQuestion: '第一遍听：门口的阿米尔和大卫，哪一位才是诺娅的兄弟？',
          activeVocab: [
            vocab('אָח שֶׁלִּי', 'ach sheli', '我的兄弟'),
            vocab('פֹּה', 'po', '在这里'),
          ],
          receptiveVocab: [vocab('לְאָח שֶׁלִּי קוֹרְאִים…', 'le-ach sheli kor’im…', '我兄弟叫……')],
          recycledVocab: [vocab('זֶה', 'zeh', '这位（男性）', 'zeh')],
          dialogue: [
            line('诺娅', false, 'אָח שֶׁלִּי פֹּה.', '我兄弟来了。', { transliteration: 'Ach sheli po.' }),
            line('林', true, 'זֶה אָח שֶׁלָּךְ?', '〔指大卫〕这是你兄弟吗？', {
              transliteration: 'Ze ach shelach?',
              hint: 'זֶה אָח…?',
            }),
            line('诺娅', false, 'לֹא. לְאָח שֶׁלִּי קוֹרְאִים אָמִיר.', '不是。我兄弟叫阿米尔。', {
              transliteration: 'Lo. Le-ach sheli kor’im Amir.',
            }),
            line('林', true, 'אָמִיר?', '〔向门口喊〕阿米尔？', {
              transliteration: 'Amir?',
              hint: 'אָמִיר?',
            }),
            line('阿米尔', false, 'כֵּן?', '怎么了？', { transliteration: 'Ken?' }),
            line('林', true, 'נוֹעָה פֹּה.', '诺娅在这里。', {
              transliteration: 'Noa po.',
              hint: 'נוֹעָה…',
            }),
            line('阿米尔', false, 'תּוֹדָה!', '谢谢！', { transliteration: 'Toda!' }),
          ],
          grammarNote: '叫人并告诉对方位置非常简洁：[人名] + פֹּה（如 נוֹעָה פֹּה = 诺娅在这里）。',
          challengePrompt: '看到门口的男生想问诺娅「这是你兄弟吗？」，怎么说？',
          challengeOptions: [
            { hebrew: 'זֶה אָח שֶׁלָּךְ?', meaningZh: '这是你兄弟吗？', isCorrect: true },
            { hebrew: 'זֹאת אִמָּא שֶׁלָּךְ?', meaningZh: '这位是你妈妈吗？', isCorrect: false },
            { hebrew: 'אֵיךְ קוֹרְאִים לָהּ?', meaningZh: '她叫什么名字？', isCorrect: false },
          ],
          transferTask: '换成姐姐来接人，门外有两位女性，先问出名字再叫对人。',
          transferReference: '问 זֹאת אָחוֹת שֶׁלָּךְ? / אֵיךְ קוֹרְאִים לָהּ?，叫对名字后说 נוֹעָה פֹּה.。',
        },
        {
          id: 'pre-a1-12',
          number: 12,
          title: '介绍两位新朋友互相认识',
          tag: '互相介绍',
          scenario: '诺娅认识林和鲁特，两人彼此还不认识。听诺娅介绍时别把鲁特认成她的姐姐，听清她是妈妈。',
          speakingFocus: '主动用 זֹאת…（这位是……）介绍女性，זֶה…（这位是……）介绍男性；复用 שֶׁלִּי（我的）。',
          listenQuestion: '第一遍听：林一开始把鲁特误认成了诺娅的谁？鲁特实际是谁？',
          activeVocab: [
            vocab('זֹאת…', 'zot…', '这位是……（介绍女性）'),
            vocab('וְזֶה…', 've-ze…', '这位是……（介绍男性）'),
          ],
          receptiveVocab: [vocab('אָחוֹת שֶׁל…', 'achot shel…', '……的姐妹')],
          recycledVocab: [
            vocab('נָעִים מְאוֹד', 'na’im me’od', '很高兴认识你'),
            vocab('סְלִיחָה', 'slicha', '不好意思', 'slicha'),
          ],
          dialogue: [
            line('诺娅', false, 'לִין, זֹאת רוּת.', '林，这位是鲁特。', {
              transliteration: 'Lin, zot Rut.',
            }),
            line('林', true, 'רוּת, נָעִים מְאוֹד. אַתְּ אָחוֹת שֶׁל נוֹעָה?', '鲁特，很高兴认识你。你是诺娅的姐姐吗？', {
              transliteration: 'Rut, na’im me’od. At achot shel Noa?',
              hint: 'רוּת, נָעִים מְאוֹד…',
            }),
            line('鲁特', false, 'לֹא, אֲנִי אִמָּא שֶׁל נוֹעָה.', '不是，我是诺娅的妈妈。', {
              transliteration: 'Lo, ani ima shel Noa.',
            }),
            line('林', true, 'אָה, סְלִיחָה! קוֹרְאִים לִי לִין.', '哦，不好意思！我叫林。', {
              transliteration: 'Ah, slicha! Kor’im li Lin.',
              hint: 'אָה, סְלִיחָה!…',
            }),
            line('鲁特', false, 'נָעִים מְאוֹד, לִין.', '很高兴认识你，林。', {
              transliteration: 'Na’im me’od, Lin.',
            }),
            line('诺娅', false, 'וְזֶה אָח שֶׁלִּי, אָמִיר.', '〔指阿米尔〕这位是我兄弟阿米尔。', {
              transliteration: 'Ve-ze ach sheli, Amir.',
            }),
          ],
          grammarNote: 'שֶׁל 表示「……的」：אִמָּא שֶׁל נוֹעָה（诺娅的妈妈），与 שֶׁלִּי（我的）同源。',
          challengePrompt: '要把自己的兄弟阿米尔介绍给朋友，用哪句更准确？',
          challengeOptions: [
            { hebrew: 'זֶה אָח שֶׁלִּי, אָמִיר.', meaningZh: '这位是我兄弟阿米尔。', isCorrect: true },
            { hebrew: 'זֹאת אָח שֶׁלִּי, אָמִיר.', meaningZh: '阴性指代搭配错误。', isCorrect: false },
            { hebrew: 'זֹאת אִמָּא שֶׁל נוֹעָה.', meaningZh: '这位是诺娅的妈妈。', isCorrect: false },
          ],
          transferTask: '拿一张虚构家庭卡介绍两位亲友，搭档摆名牌和关系标签；放错时自己出声澄清。',
          transferReference: '女性用 זֹאת，男性用 זֶה；放错关系时说 לֹא, זֹאת אִמָּא שֶׁלִּי / זֶה אָח שֶׁלִּי。',
        },
      ],
    },

    // =========================================================================
    // 单元 05 我的书和笔（第 13–15 课）
    // =========================================================================
    {
      id: 'pre-a1-u05',
      number: 5,
      title: '我的书和笔',
      summary: '借用、寻找和归还教室常见物品，掌握「有 / 没有（יֵשׁ / אֵין לִי）」与「这是谁的（שֶׁל מִי）」。',
      coreWords: [
        vocab('סֵפֶר', 'sefer', '书', 'sefer'),
        vocab('עֵט', 'et', '笔', 'et'),
        vocab('תִּיק', 'tik', '包', 'tik'),
      ],
      keyExpressions: ['יֵשׁ עֵט? 有笔吗？', 'אֵיפֹה הַסֵּפֶר? 书在哪儿？', 'שֶׁל מִי הַסֵּפֶר? 这本书是谁的？'],
      unitTask: '向同桌借笔并听懂替代品，核对物主后归还书和笔。',
      lessons: [
        {
          id: 'pre-a1-13',
          number: 13,
          title: '同桌只有铅笔',
          tag: '借物应答',
          scenario: '名牌还空着，林需要写字。诺娅的包里只有铅笔；林可以接受，也可以继续借笔。',
          speakingFocus: '主动用 יֵשׁ…?（有……吗）和 אֵין לִי（我没有）。分清 עֵט（笔）与 עִפָּרוֹן（铅笔）。',
          listenQuestion: '第一遍听：诺娅有钢笔/圆珠笔吗？她借给了林什么？',
          activeVocab: [
            vocab('עֵט', 'et', '笔', 'et'),
            vocab('עִפָּרוֹן', 'iparon', '铅笔', 'iparon'),
            vocab('אֵין לִי', 'ein li', '我没有'),
          ],
          receptiveVocab: [vocab('בְּכֵיף', 'bekeif', '不客气 / 乐意效劳')],
          recycledVocab: [
            vocab('יֵשׁ', 'yesh', '有', 'yesh'),
            vocab('הִנֵּה', 'hine', '给你 / 还你'),
          ],
          dialogue: [
            line('林', true, 'סְלִיחָה, יֵשׁ עֵט?', '不好意思，有笔吗？', {
              transliteration: 'Slicha, yesh et?',
              hint: 'סְלִיחָה, יֵשׁ…?',
            }),
            line('诺娅', false, 'עֵט אֵין לִי. יֵשׁ לִי עִפָּרוֹן.', '我没有笔，有铅笔。', {
              transliteration: 'Et ein li. Yesh li iparon.',
            }),
            line('林', true, 'עִפָּרוֹן? כֵּן, תּוֹדָה.', '铅笔？好，谢谢。', {
              transliteration: 'Iparon? Ken, toda.',
              hint: 'עִפָּרוֹן?…',
            }),
            line('诺娅', false, 'בְּבַקָּשָׁה.', '给你。', { transliteration: 'Bevakasha.' }),
            line('林', true, 'הִנֵּה הָעִפָּרוֹן. תּוֹדָה!', '〔写完递回〕铅笔还你。谢谢！', {
              transliteration: 'Hine ha-iparon. Toda!',
              hint: 'הִנֵּה…',
            }),
            line('诺娅', false, 'בְּכֵיף.', '不客气。', { transliteration: 'Bekeif.' }),
          ],
          grammarNote: 'יֵשׁ לִי = 我有，אֵין לִי = 我没有。归还物品时用 הִנֵּה + 物品即可。',
          challengePrompt: '诺娅说只有铅笔，但任务要求必须用钢笔（עֵט），如何礼貌婉拒？',
          challengeOptions: [
            { hebrew: 'לֹא, תּוֹדָה.', meaningZh: '不用了，谢谢。', isCorrect: true },
            { hebrew: 'כֵּן, בְּבַקָּשָׁה.', meaningZh: '好的，请给我。', isCorrect: false },
            { hebrew: 'הִנֵּה הָעִפָּרוֹן.', meaningZh: '铅笔还你。', isCorrect: false },
          ],
          transferTask: '一轮拿「必须用笔」卡婉拒铅笔转向他人再借，另一轮允许铅笔并完整走完借还。',
          transferReference: '婉拒用 לֹא, תּוֹדָה；接受并归还用 כֵּן, תּוֹדָה → הִנֵּה הָעִפָּרוֹן, תּוֹדָה!。',
        },
        {
          id: 'pre-a1-14',
          number: 14,
          title: '书在哪个包里',
          tag: '寻找物品',
          scenario: '两人要上课。诺娅记得把书放进一个包，却想不起是谁的包。林能检查自己的包。',
          speakingFocus: '主动问 אֵיפֹה הַסֵּפֶר?（书在哪儿）；比较 בַּתִּיק（在包里）、בַּתִּיק שֶׁלִּי（在我的包里）。',
          listenQuestion: '第一遍听：书最后是在谁的包里找到的？他们怎么确认书的主人？',
          activeVocab: [
            vocab('אֵיפֹה', 'eifo', '在哪里', 'eifo'),
            vocab('סֵפֶר', 'sefer', '书', 'sefer'),
            vocab('בַּתִּיק', 'batik', '在包里'),
          ],
          receptiveVocab: [
            vocab('רֶגַע', 'rega', '等等 / 稍等', 'rega'),
            vocab('מָה כָּתוּב עָלָיו?', 'ma katuv alav?', '上面写着什么？'),
          ],
          recycledVocab: [vocab('שֶׁלִּי', 'sheli', '我的', 'sheli')],
          dialogue: [
            line('诺娅', false, 'אֵיפֹה הַסֵּפֶר?', '书在哪儿？', {
              transliteration: 'Eifo ha-sefer?',
            }),
            line('林', true, 'אוּלַי בַּתִּיק שֶׁלָּךְ?', '会不会在你的包里？', {
              transliteration: 'Ulai batik shelach?',
              hint: 'אוּלַי בַּתִּיק…?',
            }),
            line('诺娅', false, 'לֹא. יֵשׁ פֹּה רַק עֵט.', '〔翻包〕没有。这里只有笔。', {
              transliteration: 'Lo. Yesh po rak et.',
            }),
            line('林', true, 'רֶגַע… הִנֵּה סֵפֶר.', '〔打开自己的包〕等等……这儿有本书。', {
              transliteration: 'Rega… hine sefer.',
              hint: 'רֶגַע… הִנֵּה…',
            }),
            line('诺娅', false, 'מָה כָּתוּב עָלָיו?', '上面写着什么？', {
              transliteration: 'Ma katuv alav?',
            }),
            line('林', true, 'נוֹעָה.', '诺娅。', { transliteration: 'Noa.', hint: 'נוֹעָה.' }),
            line('诺娅', false, 'אָז זֶה הַסֵּפֶר שֶׁלִּי!', '那就是我的书！', {
              transliteration: 'Az ze ha-sefer sheli!',
            }),
          ],
          grammarNote: 'בְּ־（在……里）与定冠词 הַ־ 合并读作 בַּ־，因此「在包里」写作 בַּתִּיק（batik）。',
          challengePrompt: '想问同伴「书在哪儿？」，该怎么问？',
          challengeOptions: [
            { hebrew: 'אֵיפֹה הַסֵּפֶר?', meaningZh: '书在哪儿？', isCorrect: true },
            { hebrew: 'שֶׁל מִי הַסֵּפֶר?', meaningZh: '书是谁的？', isCorrect: false },
            { hebrew: 'מָה כָּתוּב עָלָיו?', meaningZh: '上面写着什么？', isCorrect: false },
          ],
          transferTask: '第一本书贴「达尼」，先读出名字放回，再查另一处找诺娅的书。',
          transferReference: '读出 דָּנִי 后说 לֹא, כָּתוּב דָּנִי，再继续寻找。',
        },
        {
          id: 'pre-a1-15',
          number: 15,
          title: '确认物主，归还书和笔',
          tag: '核对归还',
          scenario: '课后桌上留下一本书和一支笔。哪件物品属于诺娅，只有她自己知道。',
          speakingFocus: '主动用 שֶׁל מִי…?（……是谁的）和 שֶׁלִּי（我的）。复用物品词和名字。',
          listenQuestion: '第一遍听：桌上的书和笔分别属于谁？',
          activeVocab: [
            vocab('שֶׁל מִי…?', 'shel mi…?', '……是谁的？'),
            vocab('שֶׁל דָּנִי', 'shel Dani', '达尼的'),
          ],
          receptiveVocab: [vocab('חִפַּשְׂתִּי אוֹתוֹ', 'chipasti oto', '我正找它呢')],
          recycledVocab: [
            vocab('סֵפֶר', 'sefer', '书', 'sefer'),
            vocab('עֵט', 'et', '笔', 'et'),
          ],
          dialogue: [
            line('林', true, 'שֶׁל מִי הַסֵּפֶר?', '这本书是谁的？', {
              transliteration: 'Shel mi ha-sefer?',
              hint: 'שֶׁל מִי…?',
            }),
            line('诺娅', false, 'שֶׁלִּי. תּוֹדָה.', '我的，谢谢。', {
              transliteration: 'Sheli. Toda.',
            }),
            line('林', true, 'וְהָעֵט גַּם שֶׁלָּךְ?', '笔也是你的吗？', {
              transliteration: 'Ve-ha-et gam shelach?',
              hint: 'וְהָעֵט…?',
            }),
            line('诺娅', false, 'לֹא, הָעֵט שֶׁל דָּנִי.', '不是，笔是达尼的。', {
              transliteration: 'Lo, ha-et shel Dani.',
            }),
            line('林', true, 'דָּנִי, הָעֵט שֶׁלְּךָ?', '达尼，这是你的笔吗？', {
              transliteration: 'Dani, ha-et shelcha?',
              hint: 'דָּנִי, הָעֵט…?',
            }),
            line('达尼', false, 'כֵּן! תּוֹדָה, חִפַּשְׂתִּי אוֹתוֹ.', '是！谢谢，我正找它呢。', {
              transliteration: 'Ken! Toda, chipasti oto.',
            }),
          ],
          grammarNote: 'שֶׁל מִי 固定用于询问归属，后接带定冠词 הַ־ 的物品名，如 שֶׁל מִי הַסֵּפֶר?。',
          challengePrompt: '看到桌上一支无人认领的笔，怎么问大家「这支笔是谁的？」',
          challengeOptions: [
            { hebrew: 'שֶׁל מִי הָעֵט?', meaningZh: '这支笔是谁的？', isCorrect: true },
            { hebrew: 'אֵיפֹה הָעֵט?', meaningZh: '笔在哪儿？', isCorrect: false },
            { hebrew: 'יֵשׁ עֵט?', meaningZh: '有笔吗？', isCorrect: false },
          ],
          transferTask: '两件物品可能同属一人或分属两人，逐一用 שֶׁל מִי 核对后归还给物主。',
          transferReference: '逐件询问并确认 כֵּן / לֹא 后再递交。',
        },
      ],
    },

    // =========================================================================
    // 单元 06 听数和取物（第 16–18 课）
    // =========================================================================
    {
      id: 'pre-a1-u06',
      number: 6,
      title: '听数和取物',
      summary: '听辨一到十、区分桌号与数量，整块掌握「一杯 / 两杯」常用搭配并在交接时核对补齐。',
      coreWords: [
        vocab('אֶחָד / אַחַת', 'echad / achat', '一（阳/阴）', 'echad'),
        vocab('שְׁנַיִם / שְׁתַּיִם', 'shnayim / shtayim', '二（阳/阴）'),
        vocab('כּוֹס', 'kos', '杯子', 'kos'),
      ],
      keyExpressions: ['כַּמָּה? 多少？', 'כּוֹס אַחַת 一杯', 'שְׁתֵּי כּוֹסוֹת 两杯'],
      unitTask: '听同伴要几杯水并摆出正确数量，区分桌号与杯数。',
      lessons: [
        {
          id: 'pre-a1-16',
          number: 16,
          title: '谁是几号',
          tag: '听辨数字',
          scenario: '来活动的人领一到十号数字卡。林只听到叫号，看不到接待员的表格。',
          speakingFocus:
            '听辨独立报数 אַחַת、שְׁתַּיִם、שָׁלוֹשׁ、אַרְבַּע、חָמֵשׁ、שֵׁשׁ、שֶׁבַע、שְׁמוֹנֶה、תֵּשַׁע、עֶשֶׂר。开口先用自己的号码。',
          listenQuestion: '第一遍听：林手里拿的是几号卡？七号又是谁？',
          activeVocab: [
            vocab('שֵׁשׁ', 'shesh', '六', 'shesh'),
            vocab('שֶׁבַע', 'sheva', '七', 'sheva'),
            vocab('מִסְפָּר', 'mispar', '号码 / 数字', 'mispar'),
          ],
          receptiveVocab: [vocab('עַכְשָׁו', 'achshav', '现在', 'achshav')],
          recycledVocab: [
            vocab('אֲנִי', 'ani', '我', 'ani'),
            vocab('פֹּה', 'po', '在 / 这里'),
          ],
          dialogue: [
            line('接待员', false, 'מִסְפָּר שֶׁבַע?', '七号？', { transliteration: 'Mispar sheva?' }),
            line('林', true, 'שֵׁשׁ?', '〔拿着六号卡〕是六号吗？', {
              transliteration: 'Shesh?',
              hint: 'שֵׁשׁ?',
              note: 'שֵׁשׁ（六）以 /sh/ 结尾，שֶׁבַע（七）双音节 she-va，注意听辨区分。',
            }),
            line('接待员', false, 'לֹא, שֶׁבַע.', '不是，七。', { transliteration: 'Lo, sheva.' }),
            line('林', true, 'אָז לֹא אֲנִי. אֲנִי שֵׁשׁ.', '那不是我。我是六号。', {
              transliteration: 'Az lo ani. Ani shesh.',
              hint: 'אָז לֹא אֲנִי…',
            }),
            line('诺娅', false, 'אֲנִי שֶׁבַע.', '我是七号。', { transliteration: 'Ani sheva.' }),
            line('接待员', false, 'יֹפִי, נוֹעָה. עַכְשָׁו שֵׁשׁ.', '好，诺娅。现在六号。', {
              transliteration: 'Yofi, Noa. Achshav shesh.',
            }),
            line('林', true, 'כֵּן, אֲנִי פֹּה.', '在这儿，是我。', {
              transliteration: 'Ken, ani po.',
              hint: 'כֵּן, אֲנִי…',
            }),
          ],
          grammarNote: '希伯来语独立报数、门牌号、号码牌统一使用阴性数字（אַחַת、שְׁתַּיִם… עֶשֶׂר）。',
          challengePrompt: '听到叫号 מִסְפָּר שֶׁבַע?，对应数字几？',
          challengeOptions: [
            { hebrew: 'שֶׁבַע', meaningZh: '7（七）', isCorrect: true },
            { hebrew: 'שֵׁשׁ', meaningZh: '6（六）', isCorrect: false },
            { hebrew: 'שָׁלוֹשׁ', meaningZh: '3（三）', isCorrect: false },
          ],
          transferTask: '分两轮打乱听 1–5 和 6–10 叫号；如果六和七听混，单独对比 שֵׁשׁ / שֶׁבַע。',
          transferReference: '听到自己号码时迅速回应 כֵּן, אֲנִי פֹּה.。',
        },
        {
          id: 'pre-a1-17',
          number: 17,
          title: '替朋友一起拿两杯水',
          tag: '杯数搭配',
          scenario: '柜台只有一壶水，但诺娅是来替两个人取水的。店员要确定需要几个杯子。',
          speakingFocus: '把 כּוֹס אַחַת（一杯）、שְׁתֵּי כּוֹסוֹת（两杯）整块学。主动问 כַּמָּה?（多少）。',
          listenQuestion: '第一遍听：诺娅一共要了几杯水？分别给谁？',
          activeVocab: [
            vocab('כּוֹס אַחַת', 'kos achat', '一杯'),
            vocab('שְׁתֵּי כּוֹסוֹת', 'shtei kosot', '两杯'),
            vocab('כַּמָּה?', 'kama?', '多少？', 'kamah'),
          ],
          receptiveVocab: [vocab('שְׁתֵּיהֶן', 'shtehen', '两杯都 / 她们俩都')],
          recycledVocab: [
            vocab('אֶפְשָׁר מַיִם', 'efshar mayim', '可以给我水吗'),
            vocab('לִי', 'li', '给我'),
          ],
          dialogue: [
            line('诺娅', true, 'אֶפְשָׁר מַיִם, בְּבַקָּשָׁה?', '请给我水，好吗？', {
              transliteration: 'Efshar mayim, bevakasha?',
              hint: 'אֶפְשָׁר מַיִם…?',
            }),
            line('店员', false, 'כּוֹס אַחַת?', '〔举一只杯子〕要一杯吗？', {
              transliteration: 'Kos achat?',
            }),
            line('诺娅', true, 'שְׁתֵּי כּוֹסוֹת, בְּבַקָּשָׁה.', '请给我两杯。', {
              transliteration: 'Shtei kosot, bevakasha.',
              hint: 'שְׁתֵּי כּוֹסוֹת…',
              note: 'כּוֹס（杯子）是阴性名词：「一杯」把数字放后面 כּוֹס אַחַת，「两杯」用构造态 שְׁתֵּי כּוֹסוֹת。',
            }),
            line('店员', false, 'שְׁתֵּיהֶן מַיִם?', '两杯都是水吗？', {
              transliteration: 'Shtehen mayim?',
            }),
            line('诺娅', true, 'כֵּן. אַחַת לִי וְאַחַת לְלִין.', '是，一杯给我，一杯给林。', {
              transliteration: 'Ken. Achat li ve-achat le-Lin.',
              hint: 'כֵּן. אַחַת לִי…',
            }),
            line('店员', false, 'בְּבַקָּשָׁה.', '〔递两杯〕给你。', { transliteration: 'Bevakasha.' }),
            line('诺娅', true, 'תּוֹדָה!', '谢谢！', { transliteration: 'Toda!', hint: 'תּוֹדָה!' }),
          ],
          grammarNote: 'כּוֹס אַחַת（一杯）与 שְׁתֵּי כּוֹסוֹת（两杯）建议整块记忆，直接套进点单句。',
          challengePrompt: '想替自己和朋友一共要「两杯」，怎么说？',
          challengeOptions: [
            { hebrew: 'שְׁתֵּי כּוֹסוֹת, בְּבַקָּשָׁה.', meaningZh: '请给我两杯。', isCorrect: true },
            { hebrew: 'כּוֹס אַחַת, בְּבַקָּשָׁה.', meaningZh: '请给我一杯。', isCorrect: false },
            { hebrew: 'שָׁלוֹשׁ כּוֹסוֹת, בְּבַקָּשָׁה.', meaningZh: '请给我三杯。', isCorrect: false },
          ],
          transferTask: '任选一张订单（一杯水 / 两杯水 / 一水一茶），不看单靠口头确认拿对杯数和饮品。',
          transferReference: '一水一茶可说 כּוֹס מַיִם וְכוֹס תֵּה, בְּבַקָּשָׁה.。',
        },
        {
          id: 'pre-a1-18',
          number: 18,
          title: '三号桌还少一杯',
          tag: '桌号与数量',
          scenario: '三号桌要了两杯水。送水人把桌号当成了杯数，拿来三杯，林得赶紧提醒他。',
          speakingFocus: '分别使用 מִסְפָּר…（编号……）、כּוֹסוֹת（杯子）；巩固桌号和数量的区别。',
          listenQuestion: '第一遍听：三号桌一共要几杯水？桌上已有几杯，只需再补几杯？',
          activeVocab: [
            vocab('שֻׁלְחָן', 'shulchan', '桌子', 'shulchan'),
            vocab('עוֹד אַחַת', 'od achat', '再来一杯 / 再一个'),
          ],
          receptiveVocab: [vocab('כְּבָר פֹּה', 'kvar po', '已经在这儿了')],
          recycledVocab: [
            vocab('שָׁלוֹשׁ', 'shalosh', '三'),
            vocab('שְׁתֵּי כּוֹסוֹת', 'shtei kosot', '两杯'),
          ],
          dialogue: [
            line('送水人', false, 'שָׁלוֹשׁ כּוֹסוֹת מַיִם?', '是要三杯水吗？', {
              transliteration: 'Shalosh kosot mayim?',
            }),
            line('林', true, 'לֹא. שֻׁלְחָן שָׁלוֹשׁ, שְׁתֵּי כּוֹסוֹת.', '不是，三号桌，两杯。', {
              transliteration: 'Lo. Shulchan shalosh, shtei kosot.',
              hint: 'לֹא. שֻׁלְחָן…',
            }),
            line('送水人', false, 'שְׁתֵּי כּוֹסוֹת לְכָאן?', '〔到桌边〕这两杯是送这桌的吗？', {
              transliteration: 'Shtei kosot lechan?',
            }),
            line('林', true, 'כֵּן, אֲבָל אַחַת כְּבָר פֹּה.', '〔指桌上的杯子〕对，但桌上已经有一杯了。', {
              transliteration: 'Ken, aval achat kvar po.',
              hint: 'כֵּן, אֲבָל…',
            }),
            line('送水人', false, 'אָז רַק עוֹד אַחַת?', '那只需要再补一杯吗？', {
              transliteration: 'Az rak od achat?',
            }),
            line('林', true, 'כֵּן. עַכְשָׁו יֵשׁ שְׁתַּיִם. תּוֹדָה.', '对，现在正好两杯了，谢谢。', {
              transliteration: 'Ken. Achshav yesh shtayim. Toda.',
              hint: 'כֵּן. עַכְשָׁו…',
            }),
          ],
          grammarNote: '「桌号」把数字放在名词后（שֻׁלְחָן שָׁלוֹשׁ = 三号桌），「数量」把数字放在复数名词前（שָׁלוֹשׁ כּוֹסוֹת = 三杯）。',
          challengePrompt: '想澄清「不是三杯，是三号桌、两杯」，选哪句？',
          challengeOptions: [
            { hebrew: 'לֹא. שֻׁלְחָן שָׁלוֹשׁ, שְׁתֵּי כּוֹסוֹת.', meaningZh: '不是，三号桌，两杯。', isCorrect: true },
            { hebrew: 'כֵּן. שָׁלוֹשׁ כּוֹסוֹת.', meaningZh: '对，三杯。', isCorrect: false },
            { hebrew: 'אָז רַק עוֹד אַחַת.', meaningZh: '那只需要再补一杯。', isCorrect: false },
          ],
          transferTask: '改为二号桌（שֻׁלְחָן שְׁתַּיִם）要三杯，桌上已有一杯，只需再补两杯。',
          transferReference: '先纠错 שֻׁלְחָן שְׁתַּיִם, שָׁלוֹשׁ כּוֹסוֹת，再说明 אַחַת כְּבָר פֹּה, רַק עוֹד שְׁתַּיִם.。',
        },
      ],
    },

    // =========================================================================
    // 单元 07 找到入口（第 19–21 课）
    // =========================================================================
    {
      id: 'pre-a1-u07',
      number: 7,
      title: '找到入口',
      summary: '结合门牌标识与路人口头指引，学会问入口与洗手间，并用「在……旁边（לְיַד）」约对碰面地标。',
      coreWords: [
        vocab('פֹּה / שָׁם', 'po / sham', '这里 / 那里'),
        vocab('כְּנִיסָה', 'kenisah', '入口', 'kenisah'),
        vocab('יְצִיאָה', 'yetziyah', '出口', 'yetziyah'),
      ],
      keyExpressions: [
        'אֵיפֹה הַכְּנִיסָה? 入口在哪儿？',
        'אֵיפֹה הַשֵּׁרוּתִים? 洗手间在哪儿？',
        'לְיַד בֵּית הַקָּפֶה 在咖啡馆旁边',
      ],
      unitTask: '看两张门牌指出入口，向人问洗手间并用标志建筑约碰面。',
      linkedAssetNote: '第 20 课可直接衔接情景短语库 p-dir-6（问洗手间）。',
      lessons: [
        {
          id: 'pre-a1-19',
          number: 19,
          title: '这扇门能进去吗',
          tag: '门牌辨认',
          scenario: '林到活动场地，看见两扇门，靠近自己的门上写「出口」。工作人员看得见另一扇门。',
          speakingFocus: '主动问 אֵיפֹה הַכְּנִיסָה?（入口在哪儿）；认读 כְּנִיסָה（入口）、יְצִיאָה（出口）。',
          listenQuestion: '第一遍听：靠近林的那扇门写的是入口还是出口？',
          activeVocab: [
            vocab('כְּנִיסָה', 'kenisah', '入口', 'kenisah'),
            vocab('יְצִיאָה', 'yetziyah', '出口', 'yetziyah'),
            vocab('שָׁם', 'sham', '在那边 / 那里'),
          ],
          receptiveVocab: [vocab('בָּרוּךְ הַבָּא', 'baruch haba', '欢迎（对男性）')],
          recycledVocab: [
            vocab('אֵיפֹה', 'eifo', '在哪里', 'eifo'),
            vocab('פֹּה', 'po', '这里'),
          ],
          dialogue: [
            line('林', true, 'סְלִיחָה, אֵיפֹה הַכְּנִיסָה?', '打扰一下，入口在哪儿？', {
              transliteration: 'Slicha, eifo ha-knisa?',
              hint: 'סְלִיחָה, אֵיפֹה…?',
            }),
            line('工作人员', false, 'שָׁם.', '〔指另一边〕在那边。', { transliteration: 'Sham.' }),
            line('林', true, 'פֹּה?', '〔指近门〕是这扇门吗？', { transliteration: 'Po?', hint: 'פֹּה?' }),
            line('工作人员', false, 'לֹא. פֹּה הַיְּצִיאָה.', '不是，这里是出口。', {
              transliteration: 'Lo. Po ha-yetziya.',
            }),
            line('林', true, 'אָה, כָּתוּב כְּנִיסָה.', '〔走到另一扇门〕哦，上面写着「入口」。', {
              transliteration: 'Ah, katuv knisa.',
              hint: 'אָה, כָּתוּב…',
            }),
            line('工作人员', false, 'נָכוֹן. בָּרוּךְ הַבָּא!', '对。欢迎！', {
              transliteration: 'Nachon. Baruch haba!',
            }),
          ],
          grammarNote: '以色列公共场所门牌极常见无点词 כניסה（入口）与 יציאה（出口），记住首字母 כ / י 可一秒分辨。',
          challengePrompt: '在活动场地看到两扇门，哪一块门牌写着「入口」？',
          challengeOptions: [
            { hebrew: 'כְּנִיסָה', meaningZh: '入口（以 כ 开头）', isCorrect: true },
            { hebrew: 'יְצִיאָה', meaningZh: '出口（以 י 开头）', isCorrect: false },
            { hebrew: 'שֵׁרוּתִים', meaningZh: '洗手间（以 שׁ 开头）', isCorrect: false },
          ],
          transferTask: '互换两张门牌并撤掉手势，先问再走到写有 כְּנִיסָה 的门前大声读出来。',
          transferReference: '认准首字母 כ（כְּנִיסָה = 入口），而非只凭上一轮方向记忆。',
        },
        {
          id: 'pre-a1-20',
          number: 20,
          title: '入口找到了，洗手间呢',
          tag: '方位确认',
          scenario: '林进了大厅找不到洗手间，先问工作人员位置，走到出口后再向路人确认自己没走错。',
          speakingFocus: '主动用 אֵיפֹה הַשֵּׁרוּתִים?（洗手间在哪儿）；听懂 לְיַד（在……旁边）。',
          listenQuestion: '第一遍听：洗手间在入口旁边还是出口旁边？',
          activeVocab: [
            vocab('שֵׁרוּתִים', 'sherutim', '洗手间', 'sherutim'),
            vocab('לְיַד', 'leyad', '在……旁边', 'leyad'),
          ],
          receptiveVocab: [vocab('לְיַד הַיְּצִיאָה', 'leyad ha-yetziya', '在出口旁边')],
          recycledVocab: [
            vocab('אֵיפֹה', 'eifo', '在哪里', 'eifo'),
            vocab('כְּנִיסָה', 'kenisah', '入口', 'kenisah'),
          ],
          dialogue: [
            line('林', true, 'אֵיפֹה הַשֵּׁרוּתִים, בְּבַקָּשָׁה?', '请问洗手间在哪儿？', {
              transliteration: 'Eifo ha-sherutim, bevakasha?',
              hint: 'אֵיפֹה הַשֵּׁרוּתִים…?',
            }),
            line('工作人员', false, 'לְיַד הַיְּצִיאָה.', '在出口旁边。', {
              transliteration: 'Leyad ha-yetziya.',
            }),
            line('林', true, 'לְיַד הַכְּנִיסָה?', '是在入口旁边吗？', {
              transliteration: 'Leyad ha-knisa?',
              hint: 'לְיַד…?',
            }),
            line('工作人员', false, 'לֹא, לְיַד הַיְּצִיאָה.', '不，在出口旁边。', {
              transliteration: 'Lo, leyad ha-yetziya.',
            }),
            line('林', true, 'הַשֵּׁרוּתִים פֹּה?', '〔到出口问另一人〕洗手间在这儿吗？', {
              transliteration: 'Ha-sherutim po?',
              hint: 'הַשֵּׁרוּתִים…?',
            }),
            line('路人', false, 'כֵּן, פֹּה.', '对，在这儿。', { transliteration: 'Ken, po.' }),
          ],
          grammarNote: 'לְיַד 后直接加地标名词表示「在……旁边」，如 לְיַד הַיְּצִיאָה（在出口旁）。',
          challengePrompt: '想礼貌询问「请问洗手间在哪儿？」，该怎么说？',
          challengeOptions: [
            { hebrew: 'אֵיפֹה הַשֵּׁרוּתִים, בְּבַקָּשָׁה?', meaningZh: '请问洗手间在哪儿？', isCorrect: true },
            { hebrew: 'אֵיפֹה הַסֵּפֶר?', meaningZh: '书在哪儿？', isCorrect: false },
            { hebrew: 'לְיַד הַכְּנִיסָה?', meaningZh: '是在入口旁边吗？', isCorrect: false },
          ],
          transferTask: '换一张洗手间靠近入口的简图，不看图凭工作人员口头说明把标记摆对位置。',
          transferReference: '听清 לְיַד הַכְּנִיסָה（入口旁）还是 לְיַד הַיְּצִיאָה（出口旁）。',
        },
        {
          id: 'pre-a1-21',
          number: 21,
          title: '在两个入口之间找朋友',
          tag: '地标汇合',
          scenario: '林和诺娅通电话，都说「我在入口」，却看不到对方。两人各拿一张现场照片，分别能看到咖啡馆和车站。',
          speakingFocus: '复用 פֹּה、שָׁם；用 לְיַד… 指出可辨认的地标，听懂 בֵּית קָפֶה（咖啡馆）、תַּחֲנָה（车站）。',
          listenQuestion: '第一遍听：林在哪个地标旁，诺娅在哪个地标旁？两人最后定在哪里碰面？',
          activeVocab: [
            vocab('בֵּית הַקָּפֶה', 'beit ha-kafe', '咖啡馆'),
            vocab('תַּחֲנָה', 'tachanah', '车站', 'tachanah'),
            vocab('בְּסֵדֶר', 'beseder', '好的 / 没问题', 'beseder'),
          ],
          receptiveVocab: [vocab('נִפָּגֵשׁ', 'nipagesh', '我们碰面')],
          recycledVocab: [
            vocab('לְיַד', 'leyad', '在……旁边', 'leyad'),
            vocab('כְּנִיסָה', 'kenisah', '入口', 'kenisah'),
          ],
          dialogue: [
            line('林', true, 'נוֹעָה, אֵיפֹה אַתְּ?', '诺娅，你在哪里？', {
              transliteration: 'Noa, eifo at?',
              hint: 'נוֹעָה, אֵיפֹה…?',
            }),
            line('诺娅', false, 'אֲנִי בַּכְּנִיסָה.', '我在入口。', {
              transliteration: 'Ani ba-knisa.',
            }),
            line('林', true, 'גַּם אֲנִי. לְיַד בֵּית הַקָּפֶה?', '我也是。在咖啡馆旁边吗？', {
              transliteration: 'Gam ani. Leyad beit ha-kafe?',
              hint: 'גַּם אֲנִי. לְיַד…?',
            }),
            line('诺娅', false, 'לֹא, לְיַד הַתַּחֲנָה.', '不，在车站旁边。', {
              transliteration: 'Lo, leyad ha-tachana.',
            }),
            line('林', true, 'אָה! אֲנִי בַּכְּנִיסָה הַשְּׁנִיָּה.', '哦！我在另一个入口。', {
              transliteration: 'Ah! Ani ba-knisa ha-shniya.',
              hint: 'אָה! אֲנִי בַּכְּנִיסָה…',
            }),
            line('诺娅', false, 'אֲנִי בָּאָה אֵלֶיךָ. נִפָּגֵשׁ לְיַד בֵּית הַקָּפֶה.', '我来找你。我们在咖啡馆旁边碰面。', {
              transliteration: 'Ani ba’a elecha. Nipagesh leyad beit ha-kafe.',
            }),
            line('林', true, 'בְּסֵדֶר, אֲנִי פֹּה.', '好，我在这儿。', {
              transliteration: 'Beseder, ani po.',
              hint: 'בְּסֵדֶר…',
            }),
          ],
          grammarNote: 'בְּסֵדֶר（好的 / 没问题）是现代希伯来语最常用的口头答应语。',
          challengePrompt: '想确认朋友「在车站旁边吗？」，该怎么问？',
          challengeOptions: [
            { hebrew: 'לְיַד הַתַּחֲנָה?', meaningZh: '在车站旁边吗？', isCorrect: true },
            { hebrew: 'לְיַד בֵּית הַקָּפֶה?', meaningZh: '在咖啡馆旁边吗？', isCorrect: false },
            { hebrew: 'אֲנִי בַּכְּנִיסָה.', meaningZh: '我在入口。', isCorrect: false },
          ],
          transferTask: '两人各看自己的位置图，不能光说 פֹּה，要报出身边的地标直到在同一个入口碰头。',
          transferReference: '问 לְיַד בֵּית הַקָּפֶה? / לְיַד הַתַּחֲנָה?，达成一致说 בְּסֵדֶר, נִפָּגֵשׁ לְיַד…。',
        },
      ],
    },

    // =========================================================================
    // 单元 08 一天里的招呼（第 22–24 课）
    // =========================================================================
    {
      id: 'pre-a1-u08',
      number: 8,
      title: '一天里的招呼',
      summary: '按早晚时间招呼、确认今天还是明天并道别，在第 24 课综合值班接待完成 Pre-A1 全部交际动作。',
      coreWords: [
        vocab('בֹּקֶר', 'boker', '早晨', 'boker'),
        vocab('עֶרֶב', 'erev', '晚上', 'erev'),
        vocab('מָחָר', 'machar', '明天', 'machar'),
      ],
      keyExpressions: ['בֹּקֶר טוֹב! 早上好！', 'עֶרֶב טוֹב! 晚上好！', 'לְהִתְרָאוֹת מָחָר. 明天见。'],
      unitTask: '看时间图在两个时段说合适的问候与道别，并独立完成一次接待值班。',
      lessons: [
        {
          id: 'pre-a1-22',
          number: 22,
          title: '早上好，今天改喝水',
          tag: '早间问候',
          scenario: '早上开门，林已经记得诺娅爱喝茶，今天她却想要水。先根据时间打招呼，再听她实际怎么回答。',
          speakingFocus: '主动用 בֹּקֶר טוֹב（早上好）。复用饮品、接受与婉拒。',
          listenQuestion: '第一遍听：诺娅平时喝茶，今天早上她想喝什么？',
          activeVocab: [
            vocab('בֹּקֶר טוֹב', 'boker tov', '早上好', 'boker-tov'),
            vocab('הַיּוֹם', 'hayom', '今天', 'hayom'),
          ],
          receptiveVocab: [vocab('כָּרָגִיל', 'karagil', '跟平时一样')],
          recycledVocab: [
            vocab('תֵּה', 'teh', '茶', 'teh'),
            vocab('מַיִם', 'mayim', '水', 'mayim'),
          ],
          dialogue: [
            line('林', true, 'בֹּקֶר טוֹב, נוֹעָה!', '早上好，诺娅！', {
              transliteration: 'Boker tov, Noa!',
              hint: 'בֹּקֶר טוֹב…',
            }),
            line('诺娅', false, 'בֹּקֶר טוֹב!', '早上好！', { transliteration: 'Boker tov!' }),
            line('林', true, 'תֵּה, כָּרָגִיל?', '跟平时一样喝茶吗？', {
              transliteration: 'Te, karagil?',
              hint: 'תֵּה…?',
            }),
            line('诺娅', false, 'הַיּוֹם לֹא. אֶפְשָׁר מַיִם?', '今天不喝茶。可以给我水吗？', {
              transliteration: 'Hayom lo. Efshar mayim?',
            }),
            line('林', true, 'כֵּן, בְּבַקָּשָׁה.', '可以，给你。', {
              transliteration: 'Ken, bevakasha.',
              hint: 'כֵּן…',
            }),
            line('诺娅', false, 'תּוֹדָה, לִין.', '谢谢，林。', { transliteration: 'Toda, Lin.' }),
          ],
          grammarNote: 'בֹּקֶר（早晨）+ טוֹב（好）= 早上好！用于中午前见面打招呼。',
          challengePrompt: '早上在社区教室遇到诺娅，先怎么打招呼？',
          challengeOptions: [
            { hebrew: 'בֹּקֶר טוֹב, נוֹעָה!', meaningZh: '早上好，诺娅！', isCorrect: true },
            { hebrew: 'עֶרֶב טוֹב, נוֹעָה!', meaningZh: '晚上好，诺娅！', isCorrect: false },
            { hebrew: 'לְהִתְרָאוֹת מָחָר!', meaningZh: '明天见！', isCorrect: false },
          ],
          transferTask: '第二轮给诺娅「今天还是想喝茶」的卡，听清楚 כֵּן 还是 הַיּוֹם לֹא 再递饮品。',
          transferReference: '别凭上一轮记忆直接拿水，要按对方当场说的饮品递交。',
        },
        {
          id: 'pre-a1-23',
          number: 23,
          title: '是今晚见，还是明晚见',
          tag: '时间确认',
          scenario: '两人傍晚相遇。一个人把活动日期记成了今天，另一人手里有正确的邀请卡。',
          speakingFocus: '主动用 עֶרֶב טוֹב（晚上好）、הַיּוֹם（今天）、מָחָר（明天）。分清眼前的问候和将来的约定。',
          listenQuestion: '第一遍听：聚会到底是在今天、明天早上，还是明天晚上？',
          activeVocab: [
            vocab('עֶרֶב טוֹב', 'erev tov', '晚上好', 'erev-tov'),
            vocab('מָחָר', 'machar', '明天', 'machar'),
            vocab('לְהִתְרָאוֹת מָחָר', 'lehitra’ot machar', '明天见'),
          ],
          receptiveVocab: [
            vocab('בַּבֹּקֶר', 'baboker', '在早上'),
            vocab('בָּעֶרֶב', 'ba’erev', '在晚上'),
          ],
          recycledVocab: [vocab('הַיּוֹם', 'hayom', '今天', 'hayom')],
          dialogue: [
            line('林', true, 'עֶרֶב טוֹב! הַמִּפְגָּשׁ הַיּוֹם?', '晚上好！聚会是今天吗？', {
              transliteration: 'Erev tov! Ha-mifgash hayom?',
              hint: 'עֶרֶב טוֹב!…?',
            }),
            line('达尼', false, 'עֶרֶב טוֹב. לֹא, מָחָר.', '晚上好。不是，明天。', {
              transliteration: 'Erev tov. Lo, machar.',
            }),
            line('林', true, 'מָחָר בַּבֹּקֶר?', '是明天早上吗？', {
              transliteration: 'Machar baboker?',
              hint: 'מָחָר…?',
            }),
            line('达尼', false, 'לֹא, מָחָר בָּעֶרֶב.', '不是，明天晚上。', {
              transliteration: 'Lo, machar ba’erev.',
            }),
            line('林', true, 'אָה, מָחָר בָּעֶרֶב. תּוֹדָה!', '哦，明天晚上。谢谢！', {
              transliteration: 'Ah, machar ba’erev. Toda!',
              hint: 'אָה, מָחָר…',
            }),
            line('达尼', false, 'לְהִתְרָאוֹת מָחָר.', '明天见。', {
              transliteration: 'Lehitra’ot machar.',
            }),
          ],
          grammarNote: 'בַּבֹּקֶר（在早上）与 בָּעֶרֶב（在晚上）可以直接接在 מָחָר（明天）后精确到时段。',
          challengePrompt: '确认活动在「明天晚上」后，道别说「明天见」该用哪一句？',
          challengeOptions: [
            { hebrew: 'לְהִתְרָאוֹת מָחָר.', meaningZh: '明天见。', isCorrect: true },
            { hebrew: 'בֹּקֶר טוֹב!', meaningZh: '早上好！', isCorrect: false },
            { hebrew: 'מָחָר בַּבֹּקֶר.', meaningZh: '明天早上。', isCorrect: false },
          ],
          transferTask: '邀请卡可能是「明早」或「今晚」，只听对方读卡把日期和时段对应到日历再选道别语。',
          transferReference: '听到 מָחָר בַּבֹּקֶר 贴明早，道别说 לְהִתְרָאוֹת מָחָר.。',
        },
        {
          id: 'pre-a1-24',
          number: 24,
          title: '第一次值班，接待一位新朋友',
          tag: '阶段综合',
          scenario:
            '林第一次在签到台值班当接待员，桌上摆着名牌和饮品；新朋友诺娅会依次报上名字、要两杯水、问出口并约明天见。',
          speakingFocus: '综合用问候、问名、请求重复、确认饮品与数量、指路和道别。',
          listenQuestion: '第一遍听：访客要了两杯水分别给谁？她离开前还问了哪个位置？',
          activeVocab: [
            vocab('אֵיךְ קוֹרְאִים לָךְ?', 'eich kor’im lach?', '你叫什么名字？（问女性）'),
            vocab('שְׁתֵּי כּוֹסוֹת מַיִם', 'shtei kosot mayim', '两杯水'),
          ],
          receptiveVocab: [vocab('אַחַת לִי וְאַחַת לְרוּת', 'achat li ve-achat le-Rut', '一杯给我，一杯给鲁特')],
          recycledVocab: [
            vocab('אֶפְשָׁר שׁוּב?', 'efshar shuv?', '可以再说一遍吗？'),
            vocab('לְיַד בֵּית הַקָּפֶה', 'leyad beit ha-kafe', '在咖啡馆旁边'),
            vocab('לְהִתְרָאוֹת מָחָר', 'lehitra’ot machar', '明天见'),
          ],
          dialogue: [
            line('林', true, 'בֹּקֶר טוֹב! אֵיךְ קוֹרְאִים לָךְ?', '早上好！你叫什么名字？', {
              transliteration: 'Boker tov! Eich kor’im lach?',
              hint: 'בֹּקֶר טוֹב! אֵיךְ…?',
            }),
            line('诺娅', false, 'נוֹעָה.', '诺娅。', { transliteration: 'Noa.' }),
            line('林', true, 'סְלִיחָה, אֶפְשָׁר שׁוּב?', '不好意思，可以再说一遍吗？', {
              transliteration: 'Slicha, efshar shuv?',
              hint: 'סְלִיחָה, אֶפְשָׁר…?',
            }),
            line('诺娅', false, 'נוֹעָה. אֶפְשָׁר שְׁתֵּי כּוֹסוֹת מַיִם?', '诺娅。可以给我两杯水吗？', {
              transliteration: 'Noa. Efshar shtei kosot mayim?',
            }),
            line('林', true, 'כֵּן. אַחַת לָךְ וְאַחַת לְדָנִי?', '可以。一杯给你，一杯给达尼吗？', {
              transliteration: 'Ken. Achat lach ve-achat le-Dani?',
              hint: 'כֵּן. אַחַת לָךְ…?',
            }),
            line('诺娅', false, 'לֹא, אַחַת לִי וְאַחַת לְרוּת.', '不是，一杯给我，一杯给鲁特。', {
              transliteration: 'Lo, achat li ve-achat le-Rut.',
            }),
            line('林', true, 'נוֹעָה וְרוּת. בְּבַקָּשָׁה.', '〔写单、递杯〕诺娅和鲁特。请拿好。', {
              transliteration: 'Noa ve-Rut. Bevakasha.',
              hint: 'נוֹעָה וְרוּת…',
            }),
            line('诺娅', false, 'תּוֹדָה! אֵיפֹה הַיְּצִיאָה?', '谢谢！出口在哪儿？', {
              transliteration: 'Toda! Eifo ha-yetziya?',
            }),
            line('林', true, 'שָׁם, לְיַד בֵּית הַקָּפֶה.', '在那边，咖啡馆旁边。', {
              transliteration: 'Sham, leyad beit ha-kafe.',
              hint: 'שָׁם, לְיַד…',
            }),
            line('诺娅', false, 'תּוֹדָה. לְהִתְרָאוֹת מָחָר!', '谢谢。明天见！', {
              transliteration: 'Toda. Lehitra’ot machar!',
            }),
          ],
          grammarNote: '本课串联了 Pre-A1 全部 8 个单元：早间问候 → 问名字 → 请重说 → 确认杯数与人名 → 指路出口 → 道别。',
          challengePrompt: '访客临走前问 אֵיפֹה הַיְּצִיאָה?，你如何指明「在那边，咖啡馆旁边」？',
          challengeOptions: [
            { hebrew: 'שָׁם, לְיַד בֵּית הַקָּפֶה.', meaningZh: '在那边，咖啡馆旁边。', isCorrect: true },
            { hebrew: 'בֹּקֶר טוֹב, בְּבַקָּשָׁה.', meaningZh: '早上好，请。', isCorrect: false },
            { hebrew: 'שָׁם, לְיַד הַתַּחֲנָה.', meaningZh: '在那边，车站旁边。', isCorrect: false },
          ],
          transferTask: '换用下方阶段结业角色卡（鲁特或达尼），从招呼开始独立完成接待。',
          transferReference: '名牌、杯数、地标、明早/明晚四项全部核对一致即为通关。',
        },
      ],
    },
  ],
  surprises: [
    {
      fromLesson: '第 08 课 · 点完茶',
      twist: '店员回来道歉：סְלִיחָה, נִגְמַר הַתֵּה.（抱歉，茶卖完了。）',
      learnerResponses: '想换水问 אָז יֵשׁ מַיִם?；只想喝茶说 לֹא, תּוֹדָה.。',
      partnerFollowUp: '递水说 כֵּן, הִנֵּה.；收回订单说 בְּסֵדֶר.，两种结果都成立。',
    },
    {
      fromLesson: '第 15 课 · 递还物品',
      twist: '达尼看过笔后说：זֶה לֹא הָעֵט שֶׁלִּי.（这不是我的笔。）',
      learnerResponses: '收回笔再问：אָז שֶׁל מִי הָעֵט?（那这是谁的笔？）',
      partnerFollowUp: '达尼答 אוּלַי שֶׁל לִין.（也许是林的），继续向林确认归还。',
    },
    {
      fromLesson: '第 21 课 · 约在入口',
      twist: '诺娅说：אֲנִי לֹא רוֹאָה בֵּית קָפֶה.（我看不到咖啡馆。）',
      learnerResponses: '换地标问：אַתְּ לְיַד הַתַּחֲנָה?（你在车站旁吗？）',
      partnerFollowUp: '诺娅答 כֵּן, אֲנִי פֹּה.，由学员定碰面：נִפָּגֵשׁ לְיַד הַתַּחֲנָה.。',
    },
  ],
  capstoneCards: [
    {
      roleTitle: '访客卡一 · 早上到的鲁特',
      goal: '领自己的名牌，要一杯茶，问出口，明早再来。',
      checklist: '名牌是鲁特；订单与杯子都是一杯茶；能按指引找到出口；双方明确明早再见。',
    },
    {
      roleTitle: '访客卡二 · 傍晚到的达尼',
      goal: '要两杯水（一杯给自己，一杯给林）；约林明晚在车站旁的入口见。',
      checklist: '名牌是达尼；两杯水送对人；地图标在车站旁的入口；约定明晚见面。',
    },
  ],
};
