import type { CourseStage } from '../../types/hebrew';

export const A1_COURSE: CourseStage = {
  "id": "course_a1",
  "code": "A1",
  "title": "A1 我与日常生活",
  "shortTitle": "A1 课程",
  "subtitle": "围绕个人、日常作息、问路、点单、约见、市场购物、天气、爱好与手机留言",
  "entryRequirement": "已完成 Pre-A1（能做简单问候、自报姓名并听懂「再说一遍」）。",
  "exitTask": "读懂朋友发来的见面邀约，口头协商改约时间并确认地点，到店完成点单与小票核对，并给新同学发出带署名的手机消息。",
  "literacyNote": "第 1–5 单元按组完成 22 个印刷体字母认读，第 6–7 单元掌握 5 个词尾形（ך/ם/ן/ף/ץ），第 8–12 单元支持带元音点与现代无点短句双模式切换。",
  "units": [
    {
      "id": "a1-u01",
      "number": 1,
      "title": "我和身边的人",
      "summary": "先报名字，再问住处、语言和家庭，最后替照片里的朋友写一张介绍卡。辨清「来自哪里」和「现住哪里」，两栏可以填不同答案。",
      "coreWords": [
        {
          "hebrew": "גָּר / גָּרָה",
          "unpointed": "גר / גרה",
          "transliteration": "Gar / Garah",
          "meaningZh": "住",
          "wordId": "gar"
        },
        {
          "hebrew": "עִיר",
          "unpointed": "עיר",
          "transliteration": "Ir",
          "meaningZh": "城市",
          "wordId": "ir"
        },
        {
          "hebrew": "שָׂפָה",
          "unpointed": "שפה",
          "transliteration": "Safah",
          "meaningZh": "语言",
          "wordId": "safah"
        },
        {
          "hebrew": "מִשְׁפָּחָה",
          "unpointed": "משפחה",
          "transliteration": "Mishpachah",
          "meaningZh": "家庭",
          "wordId": "mishpachah"
        },
        {
          "hebrew": "מִ־",
          "unpointed": "מ־",
          "transliteration": "Mi-",
          "meaningZh": "来自"
        },
        {
          "hebrew": "בְּ־",
          "unpointed": "ב־",
          "transliteration": "Be-",
          "meaningZh": "在"
        }
      ],
      "keyExpressions": [
        "אני גר / אני גרה 都是「我住」。根据说话人选择形式。问女学员用 אֵיפֹה אַתְּ גָּרָה?，问男学员用 אֵיפֹה אַתָּה גָּר?。"
      ],
      "unitTask": "先听出姓名和城市，再能反问住处。",
      "literacyTip": "א ב ג ד ה：在 אני、בית、גר、דני、היא 中分别找到目标字母。听 גָּר 和 גָּרָה，把词卡递给相应的说话人。",
      "lessons": [
        {
          "id": "a1-01",
          "number": 1,
          "title": "名字相同，城市不同",
          "tag": "日常问答",
          "scenario": "签到桌上有两张写着「林」的名牌，诺娅得再问一句住处才能递对卡。留意 אֵיפֹה（在哪里）和地名前的 בְּ־。",
          "speakingFocus": "在 קוֹרְאִים לִי（我叫……）后面接上 אֲנִי גָּר / גָּרָה בְּ…（我住在……）。听听两张名牌里哪座城市和他报的一致。",
          "listenQuestion": "先不看中文听一遍：这位来签到的「林」住在海法还是阿卡？",
          "activeVocab": [
            {
              "hebrew": "גָּר / גָּרָה",
              "unpointed": "גר / גרה",
              "transliteration": "Gar / Garah",
              "meaningZh": "住",
              "wordId": "gar"
            },
            {
              "hebrew": "עִיר",
              "unpointed": "עיר",
              "transliteration": "Ir",
              "meaningZh": "城市",
              "wordId": "ir"
            },
            {
              "hebrew": "שָׂפָה",
              "unpointed": "שפה",
              "transliteration": "Safah",
              "meaningZh": "语言",
              "wordId": "safah"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "מִשְׁפָּחָה",
              "unpointed": "משפחה",
              "transliteration": "Mishpachah",
              "meaningZh": "家庭",
              "wordId": "mishpachah"
            },
            {
              "hebrew": "מִ־",
              "unpointed": "מ־",
              "transliteration": "Mi-",
              "meaningZh": "来自"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "שָׁלוֹם, אֵיךְ קוֹרְאִים לְךָ?",
              "unpointed": "שלום, איך קוראים לך?",
              "meaningZh": "你好，你叫什么名字？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "קוֹרְאִים לִי לִין.",
              "unpointed": "קוראים לי לין.",
              "meaningZh": "我叫林。",
              "hint": "קוֹרְאִים לִי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "יֵשׁ פֹּה שְׁנֵי אֲנָשִׁים בְּשֵׁם לִין. אֵיפֹה אַתָּה גָּר?",
              "unpointed": "יש פה שני אנשים בשם לין. איפה אתה גר?",
              "meaningZh": "这里有两个人叫林。你住在哪里？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֲנִי גָּר בְּחֵיפָה. וְאַתְּ?",
              "unpointed": "אני גר בחיפה. ואת?",
              "meaningZh": "我住在海法。你呢？",
              "hint": "אֲנִי גָּר…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אֲנִי גָּרָה בְּעַכּוֹ. הִנֵּה הַכַּרְטִיס שֶׁלְּךָ.",
              "unpointed": "אני גרה בעכו. הנה הכרטיס שלך.",
              "meaningZh": "我住在阿卡。给，你的卡。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לִין, חֵיפָה. כֵּן, זֶה אֲנִי.",
              "unpointed": "לין, חיפה. כן, זה אני.",
              "meaningZh": "林，海法。对，是我。",
              "hint": "לִין, חֵיפָה.…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "לִין, עַכּוֹ?",
              "unpointed": "לין, עכו?",
              "meaningZh": "林，你住阿卡吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לֹא, חֵיפָה.",
              "unpointed": "לא, חיפה.",
              "meaningZh": "不是，我住海法。",
              "hint": "לֹא,…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "זֶה הַכַּרְטִיס שֶׁלְּךָ?",
              "unpointed": "זה הכרטיס שלך?",
              "meaningZh": "那这张是你的名牌吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, תּוֹדָה.",
              "unpointed": "כן, תודה.",
              "meaningZh": "对，谢谢。",
              "hint": "כֵּן,…"
            }
          ],
          "grammarNote": "אני גר / אני גרה 都是「我住」。根据说话人选择形式。问女学员用 אֵיפֹה אַתְּ גָּרָה?，问男学员用 אֵיפֹה אַתָּה גָּר?。",
          "challengePrompt": "想用希伯来语说出「我叫林。」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "קוֹרְאִים לִי לִין.",
              "meaningZh": "我叫林。",
              "isCorrect": true
            },
            {
              "hebrew": "זֹאת נוֹעָה, חֲבֵרָה שֶׁלִּי.",
              "meaningZh": "这是诺娅，我的朋友。",
              "isCorrect": false
            },
            {
              "hebrew": "אָז יֵשׁ לִי שָׁעָה?",
              "meaningZh": "所以我有一小时？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "一人先收起名牌，另一人故意报错一次城市，听到纠正后再递出正确的卡。",
          "transferTask": "桌上放「לין · חיפה」「לין · עכו」两张卡，来签到的同学心里选定一张。互换角色后，主动问清城市并递对名牌。",
          "transferReference": "参考换角表达：鲁特：「לִין, עַכּוֹ?」（林，你住阿卡吗？） → 林：「לֹא, חֵיפָה.」（不是，我住海法。）",
          "coachingTip": "1. **先选卡。** 摆出两张「林」的名牌。一张写 חיפה，另一张写 עכו。老师只读前两句，请学员试着递卡。他会发现光听名字还决定不了。 2. **再听关键词。** 读到第四句就停。学员先指城市，再听林说「וְאַתְּ?」。暂停，让扮演诺娅的人用自己的角色资料回答。 3. **轮到学员发问。** 遮住第三句，只留下 אֵיפֹה（哪里）。等学员自己问出住处。需要时给句首 אֵיפֹה אַתָּה…，等他补上 גָּר，再完整说一遍。 4. **换张名牌。** 这次来的人住在阿卡。等接待员问出城市，再把名牌交给对方。如果递错了，重听带地名的那一句。"
        },
        {
          "id": "a1-02",
          "number": 2,
          "title": "来自哪里，住在哪里",
          "tag": "日常问答",
          "scenario": "登记表有两栏，别把刚听到的地名顺手填两次。分清 מֵאֵיפֹה（来自哪里）和 הַיּוֹם（现在）。",
          "speakingFocus": "问现住地用 אֵיפֹה + בְּ־，问老家或来处改用 מֵאֵיפֹה + מִ־ / מֵ־。先对着两栏各问一句，再合上表头试着问。",
          "listenQuestion": "听第一遍时分清：诺娅老家在哪座城市，现在又住在哪里？",
          "activeVocab": [
            {
              "hebrew": "גָּר / גָּרָה",
              "unpointed": "גר / גרה",
              "transliteration": "Gar / Garah",
              "meaningZh": "住",
              "wordId": "gar"
            },
            {
              "hebrew": "עִיר",
              "unpointed": "עיר",
              "transliteration": "Ir",
              "meaningZh": "城市",
              "wordId": "ir"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "שָׂפָה",
              "unpointed": "שפה",
              "transliteration": "Safah",
              "meaningZh": "语言",
              "wordId": "safah"
            },
            {
              "hebrew": "מִשְׁפָּחָה",
              "unpointed": "משפחה",
              "transliteration": "Mishpachah",
              "meaningZh": "家庭",
              "wordId": "mishpachah"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "מֵאֵיפֹה אַתְּ?",
              "unpointed": "מאיפה את?",
              "meaningZh": "你来自哪里？",
              "hint": "מֵאֵיפֹה…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אֲנִי מֵחֵיפָה.",
              "unpointed": "אני מחיפה.",
              "meaningZh": "我来自海法。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אַתְּ גָּרָה בְּחֵיפָה?",
              "unpointed": "את גרה בחיפה?",
              "meaningZh": "你住在海法吗？",
              "hint": "אַתְּ גָּרָה…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לֹא, הַיּוֹם אֲנִי גָּרָה בְּעַכּוֹ.",
              "unpointed": "לא, היום אני גרה בעכו.",
              "meaningZh": "不，我现在住在阿卡。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אָז לִכְתֹּב עַכּוֹ לְיַד ״עִיר מְגוּרִים״?",
              "unpointed": "אז לכתוב עכו ליד ״עיר מגורים״?",
              "meaningZh": "那么「居住城市」旁边填阿卡？",
              "hint": "אָז לִכְתֹּב…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כֵּן. וּמֵאֵיפֹה אַתָּה?",
              "unpointed": "כן. ומאיפה אתה?",
              "meaningZh": "对。那你来自哪里？"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אַתְּ מֵחֵיפָה?",
              "unpointed": "את מחיפה?",
              "meaningZh": "你来自海法吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כֵּן.",
              "unpointed": "כן.",
              "meaningZh": "对。",
              "hint": "כֵּן.…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "וְאַתְּ גָּרָה בְּחֵיפָה?",
              "unpointed": "ואת גרה בחיפה?",
              "meaningZh": "那你也住在海法吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "לֹא, אֲנִי גָּרָה בְּעַכּוֹ.",
              "unpointed": "לא, אני גרה בעכו.",
              "meaningZh": "不，我住在阿卡。",
              "hint": "לֹא, אֲנִי…"
            }
          ],
          "grammarNote": "אני גר / אני גרה 都是「我住」。根据说话人选择形式。问女学员用 אֵיפֹה אַתְּ גָּרָה?，问男学员用 אֵיפֹה אַתָּה גָּר?。",
          "challengePrompt": "轮到你回应「你住在海法吗？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "אַתְּ גָּרָה בְּחֵיפָה?",
              "meaningZh": "你住在海法吗？",
              "isCorrect": true
            },
            {
              "hebrew": "אֲנִי עוֹבֵד בַּבֹּקֶר.",
              "meaningZh": "我早上工作。",
              "isCorrect": false
            },
            {
              "hebrew": "יֹפִי, נִתְרָאֶה בְּשֶׁבַע.",
              "meaningZh": "好，那七点见。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "先把两栏都写成海法，合上课本问清本人情况，只把填错的那一栏改过来。",
          "transferTask": "表上留出「מאיפה? 来自哪里」和「עיר מגורים 居住城市」两栏。各自选定相同或不同的两座城市，互问互填后核对。",
          "transferReference": "参考换角表达：达尼：「אַתְּ מֵחֵיפָה?」（你来自海法吗？） → 诺娅：「כֵּן.」（对。）"
        },
        {
          "id": "a1-03",
          "number": 3,
          "title": "找一位能和新同学交谈的搭档",
          "tag": "日常问答",
          "scenario": "班里来了一位讲中文的新同学。注意分清「能读一点」和「能开口聊」：听懂 מְדַבֵּר（会说，男）和 קְצָת（一点儿）。",
          "speakingFocus": "קְצָת 表示「一点儿」。听见 קוֹרֵא קְצָת（能读一点）还不代表能聊天，决定人选前记得再追问一句。",
          "listenQuestion": "听一听：林对中文、希伯来语和英语分别会说还是只会读一点？",
          "activeVocab": [
            {
              "hebrew": "שָׂפָה",
              "unpointed": "שפה",
              "transliteration": "Safah",
              "meaningZh": "语言",
              "wordId": "safah"
            },
            {
              "hebrew": "מִשְׁפָּחָה",
              "unpointed": "משפחה",
              "transliteration": "Mishpachah",
              "meaningZh": "家庭",
              "wordId": "mishpachah"
            },
            {
              "hebrew": "מִ־",
              "unpointed": "מ־",
              "transliteration": "Mi-",
              "meaningZh": "来自"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "גָּר / גָּרָה",
              "unpointed": "גר / גרה",
              "transliteration": "Gar / Garah",
              "meaningZh": "住",
              "wordId": "gar"
            },
            {
              "hebrew": "עִיר",
              "unpointed": "עיר",
              "transliteration": "Ir",
              "meaningZh": "城市",
              "wordId": "ir"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אַתָּה מְדַבֵּר סִינִית?",
              "unpointed": "אתה מדבר סינית?",
              "meaningZh": "你说中文吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן. אֲנִי מְדַבֵּר סִינִית וּקְצָת עִבְרִית.",
              "unpointed": "כן. אני מדבר סינית וקצת עברית.",
              "meaningZh": "是的。我说中文，也说一点希伯来语。",
              "hint": "כֵּן. אֲנִי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "וְאַנְגְּלִית?",
              "unpointed": "ואנגלית?",
              "meaningZh": "英语呢？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֲנִי קוֹרֵא קְצָת. לָמָּה?",
              "unpointed": "אני קורא קצת. למה?",
              "meaningZh": "我能读一点。怎么了？",
              "hint": "אֲנִי קוֹרֵא…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "יֵשׁ כָּאן תַּלְמִידָה חֲדָשָׁה. הִיא מְדַבֶּרֶת סִינִית.",
              "unpointed": "יש כאן תלמידה חדשה. היא מדברת סינית.",
              "meaningZh": "这里有一名新同学。她说中文。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יֹפִי, אֲנִי יָכוֹל לְדַבֵּר אִתָּהּ.",
              "unpointed": "יופי, אני יכול לדבר אתה.",
              "meaningZh": "太好了，我可以和她聊聊。",
              "hint": "יֹפִי, אֲנִי…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "אַתָּה מְדַבֵּר אַנְגְּלִית?",
              "unpointed": "אתה מדבר אנגלית?",
              "meaningZh": "你说英语吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֲנִי קוֹרֵא קְצָת.",
              "unpointed": "אני קורא קצת.",
              "meaningZh": "我能读一点。",
              "hint": "אֲנִי קוֹרֵא…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "וְסִינִית?",
              "unpointed": "וסינית?",
              "meaningZh": "中文呢？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, אֲנִי מְדַבֵּר סִינִית.",
              "unpointed": "כן, אני מדבר סינית.",
              "meaningZh": "会，我说中文。",
              "hint": "כֵּן, אֲנִי…"
            }
          ],
          "grammarNote": "אני גר / אני גרה 都是「我住」。根据说话人选择形式。问女学员用 אֵיפֹה אַתְּ גָּרָה?，问男学员用 אֵיפֹה אַתָּה גָּר?。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「我能读一点。怎么了？」？",
          "challengeOptions": [
            {
              "hebrew": "אֲנִי קוֹרֵא קְצָת. לָמָּה?",
              "meaningZh": "我能读一点。怎么了？",
              "isCorrect": true
            },
            {
              "hebrew": "אֵיזֶה יוֹם הַיּוֹם?",
              "meaningZh": "今天星期几？",
              "isCorrect": false
            },
            {
              "hebrew": "לֹא, תַּחֲנַת הָרַכֶּבֶת.",
              "meaningZh": "不是，火车站。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "新同学想找能用中文聊天的人。只听回答，在「能说」那一栏勾出语言。",
          "transferTask": "资料卡上区分「会说」与「能读」的语言。替新同学找一位能直接交谈的搭档；要是对方只会读那种语言，就再问下一个人。",
          "transferReference": "参考换角表达：鲁特：「אַתָּה מְדַבֵּר אַנְגְּלִית?」（你说英语吗？） → 林：「אֲנִי קוֹרֵא קְצָת.」（我能读一点。）"
        },
        {
          "id": "a1-04",
          "number": 4,
          "title": "替搭档做一张介绍卡",
          "tag": "日常问答",
          "scenario": "鲁特手里的活动照片还没写名字，林正好认识照片上的人。练习用 הוּא / הִיא（他／她）转述别人的姓名和住处。",
          "speakingFocus": "把第一人称「我住在……」换成 הִיא גָּרָה בְּ… / הוּא גָּר בְּ…（她／他住在……）。注意听清住海法的是诺娅本人，还是她的兄弟。",
          "listenQuestion": "听清照片里的人是谁、住在哪里，别把她兄弟住的城市记串了。",
          "activeVocab": [
            {
              "hebrew": "גָּר / גָּרָה",
              "unpointed": "גר / גרה",
              "transliteration": "Gar / Garah",
              "meaningZh": "住",
              "wordId": "gar"
            },
            {
              "hebrew": "מִ־",
              "unpointed": "מ־",
              "transliteration": "Mi-",
              "meaningZh": "来自"
            },
            {
              "hebrew": "בְּ־",
              "unpointed": "ב־",
              "transliteration": "Be-",
              "meaningZh": "在"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "עִיר",
              "unpointed": "עיר",
              "transliteration": "Ir",
              "meaningZh": "城市",
              "wordId": "ir"
            },
            {
              "hebrew": "שָׂפָה",
              "unpointed": "שפה",
              "transliteration": "Safah",
              "meaningZh": "语言",
              "wordId": "safah"
            }
          ],
          "dialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "מִי זֹאת בַּתְּמוּנָה?",
              "unpointed": "מי זאת בתמונה?",
              "meaningZh": "照片里这位是谁？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "זֹאת נוֹעָה, חֲבֵרָה שֶׁלִּי.",
              "unpointed": "זאת נועה, חברה שלי.",
              "meaningZh": "这是诺娅，我的朋友。",
              "hint": "זֹאת נוֹעָה,…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "אֵיפֹה הִיא גָּרָה?",
              "unpointed": "איפה היא גרה?",
              "meaningZh": "她住在哪儿？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בְּעַכּוֹ. אָח שֶׁלָּהּ גָּר בְּחֵיפָה.",
              "unpointed": "בעכו. אח שלה גר בחיפה.",
              "meaningZh": "在阿卡。她有个兄弟住在海法。",
              "hint": "בְּעַכּוֹ. אָח…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "אָז אֲנִי כּוֹתֶבֶת ״נוֹעָה, עַכּוֹ״.",
              "unpointed": "אז אני כותבת ״נועה, עכו״.",
              "meaningZh": "那我写「诺娅，阿卡」。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בְּדִיּוּק. זֶה הַכַּרְטִיס שֶׁלָּהּ.",
              "unpointed": "בדיוק. זה הכרטיס שלה.",
              "meaningZh": "对。这是她的卡。",
              "hint": "בְּדִיּוּק. זֶה…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "זֶה אָח שֶׁלָּךְ?",
              "unpointed": "זה אח שלך?",
              "meaningZh": "这是你兄弟吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כֵּן, זֶה דָּנִי.",
              "unpointed": "כן, זה דני.",
              "meaningZh": "对，这是达尼。",
              "hint": "כֵּן, זֶה…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "הוּא גָּר פֹּה?",
              "unpointed": "הוא גר פה?",
              "meaningZh": "他住这儿吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "לֹא, הוּא גָּר בְּחֵיפָה.",
              "unpointed": "לא, הוא גר בחיפה.",
              "meaningZh": "不，他住海法。",
              "hint": "לֹא, הוּא…"
            }
          ],
          "grammarNote": "אני גר / אני גרה 都是「我住」。根据说话人选择形式。问女学员用 אֵיפֹה אַתְּ גָּרָה?，问男学员用 אֵיפֹה אַתָּה גָּר?。",
          "challengePrompt": "想用希伯来语说出「这是诺娅，我的朋友。」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "זֹאת נוֹעָה, חֲבֵרָה שֶׁלִּי.",
              "meaningZh": "这是诺娅，我的朋友。",
              "isCorrect": true
            },
            {
              "hebrew": "אָז יֵשׁ לִי שָׁעָה?",
              "meaningZh": "所以我有一小时？",
              "isCorrect": false
            },
            {
              "hebrew": "יֹפִי, אֲנִי נִכְנָס.",
              "meaningZh": "太好了，我这就进去。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "给照片里的人换一座居住城市，听的人把姓名和城市记下来，再核对有没有把亲友的城市写串。",
          "transferTask": "口头介绍一位朋友和他的家人（住在两座不同的城市）。同伴听完做好名牌，核对名牌上写的是不是被介绍人自己的住处。",
          "transferReference": "参考换角表达：鲁特：「זֶה אָח שֶׁלָּךְ?」（这是你兄弟吗？） → 诺娅：「כֵּן, זֶה דָּנִי.」（对，这是达尼。）"
        }
      ]
    },
    {
      "id": "a1-u02",
      "number": 2,
      "title": "我的一天",
      "summary": "和同伴对一下日程，把两人都有空的时间圈出来。第一遍听钟点可以对照表盘，第二遍试着直接记时间。",
      "coreWords": [
        {
          "hebrew": "בֹּקֶר",
          "unpointed": "בוקר",
          "transliteration": "Boker",
          "meaningZh": "早晨",
          "wordId": "boker"
        },
        {
          "hebrew": "עֶרֶב",
          "unpointed": "ערב",
          "transliteration": "Erev",
          "meaningZh": "晚上",
          "wordId": "erev"
        },
        {
          "hebrew": "שִׁעוּר",
          "unpointed": "שיעור",
          "transliteration": "Shiur",
          "meaningZh": "课程",
          "wordId": "shiur"
        },
        {
          "hebrew": "עֲבוֹדָה",
          "unpointed": "עבודה",
          "transliteration": "Avodah",
          "meaningZh": "工作",
          "wordId": "avodah"
        },
        {
          "hebrew": "לוֹמֵד / לוֹמֶדֶת",
          "unpointed": "לומד / לומדת",
          "transliteration": "Lomed / Lomedet",
          "meaningZh": "学习",
          "wordId": "lomed"
        },
        {
          "hebrew": "בְּאֵיזוֹ שָׁעָה",
          "unpointed": "באיזו שעה",
          "transliteration": "Be-eizo shaah",
          "meaningZh": "在几点"
        }
      ],
      "keyExpressions": [
        "מָתַי 泛问「什么时候」，可以回答「晚上」。想问具体几点，用 בְּאֵיזוֹ שָׁעָה?，回答 בְּשֶׁבַע（在七点）。"
      ],
      "unitTask": "听出开门与上课各在几点，记进周历。",
      "literacyTip": "ו ז ח ט י：在 ערב ובוקר 中圈出连接两项的 ו，再从 זה、חיפה、טוב、יום 找其余四个字母。比较 יוֹם 的 o 和 שׁוּק 的 u。",
      "lessons": [
        {
          "id": "a1-05",
          "number": 5,
          "title": "早上学习还是工作",
          "tag": "日常问答",
          "scenario": "诺娅想找时间一起练口语，先问问林早晚都在忙什么。听辨 בַּבֹּקֶר（在早上）和 בָּעֶרֶב（在晚上）。",
          "speakingFocus": "在 אֲנִי עוֹבֵד（我工作）、אֲנִי לוֹמֵד / לוֹמֶדֶת（我学习）后面加上 בַּבֹּקֶר 或 בָּעֶרֶב，就能说清一天的安排。",
          "listenQuestion": "听第一遍：林和诺娅早上、晚上各自在工作还是学希伯来语？",
          "activeVocab": [
            {
              "hebrew": "בֹּקֶר",
              "unpointed": "בוקר",
              "transliteration": "Boker",
              "meaningZh": "早晨",
              "wordId": "boker"
            },
            {
              "hebrew": "עֶרֶב",
              "unpointed": "ערב",
              "transliteration": "Erev",
              "meaningZh": "晚上",
              "wordId": "erev"
            },
            {
              "hebrew": "עֲבוֹדָה",
              "unpointed": "עבודה",
              "transliteration": "Avodah",
              "meaningZh": "工作",
              "wordId": "avodah"
            },
            {
              "hebrew": "לוֹמֵד / לוֹמֶדֶת",
              "unpointed": "לומד / לומדת",
              "transliteration": "Lomed / Lomedet",
              "meaningZh": "学习",
              "wordId": "lomed"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "שִׁעוּר",
              "unpointed": "שיעור",
              "transliteration": "Shiur",
              "meaningZh": "课程",
              "wordId": "shiur"
            },
            {
              "hebrew": "בְּאֵיזוֹ שָׁעָה",
              "unpointed": "באיזו שעה",
              "transliteration": "Be-eizo shaah",
              "meaningZh": "在几点"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "מָה אַתָּה עוֹשֶׂה בַּבֹּקֶר?",
              "unpointed": "מה אתה עושה בבוקר?",
              "meaningZh": "你早上做什么？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֲנִי עוֹבֵד בַּבֹּקֶר.",
              "unpointed": "אני עובד בבוקר.",
              "meaningZh": "我早上工作。",
              "hint": "אֲנִי עוֹבֵד…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "וּמָתַי אַתָּה לוֹמֵד עִבְרִית?",
              "unpointed": "ומתי אתה לומד עברית?",
              "meaningZh": "那你什么时候学希伯来语？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בָּעֶרֶב. גַּם אַתְּ לוֹמֶדֶת בָּעֶרֶב?",
              "unpointed": "בערב. גם את לומדת בערב?",
              "meaningZh": "晚上。你也是晚上学吗？",
              "hint": "בָּעֶרֶב. גַּם…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לֹא, אֲנִי לוֹמֶדֶת בַּבֹּקֶר.",
              "unpointed": "לא, אני לומדת בבוקר.",
              "meaningZh": "不，我是早上学。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אָז נְדַבֵּר אַחֲרֵי הָעֲבוֹדָה.",
              "unpointed": "אז נדבר אחרי העבודה.",
              "meaningZh": "那我们下班后聊。",
              "hint": "אָז נְדַבֵּר…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אַתָּה לוֹמֵד בַּבֹּקֶר?",
              "unpointed": "אתה לומד בבוקר?",
              "meaningZh": "你早上学习？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לֹא, אֲנִי עוֹבֵד בַּבֹּקֶר.",
              "unpointed": "לא, אני עובד בבוקר.",
              "meaningZh": "不，我早上工作。",
              "hint": "לֹא, אֲנִי…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "וּבָעֶרֶב?",
              "unpointed": "ובערב?",
              "meaningZh": "晚上呢？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בָּעֶרֶב אֲנִי לוֹמֵד.",
              "unpointed": "בערב אני לומד.",
              "meaningZh": "晚上我学习。",
              "hint": "בָּעֶרֶב אֲנִי…"
            }
          ],
          "grammarNote": "מָתַי 泛问「什么时候」，可以回答「晚上」。想问具体几点，用 בְּאֵיזוֹ שָׁעָה?，回答 בְּשֶׁבַע（在七点）。",
          "challengePrompt": "轮到你回应「我早上工作。」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "אֲנִי עוֹבֵד בַּבֹּקֶר.",
              "meaningZh": "我早上工作。",
              "isCorrect": true
            },
            {
              "hebrew": "יֹפִי, נִתְרָאֶה בְּשֶׁבַע.",
              "meaningZh": "好，那七点见。",
              "isCorrect": false
            },
            {
              "hebrew": "שְׂמֹאלָה, לַשּׁוּק?",
              "meaningZh": "往左，去市场？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "把早晚安排对调，只听对方回答，在日程表里填上「工作」和「学习」。",
          "transferTask": "按自己的真实或设定作息填写早晚两格，互相问清后，找出两人都能聊天的时段。",
          "transferReference": "参考换角表达：达尼：「אַתָּה לוֹמֵד בַּבֹּקֶר?」（你早上学习？） → 林：「לֹא, אֲנִי עוֹבֵד בַּבֹּקֶר.」（不，我早上工作。）"
        },
        {
          "id": "a1-06",
          "number": 6,
          "title": "今天上哪一堂课",
          "tag": "日常问答",
          "scenario": "达尼手边没有课表，来问哪几天上希伯来语课。熟悉 הַיּוֹם（今天）、מָחָר（明天）和星期几的说法。",
          "speakingFocus": "用 אֵיזֶה יוֹם הַיּוֹם? 先确认今天星期几，再顺着 הַיּוֹם（今天）、מָחָר（明天）和 בְּיוֹם רְבִיעִי（在周三）查课表。",
          "listenQuestion": "听清今天星期几，以及哪两天有希伯来语课、哪天是音乐课。",
          "activeVocab": [
            {
              "hebrew": "בֹּקֶר",
              "unpointed": "בוקר",
              "transliteration": "Boker",
              "meaningZh": "早晨",
              "wordId": "boker"
            },
            {
              "hebrew": "שִׁעוּר",
              "unpointed": "שיעור",
              "transliteration": "Shiur",
              "meaningZh": "课程",
              "wordId": "shiur"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "עֶרֶב",
              "unpointed": "ערב",
              "transliteration": "Erev",
              "meaningZh": "晚上",
              "wordId": "erev"
            },
            {
              "hebrew": "עֲבוֹדָה",
              "unpointed": "עבודה",
              "transliteration": "Avodah",
              "meaningZh": "工作",
              "wordId": "avodah"
            }
          ],
          "dialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "הַיּוֹם יֵשׁ שִׁעוּר עִבְרִית?",
              "unpointed": "היום יש שיעור עברית?",
              "meaningZh": "今天有希伯来语课吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֵיזֶה יוֹם הַיּוֹם?",
              "unpointed": "איזה יום היום?",
              "meaningZh": "今天星期几？",
              "hint": "אֵיזֶה יוֹם…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "יוֹם שֵׁנִי.",
              "unpointed": "יום שני.",
              "meaningZh": "星期一。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אָז כֵּן, הַיּוֹם עִבְרִית. מָחָר מוּזִיקָה.",
              "unpointed": "אז כן, היום עברית. מחר מוזיקה.",
              "meaningZh": "那有，今天学希伯来语。明天是音乐课。",
              "hint": "אָז כֵּן,…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "וְגַם בְּיוֹם רְבִיעִי יֵשׁ עִבְרִית?",
              "unpointed": "וגם ביום רביעי יש עברית?",
              "meaningZh": "星期三也有希伯来语吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, בַּבֹּקֶר.",
              "unpointed": "כן, בבוקר.",
              "meaningZh": "有，早上。",
              "hint": "כֵּן,…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "הַיּוֹם יֵשׁ עִבְרִית?",
              "unpointed": "היום יש עברית?",
              "meaningZh": "今天有希伯来语课？",
              "hint": "הַיּוֹם יֵשׁ…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כֵּן, וְגַם מָחָר.",
              "unpointed": "כן, וגם מחר.",
              "meaningZh": "对，明天也有。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "וּבְיוֹם רְבִיעִי?",
              "unpointed": "וביום רביעי?",
              "meaningZh": "周三呢？",
              "hint": "וּבְיוֹם…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בְּיוֹם רְבִיעִי יֵשׁ מוּזִיקָה.",
              "unpointed": "ביום רביעי יש מוזיקה.",
              "meaningZh": "周三有音乐课。"
            }
          ],
          "grammarNote": "מָתַי 泛问「什么时候」，可以回答「晚上」。想问具体几点，用 בְּאֵיזוֹ שָׁעָה?，回答 בְּשֶׁבַע（在七点）。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「今天星期几？」？",
          "challengeOptions": [
            {
              "hebrew": "אֵיזֶה יוֹם הַיּוֹם?",
              "meaningZh": "今天星期几？",
              "isCorrect": true
            },
            {
              "hebrew": "לֹא, תַּחֲנַת הָרַכֶּבֶת.",
              "meaningZh": "不是，火车站。",
              "isCorrect": false
            },
            {
              "hebrew": "לֹא, אֲנִי בַּשּׁוּק.",
              "meaningZh": "没有，我在市场。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "把周历里一堂课换到别天，让对方通过提问找出哪一天变了。",
          "transferTask": "新课表是「שני עברית / שלישי עברית / רביעי מוזיקה」。假设今天周一，依次问清今天、明天和周三的课，在空白周历上圈出两节希伯来语课。",
          "transferReference": "参考换角表达：林：「הַיּוֹם יֵשׁ עִבְרִית?」（今天有希伯来语课？） → 诺娅：「כֵּן, וְגַם מָחָר.」（对，明天也有。）"
        },
        {
          "id": "a1-07",
          "number": 7,
          "title": "九点是上课还是开门",
          "tag": "日常问答",
          "scenario": "门上贴着 09:00，课表上写着 10:00，别把开门时间记成上课时间。重点练习 בְּאֵיזוֹ שָׁעָה?（几点？）。",
          "speakingFocus": "פּוֹתְחִים בְּתֵשַׁע 是「九点开门」，הַשִּׁעוּר מַתְחִיל בְּעֶשֶׂר 是「十点开始上课」。听清两个动作各自对应哪个钟点。",
          "listenQuestion": "门上的九点和课表上的十点分别指什么事？听完区分清楚。",
          "activeVocab": [
            {
              "hebrew": "שִׁעוּר",
              "unpointed": "שיעור",
              "transliteration": "Shiur",
              "meaningZh": "课程",
              "wordId": "shiur"
            },
            {
              "hebrew": "בְּאֵיזוֹ שָׁעָה",
              "unpointed": "באיזו שעה",
              "transliteration": "Be-eizo shaah",
              "meaningZh": "在几点"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "בֹּקֶר",
              "unpointed": "בוקר",
              "transliteration": "Boker",
              "meaningZh": "早晨",
              "wordId": "boker"
            },
            {
              "hebrew": "עֶרֶב",
              "unpointed": "ערב",
              "transliteration": "Erev",
              "meaningZh": "晚上",
              "wordId": "erev"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בְּאֵיזוֹ שָׁעָה הַשִּׁעוּר?",
              "unpointed": "באיזו שעה השיעור?",
              "meaningZh": "几点上课？",
              "hint": "בְּאֵיזוֹ שָׁעָה…"
            },
            {
              "speaker": "前台",
              "isLearner": false,
              "hebrew": "בְּעֶשֶׂר.",
              "unpointed": "בעשר.",
              "meaningZh": "十点。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֲבָל כָּתוּב פֹּה תֵּשַׁע.",
              "unpointed": "אבל כתוב פה תשע.",
              "meaningZh": "可是这里写着九点。",
              "hint": "אֲבָל כָּתוּב…"
            },
            {
              "speaker": "前台",
              "isLearner": false,
              "hebrew": "נָכוֹן. פּוֹתְחִים בְּתֵשַׁע. הַשִּׁעוּר מַתְחִיל בְּעֶשֶׂר.",
              "unpointed": "נכון. פותחים בתשע. השיעור מתחיל בעשר.",
              "meaningZh": "对，九点开门，十点开始上课。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אָז יֵשׁ לִי שָׁעָה?",
              "unpointed": "אז יש לי שעה?",
              "meaningZh": "所以我有一小时？",
              "hint": "אָז יֵשׁ…"
            },
            {
              "speaker": "前台",
              "isLearner": false,
              "hebrew": "כֵּן. בֵּית הַקָּפֶה כְּבָר פָּתוּחַ.",
              "unpointed": "כן. בית הקפה כבר פתוח.",
              "meaningZh": "对，咖啡馆已经开了。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "הַשִּׁעוּר בְּתֵשַׁע?",
              "unpointed": "השיעור בתשע?",
              "meaningZh": "九点上课吗？",
              "hint": "הַשִּׁעוּר…"
            },
            {
              "speaker": "前台",
              "isLearner": false,
              "hebrew": "לֹא, פָּתוּחַ מִתֵּשַׁע.",
              "unpointed": "לא, פתוח מתשע.",
              "meaningZh": "不是，九点开门。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אָז מָתַי הַשִּׁעוּר?",
              "unpointed": "אז מתי השיעור?",
              "meaningZh": "那几点上课？",
              "hint": "אָז מָתַי…"
            },
            {
              "speaker": "前台",
              "isLearner": false,
              "hebrew": "בְּעֶשֶׂר.",
              "unpointed": "בעשר.",
              "meaningZh": "十点。"
            }
          ],
          "grammarNote": "מָתַי 泛问「什么时候」，可以回答「晚上」。想问具体几点，用 בְּאֵיזוֹ שָׁעָה?，回答 בְּשֶׁבַע（在七点）。",
          "challengePrompt": "想用希伯来语说出「所以我有一小时？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "אָז יֵשׁ לִי שָׁעָה?",
              "meaningZh": "所以我有一小时？",
              "isCorrect": true
            },
            {
              "hebrew": "יֹפִי, אֲנִי נִכְנָס.",
              "meaningZh": "太好了，我这就进去。",
              "isCorrect": false
            },
            {
              "hebrew": "כַּמָּה עוֹלֶה קָפֶה גָּדוֹל?",
              "meaningZh": "大杯咖啡多少钱？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "把开门时间和上课时间分别记在两栏里，和同伴核对有没有记反。",
          "transferTask": "换一组开门和上课的钟点，问清「פותחים（开门）」与「השיעור מתחיל（开始上课）」各在几点，再告诉同伴几点到最合适。",
          "transferReference": "参考换角表达：诺娅：「הַשִּׁעוּר בְּתֵשַׁע?」（九点上课吗？） → 前台：「לֹא, פָּתוּחַ מִתֵּשַׁע.」（不是，九点开门。）"
        },
        {
          "id": "a1-08",
          "number": 8,
          "title": "下班后几点能见面",
          "tag": "日常问答",
          "scenario": "林六点下班，诺娅八点还有课。听听从下班到上课之间，哪一个钟点两人都合适。",
          "speakingFocus": "עַד שֵׁשׁ 表示「一直忙到六点」。先听清对方忙到几点、下一件事几点开始，再用 בְּשֶׁבַע? 提议中间的空档。",
          "listenQuestion": "林几点下班、诺娅几点上课？听出两人都能见面的那个钟点。",
          "activeVocab": [
            {
              "hebrew": "שִׁעוּר",
              "unpointed": "שיעור",
              "transliteration": "Shiur",
              "meaningZh": "课程",
              "wordId": "shiur"
            },
            {
              "hebrew": "עֲבוֹדָה",
              "unpointed": "עבודה",
              "transliteration": "Avodah",
              "meaningZh": "工作",
              "wordId": "avodah"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "בֹּקֶר",
              "unpointed": "בוקר",
              "transliteration": "Boker",
              "meaningZh": "早晨",
              "wordId": "boker"
            },
            {
              "hebrew": "עֶרֶב",
              "unpointed": "ערב",
              "transliteration": "Erev",
              "meaningZh": "晚上",
              "wordId": "erev"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אַתָּה פָּנוּי בְּשֵׁשׁ?",
              "unpointed": "אתה פנוי בשש?",
              "meaningZh": "你六点有空吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לֹא, אֲנִי עוֹבֵד עַד שֵׁשׁ.",
              "unpointed": "לא, אני עובד עד שש.",
              "meaningZh": "六点不行，我工作到六点。",
              "hint": "לֹא, אֲנִי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אָז אַחֲרֵי הָעֲבוֹדָה, בְּשֶׁבַע?",
              "unpointed": "אז אחרי העבודה, בשבע?",
              "meaningZh": "那下班后，七点？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן. וּמָתַי הַשִּׁעוּר שֶׁלָּךְ?",
              "unpointed": "כן. ומתי השיעור שלך?",
              "meaningZh": "好。你的课是什么时候？",
              "hint": "כֵּן. וּמָתַי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בִּשְׁמוֹנֶה. שֶׁבַע מַתְאִים.",
              "unpointed": "בשמונה. שבע מתאים.",
              "meaningZh": "八点。七点合适。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יֹפִי, נִתְרָאֶה בְּשֶׁבַע.",
              "unpointed": "יופי, נתראה בשבע.",
              "meaningZh": "好，那七点见。",
              "hint": "יֹפִי, נִתְרָאֶה…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "נִפָּגֵשׁ בְּאַרְבַּע?",
              "unpointed": "ניפגש בארבע?",
              "meaningZh": "四点见吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בְּאַרְבַּע אֲנִי עוֹבֵד.",
              "unpointed": "בארבע אני עובד.",
              "meaningZh": "四点我还在上班。",
              "hint": "בְּאַרְבַּע אֲנִי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אָז בְּחָמֵשׁ?",
              "unpointed": "אז בחמש?",
              "meaningZh": "那五点？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, בְּחָמֵשׁ אֲנִי פָּנוּי.",
              "unpointed": "כן, בחמש אני פנוי.",
              "meaningZh": "好，五点我有空。",
              "hint": "כֵּן, בְּחָמֵשׁ…"
            }
          ],
          "grammarNote": "מָתַי 泛问「什么时候」，可以回答「晚上」。想问具体几点，用 בְּאֵיזוֹ שָׁעָה?，回答 בְּשֶׁבַע（在七点）。",
          "challengePrompt": "轮到你回应「好，那七点见。」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "יֹפִי, נִתְרָאֶה בְּשֶׁבַע.",
              "meaningZh": "好，那七点见。",
              "isCorrect": true
            },
            {
              "hebrew": "שְׂמֹאלָה, לַשּׁוּק?",
              "meaningZh": "往左，去市场？",
              "isCorrect": false
            },
            {
              "hebrew": "כֵּן, עִם קְצָת חָלָב.",
              "meaningZh": "嗯，加一点奶。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "各自在时间表上圈出能见面的钟点，再摊开核对是不是同一个时间。",
          "transferTask": "两人的日程里各有一段有事的时间。先互问几点有空，避开上班和上课时段，敲定一个双方都方便的钟点。",
          "transferReference": "参考换角表达：诺娅：「נִפָּגֵשׁ בְּאַרְבַּע?」（四点见吗？） → 林：「בְּאַרְבַּע אֲנִי עוֹבֵד.」（四点我还在上班。）"
        }
      ]
    },
    {
      "id": "a1-u03",
      "number": 3,
      "title": "我在哪里",
      "summary": "对照地图和街边路牌，听清同伴现在在哪儿、接下来往哪儿走，在图上标出这两个位置。",
      "coreWords": [
        {
          "hebrew": "תַּחֲנָה",
          "unpointed": "תחנה",
          "transliteration": "Tachanah",
          "meaningZh": "车站",
          "wordId": "tachanah"
        },
        {
          "hebrew": "רְחוֹב",
          "unpointed": "רחוב",
          "transliteration": "Rechov",
          "meaningZh": "街道",
          "wordId": "rechov"
        },
        {
          "hebrew": "שׁוּק",
          "unpointed": "שוק",
          "transliteration": "Shuk",
          "meaningZh": "市场",
          "wordId": "shuk"
        },
        {
          "hebrew": "יָמִין",
          "unpointed": "ימין",
          "transliteration": "Yamin",
          "meaningZh": "右边",
          "wordId": "yamin"
        },
        {
          "hebrew": "שְׂמֹאל",
          "unpointed": "שמאל",
          "transliteration": "Smol",
          "meaningZh": "左边",
          "wordId": "smol"
        },
        {
          "hebrew": "לְיַד",
          "unpointed": "ליד",
          "transliteration": "Leyad",
          "meaningZh": "旁边",
          "wordId": "leyad"
        }
      ],
      "keyExpressions": [
        "同一个词 שׁוּק，前面加 בַּ־ 表示人在哪儿（אֲנִי בַּשּׁוּק，我在市场），加 לַ־ 表示去哪儿（אֲנִי הוֹלֵךְ לַשּׁוּק，我去市场）。"
      ],
      "unitTask": "问清位置，在简图上找到人或地点。",
      "literacyTip": "כ ל מ נ：在 כאן、ליד、מול、נועה 中找首字母。把带点的 לְיַד 和无点的 ליד 对照着认熟。听 לִין 与 לְיַד 的开头，留意字母下方的点。",
      "lessons": [
        {
          "id": "a1-09",
          "number": 9,
          "title": "同一条街有两个车站",
          "tag": "日常问答",
          "scenario": "林要去坐火车，路边却只有公交站牌。问路时得先说清楚找的是哪一种车站。",
          "speakingFocus": "单说 הַתַּחֲנָה 容易指错站，加上交通工具就能分清：תַּחֲנַת הָאוֹטוֹבּוּס（公交站）和 תַּחֲנַת הָרַכֶּבֶת（火车站）。",
          "listenQuestion": "林要找的是公交站还是火车站？它在市场哪一边？",
          "activeVocab": [
            {
              "hebrew": "תַּחֲנָה",
              "unpointed": "תחנה",
              "transliteration": "Tachanah",
              "meaningZh": "车站",
              "wordId": "tachanah"
            },
            {
              "hebrew": "רְחוֹב",
              "unpointed": "רחוב",
              "transliteration": "Rechov",
              "meaningZh": "街道",
              "wordId": "rechov"
            },
            {
              "hebrew": "שׁוּק",
              "unpointed": "שוק",
              "transliteration": "Shuk",
              "meaningZh": "市场",
              "wordId": "shuk"
            },
            {
              "hebrew": "יָמִין",
              "unpointed": "ימין",
              "transliteration": "Yamin",
              "meaningZh": "右边",
              "wordId": "yamin"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "שְׂמֹאל",
              "unpointed": "שמאל",
              "transliteration": "Smol",
              "meaningZh": "左边",
              "wordId": "smol"
            },
            {
              "hebrew": "לְיַד",
              "unpointed": "ליד",
              "transliteration": "Leyad",
              "meaningZh": "旁边",
              "wordId": "leyad"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "סְלִיחָה, אֵיפֹה הַתַּחֲנָה?",
              "unpointed": "סליחה, איפה התחנה?",
              "meaningZh": "打扰一下，车站在哪儿？",
              "hint": "סְלִיחָה, אֵיפֹה…"
            },
            {
              "speaker": "路人",
              "isLearner": false,
              "hebrew": "תַּחֲנַת הָאוֹטוֹבּוּס?",
              "unpointed": "תחנת האוטובוס?",
              "meaningZh": "公交站吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לֹא, תַּחֲנַת הָרַכֶּבֶת.",
              "unpointed": "לא, תחנת הרכבת.",
              "meaningZh": "不是，火车站。",
              "hint": "לֹא, תַּחֲנַת…"
            },
            {
              "speaker": "路人",
              "isLearner": false,
              "hebrew": "הִיא לְיַד הַשּׁוּק.",
              "unpointed": "היא ליד השוק.",
              "meaningZh": "在市场旁。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "הַשּׁוּק בָּרְחוֹב הַזֶּה?",
              "unpointed": "השוק ברחוב הזה?",
              "meaningZh": "市场在这条街上吗？",
              "hint": "הַשּׁוּק בָּרְחוֹב…"
            },
            {
              "speaker": "路人",
              "isLearner": false,
              "hebrew": "כֵּן, שָׁם מִיָּמִין.",
              "unpointed": "כן, שם מימין.",
              "meaningZh": "对，在那边右手边。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אֵיפֹה הַתַּחֲנָה?",
              "unpointed": "איפה התחנה?",
              "meaningZh": "车站在哪儿？",
              "hint": "אֵיפֹה…"
            },
            {
              "speaker": "路人",
              "isLearner": false,
              "hebrew": "שֶׁל הָרַכֶּבֶת?",
              "unpointed": "של הרכבת?",
              "meaningZh": "火车站？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "לֹא, שֶׁל הָאוֹטוֹבּוּס.",
              "unpointed": "לא, של האוטובוס.",
              "meaningZh": "不，公交站。",
              "hint": "לֹא, שֶׁל…"
            },
            {
              "speaker": "路人",
              "isLearner": false,
              "hebrew": "הִיא שָׁם, לְיַד הַבַּנְק.",
              "unpointed": "היא שם, ליד הבנק.",
              "meaningZh": "在那边，银行旁。"
            }
          ],
          "grammarNote": "同一个词 שׁוּק，前面加 בַּ־ 表示人在哪儿（אֲנִי בַּשּׁוּק，我在市场），加 לַ־ 表示去哪儿（אֲנִי הוֹלֵךְ לַשּׁוּק，我去市场）。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「不是，火车站。」？",
          "challengeOptions": [
            {
              "hebrew": "לֹא, תַּחֲנַת הָרַכֶּבֶת.",
              "meaningZh": "不是，火车站。",
              "isCorrect": true
            },
            {
              "hebrew": "לֹא, אֲנִי בַּשּׁוּק.",
              "meaningZh": "没有，我在市场。",
              "isCorrect": false
            },
            {
              "hebrew": "כֵּן. גַּם הוּא מוּכָן?",
              "meaningZh": "对。那杯也好了吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "在简图上标出火车站和公交站，只凭对方指路找到要去的那一站。",
          "transferTask": "这次改找公交站。地图上有两个不同的车站，主动说明要坐哪种车，把路线画到正确的站点。",
          "transferReference": "参考换角表达：诺娅：「אֵיפֹה הַתַּחֲנָה?」（车站在哪儿？） → 路人：「שֶׁל הָרַכֶּבֶת?」（火车站？）"
        },
        {
          "id": "a1-10",
          "number": 10,
          "title": "在店里还是在店门口",
          "tag": "日常问答",
          "scenario": "两个人到了同一家店，却互相没看见——一个在店里，一个在门外。听辨 בַּחֲנוּת 与 לְיַד הַחֲנוּת。",
          "speakingFocus": "בַּחֲנוּת 是「在店里」，לְיַד הַחֲנוּת 是「在店旁边」。再加上门的颜色（הַדֶּלֶת הַכְּחֻלָּה），一下子就能找见对方。",
          "listenQuestion": "诺娅和林各自站在店里还是店外？林旁边有什么颜色的门？",
          "activeVocab": [
            {
              "hebrew": "לְיַד",
              "unpointed": "ליד",
              "transliteration": "Leyad",
              "meaningZh": "旁边",
              "wordId": "leyad"
            },
            {
              "hebrew": "רְחוֹב",
              "unpointed": "רחוב",
              "transliteration": "Rechov",
              "meaningZh": "街道",
              "wordId": "rechov"
            },
            {
              "hebrew": "שׁוּק",
              "unpointed": "שוק",
              "transliteration": "Shuk",
              "meaningZh": "市场",
              "wordId": "shuk"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "תַּחֲנָה",
              "unpointed": "תחנה",
              "transliteration": "Tachanah",
              "meaningZh": "车站",
              "wordId": "tachanah"
            },
            {
              "hebrew": "יָמִין",
              "unpointed": "ימין",
              "transliteration": "Yamin",
              "meaningZh": "右边",
              "wordId": "yamin"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אֵיפֹה אַתָּה? אֲנִי בַּחֲנוּת.",
              "unpointed": "איפה אתה? אני בחנות.",
              "meaningZh": "你在哪儿？我在店里。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֲנִי לְיַד הַחֲנוּת, בַּחוּץ.",
              "unpointed": "אני ליד החנות, בחוץ.",
              "meaningZh": "我在店旁边，在外面。",
              "hint": "אֲנִי לְיַד…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לְיַד הַדֶּלֶת?",
              "unpointed": "ליד הדלת?",
              "meaningZh": "在门口旁吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, לְיַד הַדֶּלֶת הַכְּחֻלָּה.",
              "unpointed": "כן, ליד הדלת הכחולה.",
              "meaningZh": "对，在蓝门旁边。",
              "hint": "כֵּן, לְיַד…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "עַכְשָׁו אֲנִי רוֹאָה אוֹתְךָ.",
              "unpointed": "עכשיו אני רואה אותך.",
              "meaningZh": "现在我看见你了。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יֹפִי, אֲנִי נִכְנָס.",
              "unpointed": "יופי, אני נכנס.",
              "meaningZh": "太好了，我这就进去。",
              "hint": "יֹפִי, אֲנִי…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "אַתְּ בַּחֲנוּת?",
              "unpointed": "את בחנות?",
              "meaningZh": "你在店里吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "לֹא, לְיַד הַחֲנוּת.",
              "unpointed": "לא, ליד החנות.",
              "meaningZh": "不，在店旁。",
              "hint": "לֹא, לְיַד…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "לְיַד הַדֶּלֶת?",
              "unpointed": "ליד הדלת?",
              "meaningZh": "门旁吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כֵּן, אֲנִי פֹּה.",
              "unpointed": "כן, אני פה.",
              "meaningZh": "对，我在这里。",
              "hint": "כֵּן, אֲנִי…"
            }
          ],
          "grammarNote": "同一个词 שׁוּק，前面加 בַּ־ 表示人在哪儿（אֲנִי בַּשּׁוּק，我在市场），加 לַ־ 表示去哪儿（אֲנִי הוֹלֵךְ לַשּׁוּק，我去市场）。",
          "challengePrompt": "想用希伯来语说出「太好了，我这就进去。」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "יֹפִי, אֲנִי נִכְנָס.",
              "meaningZh": "太好了，我这就进去。",
              "isCorrect": true
            },
            {
              "hebrew": "כַּמָּה עוֹלֶה קָפֶה גָּדוֹל?",
              "meaningZh": "大杯咖啡多少钱？",
              "isCorrect": false
            },
            {
              "hebrew": "רֶגַע, רַק כּוֹס אַחַת.",
              "meaningZh": "等一下，只有一杯。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "任选站在店里或门口旁，用一两句话让对方准确说出你在哪儿。",
          "transferTask": "把位置换成「店内收银台旁」和「店外长椅旁」。互相问清各自在哪儿，约定谁进店或谁出来汇合。",
          "transferReference": "参考换角表达：鲁特：「אַתְּ בַּחֲנוּת?」（你在店里吗？） → 诺娅：「לֹא, לְיַד הַחֲנוּת.」（不，在店旁。）"
        },
        {
          "id": "a1-11",
          "number": 11,
          "title": "走到街角该往哪边",
          "tag": "日常问答",
          "scenario": "达尼看着地图给街角的诺娅指路。留意对女性说的祈使词 לְכִי（往……走）和方向后缀 ־ָה。",
          "speakingFocus": "שְׂמֹאל 是「左边」，שְׂמֹאלָה 是「往左拐」；יָשָׁר 是「一直往前走」。先跟着口令比划方向，再试着不看图指路。",
          "listenQuestion": "诺娅现在站在哪个街角？达尼让她先往哪边拐、再怎么走？",
          "activeVocab": [
            {
              "hebrew": "תַּחֲנָה",
              "unpointed": "תחנה",
              "transliteration": "Tachanah",
              "meaningZh": "车站",
              "wordId": "tachanah"
            },
            {
              "hebrew": "שׁוּק",
              "unpointed": "שוק",
              "transliteration": "Shuk",
              "meaningZh": "市场",
              "wordId": "shuk"
            },
            {
              "hebrew": "שְׂמֹאל",
              "unpointed": "שמאל",
              "transliteration": "Smol",
              "meaningZh": "左边",
              "wordId": "smol"
            },
            {
              "hebrew": "לְיַד",
              "unpointed": "ליד",
              "transliteration": "Leyad",
              "meaningZh": "旁边",
              "wordId": "leyad"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "רְחוֹב",
              "unpointed": "רחוב",
              "transliteration": "Rechov",
              "meaningZh": "街道",
              "wordId": "rechov"
            },
            {
              "hebrew": "יָמִין",
              "unpointed": "ימין",
              "transliteration": "Yamin",
              "meaningZh": "右边",
              "wordId": "yamin"
            }
          ],
          "dialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אֵיפֹה אַתְּ עַכְשָׁו?",
              "unpointed": "איפה את עכשיו?",
              "meaningZh": "你现在在哪里？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "בַּפִּנָּה, לְיַד הַבַּנְק.",
              "unpointed": "בפנה, ליד הבנק.",
              "meaningZh": "在街角，银行旁边。",
              "hint": "בַּפִּנָּה, לְיַד…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "לְכִי שְׂמֹאלָה.",
              "unpointed": "לכי שמאלה.",
              "meaningZh": "往左走。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "שְׂמֹאלָה, לַשּׁוּק?",
              "unpointed": "שמאלה, לשוק?",
              "meaningZh": "往左，去市场？",
              "hint": "שְׂמֹאלָה,…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "כֵּן. וְאָז יָשָׁר עַד הַתַּחֲנָה.",
              "unpointed": "כן. ואז ישר עד התחנה.",
              "meaningZh": "对，然后直走到车站。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "מְעֻלֶּה, אֲנִי רוֹאָה אֶת הַשֶּׁלֶט.",
              "unpointed": "מעולה, אני רואה את השלט.",
              "meaningZh": "太好了，我看见牌子了。",
              "hint": "מְעֻלֶּה, אֲנִי…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "פֹּה יָמִינָה?",
              "unpointed": "פה ימינה?",
              "meaningZh": "这里右转？",
              "hint": "פֹּה…"
            },
            {
              "speaker": "路人",
              "isLearner": false,
              "hebrew": "עוֹד לֹא. יָשָׁר עַד הַפִּנָּה.",
              "unpointed": "עוד לא. ישר עד הפנה.",
              "meaningZh": "还没到，直走到街角。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "וּבַפִּנָּה יָמִינָה?",
              "unpointed": "ובפנה ימינה?",
              "meaningZh": "到街角再右转？",
              "hint": "וּבַפִּנָּה…"
            },
            {
              "speaker": "路人",
              "isLearner": false,
              "hebrew": "כֵּן, שָׁם.",
              "unpointed": "כן, שם.",
              "meaningZh": "对，就在那儿。"
            }
          ],
          "grammarNote": "同一个词 שׁוּק，前面加 בַּ־ 表示人在哪儿（אֲנִי בַּשּׁוּק，我在市场），加 לַ־ 表示去哪儿（אֲנִי הוֹלֵךְ לַשּׁוּק，我去市场）。",
          "challengePrompt": "轮到你回应「往左，去市场？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "שְׂמֹאלָה, לַשּׁוּק?",
              "meaningZh": "往左，去市场？",
              "isCorrect": true
            },
            {
              "hebrew": "כֵּן, עִם קְצָת חָלָב.",
              "meaningZh": "嗯，加一点奶。",
              "isCorrect": false
            },
            {
              "hebrew": "כֵּן, בְּאֵיזוֹ שָׁעָה?",
              "meaningZh": "好，几点？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "如果对方还没到路口就想拐弯，用 עוֹד לֹא, יָשָׁר עַד… 及时提醒他直走到地标再转。",
          "transferTask": "在简图上标出街角、银行和车站，换一个起点给同伴指路；要是走偏了，请他复述刚才听到的方向词。",
          "transferReference": "参考换角表达：林：「פֹּה יָמִינָה?」（这里右转？） → 路人：「עוֹד לֹא. יָשָׁר עַד הַפִּנָּה.」（还没到，直走到街角。）"
        },
        {
          "id": "a1-12",
          "number": 12,
          "title": "给晚到的朋友留指路消息",
          "tag": "日常问答",
          "scenario": "鲁特先去图书馆，达尼一会儿从市场过来，她得提前问清从市场出发怎么拐弯。",
          "speakingFocus": "מִשָּׁם（从那儿）和 מֵהַבַּנְק（从银行）用来交代起点；写指路消息时，把「从哪儿走、到哪儿拐、去哪里」三件事说全。",
          "listenQuestion": "如果从市场出发去图书馆，走到哪里需要转弯、往哪边转？",
          "activeVocab": [
            {
              "hebrew": "תַּחֲנָה",
              "unpointed": "תחנה",
              "transliteration": "Tachanah",
              "meaningZh": "车站",
              "wordId": "tachanah"
            },
            {
              "hebrew": "שׁוּק",
              "unpointed": "שוק",
              "transliteration": "Shuk",
              "meaningZh": "市场",
              "wordId": "shuk"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "רְחוֹב",
              "unpointed": "רחוב",
              "transliteration": "Rechov",
              "meaningZh": "街道",
              "wordId": "rechov"
            },
            {
              "hebrew": "יָמִין",
              "unpointed": "ימין",
              "transliteration": "Yamin",
              "meaningZh": "右边",
              "wordId": "yamin"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אַתְּ הוֹלֶכֶת לַסִּפְרִיָּה?",
              "unpointed": "את הולכת לספרייה?",
              "meaningZh": "你要去图书馆吗？",
              "hint": "אַתְּ הוֹלֶכֶת…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "כֵּן. אַתָּה כְּבָר שָׁם?",
              "unpointed": "כן. אתה כבר שם?",
              "meaningZh": "对。你已经在那儿了吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לֹא, אֲנִי בַּשּׁוּק.",
              "unpointed": "לא, אני בשוק.",
              "meaningZh": "没有，我在市场。",
              "hint": "לֹא, אֲנִי…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "גַּם דָּנִי בַּשּׁוּק. אֵיךְ מַגִּיעִים מִשָּׁם?",
              "unpointed": "גם דני בשוק. איך מגיעים משם?",
              "meaningZh": "达尼也在市场。从那儿怎么去图书馆？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יָשָׁר עַד הַבַּנְק, וְשָׁם יָמִינָה.",
              "unpointed": "ישר עד הבנק, ושם ימינה.",
              "meaningZh": "直走到银行，在那儿右转。",
              "hint": "יָשָׁר עַד…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "תּוֹדָה, אֲנִי כּוֹתֶבֶת לוֹ.",
              "unpointed": "תודה, אני כותבת לו.",
              "meaningZh": "谢谢，我发给他。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "מֵאֵיפֹה הוֹלְכִים?",
              "unpointed": "מאיפה הולכים?",
              "meaningZh": "从哪儿走？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "מֵהַבַּנְק.",
              "unpointed": "מהבנק.",
              "meaningZh": "从银行出发。",
              "hint": "מֵהַבַּנְק.…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "יָמִינָה בַּפִּנָּה?",
              "unpointed": "ימינה בפנה?",
              "meaningZh": "街角右转？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן. הַתַּחֲנָה שָׁם.",
              "unpointed": "כן. התחנה שם.",
              "meaningZh": "对，车站在那里。",
              "hint": "כֵּן. הַתַּחֲנָה…"
            }
          ],
          "grammarNote": "同一个词 שׁוּק，前面加 בַּ־ 表示人在哪儿（אֲנִי בַּשּׁוּק，我在市场），加 לַ־ 表示去哪儿（אֲנִי הוֹלֵךְ לַשּׁוּק，我去市场）。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「没有，我在市场。」？",
          "challengeOptions": [
            {
              "hebrew": "לֹא, אֲנִי בַּשּׁוּק.",
              "meaningZh": "没有，我在市场。",
              "isCorrect": true
            },
            {
              "hebrew": "כֵּן. גַּם הוּא מוּכָן?",
              "meaningZh": "对。那杯也好了吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כֵּן, בְּחָמֵשׁ בְּבֵית הַקָּפֶה.",
              "meaningZh": "对，五点在咖啡馆。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "同伴手里只收到半句「街角右转」，补问起点和终点，把路线画完整。",
          "transferTask": "写一条包含起点、转弯地标和终点的简短指路消息；如果漏了起点，收消息的人要用 מֵאֵיפֹה? 追问清楚。",
          "transferReference": "参考换角表达：达尼：「מֵאֵיפֹה הוֹלְכִים?」（从哪儿走？） → 林：「מֵהַבַּנְק.」（从银行出发。）"
        }
      ]
    },
    {
      "id": "a1-u04",
      "number": 4,
      "title": "我想点什么",
      "summary": "林和诺娅来到咖啡馆点单。这次要听清店员追问的选择，学会核对取杯名字和小票金额，同时留意同一个拼写 רוצה 在男声（רוֹצֶה）和女声（רוֹצָה）里的不同读音。",
      "coreWords": [
        {
          "hebrew": "קָפֶה",
          "unpointed": "קפה",
          "transliteration": "Kafeh",
          "meaningZh": "咖啡",
          "wordId": "kafeh"
        },
        {
          "hebrew": "תֵּה",
          "unpointed": "תה",
          "transliteration": "Teh",
          "meaningZh": "茶",
          "wordId": "teh"
        },
        {
          "hebrew": "חָלָב",
          "unpointed": "חלב",
          "transliteration": "Chalav",
          "meaningZh": "牛奶",
          "wordId": "chalav"
        },
        {
          "hebrew": "סֻכָּר",
          "unpointed": "סוכר",
          "transliteration": "Sukar",
          "meaningZh": "糖",
          "wordId": "sukar"
        },
        {
          "hebrew": "עִם",
          "unpointed": "עם",
          "transliteration": "Im",
          "meaningZh": "加"
        },
        {
          "hebrew": "בְּלִי",
          "unpointed": "בלי",
          "transliteration": "Bli",
          "meaningZh": "不加",
          "wordId": "bli"
        },
        {
          "hebrew": "חֶשְׁבּוֹן",
          "unpointed": "חשבון",
          "transliteration": "Cheshbon",
          "meaningZh": "账单",
          "wordId": "cheshbon"
        }
      ],
      "keyExpressions": [
        "点口味时可以把 עִם חָלָב（加奶）、בְּלִי סֻכָּר（不加糖）连起来说。店员复述错其中一项时，只需纠正那一项。"
      ],
      "unitTask": "点自己的饮品，听懂追问，核对小票。",
      "literacyTip": "ס ע פ צ：从 סוכר、עם、פה、צריך 找首字母。把 סֻכָּר 和 שׁוּק 中表示 u 的两种写法圈出。",
      "lessons": [
        {
          "id": "a1-13",
          "number": 13,
          "title": "先选饮品，再选大小",
          "tag": "日常问答",
          "scenario": "店里有大小两种杯型。林想喝咖啡，先问清大杯多少钱再做决定。",
          "speakingFocus": "点单时把 קָטָן（小杯）或 גָּדוֹל（大杯）放在饮品后面，如 קָפֶה גָּדוֹל, בְּבַקָּשָׁה（请来一杯大咖啡）。",
          "listenQuestion": "大杯咖啡多少钱？林问完价钱后选了大杯还是小杯？",
          "activeVocab": [
            {
              "hebrew": "קָפֶה",
              "unpointed": "קפה",
              "transliteration": "Kafeh",
              "meaningZh": "咖啡",
              "wordId": "kafeh"
            },
            {
              "hebrew": "תֵּה",
              "unpointed": "תה",
              "transliteration": "Teh",
              "meaningZh": "茶",
              "wordId": "teh"
            },
            {
              "hebrew": "חָלָב",
              "unpointed": "חלב",
              "transliteration": "Chalav",
              "meaningZh": "牛奶",
              "wordId": "chalav"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "סֻכָּר",
              "unpointed": "סוכר",
              "transliteration": "Sukar",
              "meaningZh": "糖",
              "wordId": "sukar"
            },
            {
              "hebrew": "עִם",
              "unpointed": "עם",
              "transliteration": "Im",
              "meaningZh": "加"
            }
          ],
          "dialogue": [
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "מָה תִּרְצֶה לִשְׁתּוֹת?",
              "unpointed": "מה תרצה לשתות?",
              "meaningZh": "你想喝什么？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֲנִי רוֹצֶה קָפֶה, בְּבַקָּשָׁה.",
              "unpointed": "אני רוצה קפה, בבקשה.",
              "meaningZh": "请给我一杯咖啡。",
              "hint": "אֲנִי רוֹצֶה…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "קָטָן אוֹ גָּדוֹל?",
              "unpointed": "קטן או גדול?",
              "meaningZh": "小杯还是大杯？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כַּמָּה עוֹלֶה קָפֶה גָּדוֹל?",
              "unpointed": "כמה עולה קפה גדול?",
              "meaningZh": "大杯咖啡多少钱？",
              "hint": "כַּמָּה עוֹלֶה…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "שְׁנֵים עָשָׂר שְׁקָלִים.",
              "unpointed": "שנים עשר שקלים.",
              "meaningZh": "十二谢克尔。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אָז קָפֶה גָּדוֹל, בְּבַקָּשָׁה.",
              "unpointed": "אז קפה גדול, בבקשה.",
              "meaningZh": "那就请给我一杯大咖啡。",
              "hint": "אָז קָפֶה…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "כַּמָּה עוֹלֶה קָפֶה גָּדוֹל?",
              "unpointed": "כמה עולה קפה גדול?",
              "meaningZh": "大杯咖啡多少钱？"
            },
            {
              "speaker": "店员",
              "isLearner": true,
              "hebrew": "שְׁנֵים עָשָׂר שְׁקָלִים.",
              "unpointed": "שנים עשר שקלים.",
              "meaningZh": "十二谢克尔。",
              "hint": "שְׁנֵים עָשָׂר…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "אָז קָטָן, בְּבַקָּשָׁה.",
              "unpointed": "אז קטן, בבקשה.",
              "meaningZh": "那就来小杯吧。"
            },
            {
              "speaker": "店员",
              "isLearner": true,
              "hebrew": "קָטָן. תִּשְׁעָה שְׁקָלִים.",
              "unpointed": "קטן. תשעה שקלים.",
              "meaningZh": "小杯，九谢克尔。",
              "hint": "קָטָן. תִּשְׁעָה…"
            }
          ],
          "grammarNote": "点口味时可以把 עִם חָלָב（加奶）、בְּלִי סֻכָּר（不加糖）连起来说。店员复述错其中一项时，只需纠正那一项。",
          "challengePrompt": "想用希伯来语说出「大杯咖啡多少钱？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "כַּמָּה עוֹלֶה קָפֶה גָּדוֹל?",
              "meaningZh": "大杯咖啡多少钱？",
              "isCorrect": true
            },
            {
              "hebrew": "רֶגַע, רַק כּוֹס אַחַת.",
              "meaningZh": "等一下，只有一杯。",
              "isCorrect": false
            },
            {
              "hebrew": "לְיַד בֵּית הַסֵּפֶר?",
              "meaningZh": "在学校旁边吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "手里只留十谢克尔或十三谢克尔，问清价格后挑一杯够付的。",
          "transferTask": "价目表写着「קטן 9 / גדול 12」。你手头有十谢克尔，先问价再决定点哪一杯；互换角色后把预算改成十三谢克尔。",
          "transferReference": "参考换角表达：鲁特：「כַּמָּה עוֹלֶה קָפֶה גָּדוֹל?」（大杯咖啡多少钱？） → 店员：「שְׁנֵים עָשָׂר שְׁקָלִים.」（十二谢克尔。）"
        },
        {
          "id": "a1-14",
          "number": 14,
          "title": "加奶，不加糖",
          "tag": "日常问答",
          "scenario": "店员一连问了两个配料问题。听清 עִם（加）和 בְּלִי（不加），把口味说准确。",
          "speakingFocus": "עִם חָלָב 是「加奶」，בְּלִי סֻכָּר 是「不加糖」；想少加一点可以说 עִם קְצָת חָלָב（加一点奶）。",
          "listenQuestion": "听店员两次追问：诺娅的小杯咖啡加不加奶、加不加糖？",
          "activeVocab": [
            {
              "hebrew": "קָפֶה",
              "unpointed": "קפה",
              "transliteration": "Kafeh",
              "meaningZh": "咖啡",
              "wordId": "kafeh"
            },
            {
              "hebrew": "חָלָב",
              "unpointed": "חלב",
              "transliteration": "Chalav",
              "meaningZh": "牛奶",
              "wordId": "chalav"
            },
            {
              "hebrew": "סֻכָּר",
              "unpointed": "סוכר",
              "transliteration": "Sukar",
              "meaningZh": "糖",
              "wordId": "sukar"
            },
            {
              "hebrew": "עִם",
              "unpointed": "עם",
              "transliteration": "Im",
              "meaningZh": "加"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "תֵּה",
              "unpointed": "תה",
              "transliteration": "Teh",
              "meaningZh": "茶",
              "wordId": "teh"
            },
            {
              "hebrew": "בְּלִי",
              "unpointed": "בלי",
              "transliteration": "Bli",
              "meaningZh": "不加",
              "wordId": "bli"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אֲנִי רוֹצָה קָפֶה קָטָן.",
              "unpointed": "אני רוצה קפה קטן.",
              "meaningZh": "我想要一杯小咖啡。",
              "hint": "אֲנִי רוֹצָה…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "עִם חָלָב?",
              "unpointed": "עם חלב?",
              "meaningZh": "加奶吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כֵּן, עִם קְצָת חָלָב.",
              "unpointed": "כן, עם קצת חלב.",
              "meaningZh": "嗯，加一点奶。",
              "hint": "כֵּן, עִם…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "וְסֻכָּר?",
              "unpointed": "וסוכר?",
              "meaningZh": "糖呢？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "בְּלִי סֻכָּר, תּוֹדָה.",
              "unpointed": "בלי סוכר, תודה.",
              "meaningZh": "不加糖，谢谢。",
              "hint": "בְּלִי סֻכָּר,…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "בְּסֵדֶר. קָפֶה קָטָן עִם חָלָב, בְּלִי סֻכָּר.",
              "unpointed": "בסדר. קפה קטן עם חלב, בלי סוכר.",
              "meaningZh": "好的，小杯咖啡，加奶，不加糖。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "עִם חָלָב וְסֻכָּר?",
              "unpointed": "עם חלב וסוכר?",
              "meaningZh": "加奶加糖吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "עִם חָלָב, בְּלִי סֻכָּר.",
              "unpointed": "עם חלב, בלי סוכר.",
              "meaningZh": "加奶，不加糖。",
              "hint": "עִם חָלָב,…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "בְּסֵדֶר.",
              "unpointed": "בסדר.",
              "meaningZh": "好的。"
            }
          ],
          "grammarNote": "点口味时可以把 עִם חָלָב（加奶）、בְּלִי סֻכָּר（不加糖）连起来说。店员复述错其中一项时，只需纠正那一项。",
          "challengePrompt": "轮到你回应「嗯，加一点奶。」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "כֵּן, עִם קְצָת חָלָב.",
              "meaningZh": "嗯，加一点奶。",
              "isCorrect": true
            },
            {
              "hebrew": "כֵּן, בְּאֵיזוֹ שָׁעָה?",
              "meaningZh": "好，几点？",
              "isCorrect": false
            },
            {
              "hebrew": "כֵּן. שׁוּב בַּפַּארְק?",
              "meaningZh": "可以。还在公园吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "自定奶和糖的偏好说给店员听，看对方复述出来的口味跟你想的一不一致。",
          "transferTask": "自由搭配是否加奶、加糖向店员点单，店员复述整杯要求后确认；互换男女角色时留意 רוֹצֶה / רוֹצָה 的读音变化。",
          "transferReference": "参考换角表达：店员：「עִם חָלָב וְסֻכָּר?」（加奶加糖吗？） → 林：「עִם חָלָב, בְּלִי סֻכָּר.」（加奶，不加糖。）"
        },
        {
          "id": "a1-15",
          "number": 15,
          "title": "听名字取饮品",
          "tag": "日常问答",
          "scenario": "吧台上放着两杯饮品，光看杯子大小容易拿错。听清 לְלִין（给林的）和 לְנוֹעָה（给诺娅的）。",
          "speakingFocus": "人名前加 לְ־ 表示这杯是给谁的；מוּכָן 是「做好了」，עוֹד רֶגַע 是「还要等一下」。",
          "listenQuestion": "吧台上哪一杯已经做好了，哪一杯还要再等一下？",
          "activeVocab": [
            {
              "hebrew": "קָפֶה",
              "unpointed": "קפה",
              "transliteration": "Kafeh",
              "meaningZh": "咖啡",
              "wordId": "kafeh"
            },
            {
              "hebrew": "תֵּה",
              "unpointed": "תה",
              "transliteration": "Teh",
              "meaningZh": "茶",
              "wordId": "teh"
            },
            {
              "hebrew": "עִם",
              "unpointed": "עם",
              "transliteration": "Im",
              "meaningZh": "加"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "חָלָב",
              "unpointed": "חלב",
              "transliteration": "Chalav",
              "meaningZh": "牛奶",
              "wordId": "chalav"
            },
            {
              "hebrew": "סֻכָּר",
              "unpointed": "סוכר",
              "transliteration": "Sukar",
              "meaningZh": "糖",
              "wordId": "sukar"
            }
          ],
          "dialogue": [
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "קָפֶה גָּדוֹל לְלִין!",
              "unpointed": "קפה גדול ללין!",
              "meaningZh": "林的大杯咖啡好了！"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "תּוֹדָה. וְהַתֵּה לְנוֹעָה?",
              "unpointed": "תודה. והתה לנועה?",
              "meaningZh": "谢谢。那给诺娅的茶呢？",
              "hint": "תּוֹדָה. וְהַתֵּה…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "הַתֵּה עִם נַעְנַע?",
              "unpointed": "התה עם נענע?",
              "meaningZh": "是加薄荷的茶吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן. גַּם הוּא מוּכָן?",
              "unpointed": "כן. גם הוא מוכן?",
              "meaningZh": "对。那杯也好了吗？",
              "hint": "כֵּן. גַּם…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "עוֹד רֶגַע. הִנֵּה הַקָּפֶה שֶׁלְּךָ.",
              "unpointed": "עוד רגע. הנה הקפה שלך.",
              "meaningZh": "还要等一下。给，你的咖啡。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "תּוֹדָה, אֲנִי מְחַכֶּה פֹּה.",
              "unpointed": "תודה, אני מחכה פה.",
              "meaningZh": "谢谢，我在这儿等。",
              "hint": "תּוֹדָה, אֲנִי…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "תֵּה לְנוֹעָה?",
              "unpointed": "תה לנועה?",
              "meaningZh": "诺娅的茶？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "לֹא, הַתֵּה שֶׁל לִין.",
              "unpointed": "לא, התה של לין.",
              "meaningZh": "不，茶是林的。",
              "hint": "לֹא, הַתֵּה…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "וְהַקָּפֶה?",
              "unpointed": "והקפה?",
              "meaningZh": "咖啡呢？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "הַקָּפֶה שֶׁלִּי.",
              "unpointed": "הקפה שלי.",
              "meaningZh": "咖啡是我的。",
              "hint": "הַקָּפֶה…"
            }
          ],
          "grammarNote": "点口味时可以把 עִם חָלָב（加奶）、בְּלִי סֻכָּר（不加糖）连起来说。店员复述错其中一项时，只需纠正那一项。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「对。那杯也好了吗？」？",
          "challengeOptions": [
            {
              "hebrew": "כֵּן. גַּם הוּא מוּכָן?",
              "meaningZh": "对。那杯也好了吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כֵּן, בְּחָמֵשׁ בְּבֵית הַקָּפֶה.",
              "meaningZh": "对，五点在咖啡馆。",
              "isCorrect": false
            },
            {
              "hebrew": "יֵשׁ שָׁם רַק סֵפֶר.",
              "meaningZh": "那儿只有一本书。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "把两张杯签上的名字和饮品调换一下，核对清楚归属再端走自己的那杯。",
          "transferTask": "准备「לין · תה」「נועה · קפה」两份点单，由店员决定哪一杯先做好。取餐时先核对名字和饮品，再告诉同伴哪一杯还得等一会儿。",
          "transferReference": "参考换角表达：店员：「תֵּה לְנוֹעָה?」（诺娅的茶？） → 诺娅：「לֹא, הַתֵּה שֶׁל לִין.」（不，茶是林的。）"
        },
        {
          "id": "a1-16",
          "number": 16,
          "title": "看小票，结清这一单",
          "tag": "日常问答",
          "scenario": "诺娅只点了一杯茶，小票上却打成了两杯。付钱前先看清数量和金额。",
          "speakingFocus": "要账单说 אֶפְשָׁר חֶשְׁבּוֹן, בְּבַקָּשָׁה?（请买单）。发现数量不对，用 רֶגַע, רַק כּוֹס אַחַת（等一下，只有一杯）礼貌纠正。",
          "listenQuestion": "小票上写成了几杯茶、多少钱？诺娅核对后应付多少？",
          "activeVocab": [
            {
              "hebrew": "קָפֶה",
              "unpointed": "קפה",
              "transliteration": "Kafeh",
              "meaningZh": "咖啡",
              "wordId": "kafeh"
            },
            {
              "hebrew": "תֵּה",
              "unpointed": "תה",
              "transliteration": "Teh",
              "meaningZh": "茶",
              "wordId": "teh"
            },
            {
              "hebrew": "חֶשְׁבּוֹן",
              "unpointed": "חשבון",
              "transliteration": "Cheshbon",
              "meaningZh": "账单",
              "wordId": "cheshbon"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "חָלָב",
              "unpointed": "חלב",
              "transliteration": "Chalav",
              "meaningZh": "牛奶",
              "wordId": "chalav"
            },
            {
              "hebrew": "סֻכָּר",
              "unpointed": "סוכר",
              "transliteration": "Sukar",
              "meaningZh": "糖",
              "wordId": "sukar"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אֶפְשָׁר חֶשְׁבּוֹן, בְּבַקָּשָׁה?",
              "unpointed": "אפשר חשבון, בבקשה?",
              "meaningZh": "请结一下账，好吗？",
              "hint": "אֶפְשָׁר חֶשְׁבּוֹן,…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "כֵּן. שְׁתֵּי כּוֹסוֹת תֵּה, עֶשְׂרִים שְׁקָלִים.",
              "unpointed": "כן. שתי כוסות תה, עשרים שקלים.",
              "meaningZh": "好的，两杯茶，二十谢克尔。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "רֶגַע, רַק כּוֹס אַחַת.",
              "unpointed": "רגע, רק כוס אחת.",
              "meaningZh": "等一下，只有一杯。",
              "hint": "רֶגַע, רַק…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "אַתְּ צוֹדֶקֶת. עֲשָׂרָה שְׁקָלִים.",
              "unpointed": "את צודקת. עשרה שקלים.",
              "meaningZh": "你说得对。十谢克尔。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אֶפְשָׁר לְשַׁלֵּם בְּכַרְטִיס?",
              "unpointed": "אפשר לשלם בכרטיס?",
              "meaningZh": "可以刷卡吗？",
              "hint": "אֶפְשָׁר לְשַׁלֵּם…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "כֵּן, בְּוַדַּאי.",
              "unpointed": "כן, בוודאי.",
              "meaningZh": "可以，当然。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "שְׁתֵּי כּוֹסוֹת קָפֶה? רַק אַחַת, בְּבַקָּשָׁה.",
              "unpointed": "שתי כוסות קפה? רק אחת, בבקשה.",
              "meaningZh": "两杯咖啡？只要一杯，麻烦改一下。",
              "hint": "שְׁתֵּי כּוֹסוֹת…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "נָכוֹן, קָפֶה אֶחָד.",
              "unpointed": "נכון, קפה אחד.",
              "meaningZh": "对，一杯咖啡。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כַּמָּה זֶה?",
              "unpointed": "כמה זה?",
              "meaningZh": "多少钱？",
              "hint": "כַּמָּה…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "שְׁנֵים עָשָׂר שְׁקָלִים.",
              "unpointed": "שנים עשר שקלים.",
              "meaningZh": "十二谢克尔。"
            }
          ],
          "grammarNote": "点口味时可以把 עִם חָלָב（加奶）、בְּלִי סֻכָּר（不加糖）连起来说。店员复述错其中一项时，只需纠正那一项。",
          "challengePrompt": "想用希伯来语说出「等一下，只有一杯。」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "רֶגַע, רַק כּוֹס אַחַת.",
              "meaningZh": "等一下，只有一杯。",
              "isCorrect": true
            },
            {
              "hebrew": "לְיַד בֵּית הַסֵּפֶר?",
              "meaningZh": "在学校旁边吗？",
              "isCorrect": false
            },
            {
              "hebrew": "לֹא, שֶׁלִּי כָּחֹל.",
              "meaningZh": "不是，我的是蓝色的。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "看着多算一杯的小票指出错误，等对方改回单杯价格后再结账。",
          "transferTask": "按价目表「תה 10 / קפה 12」完整走一遍点单和结账：店员可以故意多记一杯，核对到杯数和总价无误再付款。",
          "transferReference": "参考换角表达：林：「שְׁתֵּי כּוֹסוֹת קָפֶה? רַק אַחַת, בְּבַקָּשָׁה.」（两杯咖啡？只要一杯，麻烦改一下。） → 店员：「נָכוֹן, קָפֶה אֶחָד.」（对，一杯咖啡。）"
        }
      ]
    },
    {
      "id": "a1-u05",
      "number": 5,
      "title": "约朋友见面",
      "summary": "对比两个人的日程找出共同空档，再发一条对方照着就能赴约的消息。熟悉的姓名和时间词可以先遮住元音点试读。",
      "coreWords": [
        {
          "hebrew": "נִפָּגֵשׁ",
          "unpointed": "ניפגש",
          "transliteration": "Nifagesh",
          "meaningZh": "见面"
        },
        {
          "hebrew": "פָּנוּי / פְּנוּיָה",
          "unpointed": "פנוי / פנויה",
          "transliteration": "Panui / Pnuyah",
          "meaningZh": "有空",
          "wordId": "panui"
        },
        {
          "hebrew": "יוֹם שִׁשִּׁי",
          "unpointed": "יום שישי",
          "transliteration": "Yom shishi",
          "meaningZh": "星期五",
          "wordId": "yom-shishi"
        },
        {
          "hebrew": "כְּנִיסָה",
          "unpointed": "כניסה",
          "transliteration": "Knisah",
          "meaningZh": "入口",
          "wordId": "kenisah"
        },
        {
          "hebrew": "מוּל",
          "unpointed": "מול",
          "transliteration": "Mul",
          "meaningZh": "对面",
          "wordId": "mul"
        },
        {
          "hebrew": "מַתְאִים",
          "unpointed": "מתאים",
          "transliteration": "Matim",
          "meaningZh": "适合",
          "wordId": "matim"
        }
      ],
      "keyExpressions": [
        "נִפָּגֵשׁ בְּ…?（我们在……见好吗？）可以直接整句套用：后面接时间说 בְּאַרְבַּע，接地点说 בַּפַּארְק。"
      ],
      "unitTask": "读懂邀约，协商时间和地点并回复。",
      "literacyTip": "ק ר ש ת：在 קפה、רחוב、שעה、תה 中指认四个首字母。把 שׁ（如 שָׁעָה）和 שׂ（如 שְׂמֹאל）配给听到的词。把 בְּשֶׁבַע 与无点的 בשבע 配对。",
      "lessons": [
        {
          "id": "a1-17",
          "number": 17,
          "title": "邀请中少了哪一项",
          "tag": "日常问答",
          "scenario": "诺娅发来邀约，只说了星期几和地点。林想记进日历，发现还少一个具体钟点。",
          "speakingFocus": "已经知道哪天、在哪儿见，只差几点时，直接追问 בְּאֵיזוֹ שָׁעָה?，把听到的时间补进日历。",
          "listenQuestion": "诺娅约星期五去咖啡馆，林追问之后定在了几点？",
          "activeVocab": [
            {
              "hebrew": "נִפָּגֵשׁ",
              "unpointed": "ניפגש",
              "transliteration": "Nifagesh",
              "meaningZh": "见面"
            },
            {
              "hebrew": "פָּנוּי / פְּנוּיָה",
              "unpointed": "פנוי / פנויה",
              "transliteration": "Panui / Pnuyah",
              "meaningZh": "有空",
              "wordId": "panui"
            },
            {
              "hebrew": "יוֹם שִׁשִּׁי",
              "unpointed": "יום שישי",
              "transliteration": "Yom shishi",
              "meaningZh": "星期五",
              "wordId": "yom-shishi"
            },
            {
              "hebrew": "מַתְאִים",
              "unpointed": "מתאים",
              "transliteration": "Matim",
              "meaningZh": "适合",
              "wordId": "matim"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "כְּנִיסָה",
              "unpointed": "כניסה",
              "transliteration": "Knisah",
              "meaningZh": "入口",
              "wordId": "kenisah"
            },
            {
              "hebrew": "מוּל",
              "unpointed": "מול",
              "transliteration": "Mul",
              "meaningZh": "对面",
              "wordId": "mul"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "נִפָּגֵשׁ בְּיוֹם שִׁשִּׁי בְּבֵית הַקָּפֶה?",
              "unpointed": "ניפגש ביום שישי בבית הקפה?",
              "meaningZh": "我们星期五在咖啡馆见好吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, בְּאֵיזוֹ שָׁעָה?",
              "unpointed": "כן, באיזו שעה?",
              "meaningZh": "好，几点？",
              "hint": "כֵּן, בְּאֵיזוֹ…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בְּאַרְבַּע. מַתְאִים לְךָ?",
              "unpointed": "בארבע. מתאים לך?",
              "meaningZh": "四点。你方便吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, אֲנִי פָּנוּי אַחַר הַצָּהֳרַיִם. נִתְרָאֶה שָׁם!",
              "unpointed": "כן, אני פנוי אחר הצהריים. נתראה שם!",
              "meaningZh": "可以，我下午有空。到时候见！",
              "hint": "כֵּן, אֲנִי…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "בַּסִּפְרִיָּה בְּיוֹם שֵׁנִי?",
              "unpointed": "בספרייה ביום שני?",
              "meaningZh": "周一在图书馆？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כֵּן.",
              "unpointed": "כן.",
              "meaningZh": "对。",
              "hint": "כֵּן.…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "בְּאֵיזוֹ שָׁעָה?",
              "unpointed": "באיזו שעה?",
              "meaningZh": "几点？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "בְּאַרְבַּע.",
              "unpointed": "בארבע.",
              "meaningZh": "四点。",
              "hint": "בְּאַרְבַּע.…"
            }
          ],
          "grammarNote": "נִפָּגֵשׁ בְּ…?（我们在……见好吗？）可以直接整句套用：后面接时间说 בְּאַרְבַּע，接地点说 בַּפַּארְק。",
          "challengePrompt": "轮到你回应「好，几点？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "כֵּן, בְּאֵיזוֹ שָׁעָה?",
              "meaningZh": "好，几点？",
              "isCorrect": true
            },
            {
              "hebrew": "כֵּן. שׁוּב בַּפַּארְק?",
              "meaningZh": "可以。还在公园吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כָּאן, לְיַד הַדֶּלֶת?",
              "meaningZh": "这儿，门边吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "发邀请时故意不说几点，等对方主动追问补齐日历上的时间。",
          "transferTask": "看到消息「נִפָּגֵשׁ בְּיוֹם שֵׁנִי בַּסִּפְרִיָּה?」，合上示范追问钟点，再按同伴答复记入日历。",
          "transferReference": "参考换角表达：鲁特：「בַּסִּפְרִיָּה בְּיוֹם שֵׁנִי?」（周一在图书馆？） → 诺娅：「כֵּן.」（对。）"
        },
        {
          "id": "a1-18",
          "number": 18,
          "title": "四点赶不及",
          "tag": "日常问答",
          "scenario": "诺娅四点还在上班，林六点又得离开。练习用 אֲבָל（不过、但是）商量出双方都能到的时段。",
          "speakingFocus": "听说对方四点走不开，就用 אֶפְשָׁר בְּ…? 改约五点；再顺手算一算两人能聊多久。",
          "listenQuestion": "诺娅四点为什么来不了？两人改约到几点、能聊多久？",
          "activeVocab": [
            {
              "hebrew": "פָּנוּי / פְּנוּיָה",
              "unpointed": "פנוי / פנויה",
              "transliteration": "Panui / Pnuyah",
              "meaningZh": "有空",
              "wordId": "panui"
            },
            {
              "hebrew": "מַתְאִים",
              "unpointed": "מתאים",
              "transliteration": "Matim",
              "meaningZh": "适合",
              "wordId": "matim"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "נִפָּגֵשׁ",
              "unpointed": "ניפגש",
              "transliteration": "Nifagesh",
              "meaningZh": "见面"
            },
            {
              "hebrew": "יוֹם שִׁשִּׁי",
              "unpointed": "יום שישי",
              "transliteration": "Yom shishi",
              "meaningZh": "星期五",
              "wordId": "yom-shishi"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אַתְּ פְּנוּיָה בְּיוֹם שֵׁנִי בְּאַרְבַּע?",
              "unpointed": "את פנויה ביום שני בארבע?",
              "meaningZh": "你星期一四点有空吗？",
              "hint": "אַתְּ פְּנוּיָה…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בְּאַרְבַּע אֲנִי בָּעֲבוֹדָה. אֶפְשָׁר בְּחָמֵשׁ?",
              "unpointed": "בארבע אני בעבודה. אפשר בחמש?",
              "meaningZh": "四点我在上班。五点可以吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, אֲבָל בְּשֵׁשׁ אֲנִי צָרִיךְ לָלֶכֶת.",
              "unpointed": "כן, אבל בשש אני צריך ללכת.",
              "meaningZh": "可以，不过六点我就得走。",
              "hint": "כֵּן, אֲבָל…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אָז יֵשׁ לָנוּ שָׁעָה. בְּבֵית הַקָּפֶה?",
              "unpointed": "אז יש לנו שעה. בבית הקפה?",
              "meaningZh": "那我们有一个小时。在咖啡馆吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, בְּחָמֵשׁ בְּבֵית הַקָּפֶה.",
              "unpointed": "כן, בחמש בבית הקפה.",
              "meaningZh": "对，五点在咖啡馆。",
              "hint": "כֵּן, בְּחָמֵשׁ…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "מְעֻלֶּה, נִתְרָאֶה בְּיוֹם שֵׁנִי.",
              "unpointed": "מעולה, נתראה ביום שני.",
              "meaningZh": "太好了，星期一见。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אַרְבַּע מַתְאִים?",
              "unpointed": "ארבע מתאים?",
              "meaningZh": "四点合适吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֲנִי יָכוֹל רַק מֵאַרְבַּע וָחֵצִי.",
              "unpointed": "אני יכול רק מארבע וחצי.",
              "meaningZh": "我四点半起才有空。",
              "hint": "אֲנִי יָכוֹל…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אָז בְּאַרְבַּע וָחֵצִי?",
              "unpointed": "אז בארבע וחצי?",
              "meaningZh": "那四点半？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "מַתְאִים.",
              "unpointed": "מתאים.",
              "meaningZh": "合适。",
              "hint": "מַתְאִים.…"
            }
          ],
          "grammarNote": "נִפָּגֵשׁ בְּ…?（我们在……见好吗？）可以直接整句套用：后面接时间说 בְּאַרְבַּע，接地点说 בַּפַּארְק。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「对，五点在咖啡馆。」？",
          "challengeOptions": [
            {
              "hebrew": "כֵּן, בְּחָמֵשׁ בְּבֵית הַקָּפֶה.",
              "meaningZh": "对，五点在咖啡馆。",
              "isCorrect": true
            },
            {
              "hebrew": "יֵשׁ שָׁם רַק סֵפֶר.",
              "meaningZh": "那儿只有一本书。",
              "isCorrect": false
            },
            {
              "hebrew": "כֵּן. הוּא עֲדַיִן בַּתִּיק?",
              "meaningZh": "需要。它还在包里吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "各自设定最早能到的钟点，商量好后复述一遍确认没有听岔。",
          "transferTask": "一人「16:00–17:00 有空」，另一人「16:30 起才有空」。用 וָחֵצִי（半点）约好双方都能到的时间。",
          "transferReference": "参考换角表达：达尼：「אַרְבַּע מַתְאִים?」（四点合适吗？） → 林：「אֲנִי יָכוֹל רַק מֵאַרְבַּע וָחֵצִי.」（我四点半起才有空。）"
        },
        {
          "id": "a1-19",
          "number": 19,
          "title": "约在哪一个入口",
          "tag": "日常问答",
          "scenario": "公园有两个入口，光说「我到入口了」还找不到彼此，得加上旁边的建筑。",
          "speakingFocus": "用 לְיַד（在……旁边）和 מוּל（在……对面）把入口位置说具体，比如 מוּל הַתַּחֲנָה（车站对面）。",
          "listenQuestion": "公园有两个入口，诺娅正在哪一个入口等林？",
          "activeVocab": [
            {
              "hebrew": "כְּנִיסָה",
              "unpointed": "כניסה",
              "transliteration": "Knisah",
              "meaningZh": "入口",
              "wordId": "kenisah"
            },
            {
              "hebrew": "מוּל",
              "unpointed": "מול",
              "transliteration": "Mul",
              "meaningZh": "对面",
              "wordId": "mul"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "נִפָּגֵשׁ",
              "unpointed": "ניפגש",
              "transliteration": "Nifagesh",
              "meaningZh": "见面"
            },
            {
              "hebrew": "פָּנוּי / פְּנוּיָה",
              "unpointed": "פנוי / פנויה",
              "transliteration": "Panui / Pnuyah",
              "meaningZh": "有空",
              "wordId": "panui"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אֲנִי כְּבָר בַּכְּנִיסָה לַפַּארְק.",
              "unpointed": "אני כבר בכניסה לפארק.",
              "meaningZh": "我已经到公园入口了。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לְיַד בֵּית הַסֵּפֶר?",
              "unpointed": "ליד בית הספר?",
              "meaningZh": "在学校旁边吗？",
              "hint": "לְיַד בֵּית…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לֹא, מוּל הַתַּחֲנָה. אֵיפֹה אַתָּה?",
              "unpointed": "לא, מול התחנה. איפה אתה?",
              "meaningZh": "不，在车站对面。你在哪儿？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֲנִי לְיַד בֵּית הַסֵּפֶר. יֵשׁ שְׁתֵּי כְּנִיסוֹת!",
              "unpointed": "אני ליד בית הספר. יש שתי כניסות!",
              "meaningZh": "我在学校旁边。原来有两个入口！",
              "hint": "אֲנִי לְיַד…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אֲנִי מְחַכָּה כָּאן, מוּל הַתַּחֲנָה.",
              "unpointed": "אני מחכה כאן, מול התחנה.",
              "meaningZh": "我就在这儿等，在车站对面。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בְּסֵדֶר, אֲנִי בָּא.",
              "unpointed": "בסדר, אני בא.",
              "meaningZh": "好，我这就过来。",
              "hint": "בְּסֵדֶר, אֲנִי…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אַתָּה לְיַד הַכְּנִיסָה?",
              "unpointed": "אתה ליד הכניסה?",
              "meaningZh": "你在入口旁？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן. אֵיזוֹ כְּנִיסָה?",
              "unpointed": "כן. איזו כניסה?",
              "meaningZh": "对。哪个入口？",
              "hint": "כֵּן. אֵיזוֹ…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "הַכְּנִיסָה לְיַד הַבַּנְק.",
              "unpointed": "הכניסה ליד הבנק.",
              "meaningZh": "银行旁的入口。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "גַּם אֲנִי פֹּה!",
              "unpointed": "גם אני פה!",
              "meaningZh": "我也在这儿！",
              "hint": "גַּם אֲנִי…"
            }
          ],
          "grammarNote": "נִפָּגֵשׁ בְּ…?（我们在……见好吗？）可以直接整句套用：后面接时间说 בְּאַרְבַּע，接地点说 בַּפַּארְק。",
          "challengePrompt": "想用希伯来语说出「在学校旁边吗？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "לְיַד בֵּית הַסֵּפֶר?",
              "meaningZh": "在学校旁边吗？",
              "isCorrect": true
            },
            {
              "hebrew": "לֹא, שֶׁלִּי כָּחֹל.",
              "meaningZh": "不是，我的是蓝色的。",
              "isCorrect": false
            },
            {
              "hebrew": "אֵיפֹה יֵשׁ יְרָקוֹת?",
              "meaningZh": "哪里有蔬菜？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "给公园两个入口各配一处地标，听清地标名称再确认会合点。",
          "transferTask": "在简图上标出两个入口和各自旁边的建筑。两人各选一处站定，通过问答确认是在同一个入口，还是得走过去找对方。",
          "transferReference": "参考换角表达：诺娅：「אַתָּה לְיַד הַכְּנִיסָה?」（你在入口旁？） → 林：「כֵּן. אֵיזוֹ כְּנִיסָה?」（对。哪个入口？）"
        },
        {
          "id": "a1-20",
          "number": 20,
          "title": "把改约的结果写给朋友",
          "tag": "日常问答",
          "scenario": "聊天记录里留着旧时间，最后发一条确认消息，把改后的时间和地点一次说清。",
          "speakingFocus": "הַפַּעַם 表示「这一次」。改完时间或地点后，用 אָז בְּיוֹם… בְּ…（那就周几几点在某地）把最终安排串起来复述一遍。",
          "listenQuestion": "和往常相比，这次星期五的见面时间和地点分别改成了什么？",
          "activeVocab": [
            {
              "hebrew": "נִפָּגֵשׁ",
              "unpointed": "ניפגש",
              "transliteration": "Nifagesh",
              "meaningZh": "见面"
            },
            {
              "hebrew": "יוֹם שִׁשִּׁי",
              "unpointed": "יום שישי",
              "transliteration": "Yom shishi",
              "meaningZh": "星期五",
              "wordId": "yom-shishi"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "פָּנוּי / פְּנוּיָה",
              "unpointed": "פנוי / פנויה",
              "transliteration": "Panui / Pnuyah",
              "meaningZh": "有空",
              "wordId": "panui"
            },
            {
              "hebrew": "כְּנִיסָה",
              "unpointed": "כניסה",
              "transliteration": "Knisah",
              "meaningZh": "入口",
              "wordId": "kenisah"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יוֹם שִׁשִּׁי בְּעֶשֶׂר, כְּמוֹ תָּמִיד?",
              "unpointed": "יום שישי בעשר, כמו תמיד?",
              "meaningZh": "和往常一样，星期五十点吗？",
              "hint": "יוֹם שִׁשִּׁי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "הַפַּעַם בְּאַחַת עֶשְׂרֵה. אֶפְשָׁר?",
              "unpointed": "הפעם באחת עשרה. אפשר?",
              "meaningZh": "这次十一点，可以吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן. שׁוּב בַּפַּארְק?",
              "unpointed": "כן. שוב בפארק?",
              "meaningZh": "可以。还在公园吗？",
              "hint": "כֵּן. שׁוּב…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לֹא, בְּבֵית הַקָּפֶה לְיַד הַפַּארְק.",
              "unpointed": "לא, בבית הקפה ליד הפארק.",
              "meaningZh": "不，在公园旁的咖啡馆。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אָז בְּיוֹם שִׁשִּׁי בְּאַחַת עֶשְׂרֵה בְּבֵית הַקָּפֶה לְיַד הַפַּארְק.",
              "unpointed": "אז ביום שישי באחת עשרה בבית הקפה ליד הפארק.",
              "meaningZh": "那就星期五十一点，在公园旁的咖啡馆。",
              "hint": "אָז בְּיוֹם…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בְּדִיּוּק. נִתְרָאֶה שָׁם!",
              "unpointed": "בדיוק. נתראה שם!",
              "meaningZh": "没错。到时见！"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "נִפָּגֵשׁ בִּשְׁמוֹנֶה?",
              "unpointed": "ניפגש בשמונה?",
              "meaningZh": "八点见？",
              "hint": "נִפָּגֵשׁ…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אֶפְשָׁר בְּתֵשַׁע?",
              "unpointed": "אפשר בתשע?",
              "meaningZh": "九点可以吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן. לְיַד הַתַּחֲנָה?",
              "unpointed": "כן. ליד התחנה?",
              "meaningZh": "可以，在车站旁？",
              "hint": "כֵּן. לְיַד…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "כֵּן, בְּיוֹם שְׁלִישִׁי בְּתֵשַׁע.",
              "unpointed": "כן, ביום שלישי בתשע.",
              "meaningZh": "对，周二九点。"
            }
          ],
          "grammarNote": "נִפָּגֵשׁ בְּ…?（我们在……见好吗？）可以直接整句套用：后面接时间说 בְּאַרְבַּע，接地点说 בַּפַּארְק。",
          "challengePrompt": "轮到你回应「可以。还在公园吗？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "כֵּן. שׁוּב בַּפַּארְק?",
              "meaningZh": "可以。还在公园吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כָּאן, לְיַד הַדֶּלֶת?",
              "meaningZh": "这儿，门边吗？",
              "isCorrect": false
            },
            {
              "hebrew": "נָכוֹן, תּוֹדָה.",
              "meaningZh": "对，谢谢。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "用一句话把最终敲定的星期、钟点和地点转告同伴，看他记进日历的内容对不对。",
          "transferTask": "收到消息「נִפָּגֵשׁ בִּשְׁלִישִׁי בִּשְׁמוֹנֶה לְיַד הַתַּחֲנָה?」，但你九点才有空。回复改期提议，让同伴凭你的消息记下星期、时间和地点。",
          "transferReference": "参考换角表达：林：「נִפָּגֵשׁ בִּשְׁמוֹנֶה?」（八点见？） → 达尼：「אֶפְשָׁר בְּתֵשַׁע?」（九点可以吗？）"
        }
      ]
    },
    {
      "id": "a1-u06",
      "number": 6,
      "title": "在家里找东西",
      "summary": "从「东西在哪儿」延伸到「谁的东西、现在放在哪儿」。两个人在不同房间，要把摆放位置说清楚，对方才找得到。",
      "coreWords": [
        {
          "hebrew": "מַפְתֵּחַ",
          "unpointed": "מפתח",
          "transliteration": "Mafteach",
          "meaningZh": "钥匙",
          "wordId": "mafteach"
        },
        {
          "hebrew": "שֻׁלְחָן",
          "unpointed": "שולחן",
          "transliteration": "Shulchan",
          "meaningZh": "桌子",
          "wordId": "shulchan"
        },
        {
          "hebrew": "מְגֵרָה",
          "unpointed": "מגירה",
          "transliteration": "Megerah",
          "meaningZh": "抽屉"
        },
        {
          "hebrew": "מִטְבָּח",
          "unpointed": "מטבח",
          "transliteration": "Mitbach",
          "meaningZh": "厨房",
          "wordId": "mitbach"
        },
        {
          "hebrew": "כִּסֵּא",
          "unpointed": "כיסא",
          "transliteration": "Kise",
          "meaningZh": "椅子",
          "wordId": "kise"
        },
        {
          "hebrew": "תִּיק",
          "unpointed": "תיק",
          "transliteration": "Tik",
          "meaningZh": "包",
          "wordId": "tik"
        }
      ],
      "keyExpressions": [
        "同样是找钥匙，עַל הַשֻּׁלְחָן 是「在桌子上」，בַּמְּגֵרָה 是「在抽屉里」。分清「在表面上」和「在里面」。"
      ],
      "unitTask": "按提示找到物品，在便条上说清放回的位置。",
      "literacyTip": "כ/ך、מ/ם、נ/ן、פ/ף、צ/ץ：从 איך、מים、כן、כסף、מיץ 圈出词尾形，配对同一字母的普通形。遮住范字写下「水、钱、果汁」三个词，再核对最后一笔。",
      "lessons": [
        {
          "id": "a1-21",
          "number": 21,
          "title": "桌上还是抽屉里",
          "tag": "日常应用",
          "scenario": "林急着出门找钥匙，诺娅在屋里隔着房间提醒他去哪儿找。对比 עַל（在……上面）与 בְּ־（在……里面）。",
          "speakingFocus": "桌上没找到时说 יֵשׁ שָׁם רַק סֵפֶר（那儿只有一本书），再顺着 אוּלַי בַּמְּגֵרָה（也许在抽屉里）找下一处。",
          "listenQuestion": "厨房桌上只有什么？林最后在哪里找到了钥匙？",
          "activeVocab": [
            {
              "hebrew": "מַפְתֵּחַ",
              "unpointed": "מפתח",
              "transliteration": "Mafteach",
              "meaningZh": "钥匙",
              "wordId": "mafteach"
            },
            {
              "hebrew": "שֻׁלְחָן",
              "unpointed": "שולחן",
              "transliteration": "Shulchan",
              "meaningZh": "桌子",
              "wordId": "shulchan"
            },
            {
              "hebrew": "מְגֵרָה",
              "unpointed": "מגירה",
              "transliteration": "Megerah",
              "meaningZh": "抽屉"
            },
            {
              "hebrew": "מִטְבָּח",
              "unpointed": "מטבח",
              "transliteration": "Mitbach",
              "meaningZh": "厨房",
              "wordId": "mitbach"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "כִּסֵּא",
              "unpointed": "כיסא",
              "transliteration": "Kise",
              "meaningZh": "椅子",
              "wordId": "kise"
            },
            {
              "hebrew": "תִּיק",
              "unpointed": "תיק",
              "transliteration": "Tik",
              "meaningZh": "包",
              "wordId": "tik"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֵיפֹה הַמַּפְתֵּחַ שֶׁלִּי?",
              "unpointed": "איפה המפתח שלי?",
              "meaningZh": "我的钥匙在哪儿？",
              "hint": "אֵיפֹה הַמַּפְתֵּחַ…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "עַל הַשֻּׁלְחָן בַּמִּטְבָּח.",
              "unpointed": "על השולחן במטבח.",
              "meaningZh": "在厨房桌上。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יֵשׁ שָׁם רַק סֵפֶר.",
              "unpointed": "יש שם רק ספר.",
              "meaningZh": "那儿只有一本书。",
              "hint": "יֵשׁ שָׁם…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אָז אוּלַי בַּמְּגֵרָה, לְיַד הַכִּסְאוֹת?",
              "unpointed": "אז אולי במגירה, ליד הכיסאות?",
              "meaningZh": "那也许在椅子旁边的抽屉里？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, הִנֵּה הַמַּפְתֵּחַ!",
              "unpointed": "כן, הנה המפתח!",
              "meaningZh": "对，钥匙在这儿！",
              "hint": "כֵּן, הִנֵּה…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "יֹפִי, אֶפְשָׁר לָצֵאת.",
              "unpointed": "יופי, אפשר לצאת.",
              "meaningZh": "太好了，可以出门了。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "הַמַּפְתֵּחַ עַל הַשֻּׁלְחָן?",
              "unpointed": "המפתח על השולחן?",
              "meaningZh": "钥匙在桌上？"
            },
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "לֹא, בַּמְּגֵרָה.",
              "unpointed": "לא, במגירה.",
              "meaningZh": "不，在抽屉里。",
              "hint": "לֹא,…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "בַּמְּגֵרָה הַזֹּאת?",
              "unpointed": "במגירה הזאת?",
              "meaningZh": "这个抽屉吗？"
            },
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "כֵּן, הִנֵּה הוּא.",
              "unpointed": "כן, הנה הוא.",
              "meaningZh": "对，就在这儿。",
              "hint": "כֵּן, הִנֵּה…"
            }
          ],
          "grammarNote": "同样是找钥匙，עַל הַשֻּׁלְחָן 是「在桌子上」，בַּמְּגֵרָה 是「在抽屉里」。分清「在表面上」和「在里面」。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「那儿只有一本书。」？",
          "challengeOptions": [
            {
              "hebrew": "יֵשׁ שָׁם רַק סֵפֶר.",
              "meaningZh": "那儿只有一本书。",
              "isCorrect": true
            },
            {
              "hebrew": "כֵּן. הוּא עֲדַיִן בַּתִּיק?",
              "meaningZh": "需要。它还在包里吗？",
              "isCorrect": false
            },
            {
              "hebrew": "אָז כַּמָּה זֶה בְּסַךְ הַכֹּל?",
              "meaningZh": "那一共多少钱？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "先去第一个地方没找到，再问第二处，直到找对钥匙的位置。",
          "transferTask": "在「桌面」和「抽屉」里选一处放钥匙。找的人先说已经找过哪儿，再听提示找到真正的位置。",
          "transferReference": "参考换角表达：达尼：「הַמַּפְתֵּחַ עַל הַשֻּׁלְחָן?」（钥匙在桌上？） → 鲁特：「לֹא, בַּמְּגֵרָה.」（不，在抽屉里。）"
        },
        {
          "id": "a1-22",
          "number": 22,
          "title": "哪一个包是你的",
          "tag": "日常应用",
          "scenario": "门边放着两只包，诺娅要把书塞进林的那一只。练习 שֶׁלִּי（我的）和常见颜色词。",
          "speakingFocus": "对方问 אֵיזֶה תִּיק?（哪个包？）时，直接答 שֶׁלִּי כָּחֹל（我的是蓝色的），不用把 תִּיק 再重复一遍。",
          "listenQuestion": "门边的两只包里，哪一种颜色是林的包？",
          "activeVocab": [
            {
              "hebrew": "תִּיק",
              "unpointed": "תיק",
              "transliteration": "Tik",
              "meaningZh": "包",
              "wordId": "tik"
            },
            {
              "hebrew": "שֻׁלְחָן",
              "unpointed": "שולחן",
              "transliteration": "Shulchan",
              "meaningZh": "桌子",
              "wordId": "shulchan"
            },
            {
              "hebrew": "מְגֵרָה",
              "unpointed": "מגירה",
              "transliteration": "Megerah",
              "meaningZh": "抽屉"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "מַפְתֵּחַ",
              "unpointed": "מפתח",
              "transliteration": "Mafteach",
              "meaningZh": "钥匙",
              "wordId": "mafteach"
            },
            {
              "hebrew": "מִטְבָּח",
              "unpointed": "מטבח",
              "transliteration": "Mitbach",
              "meaningZh": "厨房",
              "wordId": "mitbach"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לִין, אֵיפֹה לָשִׂים אֶת הַסֵּפֶר שֶׁלְּךָ?",
              "unpointed": "לין, איפה לשים את הספר שלך?",
              "meaningZh": "林，你的书放哪儿？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בַּתִּיק שֶׁלִּי, לְיַד הַדֶּלֶת.",
              "unpointed": "בתיק שלי, ליד הדלת.",
              "meaningZh": "我包里，就在门边。",
              "hint": "בַּתִּיק שֶׁלִּי,…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אֵיזֶה תִּיק? הַשָּׁחֹר?",
              "unpointed": "איזה תיק? השחור?",
              "meaningZh": "哪个包？黑色的吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לֹא, שֶׁלִּי כָּחֹל.",
              "unpointed": "לא, שלי כחול.",
              "meaningZh": "不是，我的是蓝色的。",
              "hint": "לֹא, שֶׁלִּי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "טוֹב, אֲנִי שָׂמָה אוֹתוֹ בַּתִּיק הַכָּחֹל.",
              "unpointed": "טוב, אני שמה אותו בתיק הכחול.",
              "meaningZh": "好，我把书放进蓝包里。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "הַתִּיק הַכָּחֹל שֶׁלְּךָ?",
              "unpointed": "התיק הכחול שלך?",
              "meaningZh": "蓝包是你的？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לֹא, הַשָּׁחֹר שֶׁלִּי.",
              "unpointed": "לא, השחור שלי.",
              "meaningZh": "不，黑的是我的。",
              "hint": "לֹא, הַשָּׁחֹר…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "וְהַסֵּפֶר?",
              "unpointed": "והספר?",
              "meaningZh": "书呢？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בַּתִּיק שֶׁלִּי.",
              "unpointed": "בתיק שלי.",
              "meaningZh": "在我的包里。",
              "hint": "בַּתִּיק…"
            }
          ],
          "grammarNote": "同样是找钥匙，עַל הַשֻּׁלְחָן 是「在桌子上」，בַּמְּגֵרָה 是「在抽屉里」。分清「在表面上」和「在里面」。",
          "challengePrompt": "想用希伯来语说出「不是，我的是蓝色的。」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "לֹא, שֶׁלִּי כָּחֹל.",
              "meaningZh": "不是，我的是蓝色的。",
              "isCorrect": true
            },
            {
              "hebrew": "אֵיפֹה יֵשׁ יְרָקוֹת?",
              "meaningZh": "哪里有蔬菜？",
              "isCorrect": false
            },
            {
              "hebrew": "אֶפְשָׁר גַּם שַׂקִּית?",
              "meaningZh": "也能给我一个袋子吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "调换两只包的颜色和主人，听清颜色后再说明把书放进哪只包。",
          "transferTask": "设定黑包、蓝包各自归谁。互相确认颜色和归属，说清书最后放进了哪一只包里。",
          "transferReference": "参考换角表达：达尼：「הַתִּיק הַכָּחֹל שֶׁלְּךָ?」（蓝包是你的？） → 林：「לֹא, הַשָּׁחֹר שֶׁלִּי.」（不，黑的是我的。）"
        },
        {
          "id": "a1-23",
          "number": 23,
          "title": "把椅子搬到哪里",
          "tag": "日常应用",
          "scenario": "两人打算在客厅看书，林帮着搬椅子，先问诺娅放哪儿光线好。",
          "speakingFocus": "搬东西前用 אֵיפֹה לָשִׂים אֶת…?（把……放哪儿？）询问位置，放好前再补一句 כָּאן טוֹב?（放这儿行吗？）。",
          "listenQuestion": "诺娅为什么想把椅子放在窗边，而不是门边？",
          "activeVocab": [
            {
              "hebrew": "כִּסֵּא",
              "unpointed": "כיסא",
              "transliteration": "Kise",
              "meaningZh": "椅子",
              "wordId": "kise"
            },
            {
              "hebrew": "מְגֵרָה",
              "unpointed": "מגירה",
              "transliteration": "Megerah",
              "meaningZh": "抽屉"
            },
            {
              "hebrew": "מִטְבָּח",
              "unpointed": "מטבח",
              "transliteration": "Mitbach",
              "meaningZh": "厨房",
              "wordId": "mitbach"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "מַפְתֵּחַ",
              "unpointed": "מפתח",
              "transliteration": "Mafteach",
              "meaningZh": "钥匙",
              "wordId": "mafteach"
            },
            {
              "hebrew": "שֻׁלְחָן",
              "unpointed": "שולחן",
              "transliteration": "Shulchan",
              "meaningZh": "桌子",
              "wordId": "shulchan"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֵיפֹה לָשִׂים אֶת הַכִּסֵּא?",
              "unpointed": "איפה לשים את הכיסא?",
              "meaningZh": "椅子放哪儿？",
              "hint": "אֵיפֹה לָשִׂים…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בַּסָּלוֹן, לְיַד הַחַלּוֹן.",
              "unpointed": "בסלון, ליד החלון.",
              "meaningZh": "客厅里，窗边。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כָּאן, לְיַד הַדֶּלֶת?",
              "unpointed": "כאן, ליד הדלת?",
              "meaningZh": "这儿，门边吗？",
              "hint": "כָּאן, לְיַד…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לֹא, לְיַד הַחַלּוֹן. יֵשׁ שָׁם אוֹר.",
              "unpointed": "לא, ליד החלון. יש שם אור.",
              "meaningZh": "不，窗边。那儿光线好。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כָּאן טוֹב?",
              "unpointed": "כאן טוב?",
              "meaningZh": "放这儿行吗？",
              "hint": "כָּאן…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כֵּן, תּוֹדָה!",
              "unpointed": "כן, תודה!",
              "meaningZh": "行，谢谢！"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "לָשִׂים אֶת הַכִּסֵּא לְיַד הַדֶּלֶת?",
              "unpointed": "לשים את הכיסא ליד הדלת?",
              "meaningZh": "把椅子放门旁吗？"
            },
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "לְיַד הַחַלּוֹן, בְּבַקָּשָׁה.",
              "unpointed": "ליד החלון, בבקשה.",
              "meaningZh": "请放窗旁。",
              "hint": "לְיַד הַחַלּוֹן,…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "פֹּה?",
              "unpointed": "פה?",
              "meaningZh": "这里？"
            },
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "כֵּן, פֹּה אֲנִי קוֹרֵאת.",
              "unpointed": "כן, פה אני קוראת.",
              "meaningZh": "对，我在这里读书。",
              "hint": "כֵּן, פֹּה…"
            }
          ],
          "grammarNote": "同样是找钥匙，עַל הַשֻּׁלְחָן 是「在桌子上」，בַּמְּגֵרָה 是「在抽屉里」。分清「在表面上」和「在里面」。",
          "challengePrompt": "轮到你回应「这儿，门边吗？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "כָּאן, לְיַד הַדֶּלֶת?",
              "meaningZh": "这儿，门边吗？",
              "isCorrect": true
            },
            {
              "hebrew": "נָכוֹן, תּוֹדָה.",
              "meaningZh": "对，谢谢。",
              "isCorrect": false
            },
            {
              "hebrew": "כַּמָּה עוֹלֶה קִילוֹ?",
              "meaningZh": "一公斤多少钱？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "一人想靠窗看书或守在门边等人，另一人问清用途后把椅子放到合适处。",
          "transferTask": "房间简图上标出门和窗。一人决定要看书还是等朋友敲门，另一人用 אֵיפֹה לָשִׂים אֶת הַכִּסֵּא? 问明位置。",
          "transferReference": "参考换角表达：达尼：「לָשִׂים אֶת הַכִּסֵּא לְיַד הַדֶּלֶת?」（把椅子放门旁吗？） → 鲁特：「לְיַד הַחַלּוֹן, בְּבַקָּשָׁה.」（请放窗旁。）"
        },
        {
          "id": "a1-24",
          "number": 24,
          "title": "给晚回家的朋友留张便条",
          "tag": "日常应用",
          "scenario": "诺娅要先出门，钥匙换了地方，得给晚点回家的林留张字条，免得他翻包找不到。",
          "speakingFocus": "עֲדַיִן 是「还在（原处）」，עַכְשָׁו 是「现在（换到了新地方）」。留便条只写物品现在的准确位置即可。",
          "listenQuestion": "钥匙还在包里吗？诺娅留的字条上写钥匙现在放在哪儿？",
          "activeVocab": [
            {
              "hebrew": "מַפְתֵּחַ",
              "unpointed": "מפתח",
              "transliteration": "Mafteach",
              "meaningZh": "钥匙",
              "wordId": "mafteach"
            },
            {
              "hebrew": "מְגֵרָה",
              "unpointed": "מגירה",
              "transliteration": "Megerah",
              "meaningZh": "抽屉"
            },
            {
              "hebrew": "מִטְבָּח",
              "unpointed": "מטבח",
              "transliteration": "Mitbach",
              "meaningZh": "厨房",
              "wordId": "mitbach"
            },
            {
              "hebrew": "כִּסֵּא",
              "unpointed": "כיסא",
              "transliteration": "Kise",
              "meaningZh": "椅子",
              "wordId": "kise"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "שֻׁלְחָן",
              "unpointed": "שולחן",
              "transliteration": "Shulchan",
              "meaningZh": "桌子",
              "wordId": "shulchan"
            },
            {
              "hebrew": "תִּיק",
              "unpointed": "תיק",
              "transliteration": "Tik",
              "meaningZh": "包",
              "wordId": "tik"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אֲנִי יוֹצֵאת. אַתָּה צָרִיךְ אֶת הַמַּפְתֵּחַ?",
              "unpointed": "אני יוצאת. אתה צריך את המפתח?",
              "meaningZh": "我要出门了。你需要钥匙吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן. הוּא עֲדַיִן בַּתִּיק?",
              "unpointed": "כן. הוא עדיין בתיק?",
              "meaningZh": "需要。它还在包里吗？",
              "hint": "כֵּן. הוּא…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לֹא, עַכְשָׁו הוּא בַּמְּגֵרָה בַּמִּטְבָּח.",
              "unpointed": "לא, עכשיו הוא במגירה במטבח.",
              "meaningZh": "不，现在在厨房的抽屉里。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֶפְשָׁר לִכְתֹּב לִי אֶת זֶה?",
              "unpointed": "אפשר לכתוב לי את זה?",
              "meaningZh": "能帮我写下来吗？",
              "hint": "אֶפְשָׁר לִכְתֹּב…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בֶּטַח. ״הַמַּפְתֵּחַ בַּמְּגֵרָה בַּמִּטְבָּח״.",
              "unpointed": "בטח. ״המפתח במגירה במטבח״.",
              "meaningZh": "当然。「钥匙在厨房抽屉里。」"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "הַסֵּפֶר בַּמִּטְבָּח?",
              "unpointed": "הספר במטבח?",
              "meaningZh": "书在厨房？",
              "hint": "הַסֵּפֶר…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לֹא, בַּחֶדֶר.",
              "unpointed": "לא, בחדר.",
              "meaningZh": "不，在房间里。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "עַל הַכִּסֵּא?",
              "unpointed": "על הכיסא?",
              "meaningZh": "椅子上？",
              "hint": "עַל…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כֵּן, עַל הַכִּסֵּא.",
              "unpointed": "כן, על הכיסא.",
              "meaningZh": "对，在椅子上。"
            }
          ],
          "grammarNote": "同样是找钥匙，עַל הַשֻּׁלְחָן 是「在桌子上」，בַּמְּגֵרָה 是「在抽屉里」。分清「在表面上」和「在里面」。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「需要。它还在包里吗？」？",
          "challengeOptions": [
            {
              "hebrew": "כֵּן. הוּא עֲדַיִן בַּתִּיק?",
              "meaningZh": "需要。它还在包里吗？",
              "isCorrect": true
            },
            {
              "hebrew": "אָז כַּמָּה זֶה בְּסַךְ הַכֹּל?",
              "meaningZh": "那一共多少钱？",
              "isCorrect": false
            },
            {
              "hebrew": "יֵשׁ שֶׁמֶשׁ. חַם בַּחוּץ?",
              "meaningZh": "出太阳了。外面热吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "试着写一张不带元音点的短便条交代房间和位置，让同伴照着把书找出来。",
          "transferTask": "把书或钥匙换个房间放好，写一张简短的无点便条；同伴只读便条说出东西在哪儿，再核对一不一致。",
          "transferReference": "参考换角表达：林：「הַסֵּפֶר בַּמִּטְבָּח?」（书在厨房？） → 诺娅：「לֹא, בַּחֶדֶר.」（不，在房间里。）"
        }
      ]
    },
    {
      "id": "a1-u07",
      "number": 7,
      "title": "去市场买菜",
      "summary": "揣着同一张采购单，从找菜摊一路练到称重、算账和找零。最后换到水果摊，按手头的钱自己问价、定分量。",
      "coreWords": [
        {
          "hebrew": "דּוּכָן",
          "unpointed": "דוכן",
          "transliteration": "Duchan",
          "meaningZh": "摊位"
        },
        {
          "hebrew": "עַגְבָנִיָּה",
          "unpointed": "עגבנייה",
          "transliteration": "Agvaniyah",
          "meaningZh": "番茄",
          "wordId": "agvaniah"
        },
        {
          "hebrew": "מְלָפְפוֹן",
          "unpointed": "מלפפון",
          "transliteration": "Melafefon",
          "meaningZh": "黄瓜",
          "wordId": "melafefon"
        },
        {
          "hebrew": "תַּפּוּחַ",
          "unpointed": "תפוח",
          "transliteration": "Tapuach",
          "meaningZh": "苹果",
          "wordId": "tapuach"
        },
        {
          "hebrew": "חֲצִי קִילוֹ",
          "unpointed": "חצי קילו",
          "transliteration": "Chatzi kilo",
          "meaningZh": "半公斤"
        },
        {
          "hebrew": "עֹדֶף",
          "unpointed": "עודף",
          "transliteration": "Odef",
          "meaningZh": "找零"
        }
      ],
      "keyExpressions": [
        "שְׁקָלִים 是「谢克尔」的复数。买菜称重时先报分量再报菜名，如 חֲצִי קִילוֹ תַּפּוּחִים（半公斤苹果）。"
      ],
      "unitTask": "独立买两样东西，核对重量、金额和找零。",
      "literacyTip": "כ/ך、מ/ם、נ/ן、פ/ף、צ/ץ：从 איך、מים、כן、כסף、מיץ 圈出词尾形，配对同一字母的普通形。遮住范字写下「水、钱、果汁」三个词，再核对最后一笔。",
      "lessons": [
        {
          "id": "a1-25",
          "number": 25,
          "title": "找到摊位",
          "tag": "日常应用",
          "scenario": "林停在水果摊前，单子上第一样却要买番茄。先问清这儿卖不卖，再顺着地标找到蔬菜摊。",
          "speakingFocus": "问这儿有没有某样菜说 יֵשׁ פֹּה עַגְבָנִיּוֹת?；想打听哪儿卖蔬菜再追问 אֵיפֹה יֵשׁ יְרָקוֹת?。",
          "listenQuestion": "林眼前的摊位卖什么？蔬菜摊在面包店旁边还是对面？",
          "activeVocab": [
            {
              "hebrew": "דּוּכָן",
              "unpointed": "דוכן",
              "transliteration": "Duchan",
              "meaningZh": "摊位"
            },
            {
              "hebrew": "תַּפּוּחַ",
              "unpointed": "תפוח",
              "transliteration": "Tapuach",
              "meaningZh": "苹果",
              "wordId": "tapuach"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "עַגְבָנִיָּה",
              "unpointed": "עגבנייה",
              "transliteration": "Agvaniyah",
              "meaningZh": "番茄",
              "wordId": "agvaniah"
            },
            {
              "hebrew": "מְלָפְפוֹן",
              "unpointed": "מלפפון",
              "transliteration": "Melafefon",
              "meaningZh": "黄瓜",
              "wordId": "melafefon"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "סְלִיחָה, יֵשׁ פֹּה עַגְבָנִיּוֹת?",
              "unpointed": "סליחה, יש פה עגבניות?",
              "meaningZh": "打扰一下，这儿有番茄吗？",
              "hint": "סְלִיחָה, יֵשׁ…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "כָּאן יֵשׁ רַק פֵּרוֹת.",
              "unpointed": "כאן יש רק פירות.",
              "meaningZh": "这儿只有水果。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֵיפֹה יֵשׁ יְרָקוֹת?",
              "unpointed": "איפה יש ירקות?",
              "meaningZh": "哪里有蔬菜？",
              "hint": "אֵיפֹה יֵשׁ…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "בַּדּוּכָן מוּל הַמַּאֲפִיָּה.",
              "unpointed": "בדוכן מול המאפייה.",
              "meaningZh": "在面包店对面的摊位。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "מוּל הַמַּאֲפִיָּה, לֹא לְיַד הַמַּאֲפִיָּה?",
              "unpointed": "מול המאפייה, לא ליד המאפייה?",
              "meaningZh": "在面包店对面，不是在旁边，对吧？",
              "hint": "מוּל הַמַּאֲפִיָּה,…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "נָכוֹן. שָׁם יֵשׁ גַּם מְלָפְפוֹנִים.",
              "unpointed": "נכון. שם יש גם מלפפונים.",
              "meaningZh": "对。那儿还有黄瓜。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "יֵשׁ פֹּה תַּפּוּחִים?",
              "unpointed": "יש פה תפוחים?",
              "meaningZh": "这里有苹果吗？"
            },
            {
              "speaker": "摊主",
              "isLearner": true,
              "hebrew": "לֹא, פֹּה יְרָקוֹת.",
              "unpointed": "לא, פה ירקות.",
              "meaningZh": "不，这里卖蔬菜。",
              "hint": "לֹא, פֹּה…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "אֵיפֹה הַפֵּרוֹת?",
              "unpointed": "איפה הפירות?",
              "meaningZh": "水果摊在哪里？"
            },
            {
              "speaker": "摊主",
              "isLearner": true,
              "hebrew": "לְיַד הַמַּאֲפִיָּה.",
              "unpointed": "ליד המאפייה.",
              "meaningZh": "面包店旁。",
              "hint": "לְיַד…"
            }
          ],
          "grammarNote": "שְׁקָלִים 是「谢克尔」的复数。买菜称重时先报分量再报菜名，如 חֲצִי קִילוֹ תַּפּוּחִים（半公斤苹果）。",
          "challengePrompt": "想用希伯来语说出「哪里有蔬菜？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "אֵיפֹה יֵשׁ יְרָקוֹת?",
              "meaningZh": "哪里有蔬菜？",
              "isCorrect": true
            },
            {
              "hebrew": "אֶפְשָׁר גַּם שַׂקִּית?",
              "meaningZh": "也能给我一个袋子吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כֵּן, כָּתוּב שֶׁיֵּשׁ גֶּשֶׁם.",
              "meaningZh": "要，上面写着有雨。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "调换水果摊和蔬菜摊相对面包店的位置，问清后指出对的那一摊。",
          "transferTask": "简图上有面包店，以及「פירות（水果）」「ירקות（蔬菜）」两个摊位。这次改去买苹果，先问路再找到水果摊。",
          "transferReference": "参考换角表达：鲁特：「יֵשׁ פֹּה תַּפּוּחִים?」（这里有苹果吗？） → 摊主：「לֹא, פֹּה יְרָקוֹת.」（不，这里卖蔬菜。）"
        },
        {
          "id": "a1-26",
          "number": 26,
          "title": "要哪样、要多少",
          "tag": "日常应用",
          "scenario": "采购单上写着番茄和黄瓜。听摊主复述分量时，留心要半公斤的到底是哪一样。",
          "speakingFocus": "קִילוֹ 是「一公斤」，חֲצִי קִילוֹ 是「半公斤」。点完第一样菜，摊主常会追问 וְעוֹד מַשֶּׁהוּ?（还要别的吗？）。",
          "listenQuestion": "听清分量：番茄和黄瓜哪一样是一公斤，哪一样是半公斤？",
          "activeVocab": [
            {
              "hebrew": "חֲצִי קִילוֹ",
              "unpointed": "חצי קילו",
              "transliteration": "Chatzi kilo",
              "meaningZh": "半公斤"
            },
            {
              "hebrew": "עַגְבָנִיָּה",
              "unpointed": "עגבנייה",
              "transliteration": "Agvaniyah",
              "meaningZh": "番茄",
              "wordId": "agvaniah"
            },
            {
              "hebrew": "מְלָפְפוֹן",
              "unpointed": "מלפפון",
              "transliteration": "Melafefon",
              "meaningZh": "黄瓜",
              "wordId": "melafefon"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "דּוּכָן",
              "unpointed": "דוכן",
              "transliteration": "Duchan",
              "meaningZh": "摊位"
            },
            {
              "hebrew": "תַּפּוּחַ",
              "unpointed": "תפוח",
              "transliteration": "Tapuach",
              "meaningZh": "苹果",
              "wordId": "tapuach"
            }
          ],
          "dialogue": [
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "מָה בִּשְׁבִילְךָ?",
              "unpointed": "מה בשבילך?",
              "meaningZh": "你要点什么？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "קִילוֹ עַגְבָנִיּוֹת, בְּבַקָּשָׁה.",
              "unpointed": "קילו עגבניות, בבקשה.",
              "meaningZh": "请给我一公斤番茄。",
              "hint": "קִילוֹ עַגְבָנִיּוֹת,…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "וְעוֹד מַשֶּׁהוּ?",
              "unpointed": "ועוד משהו?",
              "meaningZh": "还要别的吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, חֲצִי קִילוֹ מְלָפְפוֹנִים.",
              "unpointed": "כן, חצי קילו מלפפונים.",
              "meaningZh": "还要半公斤黄瓜。",
              "hint": "כֵּן, חֲצִי…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "קִילוֹ עַגְבָנִיּוֹת וַחֲצִי קִילוֹ מְלָפְפוֹנִים, נָכוֹן?",
              "unpointed": "קילו עגבניות וחצי קילו מלפפונים, נכון?",
              "meaningZh": "一公斤番茄、半公斤黄瓜，对吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "נָכוֹן, תּוֹדָה.",
              "unpointed": "נכון, תודה.",
              "meaningZh": "对，谢谢。",
              "hint": "נָכוֹן,…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "קִילוֹ עַגְבָנִיּוֹת?",
              "unpointed": "קילו עגבניות?",
              "meaningZh": "一公斤番茄？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "חֲצִי קִילוֹ, בְּבַקָּשָׁה.",
              "unpointed": "חצי קילו, בבקשה.",
              "meaningZh": "请来半公斤。",
              "hint": "חֲצִי קִילוֹ,…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "וּמְלָפְפוֹנִים?",
              "unpointed": "ומלפפונים?",
              "meaningZh": "黄瓜呢？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "קִילוֹ אֶחָד.",
              "unpointed": "קילו אחד.",
              "meaningZh": "一公斤。",
              "hint": "קִילוֹ…"
            }
          ],
          "grammarNote": "שְׁקָלִים 是「谢克尔」的复数。买菜称重时先报分量再报菜名，如 חֲצִי קִילוֹ תַּפּוּחִים（半公斤苹果）。",
          "challengePrompt": "轮到你回应「对，谢谢。」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "נָכוֹן, תּוֹדָה.",
              "meaningZh": "对，谢谢。",
              "isCorrect": true
            },
            {
              "hebrew": "כַּמָּה עוֹלֶה קִילוֹ?",
              "meaningZh": "一公斤多少钱？",
              "isCorrect": false
            },
            {
              "hebrew": "כֵּן, לָעֶרֶב. קַר בַּחוּץ.",
              "meaningZh": "是的，晚上穿。外面冷。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "摊主复述时故意把其中一样的重量说反，买家听出来当场纠正。",
          "transferTask": "按新采购单「番茄半公斤、黄瓜一公斤」向摊主买菜，听摊主复述两样分量并确认无误。",
          "transferReference": "参考换角表达：摊主：「קִילוֹ עַגְבָנִיּוֹת?」（一公斤番茄？） → 诺娅：「חֲצִי קִילוֹ, בְּבַקָּשָׁה.」（请来半公斤。）"
        },
        {
          "id": "a1-27",
          "number": 27,
          "title": "问价并核对总额",
          "tag": "日常应用",
          "scenario": "今天番茄每公斤 8 ₪，黄瓜每公斤 12 ₪。顺着上一课的分量问清各项价格，再核对一共多少钱。",
          "speakingFocus": "问单项价格用 כַּמָּה עוֹלֶה…?，问全单总价用 כַּמָּה זֶה בְּסַךְ הַכֹּל?（一共多少钱？）。",
          "listenQuestion": "一公斤番茄和半公斤黄瓜各多少钱？合起来一共多少谢克尔？",
          "activeVocab": [
            {
              "hebrew": "חֲצִי קִילוֹ",
              "unpointed": "חצי קילו",
              "transliteration": "Chatzi kilo",
              "meaningZh": "半公斤"
            },
            {
              "hebrew": "מְלָפְפוֹן",
              "unpointed": "מלפפון",
              "transliteration": "Melafefon",
              "meaningZh": "黄瓜",
              "wordId": "melafefon"
            },
            {
              "hebrew": "תַּפּוּחַ",
              "unpointed": "תפוח",
              "transliteration": "Tapuach",
              "meaningZh": "苹果",
              "wordId": "tapuach"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "דּוּכָן",
              "unpointed": "דוכן",
              "transliteration": "Duchan",
              "meaningZh": "摊位"
            },
            {
              "hebrew": "עַגְבָנִיָּה",
              "unpointed": "עגבנייה",
              "transliteration": "Agvaniyah",
              "meaningZh": "番茄",
              "wordId": "agvaniah"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כַּמָּה עוֹלֶה קִילוֹ עַגְבָנִיּוֹת?",
              "unpointed": "כמה עולה קילו עגבניות?",
              "meaningZh": "一公斤番茄多少钱？",
              "hint": "כַּמָּה עוֹלֶה…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "שְׁמוֹנָה שְׁקָלִים.",
              "unpointed": "שמונה שקלים.",
              "meaningZh": "八谢克尔。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "וְכַמָּה עוֹלֶה חֲצִי קִילוֹ מְלָפְפוֹנִים?",
              "unpointed": "וכמה עולה חצי קילו מלפפונים?",
              "meaningZh": "那半公斤黄瓜多少钱？",
              "hint": "וְכַמָּה עוֹלֶה…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "שִׁשָּׁה שְׁקָלִים. קִילוֹ עוֹלֶה שְׁנֵים עָשָׂר.",
              "unpointed": "ששה שקלים. קילו עולה שנים עשר.",
              "meaningZh": "六谢克尔。一公斤十二。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אָז כַּמָּה זֶה בְּסַךְ הַכֹּל?",
              "unpointed": "אז כמה זה בסך הכול?",
              "meaningZh": "那一共多少钱？",
              "hint": "אָז כַּמָּה…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "אַרְבָּעָה עָשָׂר שְׁקָלִים.",
              "unpointed": "ארבעה עשר שקלים.",
              "meaningZh": "十四谢克尔。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "אַרְבָּעָה שְׁקָלִים בְּסַךְ הַכֹּל?",
              "unpointed": "ארבעה שקלים בסך הכול?",
              "meaningZh": "一共四谢克尔吗？"
            },
            {
              "speaker": "摊主",
              "isLearner": true,
              "hebrew": "לֹא, רַק הָעַגְבָנִיּוֹת.",
              "unpointed": "לא, רק העגבניות.",
              "meaningZh": "不，只是番茄四谢克尔。",
              "hint": "לֹא, רַק…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "אָז כַּמָּה זֶה בְּיַחַד?",
              "unpointed": "אז כמה זה ביחד?",
              "meaningZh": "那加起来一共多少？"
            },
            {
              "speaker": "摊主",
              "isLearner": true,
              "hebrew": "שִׁשָּׁה עָשָׂר שְׁקָלִים.",
              "unpointed": "ששה עשר שקלים.",
              "meaningZh": "十六谢克尔。",
              "hint": "שִׁשָּׁה עָשָׂר…"
            }
          ],
          "grammarNote": "שְׁקָלִים 是「谢克尔」的复数。买菜称重时先报分量再报菜名，如 חֲצִי קִילוֹ תַּפּוּחִים（半公斤苹果）。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「那一共多少钱？」？",
          "challengeOptions": [
            {
              "hebrew": "אָז כַּמָּה זֶה בְּסַךְ הַכֹּל?",
              "meaningZh": "那一共多少钱？",
              "isCorrect": true
            },
            {
              "hebrew": "יֵשׁ שֶׁמֶשׁ. חַם בַּחוּץ?",
              "meaningZh": "出太阳了。外面热吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כֵּן, תָּבִיאִי מְעִיל.",
              "meaningZh": "对，你带件外套吧。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "别把单项价听成总价，追问清楚全单金额后再掏钱。",
          "transferTask": "换成「半公斤番茄（4 ₪）+ 一公斤黄瓜（12 ₪）」，向摊主问清各项价钱和总价（16 ₪）。",
          "transferReference": "参考换角表达：鲁特：「אַרְבָּעָה שְׁקָלִים בְּסַךְ הַכֹּל?」（一共四谢克尔吗？） → 摊主：「לֹא, רַק הָעַגְבָנִיּוֹת.」（不，只是番茄四谢克尔。）"
        },
        {
          "id": "a1-28",
          "number": 28,
          "title": "付现金，看看找回多少",
          "tag": "日常应用",
          "scenario": "一共十四谢克尔，林递过去一张二十谢克尔纸币。付现金时顺便核对找零对不对。",
          "speakingFocus": "刷卡是 בְּכַרְטִיס，付现金是 בִּמְזֻמָּן；עֹדֶף 是「找零」。需要袋子时顺口问一句 אֶפְשָׁר גַּם שַׂקִּית?。",
          "listenQuestion": "应付十四谢克尔，林给了二十，摊主找回了几谢克尔？",
          "activeVocab": [
            {
              "hebrew": "עֹדֶף",
              "unpointed": "עודף",
              "transliteration": "Odef",
              "meaningZh": "找零"
            },
            {
              "hebrew": "תַּפּוּחַ",
              "unpointed": "תפוח",
              "transliteration": "Tapuach",
              "meaningZh": "苹果",
              "wordId": "tapuach"
            },
            {
              "hebrew": "חֲצִי קִילוֹ",
              "unpointed": "חצי קילו",
              "transliteration": "Chatzi kilo",
              "meaningZh": "半公斤"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "דּוּכָן",
              "unpointed": "דוכן",
              "transliteration": "Duchan",
              "meaningZh": "摊位"
            },
            {
              "hebrew": "עַגְבָנִיָּה",
              "unpointed": "עגבנייה",
              "transliteration": "Agvaniyah",
              "meaningZh": "番茄",
              "wordId": "agvaniah"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֶפְשָׁר לְשַׁלֵּם בִּמְזֻמָּן?",
              "unpointed": "אפשר לשלם במזומן?",
              "meaningZh": "可以付现金吗？",
              "hint": "אֶפְשָׁר לְשַׁלֵּם…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "כֵּן, אַרְבָּעָה עָשָׂר שְׁקָלִים, בְּבַקָּשָׁה.",
              "unpointed": "כן, ארבעה עשר שקלים, בבקשה.",
              "meaningZh": "可以，请付十四谢克尔。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "הִנֵּה עֶשְׂרִים.",
              "unpointed": "הנה עשרים.",
              "meaningZh": "给你二十。",
              "hint": "הִנֵּה…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "תּוֹדָה. הִנֵּה שִׁשָּׁה שְׁקָלִים עֹדֶף.",
              "unpointed": "תודה. הנה ששה שקלים עודף.",
              "meaningZh": "谢谢，找你六谢克尔。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֶפְשָׁר גַּם שַׂקִּית?",
              "unpointed": "אפשר גם שקית?",
              "meaningZh": "也能给我一个袋子吗？",
              "hint": "אֶפְשָׁר גַּם…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "כֵּן, הִנֵּה. יוֹם טוֹב!",
              "unpointed": "כן, הנה. יום טוב!",
              "meaningZh": "可以，给你。祝你今天愉快！"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "הִנֵּה עֶשְׂרִים.",
              "unpointed": "הנה עשרים.",
              "meaningZh": "给你二十。"
            },
            {
              "speaker": "摊主",
              "isLearner": true,
              "hebrew": "תּוֹדָה. הִנֵּה שִׁשָּׁה שְׁקָלִים.",
              "unpointed": "תודה. הנה ששה שקלים.",
              "meaningZh": "谢谢，找你六谢克尔。",
              "hint": "תּוֹדָה. הִנֵּה…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "רֶגַע, זֶה שִׁשָּׁה עָשָׂר. הָעֹדֶף אַרְבָּעָה.",
              "unpointed": "רגע, זה ששה עשר. העודף ארבעה.",
              "meaningZh": "等一下，一共十六，应该找四谢克尔。"
            },
            {
              "speaker": "摊主",
              "isLearner": true,
              "hebrew": "נָכוֹן, אַרְבָּעָה. תּוֹדָה!",
              "unpointed": "נכון, ארבעה. תודה!",
              "meaningZh": "对，四谢克尔。谢谢！",
              "hint": "נָכוֹן, אַרְבָּעָה.…"
            }
          ],
          "grammarNote": "שְׁקָלִים 是「谢克尔」的复数。买菜称重时先报分量再报菜名，如 חֲצִי קִילוֹ תַּפּוּחִים（半公斤苹果）。",
          "challengePrompt": "想用希伯来语说出「也能给我一个袋子吗？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "אֶפְשָׁר גַּם שַׂקִּית?",
              "meaningZh": "也能给我一个袋子吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כֵּן, כָּתוּב שֶׁיֵּשׁ גֶּשֶׁם.",
              "meaningZh": "要，上面写着有雨。",
              "isCorrect": false
            },
            {
              "hebrew": "כֵּן, בִּמְיֻחָד בָּעֶרֶב.",
              "meaningZh": "喜欢，尤其是晚上听。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "一人报总价并递二十谢克尔，另一人找零，核对找回的数目准不准。",
          "transferTask": "应付十六谢克尔，递出二十谢克尔。如果摊主找成了六谢克尔，当场用 הָעֹדֶף אַרְבָּעָה 把找零纠正过来。",
          "transferReference": "参考换角表达：达尼：「הִנֵּה עֶשְׂרִים.」（给你二十。） → 摊主：「תּוֹדָה. הִנֵּה שִׁשָּׁה שְׁקָלִים.」（谢谢，找你六谢克尔。）"
        },
        {
          "id": "a1-29",
          "number": 29,
          "title": "换摊位独立买一次",
          "tag": "日常应用",
          "scenario": "苹果按公斤卖，诺娅兜里只有十谢克尔，得先问清一公斤多少钱，再决定买多少。",
          "speakingFocus": "预算有限时，先问 כַּמָּה עוֹלֶה קִילוֹ?（一公斤多少钱？），算算够不够，再报要一公斤还是 חֲצִי קִילוֹ（半公斤）。",
          "listenQuestion": "苹果一公斤多少钱？诺娅只有十谢克尔，最后决定买多少？",
          "activeVocab": [
            {
              "hebrew": "תַּפּוּחַ",
              "unpointed": "תפוח",
              "transliteration": "Tapuach",
              "meaningZh": "苹果",
              "wordId": "tapuach"
            },
            {
              "hebrew": "חֲצִי קִילוֹ",
              "unpointed": "חצי קילו",
              "transliteration": "Chatzi kilo",
              "meaningZh": "半公斤"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "דּוּכָן",
              "unpointed": "דוכן",
              "transliteration": "Duchan",
              "meaningZh": "摊位"
            },
            {
              "hebrew": "עַגְבָנִיָּה",
              "unpointed": "עגבנייה",
              "transliteration": "Agvaniyah",
              "meaningZh": "番茄",
              "wordId": "agvaniah"
            }
          ],
          "dialogue": [
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "יֵשׁ תַּפּוּחִים טְרִיִּים הַיּוֹם! כַּמָּה לָשִׂים לָךְ?",
              "unpointed": "יש תפוחים טריים היום! כמה לשים לך?",
              "meaningZh": "今天有新鲜苹果！给你称多少？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כַּמָּה עוֹלֶה קִילוֹ?",
              "unpointed": "כמה עולה קילו?",
              "meaningZh": "一公斤多少钱？",
              "hint": "כַּמָּה עוֹלֶה…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "שִׁשָּׁה עָשָׂר שְׁקָלִים.",
              "unpointed": "ששה עשר שקלים.",
              "meaningZh": "十六谢克尔。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אָז רַק חֲצִי קִילוֹ, בְּבַקָּשָׁה.",
              "unpointed": "אז רק חצי קילו, בבקשה.",
              "meaningZh": "那就请给我半公斤。",
              "hint": "אָז רַק…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "הִנֵּה, שְׁמוֹנָה שְׁקָלִים.",
              "unpointed": "הנה, שמונה שקלים.",
              "meaningZh": "给，八谢克尔。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "הִנֵּה שְׁמוֹנָה בְּדִיּוּק. תּוֹדָה!",
              "unpointed": "הנה שמונה בדיוק. תודה!",
              "meaningZh": "正好八谢克尔，给你。谢谢！",
              "hint": "הִנֵּה שְׁמוֹנָה…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "חֲצִי קִילוֹ תַּפּוּחִים. וּמָה עוֹד?",
              "unpointed": "חצי קילו תפוחים. ומה עוד?",
              "meaningZh": "半公斤苹果，还要什么？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "גַּם חֲצִי קִילוֹ עַגְבָנִיּוֹת.",
              "unpointed": "גם חצי קילו עגבניות.",
              "meaningZh": "再要半公斤番茄。",
              "hint": "גַּם חֲצִי…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "שְׁלוֹשָׁה עָשָׂר שְׁקָלִים.",
              "unpointed": "שלושה עשר שקלים.",
              "meaningZh": "十三谢克尔。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "הִנֵּה עֶשְׂרִים.",
              "unpointed": "הנה עשרים.",
              "meaningZh": "给你二十。",
              "hint": "הִנֵּה…"
            }
          ],
          "grammarNote": "שְׁקָלִים 是「谢克尔」的复数。买菜称重时先报分量再报菜名，如 חֲצִי קִילוֹ תַּפּוּחִים（半公斤苹果）。",
          "challengePrompt": "轮到你回应「一公斤多少钱？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "כַּמָּה עוֹלֶה קִילוֹ?",
              "meaningZh": "一公斤多少钱？",
              "isCorrect": true
            },
            {
              "hebrew": "כֵּן, לָעֶרֶב. קַר בַּחוּץ.",
              "meaningZh": "是的，晚上穿。外面冷。",
              "isCorrect": false
            },
            {
              "hebrew": "אַתָּה אוֹהֵב כַּדּוּרֶגֶל?",
              "meaningZh": "你喜欢足球吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "接上最后一句：买家递出二十谢克尔后，摊主算出应找几谢克尔并交到对方手里。",
          "transferTask": "手握 20 ₪ 去买半公斤苹果和半公斤番茄；价签是「תפוחים 18 / עגבניות 8」（每公斤）。从问价、称重一路说到付钱，核对应付 13 ₪、找零 7 ₪。",
          "transferReference": "参考换角表达：摊主：「חֲצִי קִילוֹ תַּפּוּחִים. וּמָה עוֹד?」（半公斤苹果，还要什么？） → 林：「גַּם חֲצִי קִילוֹ עַגְבָנִיּוֹת.」（再要半公斤番茄。）"
        }
      ]
    },
    {
      "id": "a1-u08",
      "number": 8,
      "title": "看天气挑衣服",
      "summary": "一天早晚温差大，先听清说的是哪个时段，再挑合适的衣服，最后给准备出门的朋友发一条提醒。从这一单元起，对话逐步过渡为日常常见的无元音点短句。",
      "coreWords": [
        {
          "hebrew": "חַם",
          "unpointed": "חם",
          "transliteration": "Cham",
          "meaningZh": "热",
          "wordId": "cham"
        },
        {
          "hebrew": "קַר",
          "unpointed": "קר",
          "transliteration": "Kar",
          "meaningZh": "冷",
          "wordId": "kar"
        },
        {
          "hebrew": "גֶּשֶׁם",
          "unpointed": "גשם",
          "transliteration": "Geshem",
          "meaningZh": "雨",
          "wordId": "geshem"
        },
        {
          "hebrew": "מְעִיל",
          "unpointed": "מעיל",
          "transliteration": "Meil",
          "meaningZh": "外套",
          "wordId": "meil"
        },
        {
          "hebrew": "סְוֶדֶר",
          "unpointed": "סוודר",
          "transliteration": "Sveder",
          "meaningZh": "毛衣",
          "wordId": "sveder"
        },
        {
          "hebrew": "מִטְרִיָּה",
          "unpointed": "מטרייה",
          "transliteration": "Mitriyah",
          "meaningZh": "雨伞",
          "wordId": "mitriyah"
        },
        {
          "hebrew": "רוּחַ",
          "unpointed": "רוח",
          "transliteration": "Ruach",
          "meaningZh": "风",
          "wordId": "ruach"
        }
      ],
      "keyExpressions": [
        "说天气热用 חַם הַיּוֹם（今天很热）；说衣服保暖用 הַמְּעִיל חַם（这件外套暖和）。"
      ],
      "unitTask": "根据分时段的天气信息挑衣物，再提醒同伴。",
      "literacyTip": "有点熟词过渡到无点短句：把 חַם、סֵפֶר、מִיץ、יוֹם、שׁוּק 先带点读熟，再看着无元音点词卡直接读出来。读 אני רוצה מים 时用角色判断 רוצה 的读音。熟悉的词直接放进短信，新词可暂看单元词卡。",
      "lessons": [
        {
          "id": "a1-30",
          "number": 30,
          "title": "早上冷，下午呢",
          "tag": "日常应用",
          "scenario": "林在屋里看见出太阳了，诺娅刚从街上走过来，知道外面其实还冷。",
          "speakingFocus": "把 קַר（冷）、חַם（热）和早中晚时段连起来听：עַכְשָׁו קַר（现在冷），בַּצָּהֳרַיִם יִהְיֶה חַם（中午会暖和起来）。",
          "listenQuestion": "虽然出太阳了，现在外面冷还是热？中午天气会怎么变？",
          "activeVocab": [
            {
              "hebrew": "חַם",
              "unpointed": "חם",
              "transliteration": "Cham",
              "meaningZh": "热",
              "wordId": "cham"
            },
            {
              "hebrew": "קַר",
              "unpointed": "קר",
              "transliteration": "Kar",
              "meaningZh": "冷",
              "wordId": "kar"
            },
            {
              "hebrew": "מְעִיל",
              "unpointed": "מעיל",
              "transliteration": "Meil",
              "meaningZh": "外套",
              "wordId": "meil"
            },
            {
              "hebrew": "סְוֶדֶר",
              "unpointed": "סוודר",
              "transliteration": "Sveder",
              "meaningZh": "毛衣",
              "wordId": "sveder"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "גֶּשֶׁם",
              "unpointed": "גשם",
              "transliteration": "Geshem",
              "meaningZh": "雨",
              "wordId": "geshem"
            },
            {
              "hebrew": "מִטְרִיָּה",
              "unpointed": "מטרייה",
              "transliteration": "Mitriyah",
              "meaningZh": "雨伞",
              "wordId": "mitriyah"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יֵשׁ שֶׁמֶשׁ. חַם בַּחוּץ?",
              "unpointed": "יש שמש. חם בחוץ?",
              "meaningZh": "出太阳了。外面热吗？",
              "hint": "יֵשׁ שֶׁמֶשׁ.…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לֹא, עֲדַיִן קַר.",
              "unpointed": "לא, עדיין קר.",
              "meaningZh": "不热，外面还冷。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "גַּם בַּצָּהֳרַיִם יִהְיֶה קַר?",
              "unpointed": "גם בצהריים יהיה קר?",
              "meaningZh": "中午也会冷吗？",
              "hint": "גַּם בַּצָּהֳרַיִם…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לֹא, בַּצָּהֳרַיִם יִהְיֶה חַם.",
              "unpointed": "לא, בצהריים יהיה חם.",
              "meaningZh": "不会，中午会热。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אָז עַכְשָׁו אֲנִי צָרִיךְ סְוֶדֶר?",
              "unpointed": "אז עכשיו אני צריך סוודר?",
              "meaningZh": "那我现在需要穿毛衣吗？",
              "hint": "אָז עַכְשָׁו…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כֵּן, וּבַצָּהֳרַיִם אֶפְשָׁר לְהוֹרִיד אוֹתוֹ.",
              "unpointed": "כן, ובצהרים אפשר להוריד אותו.",
              "meaningZh": "嗯，中午可以脱掉。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "קַר בַּבֹּקֶר?",
              "unpointed": "קר בבוקר?",
              "meaningZh": "早上冷吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "לֹא, בַּבֹּקֶר חַם.",
              "unpointed": "לא, בבוקר חם.",
              "meaningZh": "不冷，早上热。",
              "hint": "לֹא, בַּבֹּקֶר…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "וּבָעֶרֶב?",
              "unpointed": "ובערב?",
              "meaningZh": "晚上呢？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "בָּעֶרֶב קַר. קַח מְעִיל.",
              "unpointed": "בערב קר. קח מעיל.",
              "meaningZh": "晚上冷，带件外套吧。",
              "hint": "בָּעֶרֶב קַר.…"
            }
          ],
          "grammarNote": "说天气热用 חַם הַיּוֹם（今天很热）；说衣服保暖用 הַמְּעִיל חַם（这件外套暖和）。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「出太阳了。外面热吗？」？",
          "challengeOptions": [
            {
              "hebrew": "יֵשׁ שֶׁמֶשׁ. חַם בַּחוּץ?",
              "meaningZh": "出太阳了。外面热吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כֵּן, תָּבִיאִי מְעִיל.",
              "meaningZh": "对，你带件外套吧。",
              "isCorrect": false
            },
            {
              "hebrew": "אֵיפֹה סִפְרֵי הַיְּלָדִים?",
              "meaningZh": "儿童书在哪儿？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "同伴换一个出门时段，听的人只挑那个时段穿得上的衣服。",
          "transferTask": "听同伴读「בבוקר חם, בערב קר」，分别给早晚挑好衣物，再说说自己打算几点出门、那时冷还是热。",
          "transferReference": "参考换角表达：达尼：「קַר בַּבֹּקֶר?」（早上冷吗？） → 诺娅：「לֹא, בַּבֹּקֶר חַם.」（不冷，早上热。）"
        },
        {
          "id": "a1-31",
          "number": 31,
          "title": "带伞还是带太阳镜",
          "tag": "日常应用",
          "scenario": "桌上放着今明两天的天气预报，出门前先问清楚对方看的是哪一天。",
          "speakingFocus": "听到 יֵשׁ גֶּשֶׁם（有雨）别急着拿伞，先用 זֶה הַיּוֹם אוֹ מָחָר? 确认说的是今天还是明天。",
          "listenQuestion": "下雨是在今天还是明天？诺娅今天出门准备带什么？",
          "activeVocab": [
            {
              "hebrew": "גֶּשֶׁם",
              "unpointed": "גשם",
              "transliteration": "Geshem",
              "meaningZh": "雨",
              "wordId": "geshem"
            },
            {
              "hebrew": "מִטְרִיָּה",
              "unpointed": "מטרייה",
              "transliteration": "Mitriyah",
              "meaningZh": "雨伞",
              "wordId": "mitriyah"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "חַם",
              "unpointed": "חם",
              "transliteration": "Cham",
              "meaningZh": "热",
              "wordId": "cham"
            },
            {
              "hebrew": "קַר",
              "unpointed": "קר",
              "transliteration": "Kar",
              "meaningZh": "冷",
              "wordId": "kar"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לָקַחַת מִטְרִיָּה לַטִּיּוּל?",
              "unpointed": "לקחת מטרייה לטיול?",
              "meaningZh": "出去玩要带伞吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, כָּתוּב שֶׁיֵּשׁ גֶּשֶׁם.",
              "unpointed": "כן, כתוב שיש גשם.",
              "meaningZh": "要，上面写着有雨。",
              "hint": "כֵּן, כָּתוּב…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "רֶגַע, זֶה הַיּוֹם אוֹ מָחָר?",
              "unpointed": "רגע, זה היום או מחר?",
              "meaningZh": "等一下，那是今天还是明天？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אָה, הַגֶּשֶׁם מָחָר. הַיּוֹם יֵשׁ שֶׁמֶשׁ.",
              "unpointed": "אה, הגשם מחר. היום יש שמש.",
              "meaningZh": "哦，雨是明天的。今天出太阳。",
              "hint": "אָה, הַגֶּשֶׁם…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אָז הַיּוֹם אֲנִי לוֹקַחַת מִשְׁקְפֵי שֶׁמֶשׁ.",
              "unpointed": "אז היום אני לוקחת משקפי שמש.",
              "meaningZh": "那我今天带太阳镜。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "נָכוֹן, וְהַמִּטְרִיָּה לְמָחָר.",
              "unpointed": "נכון, והמטרייה למחר.",
              "meaningZh": "对，伞留到明天带。",
              "hint": "נָכוֹן, וְהַמִּטְרִיָּה…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "הַיּוֹם צָרִיךְ מִטְרִיָּה?",
              "unpointed": "היום צריך מטרייה?",
              "meaningZh": "今天需要带伞吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, הַיּוֹם גֶּשֶׁם.",
              "unpointed": "כן, היום גשם.",
              "meaningZh": "需要，今天有雨。",
              "hint": "כֵּן, הַיּוֹם…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "וּמָחָר?",
              "unpointed": "ומחר?",
              "meaningZh": "明天呢？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "מָחָר שֶׁמֶשׁ.",
              "unpointed": "מחר שמש.",
              "meaningZh": "明天晴天。",
              "hint": "מָחָר…"
            }
          ],
          "grammarNote": "说天气热用 חַם הַיּוֹם（今天很热）；说衣服保暖用 הַמְּעִיל חַם（这件外套暖和）。",
          "challengePrompt": "想用希伯来语说出「要，上面写着有雨。」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "כֵּן, כָּתוּב שֶׁיֵּשׁ גֶּשֶׁם.",
              "meaningZh": "要，上面写着有雨。",
              "isCorrect": true
            },
            {
              "hebrew": "כֵּן, בִּמְיֻחָד בָּעֶרֶב.",
              "meaningZh": "喜欢，尤其是晚上听。",
              "isCorrect": false
            },
            {
              "hebrew": "אָז נִפָּגֵשׁ בַּכְּנִיסָה בְּרֶבַע לְשֶׁבַע?",
              "meaningZh": "那我们六点四十五在入口见好吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "对调今明两天的天气，只凭同伴口头告知，给两天各配一样随身物品。",
          "transferTask": "对照「היום — גשם / מחר — שמש」，约人的一方选定今天或明天出门，另一人选好要带的东西并说明原因。",
          "transferReference": "参考换角表达：鲁特：「הַיּוֹם צָרִיךְ מִטְרִיָּה?」（今天需要带伞吗？） → 林：「כֵּן, הַיּוֹם גֶּשֶׁם.」（需要，今天有雨。）"
        },
        {
          "id": "a1-32",
          "number": 32,
          "title": "试穿哪一件外套",
          "tag": "日常应用",
          "scenario": "薄外套轻便，厚外套挡风。诺娅晚上要出门，在店里挑一件晚上穿的外套。",
          "speakingFocus": "דַּק 是「薄的」，עָבֶה 是「厚的」；想试穿某件衣服时问 אֶפְשָׁר לִמְדֹּד אֶת…?（可以试穿……吗？）。",
          "listenQuestion": "诺娅想要晚上穿的外套，她试穿了薄款还是厚款？多少钱？",
          "activeVocab": [
            {
              "hebrew": "חַם",
              "unpointed": "חם",
              "transliteration": "Cham",
              "meaningZh": "热",
              "wordId": "cham"
            },
            {
              "hebrew": "קַר",
              "unpointed": "קר",
              "transliteration": "Kar",
              "meaningZh": "冷",
              "wordId": "kar"
            },
            {
              "hebrew": "מְעִיל",
              "unpointed": "מעיל",
              "transliteration": "Meil",
              "meaningZh": "外套",
              "wordId": "meil"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "גֶּשֶׁם",
              "unpointed": "גשם",
              "transliteration": "Geshem",
              "meaningZh": "雨",
              "wordId": "geshem"
            },
            {
              "hebrew": "סְוֶדֶר",
              "unpointed": "סוודר",
              "transliteration": "Sveder",
              "meaningZh": "毛衣",
              "wordId": "sveder"
            }
          ],
          "dialogue": [
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "אַתְּ מְחַפֶּשֶׂת מְעִיל?",
              "unpointed": "את מחפשת מעיל?",
              "meaningZh": "你在找外套吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כֵּן, לָעֶרֶב. קַר בַּחוּץ.",
              "unpointed": "כן, לערב. קר בחוץ.",
              "meaningZh": "是的，晚上穿。外面冷。",
              "hint": "כֵּן, לָעֶרֶב.…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "יֵשׁ מְעִיל דַּק וְיֵשׁ מְעִיל עָבֶה.",
              "unpointed": "יש מעיל דק ויש מעיל עבה.",
              "meaningZh": "有薄外套，也有厚外套。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אֶפְשָׁר לִמְדֹּד אֶת הַמְּעִיל הֶעָבֶה?",
              "unpointed": "אפשר למדוד את המעיל העבה?",
              "meaningZh": "能试穿这件厚外套吗？",
              "hint": "אֶפְשָׁר לִמְדֹּד…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "בֶּטַח, בְּבַקָּשָׁה.",
              "unpointed": "בטח, בבקשה.",
              "meaningZh": "当然，请试。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "הוּא נוֹחַ וְחַם. כַּמָּה הוּא עוֹלֶה?",
              "unpointed": "הוא נוח וחם. כמה הוא עולה?",
              "meaningZh": "试穿挺合身，也暖和。这件多少钱？",
              "hint": "הוּא נוֹחַ…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "מֵאָה שְׁקָלִים.",
              "unpointed": "מאה שקלים.",
              "meaningZh": "一百谢克尔。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֶפְשָׁר לִמְדֹּד אֶת הַמְּעִיל הַזֶּה?",
              "unpointed": "אפשר למדוד את המעיל הזה?",
              "meaningZh": "可以试穿这件外套吗？",
              "hint": "אֶפְשָׁר לִמְדֹּד…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "אֶת הַדַּק?",
              "unpointed": "את הדק?",
              "meaningZh": "薄的这件吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לֹא, אֶת הֶעָבֶה. קַר בָּעֶרֶב.",
              "unpointed": "לא, את העבה. קר בערב.",
              "meaningZh": "不，厚的这件。晚上冷。",
              "hint": "לֹא, אֶת…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "בְּבַקָּשָׁה.",
              "unpointed": "בבקשה.",
              "meaningZh": "请试。"
            }
          ],
          "grammarNote": "说天气热用 חַם הַיּוֹם（今天很热）；说衣服保暖用 הַמְּעִיל חַם（这件外套暖和）。",
          "challengePrompt": "轮到你回应「是的，晚上穿。外面冷。」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "כֵּן, לָעֶרֶב. קַר בַּחוּץ.",
              "meaningZh": "是的，晚上穿。外面冷。",
              "isCorrect": true
            },
            {
              "hebrew": "אַתָּה אוֹהֵב כַּדּוּרֶגֶל?",
              "meaningZh": "你喜欢足球吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כֵּן. לִסְגֹּר גַּם אֶת הַדֶּלֶת?",
              "meaningZh": "可以。门也要关吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "心里选定白天穿还是夜里穿，向店员说明需求并挑对厚薄。",
          "transferTask": "从「暖和的午后」和「起风的夜晚」里选一个场景，向店员指明要试 דק 还是 עבה，并用上「אפשר למדוד…?」。",
          "transferReference": "参考换角表达：林：「אֶפְשָׁר לִמְדֹּד אֶת הַמְּעִיל הַזֶּה?」（可以试穿这件外套吗？） → 店员：「אֶת הַדַּק?」（薄的这件吗？）"
        },
        {
          "id": "a1-33",
          "number": 33,
          "title": "把穿衣提醒发给朋友",
          "tag": "日常应用",
          "scenario": "约好明早去海边散步，林刚看了天气预报，发消息提醒还没看天气的诺娅多带件衣服。",
          "speakingFocus": "יֵשׁ רוּחַ 是「有风」，לְיַד הַיָּם 是「海边」。提醒女伴带东西说 תָּבִיאִי…，提醒男伴说 תָּבִיא…。",
          "listenQuestion": "明天海边天气怎么样？林提醒诺娅出门带上什么？",
          "activeVocab": [
            {
              "hebrew": "חַם",
              "unpointed": "חם",
              "transliteration": "Cham",
              "meaningZh": "热",
              "wordId": "cham"
            },
            {
              "hebrew": "קַר",
              "unpointed": "קר",
              "transliteration": "Kar",
              "meaningZh": "冷",
              "wordId": "kar"
            },
            {
              "hebrew": "גֶּשֶׁם",
              "unpointed": "גשם",
              "transliteration": "Geshem",
              "meaningZh": "雨",
              "wordId": "geshem"
            },
            {
              "hebrew": "מְעִיל",
              "unpointed": "מעיל",
              "transliteration": "Meil",
              "meaningZh": "外套",
              "wordId": "meil"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "סְוֶדֶר",
              "unpointed": "סוודר",
              "transliteration": "Sveder",
              "meaningZh": "毛衣",
              "wordId": "sveder"
            },
            {
              "hebrew": "מִטְרִיָּה",
              "unpointed": "מטרייה",
              "transliteration": "Mitriyah",
              "meaningZh": "雨伞",
              "wordId": "mitriyah"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "מָחָר בַּבֹּקֶר נֵלֵךְ לַיָּם?",
              "unpointed": "מחר בבוקר נלך לים?",
              "meaningZh": "明早去海边吗？",
              "hint": "מָחָר בַּבֹּקֶר…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כֵּן. מָה מֶזֶג הָאֲוִיר מָחָר?",
              "unpointed": "כן. מה מזג האוויר מחר?",
              "meaningZh": "好。明天天气怎么样？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כָּתוּב שֶׁיֵּשׁ רוּחַ וְקַר לְיַד הַיָּם.",
              "unpointed": "כתוב שיש רוח וקר ליד הים.",
              "meaningZh": "预报说海边有风，还挺冷。",
              "hint": "כָּתוּב שֶׁיֵּשׁ…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אָז לָקַחַת מְעִיל?",
              "unpointed": "אז לקחת מעיל?",
              "meaningZh": "那要带外套吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, תָּבִיאִי מְעִיל.",
              "unpointed": "כן, תביאי מעיל.",
              "meaningZh": "对，你带件外套吧。",
              "hint": "כֵּן, תָּבִיאִי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בְּסֵדֶר, הַמְּעִיל כְּבָר בַּתִּיק.",
              "unpointed": "בסדר, המעיל כבר בתיק.",
              "meaningZh": "好，外套已经装包里了。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "מָחָר יִהְיֶה חַם?",
              "unpointed": "מחר יהיה חם?",
              "meaningZh": "明天会热吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בַּבֹּקֶר כֵּן, אֲבָל בָּעֶרֶב יֵשׁ גֶּשֶׁם וְרוּחַ.",
              "unpointed": "בבוקר כן, אבל בערב יש גשם ורוח.",
              "meaningZh": "早上会热，不过晚上有风有雨。",
              "hint": "בַּבֹּקֶר כֵּן,…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "אָז לָקַחַת מְעִיל?",
              "unpointed": "אז לקחת מעיל?",
              "meaningZh": "那要带外套吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, וְגַם מִטְרִיָּה.",
              "unpointed": "כן, וגם מטרייה.",
              "meaningZh": "对，再带把伞。",
              "hint": "כֵּן, וְגַם…"
            }
          ],
          "grammarNote": "说天气热用 חַם הַיּוֹם（今天很热）；说衣服保暖用 הַמְּעִיל חַם（这件外套暖和）。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「对，你带件外套吧。」？",
          "challengeOptions": [
            {
              "hebrew": "כֵּן, תָּבִיאִי מְעִיל.",
              "meaningZh": "对，你带件外套吧。",
              "isCorrect": true
            },
            {
              "hebrew": "אֵיפֹה סִפְרֵי הַיְּלָדִים?",
              "meaningZh": "儿童书在哪儿？",
              "isCorrect": false
            },
            {
              "hebrew": "אֶפְשָׁר לָשֶׁבֶת רֶגַע?",
              "meaningZh": "可以坐一会儿吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "换一种天气情况发消息提醒朋友，看对方往包里装的东西合不合适。",
          "transferTask": "看到预报「בערב גשם ורוח」，从太阳镜、雨伞和外套里挑出该带的物品，给同行朋友写一条简短提醒。",
          "transferReference": "参考换角表达：鲁特：「מָחָר יִהְיֶה חַם?」（明天会热吗？） → 林：「בַּבֹּקֶר כֵּן, אֲבָל בָּעֶרֶב יֵשׁ גֶּשֶׁם וְרוּחַ.」（早上会热，不过晚上有风有雨。）"
        }
      ]
    },
    {
      "id": "a1-u09",
      "number": 9,
      "title": "说说我的爱好",
      "summary": "同样说喜欢足球，有人爱看球赛，有人爱下场踢球。问清朋友平时喜欢做什么，再约一件两个人都想参加的事。",
      "coreWords": [
        {
          "hebrew": "אוֹהֵב / אוֹהֶבֶת",
          "unpointed": "אוהב / אוהבת",
          "transliteration": "Ohev / Ohevet",
          "meaningZh": "喜欢",
          "wordId": "ohev"
        },
        {
          "hebrew": "לִקְרוֹא",
          "unpointed": "לקרוא",
          "transliteration": "Likro",
          "meaningZh": "读",
          "wordId": "likro"
        },
        {
          "hebrew": "לִשְׁמֹעַ",
          "unpointed": "לשמוע",
          "transliteration": "Lishmoa",
          "meaningZh": "听",
          "wordId": "lishmoa"
        },
        {
          "hebrew": "לְשַׂחֵק",
          "unpointed": "לשחק",
          "transliteration": "Lesachek",
          "meaningZh": "玩、打球",
          "wordId": "lesachek"
        },
        {
          "hebrew": "הוֹפָעָה",
          "unpointed": "הופעה",
          "transliteration": "Hofaah",
          "meaningZh": "演出"
        },
        {
          "hebrew": "מוּזִיקָה",
          "unpointed": "מוזיקה",
          "transliteration": "Muzikah",
          "meaningZh": "音乐",
          "wordId": "muzikah"
        }
      ],
      "keyExpressions": [
        "男声说 אֲנִי אוֹהֵב לִקְרוֹא，女声说 אֲנִי אוֹהֶבֶת לִקְרוֹא。「喜欢」随说话人变化，后面的不定式 לִקְרוֹא 不变。"
      ],
      "unitTask": "问出一项共同兴趣，再敲定一个活动。",
      "literacyTip": "有点熟词过渡到无点短句：把 חַם、סֵפֶר、מִיץ、יוֹם、שׁוּק 先带点读熟，再看着无元音点词卡直接读出来。读 אני רוצה מים 时用角色判断 רוצה 的读音。熟悉的词直接放进短信，新词可暂看单元词卡。",
      "lessons": [
        {
          "id": "a1-34",
          "number": 34,
          "title": "读书还是听音乐",
          "tag": "综合交流",
          "scenario": "课间闲聊想找个共同话题。留意 אוהב / אוהבת 后面直接跟动词原形（不定式）。",
          "speakingFocus": "说完自己的爱好，顺口加一句 וְאַתְּ? / וְאַתָּה? 反问对方；听到相同的爱好就用 גַּם אֲנִי!（我也是！）接话。",
          "listenQuestion": "林和诺娅都喜欢听什么？诺娅偏爱哪一种音乐？",
          "activeVocab": [
            {
              "hebrew": "אוֹהֵב / אוֹהֶבֶת",
              "unpointed": "אוהב / אוהבת",
              "transliteration": "Ohev / Ohevet",
              "meaningZh": "喜欢",
              "wordId": "ohev"
            },
            {
              "hebrew": "לִקְרוֹא",
              "unpointed": "לקרוא",
              "transliteration": "Likro",
              "meaningZh": "读",
              "wordId": "likro"
            },
            {
              "hebrew": "לִשְׁמֹעַ",
              "unpointed": "לשמוע",
              "transliteration": "Lishmoa",
              "meaningZh": "听",
              "wordId": "lishmoa"
            },
            {
              "hebrew": "מוּזִיקָה",
              "unpointed": "מוזיקה",
              "transliteration": "Muzikah",
              "meaningZh": "音乐",
              "wordId": "muzikah"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "לְשַׂחֵק",
              "unpointed": "לשחק",
              "transliteration": "Lesachek",
              "meaningZh": "玩、打球",
              "wordId": "lesachek"
            },
            {
              "hebrew": "הוֹפָעָה",
              "unpointed": "הופעה",
              "transliteration": "Hofaah",
              "meaningZh": "演出"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "מָה אַתָּה אוֹהֵב לַעֲשׂוֹת בָּעֶרֶב?",
              "unpointed": "מה אתה אוהב לעשות בערב?",
              "meaningZh": "晚上你喜欢做什么？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֲנִי אוֹהֵב לִקְרוֹא. וְאַתְּ?",
              "unpointed": "אני אוהב לקרוא. ואת?",
              "meaningZh": "我喜欢看书。你呢？",
              "hint": "אֲנִי אוֹהֵב…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אֲנִי אוֹהֶבֶת לִשְׁמֹעַ מוּזִיקָה.",
              "unpointed": "אני אוהבת לשמוע מוזיקה.",
              "meaningZh": "我喜欢听音乐。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "גַּם אֲנִי! אֵיזוֹ מוּזִיקָה אַתְּ אוֹהֶבֶת?",
              "unpointed": "גם אני! איזו מוזיקה את אוהבת?",
              "meaningZh": "我也是！你喜欢什么音乐？",
              "hint": "גַּם אֲנִי!…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אֲנִי אוֹהֶבֶת גַ׳אז. גַּם אַתָּה?",
              "unpointed": "אני אוהבת ג׳אז. גם אתה?",
              "meaningZh": "我喜欢爵士乐。你也喜欢吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, בִּמְיֻחָד בָּעֶרֶב.",
              "unpointed": "כן, במיוחד בערב.",
              "meaningZh": "喜欢，尤其是晚上听。",
              "hint": "כֵּן, בִּמְיֻחָד…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אַתְּ אוֹהֶבֶת לִקְרוֹא?",
              "unpointed": "את אוהבת לקרוא?",
              "meaningZh": "你喜欢看书吗？",
              "hint": "אַתְּ אוֹהֶבֶת…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כֵּן, וְגַם מוּזִיקָה.",
              "unpointed": "כן, וגם מוזיקה.",
              "meaningZh": "喜欢，也喜欢音乐。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֵיזוֹ מוּזִיקָה?",
              "unpointed": "איזו מוזיקה?",
              "meaningZh": "哪种音乐？",
              "hint": "אֵיזוֹ…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אֲנִי אוֹהֶבֶת מוּזִיקָה שְׁקֵטָה.",
              "unpointed": "אני אוהבת מוזיקה שקטה.",
              "meaningZh": "我喜欢安静的音乐。"
            }
          ],
          "grammarNote": "男声说 אֲנִי אוֹהֵב לִקְרוֹא，女声说 אֲנִי אוֹהֶבֶת לִקְרוֹא。「喜欢」随说话人变化，后面的不定式 לִקְרוֹא 不变。",
          "challengePrompt": "想用希伯来语说出「喜欢，尤其是晚上听。」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "כֵּן, בִּמְיֻחָד בָּעֶרֶב.",
              "meaningZh": "喜欢，尤其是晚上听。",
              "isCorrect": true
            },
            {
              "hebrew": "אָז נִפָּגֵשׁ בַּכְּנִיסָה בְּרֶבַע לְשֶׁבַע?",
              "meaningZh": "那我们六点四十五在入口见好吗？",
              "isCorrect": false
            },
            {
              "hebrew": "אֲנִי עֲיֵפָה. זֶה רָחוֹק?",
              "meaningZh": "我累了。那儿远吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "一人先说一项爱好，另一人顺着往下追问一个具体偏好（比如哪种音乐、哪类书）。",
          "transferTask": "各自从「看书、听音乐、两样都喜欢」里选定情况，互相聊一聊并追问一个细节，记下两人的共同点。",
          "transferReference": "参考换角表达：林：「אַתְּ אוֹהֶבֶת לִקְרוֹא?」（你喜欢看书吗？） → 诺娅：「כֵּן, וְגַם מוּזִיקָה.」（喜欢，也喜欢音乐。）"
        },
        {
          "id": "a1-35",
          "number": 35,
          "title": "看球和踢球",
          "tag": "综合交流",
          "scenario": "达尼穿着球衣来上课。林想约球，得先问清楚达尼喜欢下场踢，还是只爱看比赛。",
          "speakingFocus": "לִרְאוֹת מִשְׂחָקִים 是「看比赛」，לְשַׂחֵק כַּדּוּרֶגֶל 是「踢足球」；想委婉表达更偏向哪一种，用 אֲנִי מַעֲדִיף / מַעֲדִיפָה…（我更喜欢……）。",
          "listenQuestion": "达尼喜欢看球赛还是亲自下场踢球？两人周五约了做什么？",
          "activeVocab": [
            {
              "hebrew": "אוֹהֵב / אוֹהֶבֶת",
              "unpointed": "אוהב / אוהבת",
              "transliteration": "Ohev / Ohevet",
              "meaningZh": "喜欢",
              "wordId": "ohev"
            },
            {
              "hebrew": "לְשַׂחֵק",
              "unpointed": "לשחק",
              "transliteration": "Lesachek",
              "meaningZh": "玩、打球",
              "wordId": "lesachek"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "לִקְרוֹא",
              "unpointed": "לקרוא",
              "transliteration": "Likro",
              "meaningZh": "读",
              "wordId": "likro"
            },
            {
              "hebrew": "לִשְׁמֹעַ",
              "unpointed": "לשמוע",
              "transliteration": "Lishmoa",
              "meaningZh": "听",
              "wordId": "lishmoa"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אַתָּה אוֹהֵב כַּדּוּרֶגֶל?",
              "unpointed": "אתה אוהב כדורגל?",
              "meaningZh": "你喜欢足球吗？",
              "hint": "אַתָּה אוֹהֵב…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "כֵּן, אֲנִי אוֹהֵב לִרְאוֹת מִשְׂחָקִים.",
              "unpointed": "כן, אני אוהב לראות משחקים.",
              "meaningZh": "喜欢，我爱看比赛。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "וְאַתָּה גַּם אוֹהֵב לְשַׂחֵק?",
              "unpointed": "ואתה גם אוהב לשחק?",
              "meaningZh": "那你也喜欢踢球吗？",
              "hint": "וְאַתָּה גַּם…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "לֹא כָּל כָּךְ. אֲנִי מַעֲדִיף לִרְאוֹת.",
              "unpointed": "לא כל כך. אני מעדיף לראות.",
              "meaningZh": "不太踢，我更爱看球。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אָז נִרְאֶה מִשְׂחָק בְּיַחַד בְּשִׁשִּׁי?",
              "unpointed": "אז נראה משחק ביחד בשישי?",
              "meaningZh": "那我们星期五一起看场比赛吗？",
              "hint": "אָז נִרְאֶה…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "בְּשִׂמְחָה. אֶצְלְךָ אוֹ אֶצְלִי?",
              "unpointed": "בשמחה. אצלך או אצלי?",
              "meaningZh": "好啊。去你那儿还是来我家？"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "נְשַׂחֵק כַּדּוּרֶגֶל?",
              "unpointed": "נשחק כדורגל?",
              "meaningZh": "去踢足球吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֲנִי מַעֲדִיף לִרְאוֹת כַּדּוּרֶגֶל.",
              "unpointed": "אני מעדיף לראות כדורגל.",
              "meaningZh": "我更喜欢看足球。",
              "hint": "אֲנִי מַעֲדִיף…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לִרְאוֹת יַחַד?",
              "unpointed": "לראות יחד?",
              "meaningZh": "一起看吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, בְּשִׂמְחָה.",
              "unpointed": "כן, בשמחה.",
              "meaningZh": "好啊，没问题。",
              "hint": "כֵּן,…"
            }
          ],
          "grammarNote": "男声说 אֲנִי אוֹהֵב לִקְרוֹא，女声说 אֲנִי אוֹהֶבֶת לִקְרוֹא。「喜欢」随说话人变化，后面的不定式 לִקְרוֹא 不变。",
          "challengePrompt": "轮到你回应「你喜欢足球吗？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "אַתָּה אוֹהֵב כַּדּוּרֶגֶל?",
              "meaningZh": "你喜欢足球吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כֵּן. לִסְגֹּר גַּם אֶת הַדֶּלֶת?",
              "meaningZh": "可以。门也要关吗？",
              "isCorrect": false
            },
            {
              "hebrew": "אֲנִי קְצָת עָיֵף. אֲנִי רוֹצֶה לָנוּחַ.",
              "meaningZh": "我有点累，想歇一会儿。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "问清对方喜欢「看」还是「踢」，约成一件两个人都乐意参加的事。",
          "transferTask": "一人只爱看球，另一人看球踢球都喜欢。通过问答分清 לראות 和 לשחק，敲定周五一起做什么、去谁家。",
          "transferReference": "参考换角表达：诺娅：「נְשַׂחֵק כַּדּוּרֶגֶל?」（去踢足球吗？） → 林：「אֲנִי מַעֲדִיף לִרְאוֹת כַּדּוּרֶגֶל.」（我更喜欢看足球。）"
        },
        {
          "id": "a1-36",
          "number": 36,
          "title": "要找哪一类书",
          "tag": "综合交流",
          "scenario": "图书馆童书架按主题和语种摆放。诺娅想给妹妹挑一本薄一点的动物故事书。",
          "speakingFocus": "סֵפֶר עַל… 表示「讲……的书」，בְּעִבְרִית / בְּאַנְגְּלִית 表示「用哪种语言写的」。挑书时把主题和语言都说清楚。",
          "listenQuestion": "诺娅给妹妹找什么语种的书？管理员推荐的那本讲什么动物？",
          "activeVocab": [
            {
              "hebrew": "אוֹהֵב / אוֹהֶבֶת",
              "unpointed": "אוהב / אוהבת",
              "transliteration": "Ohev / Ohevet",
              "meaningZh": "喜欢",
              "wordId": "ohev"
            },
            {
              "hebrew": "לִקְרוֹא",
              "unpointed": "לקרוא",
              "transliteration": "Likro",
              "meaningZh": "读",
              "wordId": "likro"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "לִשְׁמֹעַ",
              "unpointed": "לשמוע",
              "transliteration": "Lishmoa",
              "meaningZh": "听",
              "wordId": "lishmoa"
            },
            {
              "hebrew": "לְשַׂחֵק",
              "unpointed": "לשחק",
              "transliteration": "Lesachek",
              "meaningZh": "玩、打球",
              "wordId": "lesachek"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אֵיפֹה סִפְרֵי הַיְּלָדִים?",
              "unpointed": "איפה ספרי הילדים?",
              "meaningZh": "儿童书在哪儿？",
              "hint": "אֵיפֹה סִפְרֵי…"
            },
            {
              "speaker": "图书管理员",
              "isLearner": false,
              "hebrew": "כָּאן. אַתְּ מְחַפֶּשֶׂת סֵפֶר בְּעִבְרִית?",
              "unpointed": "כאן. את מחפשת ספר בעברית?",
              "meaningZh": "在这儿。你想找希伯来语的书吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כֵּן, לַאֲחוֹתִי. הִיא אוֹהֶבֶת חַיּוֹת.",
              "unpointed": "כן, לאחותי. היא אוהבת חיות.",
              "meaningZh": "是的，给我妹妹看。她喜欢动物。",
              "hint": "כֵּן, לַאֲחוֹתִי.…"
            },
            {
              "speaker": "图书管理员",
              "isLearner": false,
              "hebrew": "הִנֵּה סֵפֶר עַל חָתוּל. הוּא קָצָר.",
              "unpointed": "הנה ספר על חתול. הוא קצר.",
              "meaningZh": "这儿有一本讲猫的书，篇幅不长。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "יֹפִי. אֶפְשָׁר לִקְרוֹא אוֹתוֹ כָּאן?",
              "unpointed": "יופי. אפשר לקרוא אותו כאן?",
              "meaningZh": "太好了。可以在这儿读吗？",
              "hint": "יֹפִי. אֶפְשָׁר…"
            },
            {
              "speaker": "图书管理员",
              "isLearner": false,
              "hebrew": "כֵּן, יֵשׁ כִּסֵּא לְיַד הַחַלּוֹן.",
              "unpointed": "כן, יש כיסא ליד החלון.",
              "meaningZh": "可以，窗边有椅子。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "סֵפֶר עַל כַּדּוּרֶגֶל?",
              "unpointed": "ספר על כדורגל?",
              "meaningZh": "那本讲足球的书怎么样？",
              "hint": "סֵפֶר עַל…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "הִיא אוֹהֶבֶת חֲתוּלִים.",
              "unpointed": "היא אוהבת חתולים.",
              "meaningZh": "她喜欢猫。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אָז הַסֵּפֶר עַל הַחָתוּל?",
              "unpointed": "אז הספר על החתול?",
              "meaningZh": "那就选这本讲猫的？",
              "hint": "אָז הַסֵּפֶר…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "כֵּן, בְּעִבְרִית.",
              "unpointed": "כן, בעברית.",
              "meaningZh": "对，要希伯来语版的。"
            }
          ],
          "grammarNote": "男声说 אֲנִי אוֹהֵב לִקְרוֹא，女声说 אֲנִי אוֹהֶבֶת לִקְרוֹא。「喜欢」随说话人变化，后面的不定式 לִקְרוֹא 不变。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「儿童书在哪儿？」？",
          "challengeOptions": [
            {
              "hebrew": "אֵיפֹה סִפְרֵי הַיְּלָדִים?",
              "meaningZh": "儿童书在哪儿？",
              "isCorrect": true
            },
            {
              "hebrew": "אֶפְשָׁר לָשֶׁבֶת רֶגַע?",
              "meaningZh": "可以坐一会儿吗？",
              "isCorrect": false
            },
            {
              "hebrew": "לִקְרוֹא אֶת הַשְּׁאֵלָה?",
              "meaningZh": "要读题目吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "书架上有两本讲猫的书，再追问一句语种，挑出对的那一本。",
          "transferTask": "从「ספר על חתול בעברית」「ספר על חתול באנגלית」「ספר על כדורגל בעברית」「ספר על כדורגל באנגלית」四本书里选定一本。先说收书人的喜好，等对方问清语种后挑出正确的书。",
          "transferReference": "参考换角表达：林：「סֵפֶר עַל כַּדּוּרֶגֶל?」（那本讲足球的书怎么样？） → 鲁特：「הִיא אוֹהֶבֶת חֲתוּלִים.」（她喜欢猫。）"
        },
        {
          "id": "a1-37",
          "number": 37,
          "title": "一起做件都喜欢的事",
          "tag": "综合交流",
          "scenario": "周六晚上既有球赛又有露天演出。两人先聊聊更想去哪一场，定下来再约几点在哪儿碰头。",
          "speakingFocus": "מָה אַתְּ מַעֲדִיפָה? 用来问女伴「你更想去哪一个？」。选定活动后，用 רֶבַע לְשֶׁבַע（差一刻七点，即六点四十五）约好提前碰面。",
          "listenQuestion": "球赛和露天演出之间诺娅选了哪个？两人约在几点碰头？",
          "activeVocab": [
            {
              "hebrew": "אוֹהֵב / אוֹהֶבֶת",
              "unpointed": "אוהב / אוהבת",
              "transliteration": "Ohev / Ohevet",
              "meaningZh": "喜欢",
              "wordId": "ohev"
            },
            {
              "hebrew": "הוֹפָעָה",
              "unpointed": "הופעה",
              "transliteration": "Hofaah",
              "meaningZh": "演出"
            },
            {
              "hebrew": "מוּזִיקָה",
              "unpointed": "מוזיקה",
              "transliteration": "Muzikah",
              "meaningZh": "音乐",
              "wordId": "muzikah"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "לִקְרוֹא",
              "unpointed": "לקרוא",
              "transliteration": "Likro",
              "meaningZh": "读",
              "wordId": "likro"
            },
            {
              "hebrew": "לִשְׁמֹעַ",
              "unpointed": "לשמוע",
              "transliteration": "Lishmoa",
              "meaningZh": "听",
              "wordId": "lishmoa"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בְּשַׁבָּת יֵשׁ מִשְׂחָק וְיֵשׁ הוֹפָעָה. מָה אַתְּ מַעֲדִיפָה?",
              "unpointed": "בשבת יש משחק ויש הופעה. מה את מעדיפה?",
              "meaningZh": "星期六有球赛，也有演出。你更想去哪一个？",
              "hint": "בְּשַׁבָּת יֵשׁ…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "הוֹפָעָה. אֲנִי לֹא כָּל כָּךְ אוֹהֶבֶת כַּדּוּרֶגֶל.",
              "unpointed": "הופעה. אני לא כל כך אוהבת כדורגל.",
              "meaningZh": "看演出吧。我不太喜欢足球。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "גַּם אֲנִי אוֹהֵב מוּזִיקָה. בְּאֵיזוֹ שָׁעָה הַהוֹפָעָה?",
              "unpointed": "גם אני אוהב מוזיקה. באיזו שעה ההופעה?",
              "meaningZh": "我也喜欢音乐。演出几点开始？",
              "hint": "גַּם אֲנִי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בְּשֶׁבַע בָּעֶרֶב, בַּפַּארְק.",
              "unpointed": "בשבע בערב, בפארק.",
              "meaningZh": "晚上七点，在公园。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אָז נִפָּגֵשׁ בַּכְּנִיסָה בְּרֶבַע לְשֶׁבַע?",
              "unpointed": "אז ניפגש בכניסה ברבע לשבע?",
              "meaningZh": "那我们六点四十五在入口见好吗？",
              "hint": "אָז נִפָּגֵשׁ…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כֵּן, נִתְרָאֶה שָׁם!",
              "unpointed": "כן, נתראה שם!",
              "meaningZh": "好，到时见！"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "נֵלֵךְ לִרְאוֹת כַּדּוּרֶגֶל?",
              "unpointed": "נלך לראות כדורגל?",
              "meaningZh": "去看足球吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אֲנִי מַעֲדִיפָה מוּזִיקָה.",
              "unpointed": "אני מעדיפה מוזיקה.",
              "meaningZh": "我更喜欢听音乐。",
              "hint": "אֲנִי מַעֲדִיפָה…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "נִשְׁמַע מוּזִיקָה בָּעֶרֶב?",
              "unpointed": "נשמע מוזיקה בערב?",
              "meaningZh": "那晚上一起听音乐吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כֵּן, בְּשֶׁבַע.",
              "unpointed": "כן, בשבע.",
              "meaningZh": "好，七点。",
              "hint": "כֵּן,…"
            }
          ],
          "grammarNote": "男声说 אֲנִי אוֹהֵב לִקְרוֹא，女声说 אֲנִי אוֹהֶבֶת לִקְרוֹא。「喜欢」随说话人变化，后面的不定式 לִקְרוֹא 不变。",
          "challengePrompt": "想用希伯来语说出「那我们六点四十五在入口见好吗？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "אָז נִפָּגֵשׁ בַּכְּנִיסָה בְּרֶבַע לְשֶׁבַע?",
              "meaningZh": "那我们六点四十五在入口见好吗？",
              "isCorrect": true
            },
            {
              "hebrew": "אֲנִי עֲיֵפָה. זֶה רָחוֹק?",
              "meaningZh": "我累了。那儿远吗？",
              "isCorrect": false
            },
            {
              "hebrew": "לִכְתֹּב אוֹתוֹ עַכְשָׁו?",
              "meaningZh": "现在就写下来吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "各自说出更想去的活动，定下共同安排和碰面钟点。",
          "transferTask": "各自列出两件周末想做的事，互问偏好；找到两人都想去的一项后，约好几点在哪儿见。",
          "transferReference": "参考换角表达：达尼：「נֵלֵךְ לִרְאוֹת כַּדּוּרֶגֶל?」（去看足球吗？） → 诺娅：「אֲנִי מַעֲדִיפָה מוּזִיקָה.」（我更喜欢听音乐。）"
        }
      ]
    },
    {
      "id": "a1-u10",
      "number": 10,
      "title": "身体和感受",
      "summary": "遇到冷热、疲惫或不舒服时，向身边的人说清感受，并请对方帮个具体的忙。把描述天气的 קַר 变成说自己感受的 קַר לִי（我觉得冷）。",
      "coreWords": [
        {
          "hebrew": "רֹאשׁ",
          "unpointed": "ראש",
          "transliteration": "Rosh",
          "meaningZh": "头",
          "wordId": "rosh"
        },
        {
          "hebrew": "בֶּטֶן",
          "unpointed": "בטן",
          "transliteration": "Beten",
          "meaningZh": "肚子",
          "wordId": "beten"
        },
        {
          "hebrew": "רֶגֶל",
          "unpointed": "רגל",
          "transliteration": "Regel",
          "meaningZh": "腿／脚",
          "wordId": "regel"
        },
        {
          "hebrew": "מַיִם",
          "unpointed": "מים",
          "transliteration": "Mayim",
          "meaningZh": "水",
          "wordId": "mayim"
        },
        {
          "hebrew": "עָיֵף / עֲיֵפָה",
          "unpointed": "עייף / עייפה",
          "transliteration": "Ayef / Ayefah",
          "meaningZh": "累",
          "wordId": "ayef"
        },
        {
          "hebrew": "לָנוּחַ",
          "unpointed": "לנוח",
          "transliteration": "Lanuach",
          "meaningZh": "休息"
        }
      ],
      "keyExpressions": [
        "כּוֹאֵב לִי הָרֹאשׁ（我头疼），כּוֹאֶבֶת לִי הַבֶּטֶן（我肚子疼）。כּוֹאֵב / כּוֹאֶבֶת 跟身体部位的阴阳性走，跟说话人男女无关。"
      ],
      "unitTask": "说出感受、部位和需要的具体帮助。",
      "literacyTip": "有点熟词过渡到无点短句：把 חַם、סֵפֶר、מִיץ、יוֹם、שׁוּק 先带点读熟，再看着无元音点词卡直接读出来。读 אני רוצה מים 时用角色判断 רוצה 的读音。熟悉的词直接放进短信，新词可暂看单元词卡。",
      "lessons": [
        {
          "id": "a1-38",
          "number": 38,
          "title": "外面暖，我却觉得冷",
          "tag": "综合交流",
          "scenario": "两人坐在教室窗边，风吹进来有点凉。林问诺娅是想换到门边坐，还是把窗户关上。",
          "speakingFocus": "קַר בַּחוּץ 是「外面冷」，קַר לִי 是「我觉得冷」；טוֹב לִי כָּאן 表示「我坐这儿挺好，不用换位子」。",
          "listenQuestion": "诺娅坐窗边觉得冷，她是想换座位，还是请林关窗？",
          "activeVocab": [
            {
              "hebrew": "רֹאשׁ",
              "unpointed": "ראש",
              "transliteration": "Rosh",
              "meaningZh": "头",
              "wordId": "rosh"
            },
            {
              "hebrew": "בֶּטֶן",
              "unpointed": "בטן",
              "transliteration": "Beten",
              "meaningZh": "肚子",
              "wordId": "beten"
            },
            {
              "hebrew": "רֶגֶל",
              "unpointed": "רגל",
              "transliteration": "Regel",
              "meaningZh": "腿／脚",
              "wordId": "regel"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "מַיִם",
              "unpointed": "מים",
              "transliteration": "Mayim",
              "meaningZh": "水",
              "wordId": "mayim"
            },
            {
              "hebrew": "עָיֵף / עֲיֵפָה",
              "unpointed": "עייף / עייפה",
              "transliteration": "Ayef / Ayefah",
              "meaningZh": "累",
              "wordId": "ayef"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "קַר לִי לְיַד הַחַלּוֹן.",
              "unpointed": "קר לי ליד החלון.",
              "meaningZh": "我坐窗边觉得冷。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אַתְּ רוֹצָה לָשֶׁבֶת לְיַד הַדֶּלֶת?",
              "unpointed": "את רוצה לשבת ליד הדלת?",
              "meaningZh": "你想换到门边坐吗？",
              "hint": "אַתְּ רוֹצָה…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לֹא, טוֹב לִי כָּאן. אֶפְשָׁר לִסְגֹּר אֶת הַחַלּוֹן?",
              "unpointed": "לא, טוב לי כאן. אפשר לסגור את החלון?",
              "meaningZh": "不用，坐这儿挺好。能把窗户关上吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן. לִסְגֹּר גַּם אֶת הַדֶּלֶת?",
              "unpointed": "כן. לסגור גם את הדלת?",
              "meaningZh": "可以。门也要关吗？",
              "hint": "כֵּן. לִסְגֹּר…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לֹא, רַק אֶת הַחַלּוֹן, תּוֹדָה.",
              "unpointed": "לא, רק את החלון, תודה.",
              "meaningZh": "不用，只关窗就行，谢谢。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "נָעִים לְךָ פֹּה?",
              "unpointed": "נעים לך פה?",
              "meaningZh": "你坐这儿舒服吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "קְצָת קַר לִי.",
              "unpointed": "קצת קר לי.",
              "meaningZh": "我有点冷。",
              "hint": "קְצָת קַר…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "לִסְגֹּר אֶת הַחַלּוֹן?",
              "unpointed": "לסגור את החלון?",
              "meaningZh": "要关窗吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, בְּבַקָּשָׁה.",
              "unpointed": "כן, בבקשה.",
              "meaningZh": "好，麻烦你了。",
              "hint": "כֵּן,…"
            }
          ],
          "grammarNote": "כּוֹאֵב לִי הָרֹאשׁ（我头疼），כּוֹאֶבֶת לִי הַבֶּטֶן（我肚子疼）。כּוֹאֵב / כּוֹאֶבֶת 跟身体部位的阴阳性走，跟说话人男女无关。",
          "challengePrompt": "轮到你回应「可以。门也要关吗？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "כֵּן. לִסְגֹּר גַּם אֶת הַדֶּלֶת?",
              "meaningZh": "可以。门也要关吗？",
              "isCorrect": true
            },
            {
              "hebrew": "אֲנִי קְצָת עָיֵף. אֲנִי רוֹצֶה לָנוּחַ.",
              "meaningZh": "我有点累，想歇一会儿。",
              "isCorrect": false
            },
            {
              "hebrew": "אָז בַּסּוֹף יֵשׁ בֵּי״ת?",
              "meaningZh": "所以最后一个字母是 Bet 吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "说出觉得冷或热，请同伴帮忙关窗或开窗，并确认门要不要动。",
          "transferTask": "从「觉得热，想开窗」和「觉得冷，想关窗」里选一种情况告诉同伴，等对方问清后，确认只需开窗或关窗，不用动门。",
          "transferReference": "参考换角表达：鲁特：「נָעִים לְךָ פֹּה?」（你坐这儿舒服吗？） → 林：「קְצָת קַר לִי.」（我有点冷。）"
        },
        {
          "id": "a1-39",
          "number": 39,
          "title": "说清哪里不舒服",
          "tag": "综合交流",
          "scenario": "走到公园门口，林想停下来缓一缓。留意 הָרֹאשׁ（头，阳性）配 כּוֹאֵב，הַבֶּטֶן（肚子，阴性）和 הָרֶגֶל（腿，阴性）配 כּוֹאֶבֶת。",
          "speakingFocus": "看到同伴脸色不对可以问 מָה קָרָה?（怎么了？）；回答时用 כּוֹאֵב לִי… / כּוֹאֶבֶת לִי… 说清不舒服的部位。",
          "listenQuestion": "林哪里不舒服？除了喝水，他还想要什么？",
          "activeVocab": [
            {
              "hebrew": "רֹאשׁ",
              "unpointed": "ראש",
              "transliteration": "Rosh",
              "meaningZh": "头",
              "wordId": "rosh"
            },
            {
              "hebrew": "בֶּטֶן",
              "unpointed": "בטן",
              "transliteration": "Beten",
              "meaningZh": "肚子",
              "wordId": "beten"
            },
            {
              "hebrew": "רֶגֶל",
              "unpointed": "רגל",
              "transliteration": "Regel",
              "meaningZh": "腿／脚",
              "wordId": "regel"
            },
            {
              "hebrew": "מַיִם",
              "unpointed": "מים",
              "transliteration": "Mayim",
              "meaningZh": "水",
              "wordId": "mayim"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "עָיֵף / עֲיֵפָה",
              "unpointed": "עייף / עייפה",
              "transliteration": "Ayef / Ayefah",
              "meaningZh": "累",
              "wordId": "ayef"
            },
            {
              "hebrew": "לָנוּחַ",
              "unpointed": "לנוח",
              "transliteration": "Lanuach",
              "meaningZh": "休息"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֶפְשָׁר לָשֶׁבֶת רֶגַע?",
              "unpointed": "אפשר לשבת רגע?",
              "meaningZh": "可以坐一会儿吗？",
              "hint": "אֶפְשָׁר לָשֶׁבֶת…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בֶּטַח. מָה קָרָה?",
              "unpointed": "בטח. מה קרה?",
              "meaningZh": "当然。怎么了？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כּוֹאֵב לִי הָרֹאשׁ.",
              "unpointed": "כואב לי הראש.",
              "meaningZh": "我头疼。",
              "hint": "כּוֹאֵב לִי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אַתָּה רוֹצֶה מַיִם?",
              "unpointed": "אתה רוצה מים?",
              "meaningZh": "你想喝点水吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, וּקְצָת שֶׁקֶט, בְּבַקָּשָׁה.",
              "unpointed": "כן, וקצת שקט, בבקשה.",
              "meaningZh": "想，也想安静待一会儿。",
              "hint": "כֵּן, וּקְצָת…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בְּסֵדֶר, נֵשֵׁב כָּאן.",
              "unpointed": "בסדר, נשב כאן.",
              "meaningZh": "好，我们就在这儿坐会儿。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "כּוֹאֶבֶת לָךְ הָרֶגֶל?",
              "unpointed": "כואבת לך הרגל?",
              "meaningZh": "你腿疼吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "לֹא, כּוֹאֶבֶת לִי הַבֶּטֶן.",
              "unpointed": "לא, כואבת לי הבטן.",
              "meaningZh": "不是，我肚子疼。",
              "hint": "לֹא, כּוֹאֶבֶת…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "אַתְּ רוֹצָה לָשֶׁבֶת?",
              "unpointed": "את רוצה לשבת?",
              "meaningZh": "想坐下歇会儿吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כֵּן, תּוֹדָה.",
              "unpointed": "כן, תודה.",
              "meaningZh": "想，谢谢。",
              "hint": "כֵּן,…"
            }
          ],
          "grammarNote": "כּוֹאֵב לִי הָרֹאשׁ（我头疼），כּוֹאֶבֶת לִי הַבֶּטֶן（我肚子疼）。כּוֹאֵב / כּוֹאֶבֶת 跟身体部位的阴阳性走，跟说话人男女无关。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「可以坐一会儿吗？」？",
          "challengeOptions": [
            {
              "hebrew": "אֶפְשָׁר לָשֶׁבֶת רֶגַע?",
              "meaningZh": "可以坐一会儿吗？",
              "isCorrect": true
            },
            {
              "hebrew": "לִקְרוֹא אֶת הַשְּׁאֵלָה?",
              "meaningZh": "要读题目吗？",
              "isCorrect": false
            },
            {
              "hebrew": "גַּם תַּרְגִּיל אַרְבַּע?",
              "meaningZh": "第四题也要做吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "换一个身体部位练习：对方猜错时纠正部位，并说出想喝水还是想坐下休息。",
          "transferTask": "选定头、肚子或腿不舒服，在同伴询问时用 כואב לי הראש 或 כואבת לי הבטן / הרגל 回答，再说明需要什么帮助。",
          "transferReference": "参考换角表达：鲁特：「כּוֹאֶבֶת לָךְ הָרֶגֶל?」（你腿疼吗？） → 诺娅：「לֹא, כּוֹאֶבֶת לִי הַבֶּטֶן.」（不是，我肚子疼。）"
        },
        {
          "id": "a1-40",
          "number": 40,
          "title": "走累了，找个地方休息",
          "tag": "综合交流",
          "scenario": "离咖啡馆还有一段路，诺娅走累了，想就近找张长椅歇歇脚。",
          "speakingFocus": "עוֹד עֶשֶׂר דַּקּוֹת בָּרֶגֶל 是「走路还要十分钟」；走不动时问一句 יֵשׁ פֹּה מָקוֹם לָשֶׁבֶת?（这附近有地方坐吗？）。",
          "listenQuestion": "走到咖啡馆还要几分钟？诺娅最后决定去哪里休息？",
          "activeVocab": [
            {
              "hebrew": "רֶגֶל",
              "unpointed": "רגל",
              "transliteration": "Regel",
              "meaningZh": "腿／脚",
              "wordId": "regel"
            },
            {
              "hebrew": "עָיֵף / עֲיֵפָה",
              "unpointed": "עייף / עייפה",
              "transliteration": "Ayef / Ayefah",
              "meaningZh": "累",
              "wordId": "ayef"
            },
            {
              "hebrew": "לָנוּחַ",
              "unpointed": "לנוח",
              "transliteration": "Lanuach",
              "meaningZh": "休息"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "רֹאשׁ",
              "unpointed": "ראש",
              "transliteration": "Rosh",
              "meaningZh": "头",
              "wordId": "rosh"
            },
            {
              "hebrew": "בֶּטֶן",
              "unpointed": "בטן",
              "transliteration": "Beten",
              "meaningZh": "肚子",
              "wordId": "beten"
            }
          ],
          "dialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "נֵלֵךְ עַד בֵּית הַקָּפֶה?",
              "unpointed": "נלך עד בית הקפה?",
              "meaningZh": "我们走到咖啡馆去吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אֲנִי עֲיֵפָה. זֶה רָחוֹק?",
              "unpointed": "אני עייפה. זה רחוק?",
              "meaningZh": "我累了。那儿远吗？",
              "hint": "אֲנִי עֲיֵפָה.…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "עוֹד עֶשֶׂר דַּקּוֹת בָּרֶגֶל.",
              "unpointed": "עוד עשר דקות ברגל.",
              "meaningZh": "走路还要十分钟。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "יֵשׁ פֹּה מָקוֹם לָשֶׁבֶת?",
              "unpointed": "יש פה מקום לשבת?",
              "meaningZh": "这附近有地方坐吗？",
              "hint": "יֵשׁ פֹּה…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "כֵּן, יֵשׁ סַפְסָל לְיַד הָעֵץ.",
              "unpointed": "כן, יש ספסל ליד העץ.",
              "meaningZh": "有，树旁有张长椅。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "מְצֻיָּן, אֲנִי רוֹצָה לָנוּחַ שָׁם.",
              "unpointed": "מצוין, אני רוצה לנוח שם.",
              "meaningZh": "太好了，我想去那儿歇会儿。",
              "hint": "מְצֻיָּן, אֲנִי…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "נֵלֵךְ לְבֵית הַקָּפֶה?",
              "unpointed": "נלך לבית הקפה?",
              "meaningZh": "去咖啡馆吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "זֶה רָחוֹק? אֲנִי עָיֵף.",
              "unpointed": "זה רחוק? אני עייף.",
              "meaningZh": "远吗？我累了。",
              "hint": "זֶה רָחוֹק?…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "יֵשׁ סַפְסָל קָרוֹב.",
              "unpointed": "יש ספסל קרוב.",
              "meaningZh": "附近就有长椅。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אָז נֵשֵׁב פֹּה.",
              "unpointed": "אז נשב פה.",
              "meaningZh": "那我们就在这儿坐吧。",
              "hint": "אָז נֵשֵׁב…"
            }
          ],
          "grammarNote": "כּוֹאֵב לִי הָרֹאשׁ（我头疼），כּוֹאֶבֶת לִי הַבֶּטֶן（我肚子疼）。כּוֹאֵב / כּוֹאֶבֶת 跟身体部位的阴阳性走，跟说话人男女无关。",
          "challengePrompt": "想用希伯来语说出「我累了。那儿远吗？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "אֲנִי עֲיֵפָה. זֶה רָחוֹק?",
              "meaningZh": "我累了。那儿远吗？",
              "isCorrect": true
            },
            {
              "hebrew": "לִכְתֹּב אוֹתוֹ עַכְשָׁו?",
              "meaningZh": "现在就写下来吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כָּכָה? ״נוֹעָה — עִבְרִית״?",
              "meaningZh": "像这样写「诺娅——希伯来语」吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "改变咖啡馆和长椅的远近，按同伴累不累决定继续往前走还是就近坐下。",
          "transferTask": "一处是「走路两分钟的咖啡馆」，一处是「树旁的长椅」。一人说明累不累并问远近，另一人给出合适的建议。",
          "transferReference": "参考换角表达：诺娅：「נֵלֵךְ לְבֵית הַקָּפֶה?」（去咖啡馆吗？） → 林：「זֶה רָחוֹק? אֲנִי עָיֵף.」（远吗？我累了。）"
        },
        {
          "id": "a1-41",
          "number": 41,
          "title": "请同伴帮一个具体的忙",
          "tag": "综合交流",
          "scenario": "林有点累想先坐着歇会儿，请诺娅帮忙去包里拿水瓶。请人拿东西时要把物品和位置一起说清楚。",
          "speakingFocus": "主动问要不要帮忙拿某物用 לְהָבִיא לְךָ / לָךְ…?（要给你拿……吗？）；道谢时可以说 תּוֹדָה עַל הָעֶזְרָה（谢谢你帮忙）。",
          "listenQuestion": "林请诺娅帮忙拿什么？它放在哪个颜色的包里？",
          "activeVocab": [
            {
              "hebrew": "מַיִם",
              "unpointed": "מים",
              "transliteration": "Mayim",
              "meaningZh": "水",
              "wordId": "mayim"
            },
            {
              "hebrew": "עָיֵף / עֲיֵפָה",
              "unpointed": "עייף / עייפה",
              "transliteration": "Ayef / Ayefah",
              "meaningZh": "累",
              "wordId": "ayef"
            },
            {
              "hebrew": "לָנוּחַ",
              "unpointed": "לנוח",
              "transliteration": "Lanuach",
              "meaningZh": "休息"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "רֹאשׁ",
              "unpointed": "ראש",
              "transliteration": "Rosh",
              "meaningZh": "头",
              "wordId": "rosh"
            },
            {
              "hebrew": "בֶּטֶן",
              "unpointed": "בטן",
              "transliteration": "Beten",
              "meaningZh": "肚子",
              "wordId": "beten"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אַתָּה בְּסֵדֶר?",
              "unpointed": "אתה בסדר?",
              "meaningZh": "你还好吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֲנִי קְצָת עָיֵף. אֲנִי רוֹצֶה לָנוּחַ.",
              "unpointed": "אני קצת עייף. אני רוצה לנוח.",
              "meaningZh": "我有点累，想歇一会儿。",
              "hint": "אֲנִי קְצָת…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לְהָבִיא לְךָ מַיִם?",
              "unpointed": "להביא לך מים?",
              "meaningZh": "要我给你拿水吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, בְּבַקָּשָׁה. הַבַּקְבּוּק שֶׁלִּי בַּתִּיק.",
              "unpointed": "כן, בבקשה. הבקבוק שלי בתיק.",
              "meaningZh": "好，麻烦你。我的水瓶在包里。",
              "hint": "כֵּן, בְּבַקָּשָׁה.…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בַּתִּיק הַכָּחֹל לְיַד הַדֶּלֶת?",
              "unpointed": "בתיק הכחול ליד הדלת?",
              "meaningZh": "门边那个蓝包里吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, בְּדִיּוּק. תּוֹדָה עַל הָעֶזְרָה.",
              "unpointed": "כן, בדיוק. תודה על העזרה.",
              "meaningZh": "对，就是那个。谢谢你帮忙。",
              "hint": "כֵּן, בְּדִיּוּק.…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "לְהָבִיא לָךְ מַיִם?",
              "unpointed": "להביא לך מים?",
              "meaningZh": "给你拿水吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "תּוֹדָה, קַר לִי. אֶפְשָׁר אֶת הַמְּעִיל?",
              "unpointed": "תודה, קר לי. אפשר את המעיל?",
              "meaningZh": "谢谢，我有点冷。能把外套递给我吗？",
              "hint": "תּוֹדָה, קַר…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "הַמְּעִיל עַל הַכִּסֵּא?",
              "unpointed": "המעיל על הכיסא?",
              "meaningZh": "椅子上那件外套吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כֵּן, זֶה הַמְּעִיל שֶׁלִּי.",
              "unpointed": "כן, זה המעיל שלי.",
              "meaningZh": "对，那件是我的。",
              "hint": "כֵּן, זֶה…"
            }
          ],
          "grammarNote": "כּוֹאֵב לִי הָרֹאשׁ（我头疼），כּוֹאֶבֶת לִי הַבֶּטֶן（我肚子疼）。כּוֹאֵב / כּוֹאֶבֶת 跟身体部位的阴阳性走，跟说话人男女无关。",
          "challengePrompt": "轮到你回应「我有点累，想歇一会儿。」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "אֲנִי קְצָת עָיֵף. אֲנִי רוֹצֶה לָנוּחַ.",
              "meaningZh": "我有点累，想歇一会儿。",
              "isCorrect": true
            },
            {
              "hebrew": "אָז בַּסּוֹף יֵשׁ בֵּי״ת?",
              "meaningZh": "所以最后一个字母是 Bet 吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כֵּן, בְּדִיּוּק.",
              "meaningZh": "对，没错。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "说出自己的需要和东西放在哪儿，让同伴核对颜色或位置后递给你。",
          "transferTask": "从「觉得冷，外套在椅子上」和「口渴，水瓶在桌上」里选一项，向同伴说明感受并请他帮忙拿过来。",
          "transferReference": "参考换角表达：达尼：「לְהָבִיא לָךְ מַיִם?」（给你拿水吗？） → 诺娅：「תּוֹדָה, קַר לִי. אֶפְשָׁר אֶת הַמְּעִיל?」（谢谢，我有点冷。能把外套递给我吗？）"
        }
      ]
    },
    {
      "id": "a1-u11",
      "number": 11,
      "title": "听懂课堂指令",
      "summary": "在希伯来语课堂上听清老师布置的页码、先后顺序、单词拼写和作业要求；哪一项没听准，就针对那个地方追问一句。",
      "coreWords": [
        {
          "hebrew": "עַמּוּד",
          "unpointed": "עמוד",
          "transliteration": "Amud",
          "meaningZh": "页"
        },
        {
          "hebrew": "מִלָּה",
          "unpointed": "מילה",
          "transliteration": "Milah",
          "meaningZh": "单词",
          "wordId": "milah"
        },
        {
          "hebrew": "מִשְׁפָּט",
          "unpointed": "משפט",
          "transliteration": "Mishpat",
          "meaningZh": "句子",
          "wordId": "mishpat"
        },
        {
          "hebrew": "תַּרְגִּיל",
          "unpointed": "תרגיל",
          "transliteration": "Targil",
          "meaningZh": "练习"
        },
        {
          "hebrew": "מַחְבֶּרֶת",
          "unpointed": "מחברת",
          "transliteration": "Machberet",
          "meaningZh": "本子",
          "wordId": "machberet"
        },
        {
          "hebrew": "לִכְתֹּב",
          "unpointed": "לכתוב",
          "transliteration": "Lichtov",
          "meaningZh": "写",
          "wordId": "likhtov"
        },
        {
          "hebrew": "שִׁעוּרֵי בַּיִת",
          "unpointed": "שיעורי בית",
          "transliteration": "Shiurei bayit",
          "meaningZh": "作业",
          "wordId": "shiyurei-bayit"
        }
      ],
      "keyExpressions": [
        "课堂上老师常对全班说 פִּתְחוּ（请翻开）或 תַּקְשִׁיבוּ（请听）。没听清时不用请老师整句重说，直接追问易混的数字即可，如 עַמּוּד שְׁתַּיִם אוֹ שְׁתֵּים עֶשְׂרֵה?（第二页还是第十二页？）。"
      ],
      "unitTask": "听懂页码、指令和作业，能追问一个疑点。",
      "literacyTip": "有点熟词过渡到无点短句：把 חַם、סֵפֶר、מִיץ、יוֹם、שׁוּק 先带点读熟，再看着无元音点词卡直接读出来。读 אני רוצה מים 时用角色判断 רוצה 的读音。熟悉的词直接放进短信，新词可暂看单元词卡。",
      "lessons": [
        {
          "id": "a1-42",
          "number": 42,
          "title": "打开哪一页",
          "tag": "综合交流",
          "scenario": "שְׁתַּיִם（2）和 שְׁתֵּים עֶשְׂרֵה（12）听起来很像，林翻书前先跟老师确认页码，再听做第几题。",
          "speakingFocus": "页码和题号都用阴性数词（如 עַמּוּד שְׁמוֹנֶה、תַּרְגִּיל שְׁתַּיִם）。听漏数字时，把两个相近的数并列出来请老师确认。",
          "listenQuestion": "老师让翻到第几页（2 还是 12）、先看第几题？",
          "activeVocab": [
            {
              "hebrew": "עַמּוּד",
              "unpointed": "עמוד",
              "transliteration": "Amud",
              "meaningZh": "页"
            },
            {
              "hebrew": "תַּרְגִּיל",
              "unpointed": "תרגיל",
              "transliteration": "Targil",
              "meaningZh": "练习"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "מִלָּה",
              "unpointed": "מילה",
              "transliteration": "Milah",
              "meaningZh": "单词",
              "wordId": "milah"
            },
            {
              "hebrew": "מִשְׁפָּט",
              "unpointed": "משפט",
              "transliteration": "Mishpat",
              "meaningZh": "句子",
              "wordId": "mishpat"
            }
          ],
          "dialogue": [
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "פִּתְחוּ אֶת הַסֵּפֶר בְּעַמּוּד שְׁתֵּים עֶשְׂרֵה.",
              "unpointed": "פתחו את הספר בעמוד שתים עשרה.",
              "meaningZh": "请大家把书翻到第十二页。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "סְלִיחָה, עַמּוּד שְׁתַּיִם אוֹ שְׁתֵּים עֶשְׂרֵה?",
              "unpointed": "סליחה, עמוד שתיים או שתים עשרה?",
              "meaningZh": "请问，是第二页还是第十二页？",
              "hint": "סְלִיחָה, עַמּוּד…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "שְׁתֵּים עֶשְׂרֵה. תַּרְגִּיל שְׁתַּיִם.",
              "unpointed": "שתים עשרה. תרגיל שתיים.",
              "meaningZh": "第十二页，第二题。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לִקְרוֹא אֶת הַשְּׁאֵלָה?",
              "unpointed": "לקרוא את השאלה?",
              "meaningZh": "要读题目吗？",
              "hint": "לִקְרוֹא אֶת…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "כֵּן, רַק אֶת הַשְּׁאֵלָה הָרִאשׁוֹנָה.",
              "unpointed": "כן, רק את השאלה הראשונה.",
              "meaningZh": "对，只读第一道小题。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "עַמּוּד שְׁמוֹנֶה?",
              "unpointed": "עמוד שמונה?",
              "meaningZh": "第八页吗？"
            },
            {
              "speaker": "老师",
              "isLearner": true,
              "hebrew": "כֵּן, עַמּוּד שְׁמוֹנֶה. אֵיזֶה תַּרְגִּיל כָּתַבְתְּ?",
              "unpointed": "כן, עמוד שמונה. איזה תרגיל כתבת?",
              "meaningZh": "对，第八页。你记的是第几题？",
              "hint": "כֵּן, עַמּוּד…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "עַמּוּד שְׁמוֹנֶה, תַּרְגִּיל שְׁתַּיִם?",
              "unpointed": "עמוד שמונה, תרגיל שתיים?",
              "meaningZh": "第八页第二题吗？"
            },
            {
              "speaker": "老师",
              "isLearner": true,
              "hebrew": "נָכוֹן.",
              "unpointed": "נכון.",
              "meaningZh": "对。",
              "hint": "נָכוֹן.…"
            }
          ],
          "grammarNote": "课堂上老师常对全班说 פִּתְחוּ（请翻开）或 תַּקְשִׁיבוּ（请听）。没听清时不用请老师整句重说，直接追问易混的数字即可，如 עַמּוּד שְׁתַּיִם אוֹ שְׁתֵּים עֶשְׂרֵה?（第二页还是第十二页？）。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「要读题目吗？」？",
          "challengeOptions": [
            {
              "hebrew": "לִקְרוֹא אֶת הַשְּׁאֵלָה?",
              "meaningZh": "要读题目吗？",
              "isCorrect": true
            },
            {
              "hebrew": "גַּם תַּרְגִּיל אַרְבַּע?",
              "meaningZh": "第四题也要做吗？",
              "isCorrect": false
            },
            {
              "hebrew": "שָׁלוֹם, זֹאת נוֹעָה מֵהַכִּתָּה?",
              "meaningZh": "你好，是我们班的诺娅吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "换一组容易听混的页码（如 8 和 18），只追问没听准的那一项并翻对页数。",
          "transferTask": "准备空白记录栏「עמוד __ / תרגיל __」。一人当老师从页码 8 / 18、题号 1 / 2 中选定组合念出，另一人确认无误后填入数字。",
          "transferReference": "参考换角表达：鲁特：「עַמּוּד שְׁמוֹנֶה?」（第八页吗？） → 老师：「כֵּן, עַמּוּד שְׁמוֹנֶה. אֵיזֶה תַּרְגִּיל כָּתַבְתְּ?」（对，第八页。你记的是第几题？）"
        },
        {
          "id": "a1-43",
          "number": 43,
          "title": "先听，还是先写",
          "tag": "综合交流",
          "scenario": "老师一次交代了两步课堂活动，先听清 קֹדֶם（先）和 אַחַר כָּךְ（然后），按顺序一步步做。",
          "speakingFocus": "不确定现在该不该动笔时，用不定式短问句 לִכְתֹּב אוֹתוֹ עַכְשָׁו?（现在就写吗？）向老师确认。",
          "listenQuestion": "老师要求先做什么、后做什么？句子写在本子上还是书上？",
          "activeVocab": [
            {
              "hebrew": "מִשְׁפָּט",
              "unpointed": "משפט",
              "transliteration": "Mishpat",
              "meaningZh": "句子",
              "wordId": "mishpat"
            },
            {
              "hebrew": "מַחְבֶּרֶת",
              "unpointed": "מחברת",
              "transliteration": "Machberet",
              "meaningZh": "本子",
              "wordId": "machberet"
            },
            {
              "hebrew": "לִכְתֹּב",
              "unpointed": "לכתוב",
              "transliteration": "Lichtov",
              "meaningZh": "写",
              "wordId": "likhtov"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "עַמּוּד",
              "unpointed": "עמוד",
              "transliteration": "Amud",
              "meaningZh": "页"
            },
            {
              "hebrew": "מִלָּה",
              "unpointed": "מילה",
              "transliteration": "Milah",
              "meaningZh": "单词",
              "wordId": "milah"
            }
          ],
          "dialogue": [
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "קֹדֶם תַּקְשִׁיבוּ לַמִּשְׁפָּט.",
              "unpointed": "קודם תקשיבו למשפט.",
              "meaningZh": "大家先听这个句子。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "לִכְתֹּב אוֹתוֹ עַכְשָׁו?",
              "unpointed": "לכתוב אותו עכשיו?",
              "meaningZh": "现在就写下来吗？",
              "hint": "לִכְתֹּב אוֹתוֹ…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "עוֹד לֹא. קֹדֶם תַּקְשִׁיבוּ, אַחַר כָּךְ תִּכְתְּבוּ.",
              "unpointed": "עוד לא. קודם תקשיבו, אחר כך תכתבו.",
              "meaningZh": "先别写。先听，然后再写。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "בַּסֵּפֶר אוֹ בַּמַּחְבֶּרֶת?",
              "unpointed": "בספר או במחברת?",
              "meaningZh": "写在书上还是本子上？",
              "hint": "בַּסֵּפֶר אוֹ…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "בַּמַּחְבֶּרֶת. הַמִּשְׁפָּט הוּא ״אֲנִי גָּרָה בְּחֵיפָה״.",
              "unpointed": "במחברת. המשפט הוא ״אני גרה בחיפה״.",
              "meaningZh": "写在本子上。句子是「我住在海法」。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "קֹדֶם לִכְתֹּב?",
              "unpointed": "קודם לכתוב?",
              "meaningZh": "先写吗？"
            },
            {
              "speaker": "老师",
              "isLearner": true,
              "hebrew": "קֹדֶם לִקְרוֹא.",
              "unpointed": "קודם לקרוא.",
              "meaningZh": "先读。",
              "hint": "קֹדֶם…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "וְאַחַר כָּךְ לִכְתֹּב?",
              "unpointed": "ואחר כך לכתוב?",
              "meaningZh": "然后再写吗？"
            },
            {
              "speaker": "老师",
              "isLearner": true,
              "hebrew": "כֵּן, מִשְׁפָּט אֶחָד.",
              "unpointed": "כן, משפט אחד.",
              "meaningZh": "对，写一个句子。",
              "hint": "כֵּן, מִשְׁפָּט…"
            }
          ],
          "grammarNote": "课堂上老师常对全班说 פִּתְחוּ（请翻开）或 תַּקְשִׁיבוּ（请听）。没听清时不用请老师整句重说，直接追问易混的数字即可，如 עַמּוּד שְׁתַּיִם אוֹ שְׁתֵּים עֶשְׂרֵה?（第二页还是第十二页？）。",
          "challengePrompt": "想用希伯来语说出「现在就写下来吗？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "לִכְתֹּב אוֹתוֹ עַכְשָׁו?",
              "meaningZh": "现在就写下来吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כָּכָה? ״נוֹעָה — עִבְרִית״?",
              "meaningZh": "像这样写「诺娅——希伯来语」吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כֵּן. בְּאַרְבַּע לְיַד הַסִּפְרִיָּה?",
              "meaningZh": "好呀。四点在图书馆旁边吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "把「听、读、写」换个先后顺序口头布置，同伴复述第一步和第二步再照做。",
          "transferTask": "把课堂要求改成「קודם תקראו, אחר כך תכתבו」，选一句学过的短句，按顺序先朗读再抄写到本子上。",
          "transferReference": "参考换角表达：达尼：「קֹדֶם לִכְתֹּב?」（先写吗？） → 老师：「קֹדֶם לִקְרוֹא.」（先读。）"
        },
        {
          "id": "a1-44",
          "number": 44,
          "title": "请把这个词拼出来",
          "tag": "综合交流",
          "scenario": "林听懂了 רְחוֹב（街道），但不确定结尾的 /v/ 音写作 ב 还是 ו，请老师按字母拼一遍。",
          "speakingFocus": "问某个词怎么写说 אֵיךְ כּוֹתְבִים…?；核对词尾或中间的字母可以用 בַּסּוֹף（在末尾）和 בָּאֶמְצַע（在中间）。",
          "listenQuestion": "「街道（רחוב）」这个词最后一个字母是什么？",
          "activeVocab": [
            {
              "hebrew": "מִלָּה",
              "unpointed": "מילה",
              "transliteration": "Milah",
              "meaningZh": "单词",
              "wordId": "milah"
            },
            {
              "hebrew": "תַּרְגִּיל",
              "unpointed": "תרגיל",
              "transliteration": "Targil",
              "meaningZh": "练习"
            },
            {
              "hebrew": "מַחְבֶּרֶת",
              "unpointed": "מחברת",
              "transliteration": "Machberet",
              "meaningZh": "本子",
              "wordId": "machberet"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "עַמּוּד",
              "unpointed": "עמוד",
              "transliteration": "Amud",
              "meaningZh": "页"
            },
            {
              "hebrew": "מִשְׁפָּט",
              "unpointed": "משפט",
              "transliteration": "Mishpat",
              "meaningZh": "句子",
              "wordId": "mishpat"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֵיךְ כּוֹתְבִים ״רְחוֹב״?",
              "unpointed": "איך כותבים ״רחוב״?",
              "meaningZh": "「街道」这个词怎么写？",
              "hint": "אֵיךְ כּוֹתְבִים…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "רֵי״שׁ, חֵי״ת, וָי״ו, בֵּי״ת.",
              "unpointed": "רי״ש, חי״ת, וי״ו, בי״ת.",
              "meaningZh": "依次是 Resh、Het、Vav、Bet。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֶפְשָׁר שׁוּב, לְאַט יוֹתֵר?",
              "unpointed": "אפשר שוב, לאט יותר?",
              "meaningZh": "能再慢一点念一遍吗？",
              "hint": "אֶפְשָׁר שׁוּב,…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "כֵּן. רֵי״שׁ, חֵי״ת, וָי״ו, בֵּי״ת.",
              "unpointed": "כן. רי״ש, חי״ת, וי״ו, בי״ת.",
              "meaningZh": "可以。Resh、Het、Vav、Bet。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אָז בַּסּוֹף יֵשׁ בֵּי״ת?",
              "unpointed": "אז בסוף יש בי״ת?",
              "meaningZh": "所以最后一个字母是 Bet 吗？",
              "hint": "אָז בַּסּוֹף…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "נָכוֹן. עַכְשָׁו תִּכְתֹּב אֶת הַמִּלָּה.",
              "unpointed": "נכון. עכשיו תכתוב את המילה.",
              "meaningZh": "对。现在把这个词写下来吧。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אֶפְשָׁר לְאַיֵּת שׁוּב?",
              "unpointed": "אפשר לאיית שוב?",
              "meaningZh": "可以再拼一遍吗？",
              "hint": "אֶפְשָׁר לְאַיֵּת…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "דָּלֶ״ת, לָמֶ״ד, תָּי״ו.",
              "unpointed": "דל״ת, למ״ד, תי״ו.",
              "meaningZh": "Dalet、Lamed、Tav。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "לָמֶ״ד בָּאֶמְצַע?",
              "unpointed": "למ״ד באמצע?",
              "meaningZh": "中间是 Lamed 吗？",
              "hint": "לָמֶ״ד…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "כֵּן. דֶּלֶת.",
              "unpointed": "כן. דלת.",
              "meaningZh": "对，这个词是「门」。"
            }
          ],
          "grammarNote": "课堂上老师常对全班说 פִּתְחוּ（请翻开）或 תַּקְשִׁיבוּ（请听）。没听清时不用请老师整句重说，直接追问易混的数字即可，如 עַמּוּד שְׁתַּיִם אוֹ שְׁתֵּים עֶשְׂרֵה?（第二页还是第十二页？）。",
          "challengePrompt": "轮到你回应「所以最后一个字母是 Bet 吗？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "אָז בַּסּוֹף יֵשׁ בֵּי״ת?",
              "meaningZh": "所以最后一个字母是 Bet 吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כֵּן, בְּדִיּוּק.",
              "meaningZh": "对，没错。",
              "isCorrect": false
            },
            {
              "hebrew": "קוֹרְאִים לִי לִין.",
              "meaningZh": "我叫林。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "换选 סֵפֶר，一人只念字母名称，另一人从右往左写下来并核对中间的字母。",
          "transferTask": "从 סֵפֶר（סמ״ך, פ״א, רי״ש）或 דֶּלֶת（דל״ת, למ״ד, תי״ו）中选一词念出字母名；听的人写下单词，追问最没把握的一个字母位置后核对。",
          "transferReference": "参考换角表达：诺娅：「אֶפְשָׁר לְאַיֵּת שׁוּב?」（可以再拼一遍吗？） → 老师：「דָּלֶ״ת, לָמֶ״ד, תָּי״ו.」（Dalet、Lamed、Tav。）"
        },
        {
          "id": "a1-45",
          "number": 45,
          "title": "记全明天的作业",
          "tag": "综合交流",
          "scenario": "黑板上写了两道题，今天其实只留了其中一道。下课前把页码、题号、写几句和哪天交核对清楚。",
          "speakingFocus": "区分单数 מִשְׁפָּט אֶחָד（一个句子）和复数 שְׁנֵי מִשְׁפָּטִים（两个句子）；问哪天交作业用 לְמָחָר?（明天交吗？）或 לְיוֹם שֵׁנִי（周一交）。",
          "listenQuestion": "明天的作业是第几页第几题？一共要写几个句子？",
          "activeVocab": [
            {
              "hebrew": "עַמּוּד",
              "unpointed": "עמוד",
              "transliteration": "Amud",
              "meaningZh": "页"
            },
            {
              "hebrew": "מִשְׁפָּט",
              "unpointed": "משפט",
              "transliteration": "Mishpat",
              "meaningZh": "句子",
              "wordId": "mishpat"
            },
            {
              "hebrew": "תַּרְגִּיל",
              "unpointed": "תרגיל",
              "transliteration": "Targil",
              "meaningZh": "练习"
            },
            {
              "hebrew": "מַחְבֶּרֶת",
              "unpointed": "מחברת",
              "transliteration": "Machberet",
              "meaningZh": "本子",
              "wordId": "machberet"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "מִלָּה",
              "unpointed": "מילה",
              "transliteration": "Milah",
              "meaningZh": "单词",
              "wordId": "milah"
            },
            {
              "hebrew": "לִכְתֹּב",
              "unpointed": "לכתוב",
              "transliteration": "Lichtov",
              "meaningZh": "写",
              "wordId": "likhtov"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "מָה שִׁעוּרֵי הַבַּיִת לְמָחָר?",
              "unpointed": "מה שיעורי הבית למחר?",
              "meaningZh": "明天的作业是什么？",
              "hint": "מָה שִׁעוּרֵי…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "תַּרְגִּיל שָׁלוֹשׁ בְּעַמּוּד עֶשְׂרִים.",
              "unpointed": "תרגיל שלוש בעמוד עשרים.",
              "meaningZh": "第二十页第三题。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "גַּם תַּרְגִּיל אַרְבַּע?",
              "unpointed": "גם תרגיל ארבע?",
              "meaningZh": "第四题也要做吗？",
              "hint": "גַּם תַּרְגִּיל…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "לֹא. בְּתַרְגִּיל שָׁלוֹשׁ תִּכְתְּבוּ שְׁנֵי מִשְׁפָּטִים.",
              "unpointed": "לא. בתרגיל שלוש תכתבו שני משפטים.",
              "meaningZh": "不用。在第三题里写两个句子。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "שְׁנֵי מִשְׁפָּטִים בַּמַּחְבֶּרֶת, לְמָחָר?",
              "unpointed": "שני משפטים במחברת, למחר?",
              "meaningZh": "在本子上写两个句子，明天交吗？",
              "hint": "שְׁנֵי מִשְׁפָּטִים…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "כֵּן, נִקְרָא אוֹתָם יַחַד מָחָר.",
              "unpointed": "כן, נקרא אותם יחד מחר.",
              "meaningZh": "对，明天课上我们一起读。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "לִכְתֹּב שְׁנֵי מִשְׁפָּטִים?",
              "unpointed": "לכתוב שני משפטים?",
              "meaningZh": "要写两个句子吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "רַק מִשְׁפָּט אֶחָד.",
              "unpointed": "רק משפט אחד.",
              "meaningZh": "只写一句就行。",
              "hint": "רַק מִשְׁפָּט…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "זֶה לְמָחָר?",
              "unpointed": "זה למחר?",
              "meaningZh": "明天交吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לֹא, לְיוֹם שֵׁנִי.",
              "unpointed": "לא, ליום שני.",
              "meaningZh": "不，星期一交。",
              "hint": "לֹא, לְיוֹם…"
            }
          ],
          "grammarNote": "课堂上老师常对全班说 פִּתְחוּ（请翻开）或 תַּקְשִׁיבוּ（请听）。没听清时不用请老师整句重说，直接追问易混的数字即可，如 עַמּוּד שְׁתַּיִם אוֹ שְׁתֵּים עֶשְׂרֵה?（第二页还是第十二页？）。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「第四题也要做吗？」？",
          "challengeOptions": [
            {
              "hebrew": "גַּם תַּרְגִּיל אַרְבַּע?",
              "meaningZh": "第四题也要做吗？",
              "isCorrect": true
            },
            {
              "hebrew": "שָׁלוֹם, זֹאת נוֹעָה מֵהַכִּתָּה?",
              "meaningZh": "你好，是我们班的诺娅吗？",
              "isCorrect": false
            },
            {
              "hebrew": "אַתְּ גָּרָה בְּחֵיפָה?",
              "meaningZh": "你住在海法吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "一人布置作业，另一人记下写几句和哪天交，再复述一遍向对方确认。",
          "transferTask": "听同伴念「ליום שני, עמוד עשר, תרגיל שתיים. תכתבו משפט אחד」，记下提交日、页码、题号和句数，并按要求写出一句自我介绍。",
          "transferReference": "参考换角表达：达尼：「לִכְתֹּב שְׁנֵי מִשְׁפָּטִים?」（要写两个句子吗？） → 林：「רַק מִשְׁפָּט אֶחָד.」（只写一句就行。）"
        }
      ]
    },
    {
      "id": "a1-u12",
      "number": 12,
      "title": "发出第一条手机留言",
      "summary": "学会给重名联系人加备注、分组核对电话号码，最后给还没存你号码的新同学发一条既能认出你、又好直接回复的消息。（练习时用模拟号码即可，不必填真实电话。）",
      "coreWords": [
        {
          "hebrew": "אִישׁ קֶשֶׁר",
          "unpointed": "איש קשר",
          "transliteration": "Ish kesher",
          "meaningZh": "联系人"
        },
        {
          "hebrew": "מִסְפָּר",
          "unpointed": "מספר",
          "transliteration": "Mispar",
          "meaningZh": "号码",
          "wordId": "mispar"
        },
        {
          "hebrew": "טֶלֶפוֹן",
          "unpointed": "טלפון",
          "transliteration": "Telefon",
          "meaningZh": "电话",
          "wordId": "telefon"
        },
        {
          "hebrew": "הוֹדָעָה",
          "unpointed": "הודעה",
          "transliteration": "Hodaah",
          "meaningZh": "消息",
          "wordId": "hodaah"
        },
        {
          "hebrew": "לִשְׁלֹחַ",
          "unpointed": "לשלוח",
          "transliteration": "Lishloach",
          "meaningZh": "发送",
          "wordId": "lishloach"
        },
        {
          "hebrew": "שֵׁם",
          "unpointed": "שם",
          "transliteration": "Shem",
          "meaningZh": "署名",
          "wordId": "shem"
        }
      ],
      "keyExpressions": [
        "发消息自报家门时，林写 זֶה לִין，诺娅写 זֹאת נוֹעָה；班里有重名或怕对方想不起来时，补上 מֵהַכִּתָּה（班上的）或 מֵהַשִּׁעוּר（一起上课的）。"
      ],
      "unitTask": "核对号码，给新同学写一条能回复的消息。",
      "literacyTip": "有点熟词过渡到无点短句：把 חַם、סֵפֶר、מִיץ、יוֹם、שׁוּק 先带点读熟，再看着无元音点词卡直接读出来。读 אני רוצה מים 时用角色判断 רוצה 的读音。熟悉的词直接放进短信，新词可暂看单元词卡。",
      "lessons": [
        {
          "id": "a1-46",
          "number": 46,
          "title": "通讯录里有两个诺娅",
          "tag": "综合交流",
          "scenario": "林认识两个诺娅，一个是希伯来语班同学，一个是同事。发消息问作业前，先加个备注免得发错人。",
          "speakingFocus": "מֵהַכִּתָּה 是「班上的」，מֵהָעֲבוֹדָה 是「单位同事」。给重名联系人标上认识的场合，一眼就能分清。",
          "listenQuestion": "林手机里有两个诺娅，他要联系哪一位、准备加什么备注？",
          "activeVocab": [
            {
              "hebrew": "טֶלֶפוֹן",
              "unpointed": "טלפון",
              "transliteration": "Telefon",
              "meaningZh": "电话",
              "wordId": "telefon"
            },
            {
              "hebrew": "לִשְׁלֹחַ",
              "unpointed": "לשלוח",
              "transliteration": "Lishloach",
              "meaningZh": "发送",
              "wordId": "lishloach"
            },
            {
              "hebrew": "שֵׁם",
              "unpointed": "שם",
              "transliteration": "Shem",
              "meaningZh": "署名",
              "wordId": "shem"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "אִישׁ קֶשֶׁר",
              "unpointed": "איש קשר",
              "transliteration": "Ish kesher",
              "meaningZh": "联系人"
            },
            {
              "hebrew": "מִסְפָּר",
              "unpointed": "מספר",
              "transliteration": "Mispar",
              "meaningZh": "号码",
              "wordId": "mispar"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יֵשׁ לִי פַּעֲמַיִם ״נוֹעָה״ בַּטֶּלֶפוֹן.",
              "unpointed": "יש לי פעמיים ״נועה״ בטלפון.",
              "meaningZh": "我手机里存了两个「诺娅」。",
              "hint": "יֵשׁ לִי…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "לְמִי אַתָּה רוֹצֶה לִכְתֹּב?",
              "unpointed": "למי אתה רוצה לכתוב?",
              "meaningZh": "你想发给哪一位？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לְנוֹעָה מֵהַכִּתָּה, לֹא לְנוֹעָה מֵהָעֲבוֹדָה.",
              "unpointed": "לנועה מהכיתה, לא לנועה מהעבודה.",
              "meaningZh": "发给我们班的诺娅，不是单位那个。",
              "hint": "לְנוֹעָה מֵהַכִּתָּה,…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אָז תִּכְתֹּב לְיַד הַשֵּׁם שֶׁלָּהּ ״עִבְרִית״.",
              "unpointed": "אז תכתוב ליד השם שלה ״עברית״.",
              "meaningZh": "那你在她名字旁边备注「希伯来语」吧。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כָּכָה? ״נוֹעָה — עִבְרִית״?",
              "unpointed": "ככה? ״נועה — עברית״?",
              "meaningZh": "像这样写「诺娅——希伯来语」吗？",
              "hint": "כָּכָה? ״נוֹעָה…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "כֵּן, בְּדִיּוּק.",
              "unpointed": "כן, בדיוק.",
              "meaningZh": "对，这样就清楚了。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לִשְׁלֹחַ לְדָנִי מֵהָעֲבוֹדָה?",
              "unpointed": "לשלוח לדני מהעבודה?",
              "meaningZh": "发给单位的达尼吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "זֶה עַל הַשִּׁעוּר.",
              "unpointed": "זה על השיעור.",
              "meaningZh": "是问上课的事。",
              "hint": "זֶה עַל…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אָז לְדָנִי מֵהַשִּׁעוּר?",
              "unpointed": "אז לדני מהשיעור?",
              "meaningZh": "那就发给一起上课的达尼吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, בְּדִיּוּק.",
              "unpointed": "כן, בדיוק.",
              "meaningZh": "对。",
              "hint": "כֵּן,…"
            }
          ],
          "grammarNote": "发消息自报家门时，林写 זֶה לִין，诺娅写 זֹאת נוֹעָה；班里有重名或怕对方想不起来时，补上 מֵהַכִּתָּה（班上的）或 מֵהַשִּׁעוּר（一起上课的）。",
          "challengePrompt": "想用希伯来语说出「像这样写「诺娅——希伯来语」吗？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "כָּכָה? ״נוֹעָה — עִבְרִית״?",
              "meaningZh": "像这样写「诺娅——希伯来语」吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כֵּן. בְּאַרְבַּע לְיַד הַסִּפְרִיָּה?",
              "meaningZh": "好呀。四点在图书馆旁边吗？",
              "isCorrect": false
            },
            {
              "hebrew": "אֲנִי קוֹרֵא קְצָת. לָמָּה?",
              "meaningZh": "我能读一点。怎么了？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "根据要聊的是公事还是作业，在两个同名联系人里挑出对的那一位。",
          "transferTask": "两张联系人卡分别写着「דני — עבודה」和「דני — עברית」。同伴说出想问的事，你指出该发给哪位达尼并用一句话说明理由。",
          "transferReference": "参考换角表达：诺娅：「לִשְׁלֹחַ לְדָנִי מֵהָעֲבוֹדָה?」（发给单位的达尼吗？） → 林：「זֶה עַל הַשִּׁעוּר.」（是问上课的事。）"
        },
        {
          "id": "a1-47",
          "number": 47,
          "title": "分组核对电话尾号",
          "tag": "综合交流",
          "scenario": "林给诺娅报电话尾号 0375，诺娅差点听成 0385。日常报号码常逐位或两位一组念，开头的 אֶפֶס（0）也要念出来。",
          "speakingFocus": "שֶׁבַע（7）和 שְׁמוֹנֶה（8）连读时容易听岔；拆成两位一组（אֶפֶס שָׁלוֹשׁ, שֶׁבַע חָמֵשׁ）复述核对最稳妥。",
          "listenQuestion": "林的电话尾号四位是什么？诺娅第一次听错了哪一位数字？",
          "activeVocab": [
            {
              "hebrew": "מִסְפָּר",
              "unpointed": "מספר",
              "transliteration": "Mispar",
              "meaningZh": "号码",
              "wordId": "mispar"
            },
            {
              "hebrew": "טֶלֶפוֹן",
              "unpointed": "טלפון",
              "transliteration": "Telefon",
              "meaningZh": "电话",
              "wordId": "telefon"
            },
            {
              "hebrew": "הוֹדָעָה",
              "unpointed": "הודעה",
              "transliteration": "Hodaah",
              "meaningZh": "消息",
              "wordId": "hodaah"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "אִישׁ קֶשֶׁר",
              "unpointed": "איש קשר",
              "transliteration": "Ish kesher",
              "meaningZh": "联系人"
            },
            {
              "hebrew": "לִשְׁלֹחַ",
              "unpointed": "לשלוח",
              "transliteration": "Lishloach",
              "meaningZh": "发送",
              "wordId": "lishloach"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "מָה הַסּוֹף שֶׁל הַמִּסְפָּר שֶׁלְּךָ?",
              "unpointed": "מה הסוף של המספר שלך?",
              "meaningZh": "你号码的最后四位是什么？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֶפֶס, שָׁלוֹשׁ, שֶׁבַע, חָמֵשׁ.",
              "unpointed": "אפס, שלוש, שבע, חמש.",
              "meaningZh": "零、三、七、五。",
              "hint": "אֶפֶס, שָׁלוֹשׁ,…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אֶפֶס שָׁלוֹשׁ, שְׁמוֹנֶה חָמֵשׁ?",
              "unpointed": "אפס שלוש, שמונה חמש?",
              "meaningZh": "零三、八五吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לֹא, שֶׁבַע. אֶפֶס שָׁלוֹשׁ, שֶׁבַע חָמֵשׁ.",
              "unpointed": "לא, שבע. אפס שלוש, שבע חמש.",
              "meaningZh": "不是，是七。零三、七五。",
              "hint": "לֹא, שֶׁבַע.…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אֶפֶס שָׁלוֹשׁ, שֶׁבַע חָמֵשׁ?",
              "unpointed": "אפס שלוש, שבע חמש?",
              "meaningZh": "零三、七五吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, בְּדִיּוּק.",
              "unpointed": "כן, בדיוק.",
              "meaningZh": "对，没错。",
              "hint": "כֵּן,…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "הַסּוֹף הוּא אֶפֶס, שָׁלוֹשׁ, שֶׁבַע, חָמֵשׁ?",
              "unpointed": "הסוף הוא אפס, שלוש, שבע, חמש?",
              "meaningZh": "尾号是零、三、七、五吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לֹא, אֶפֶס, שָׁלוֹשׁ, שְׁמוֹנֶה, חָמֵשׁ.",
              "unpointed": "לא, אפס, שלוש, שמונה, חמש.",
              "meaningZh": "不是，是零、三、八、五。",
              "hint": "לֹא, אֶפֶס,…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אֶפֶס שָׁלוֹשׁ, שְׁמוֹנֶה חָמֵשׁ?",
              "unpointed": "אפס שלוש, שמונה חמש?",
              "meaningZh": "零三、八五吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "נָכוֹן.",
              "unpointed": "נכון.",
              "meaningZh": "对。",
              "hint": "נָכוֹן.…"
            }
          ],
          "grammarNote": "发消息自报家门时，林写 זֶה לִין，诺娅写 זֹאת נוֹעָה；班里有重名或怕对方想不起来时，补上 מֵהַכִּתָּה（班上的）或 מֵהַשִּׁעוּר（一起上课的）。",
          "challengePrompt": "轮到你回应「对，没错。」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "כֵּן, בְּדִיּוּק.",
              "meaningZh": "对，没错。",
              "isCorrect": true
            },
            {
              "hebrew": "קוֹרְאִים לִי לִין.",
              "meaningZh": "我叫林。",
              "isCorrect": false
            },
            {
              "hebrew": "זֹאת נוֹעָה, חֲבֵרָה שֶׁלִּי.",
              "meaningZh": "这是诺娅，我的朋友。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "改动尾号四位数里的其中一位，听的人只追问没听准的那一组，核对无误后记全。",
          "transferTask": "从练习号码 052–000–0375 和 052–000–0385 中选一个分组念给同伴听；同伴记下十位数字，重问不确定的一组后逐位核对。",
          "transferReference": "参考换角表达：达尼：「הַסּוֹף הוּא אֶפֶס, שָׁלוֹשׁ, שֶׁבַע, חָמֵשׁ?」（尾号是零、三、七、五吗？） → 林：「לֹא, אֶפֶס, שָׁלוֹשׁ, שְׁמוֹנֶה, חָמֵשׁ.」（不是，是零、三、八、五。）"
        },
        {
          "id": "a1-48",
          "number": 48,
          "title": "发消息让新同学认出你",
          "tag": "综合交流",
          "scenario": "诺娅还没存林的新号码。第一次给同学发消息，记得先自报姓名和哪个班的，再问正事。",
          "speakingFocus": "先用 זֶה לִין מֵהַשִּׁעוּר בְּיוֹם שֵׁנִי（我是周一那堂课的林）让对方认出你，再接着问作业或约时间。",
          "listenQuestion": "林用新号码发消息时怎么介绍自己，又顺便问了什么问题？",
          "activeVocab": [
            {
              "hebrew": "מִסְפָּר",
              "unpointed": "מספר",
              "transliteration": "Mispar",
              "meaningZh": "号码",
              "wordId": "mispar"
            },
            {
              "hebrew": "הוֹדָעָה",
              "unpointed": "הודעה",
              "transliteration": "Hodaah",
              "meaningZh": "消息",
              "wordId": "hodaah"
            },
            {
              "hebrew": "לִשְׁלֹחַ",
              "unpointed": "לשלוח",
              "transliteration": "Lishloach",
              "meaningZh": "发送",
              "wordId": "lishloach"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "אִישׁ קֶשֶׁר",
              "unpointed": "איש קשר",
              "transliteration": "Ish kesher",
              "meaningZh": "联系人"
            },
            {
              "hebrew": "טֶלֶפוֹן",
              "unpointed": "טלפון",
              "transliteration": "Telefon",
              "meaningZh": "电话",
              "wordId": "telefon"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "שָׁלוֹם, זֹאת נוֹעָה מֵהַכִּתָּה?",
              "unpointed": "שלום, זאת נועה מהכיתה?",
              "meaningZh": "你好，是我们班的诺娅吗？",
              "hint": "שָׁלוֹם, זֹאת…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כֵּן. מִי זֶה?",
              "unpointed": "כן. מי זה?",
              "meaningZh": "是我。你是哪位？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "זֶה לִין מֵהַשִּׁעוּר בְּיוֹם שֵׁנִי.",
              "unpointed": "זה לין מהשיעור ביום שני.",
              "meaningZh": "我是周一那堂课上的林。",
              "hint": "זֶה לִין…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "הַיי לִין! זֶה הַמִּסְפָּר הֶחָדָשׁ שֶׁלְּךָ?",
              "unpointed": "היי לין! זה המספר החדש שלך?",
              "meaningZh": "嗨，林！这是你的新号码吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן. אֵיזֶה תַּרְגִּיל יֵשׁ לְמָחָר?",
              "unpointed": "כן. איזה תרגיל יש למחר?",
              "meaningZh": "对。明天要做哪道题？",
              "hint": "כֵּן. אֵיזֶה…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "תַּרְגִּיל שָׁלוֹשׁ בְּעַמּוּד עֶשְׂרִים.",
              "unpointed": "תרגיל שלוש בעמוד עשרים.",
              "meaningZh": "第二十页第三题。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "שָׁלוֹם, מִי זֶה?",
              "unpointed": "שלום, מי זה?",
              "meaningZh": "你好，请问哪位？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "זֶה לִין מֵהַשִּׁעוּר.",
              "unpointed": "זה לין מהשיעור.",
              "meaningZh": "我是班上的林。",
              "hint": "זֶה לִין…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "הַיי, לִין! בְּאֵיזוֹ שָׁעָה נִפְגָּשִׁים?",
              "unpointed": "היי, לין! באיזו שעה נפגשים?",
              "meaningZh": "嗨，林！我们几点见？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בְּחָמֵשׁ, לְיַד הַכִּתָּה.",
              "unpointed": "בחמש, ליד הכיתה.",
              "meaningZh": "五点，教室旁边见。",
              "hint": "בְּחָמֵשׁ, לְיַד…"
            }
          ],
          "grammarNote": "发消息自报家门时，林写 זֶה לִין，诺娅写 זֹאת נוֹעָה；班里有重名或怕对方想不起来时，补上 מֵהַכִּתָּה（班上的）或 מֵהַשִּׁעוּר（一起上课的）。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「你好，是我们班的诺娅吗？」？",
          "challengeOptions": [
            {
              "hebrew": "שָׁלוֹם, זֹאת נוֹעָה מֵהַכִּתָּה?",
              "meaningZh": "你好，是我们班的诺娅吗？",
              "isCorrect": true
            },
            {
              "hebrew": "אַתְּ גָּרָה בְּחֵיפָה?",
              "meaningZh": "你住在海法吗？",
              "isCorrect": false
            },
            {
              "hebrew": "אֲנִי עוֹבֵד בַּבֹּקֶר.",
              "meaningZh": "我早上工作。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "换用自己的名字和想问的问题给同伴发第一条消息，看对方能不能认出你是谁并直接回复。",
          "transferTask": "合上示范，给刚认识的新同学写第一条手机消息：包含问候、你是谁，以及一个具体问题，让对方读完就能回复。",
          "transferReference": "参考换角表达：鲁特：「שָׁלוֹם, מִי זֶה?」（你好，请问哪位？） → 林：「זֶה לִין מֵהַשִּׁעוּר.」（我是班上的林。）"
        },
        {
          "id": "a1-49",
          "number": 49,
          "title": "见面地点改了",
          "tag": "综合交流",
          "scenario": "林本来以为四点在图书馆旁边碰头，诺娅临时发消息改到了对面的咖啡馆，还提醒他带书。",
          "speakingFocus": "地点或时间有变动时，最后用一句完整的确认语（נִתְרָאֶה מָחָר בְּאַרְבַּע בְּבֵית הַקָּפֶה…）把没变的钟点和改过的新地点一起复述清楚。",
          "listenQuestion": "明天四点的见面地点改到了哪里？林还需要带上什么？",
          "activeVocab": [
            {
              "hebrew": "הוֹדָעָה",
              "unpointed": "הודעה",
              "transliteration": "Hodaah",
              "meaningZh": "消息",
              "wordId": "hodaah"
            },
            {
              "hebrew": "לִשְׁלֹחַ",
              "unpointed": "לשלוח",
              "transliteration": "Lishloach",
              "meaningZh": "发送",
              "wordId": "lishloach"
            },
            {
              "hebrew": "שֵׁם",
              "unpointed": "שם",
              "transliteration": "Shem",
              "meaningZh": "署名",
              "wordId": "shem"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "אִישׁ קֶשֶׁר",
              "unpointed": "איש קשר",
              "transliteration": "Ish kesher",
              "meaningZh": "联系人"
            },
            {
              "hebrew": "מִסְפָּר",
              "unpointed": "מספר",
              "transliteration": "Mispar",
              "meaningZh": "号码",
              "wordId": "mispar"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "הַיי לִין, זֹאת נוֹעָה. נִפָּגֵשׁ מָחָר?",
              "unpointed": "היי לין, זאת נועה. ניפגש מחר?",
              "meaningZh": "嗨，林，我是诺娅。明天见吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן. בְּאַרְבַּע לְיַד הַסִּפְרִיָּה?",
              "unpointed": "כן. בארבע ליד הספרייה?",
              "meaningZh": "好呀。四点在图书馆旁边吗？",
              "hint": "כֵּן. בְּאַרְבַּע…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בְּאַרְבַּע, אֲבָל בְּבֵית הַקָּפֶה מוּל הַסִּפְרִיָּה.",
              "unpointed": "בארבע, אבל בבית הקפה מול הספרייה.",
              "meaningZh": "是四点，不过改在图书馆对面的咖啡馆。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "הֵבַנְתִּי. צָרִיךְ לְהָבִיא אֶת הַסֵּפֶר?",
              "unpointed": "הבנתי. צריך להביא את הספר?",
              "meaningZh": "明白了。需要带书吗？",
              "hint": "הֵבַנְתִּי. צָרִיךְ…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כֵּן, נִקְרָא יַחַד.",
              "unpointed": "כן, נקרא יחד.",
              "meaningZh": "要带，我们一起读。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בְּסֵדֶר, אֲנִי אָבִיא אֶת הַסֵּפֶר. נִתְרָאֶה מָחָר בְּאַרְבַּע בְּבֵית הַקָּפֶה מוּל הַסִּפְרִיָּה.",
              "unpointed": "בסדר, אני אביא את הספר. נתראה מחר בארבע בבית הקפה מול הספרייה.",
              "meaningZh": "好，我带上书。明天四点，图书馆对面的咖啡馆见。",
              "hint": "בְּסֵדֶר, אֲנִי…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "נִפָּגֵשׁ בְּחָמֵשׁ בַּפַּארְק?",
              "unpointed": "ניפגש בחמש בפארק?",
              "meaningZh": "五点在公园见吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֶפְשָׁר בְּשֵׁשׁ?",
              "unpointed": "אפשר בשש?",
              "meaningZh": "改到六点可以吗？",
              "hint": "אֶפְשָׁר…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "כֵּן. תָּבִיא אֶת הַכַּדּוּר?",
              "unpointed": "כן. תביא את הכדור?",
              "meaningZh": "可以。你带球来吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כֵּן, בְּשֵׁשׁ בַּפַּארְק עִם הַכַּדּוּר.",
              "unpointed": "כן, בשש בפארק עם הכדור.",
              "meaningZh": "好，六点公园见，我带球。",
              "hint": "כֵּן, בְּשֵׁשׁ…"
            }
          ],
          "grammarNote": "发消息自报家门时，林写 זֶה לִין，诺娅写 זֹאת נוֹעָה；班里有重名或怕对方想不起来时，补上 מֵהַכִּתָּה（班上的）或 מֵהַשִּׁעוּר（一起上课的）。",
          "challengePrompt": "想用希伯来语说出「好呀。四点在图书馆旁边吗？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "כֵּן. בְּאַרְבַּע לְיַד הַסִּפְרִיָּה?",
              "meaningZh": "好呀。四点在图书馆旁边吗？",
              "isCorrect": true
            },
            {
              "hebrew": "אֲנִי קוֹרֵא קְצָת. לָמָּה?",
              "meaningZh": "我能读一点。怎么了？",
              "isCorrect": false
            },
            {
              "hebrew": "אֵיזֶה יוֹם הַיּוֹם?",
              "meaningZh": "今天星期几？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "各自记下改后的碰面时间和谁带球，最后对照日历看有没有记岔。",
          "transferTask": "鲁特发来「היי, זאת רות. ניפגש ביום שני בחמש בפארק? תוכל להביא את הכדור?」。请用新号码回一条消息：确认或改约时间、说清碰面地点和谁带球，最后署上你的名字。",
          "transferReference": "参考换角表达：鲁特：「נִפָּגֵשׁ בְּחָמֵשׁ בַּפַּארְק?」（五点在公园见吗？） → 林：「אֶפְשָׁר בְּשֵׁשׁ?」（改到六点可以吗？）"
        }
      ]
    }
  ],
  "surprises": [
    {
      "fromLesson": "结业加练 · 咖啡馆关门了",
      "twist": "诺娅到门口发现店没开，发来：בית הקפה סגור. ניפגש בבית הקפה ליד התחנה?",
      "learnerResponses": "回复确认新地点：בסדר, ניפגש בבית הקפה ליד התחנה.",
      "partnerFollowUp": "把日历上的碰面地点改成车站旁的咖啡馆。"
    },
    {
      "fromLesson": "结业加练 · 小票开错了",
      "twist": "店员误打成：קפה גדול 15 ₪",
      "learnerResponses": "指出杯型不对：רגע, קפה קטן, לא גדול.",
      "partnerFollowUp": "请店员改成 קפה קטן 11 ₪ 并核对实付金额。"
    }
  ],
  "capstoneCards": [
    {
      "roleTitle": "第一站 · 看懂新邀约并赴约",
      "goal": "你是鲁特。诺娅发来「היי רות, זאת נועה. ניפגש ביום חמישי בחמש בבית הקפה מול הבנק?」。你周四五点半才有空，提议晚半小时并确认碰面地点。",
      "checklist": "回复「בחמש אני לא פנויה. אפשר בחמש וחצי בבית הקפה מול הבנק?」，日历记下周四 17:30、银行对面咖啡馆。"
    },
    {
      "roleTitle": "第二站 · 到店后听问、选择并结账",
      "goal": "菜单：תה 9 ₪ / קפה קטן 11 ₪ / קפה גדול 15 ₪。你有 12 ₪，想喝加奶不加糖的咖啡，完成点单并核对小票。",
      "checklist": "点小杯咖啡（קפה קטן，11 ₪），回答 עם חלב 与 בלי סוכר，核对金额无误。"
    },
    {
      "roleTitle": "第三站 · 抽一个新场景（家里 / 市场 / 天气 / 兴趣 / 课堂 / 手机）",
      "goal": "任选一题分角色只看自己那侧提示完成问答：找书位置、20 ₪ 买苹果黄瓜算找零、按晚雨预报提醒带伞或外套、找共同爱好约周六、追问漏听的 18 页作业、给同名的希伯来语班达尼发消息。",
      "checklist": "能主动请对方慢一点或再说一遍并把事办成即过关。"
    }
  ]
};
