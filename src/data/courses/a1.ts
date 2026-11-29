import type { CourseStage } from '../../types/hebrew';

export const A1_COURSE: CourseStage = {
  "id": "course_a1",
  "code": "A1",
  "title": "A1 我与日常生活",
  "shortTitle": "A1 课程",
  "subtitle": "个人问答、日程、问路、咖啡馆点单、市场买菜与穿插 22 字母识字",
  "entryRequirement": "已能跟随慢速示范开口，并辨认少量带点熟词（建议完成 Pre-A1 或通过跳级考核）。",
  "exitTask": "从新邀约中找出时间和地点并回复，到店后听一个简单问题并点自己选的饮品，另抽一项生活场景独立完成。",
  "literacyNote": "单元 01–07 穿插覆盖全部 22 字母与 5 个词尾形，单元 08–12 逐步过渡到无元音点短句。",
  "units": [
    {
      "id": "a1-u01",
      "number": 1,
      "title": "我和身边的人",
      "summary": "先报名字，再问住处、语言和家庭，最后为搭档做一张名片。辨清「来自哪里」和「现住哪里」，两栏可以填不同答案。",
      "coreWords": [
        {
          "hebrew": "גָּר / גָּרָה",
          "unpointed": "גר / גרה",
          "transliteration": "גר / גרה",
          "meaningZh": "住"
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
          "unpointed": "מ",
          "transliteration": "מ",
          "meaningZh": "来自"
        },
        {
          "hebrew": "בְּ־",
          "unpointed": "ב",
          "transliteration": "ב",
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
          "scenario": "签到桌上有两位「林」。诺娅只能再问一个问题来选卡。注意 אֵיפֹה（在哪里）和地点前的 בְּ־。",
          "speakingFocus": "会说 קוראים לי（我叫……）以后，再加上 אני גר/גרה ב…（我住在……）。两张名牌上哪个地名和你听到的一样？",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（名字相同，城市不同）。",
          "activeVocab": [
            {
              "hebrew": "גָּר / גָּרָה",
              "unpointed": "גר / גרה",
              "transliteration": "גר / גרה",
              "meaningZh": "住"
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
              "unpointed": "מ",
              "transliteration": "מ",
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
              "meaningZh": "林，海法。对，这是我。",
              "hint": "לִין, חֵיפָה.…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "接待员",
              "isLearner": false,
              "hebrew": "לִין, עַכּוֹ?",
              "unpointed": "לין, עכו?",
              "meaningZh": "林，阿卡？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לֹא, חֵיפָה.",
              "unpointed": "לא, חיפה.",
              "meaningZh": "不是，海法。",
              "hint": "לֹא,…"
            },
            {
              "speaker": "接待员",
              "isLearner": false,
              "hebrew": "זֶה הַכַּרְטִיס שֶׁלְּךָ?",
              "unpointed": "זה הכרטיס שלך?",
              "meaningZh": "这是你的卡吗？"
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
          "grammarNote": "会说 קוראים לי（我叫……）以后，再加上 אני גר/גרה ב…（我住在……）。两张名牌上哪个地名和你听到的一样？ אני גר / אני גרה 都是「我住」。根据说话人选择形式。问女学员用 אֵיפֹה אַתְּ גָּרָה?，问男学员用 אֵיפֹה אַתָּה גָּר?。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「我叫林。」？",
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
          "closedBookDrill": "一人藏起自己的名牌，另一人可以故意递错一张。听到纠正再递卡，最后翻牌核对。",
          "transferTask": "给接待员两张卡「לין · חיפה」「לין · עכו」，学员暗选一张。交换角色后，由学员主动问城市并把卡递对。",
          "transferReference": "复现本课关键句「קוֹרְאִים לִי לִין.」，替换具体信息独立完成。",
          "coachingTip": "1. **先选卡。** 摆出两张「林」的名牌。一张写 חיפה，另一张写 עכו。老师只读前两句，请学员试着递卡。他会发现光听名字还决定不了。 2. **再听关键词。** 读到第四句就停。学员先指城市，再听林说「וְאַתְּ?」。暂停，让扮演诺娅的人用自己的角色资料回答。 3. **轮到学员发问。** 遮住第三句，只留下 אֵיפֹה（哪里）。等学员自己问出住处。需要时给句首 אֵיפֹה אַתָּה…，等他补上 גָּר，再完整说一遍。 4. **换张名牌。** 这次来的人住在阿卡。等接待员问出城市，再把名牌交给对方。如果递错了，重听带地名的那一句。"
        },
        {
          "id": "a1-02",
          "number": 2,
          "title": "来自哪里，住在哪里",
          "tag": "日常问答",
          "scenario": "林要填两栏，很容易把刚听见的地名填两遍。先听 מֵאֵיפֹה（从哪里），再听 הַיּוֹם（今天、现在）。",
          "speakingFocus": "复用「城市前的 ב־」。问来源用 מאיפה。先指来源、住处两栏，再遮掉栏名各问一次。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（来自哪里，住在哪里）。",
          "activeVocab": [
            {
              "hebrew": "גָּר / גָּרָה",
              "unpointed": "גר / גרה",
              "transliteration": "גר / גרה",
              "meaningZh": "住"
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
              "unpointed": "מ",
              "transliteration": "מ",
              "meaningZh": "来自"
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
              "hebrew": "אָז לִכְתּוֹב עַכּוֹ לְיַד ״עִיר מְגוּרִים״?",
              "unpointed": "אז לכתוב עכו ליד ״עיר מגורים״?",
              "meaningZh": "那么「居住城市」旁边填阿卡？",
              "hint": "אָז לִכְתּוֹב…"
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
              "speaker": "登记员",
              "isLearner": false,
              "hebrew": "אַתְּ מֵחֵיפָה?",
              "unpointed": "את מחיפה?",
              "meaningZh": "你来自海法？"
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
              "speaker": "登记员",
              "isLearner": false,
              "hebrew": "וְאַתְּ גָּרָה בְּחֵיפָה?",
              "unpointed": "ואת גרה בחיפה?",
              "meaningZh": "你也住在海法？"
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
          "grammarNote": "复用「城市前的 ב־」。问来源用 מאיפה。先指来源、住处两栏，再遮掉栏名各问一次。 אני גר / אני גרה 都是「我住」。根据说话人选择形式。问女学员用 אֵיפֹה אַתְּ גָּרָה?，问男学员用 אֵיפֹה אַתָּה גָּר?。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「你住在海法吗？」？",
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
          "closedBookDrill": "把两栏先都填上海法。遮住对话，问本人后只改填错的一栏，再换城市重做。",
          "transferTask": "表格只写「מאיפה? 来自哪里」和「עיר מגורים 居住城市」。各自暗选两个相同或不同的城市，互问互填，再请本人核对两栏。",
          "transferReference": "复现本课关键句「מֵאֵיפֹה אַתְּ?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-03",
          "number": 3,
          "title": "找一位能和新同学交谈的搭档",
          "tag": "日常问答",
          "scenario": "活动需要找会说中文的搭档。会读一点某种语言，也可能还说不流利。听懂 מְדַבֵּר（说话，阳性）和 קְצָת（一点）。",
          "speakingFocus": "קצת 是「一点」。听见 קורא קצת（能读一点）时，能确定这个人也会说吗？选搭档前可以再问一句。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（找一位能和新同学交谈的搭档）。",
          "activeVocab": [
            {
              "hebrew": "גָּר / גָּרָה",
              "unpointed": "גר / גרה",
              "transliteration": "גר / גרה",
              "meaningZh": "住"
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
              "unpointed": "מ",
              "transliteration": "מ",
              "meaningZh": "来自"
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
              "unpointed": "יפי, אני יכול לדבר אתה.",
              "meaningZh": "太好了，我可以和她聊。",
              "hint": "יֹפִי, אֲנִי…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "新同学",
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
              "speaker": "新同学",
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
          "grammarNote": "קצת 是「一点」。听见 קורא קצת（能读一点）时，能确定这个人也会说吗？选搭档前可以再问一句。 אני גר / אני גרה 都是「我住」。根据说话人选择形式。问女学员用 אֵיפֹה אַתְּ גָּרָה?，问男学员用 אֵיפֹה אַתָּה גָּר?。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「我能读一点。怎么了？」？",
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
          "closedBookDrill": "新同学要找能用中文聊天的人。只听不看卡，在“能说”栏圈语言，再换手。",
          "transferTask": "搭档卡分别标「会说／能读」及语言。为新同学选人，写下名字和共同语言；如果只有阅读语言相同，要再问另一人。",
          "transferReference": "复现本课关键句「כֵּן. אֲנִי מְדַבֵּר סִינִית וּקְצָת עִבְרִית.」，替换具体信息独立完成。"
        },
        {
          "id": "a1-04",
          "number": 4,
          "title": "替搭档做一张介绍卡",
          "tag": "日常问答",
          "scenario": "鲁特手里的照片没有姓名，林认识照片中的人。练 הוּא / הִיא（他／她），按照片登记名字和居住城市。",
          "speakingFocus": "复用「他 הוא、她 היא」。用第三人称转述住处。先指照片介绍，再背对照片报姓名和城市。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（替搭档做一张介绍卡）。",
          "activeVocab": [
            {
              "hebrew": "גָּר / גָּרָה",
              "unpointed": "גר / גרה",
              "transliteration": "גר / גרה",
              "meaningZh": "住"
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
              "unpointed": "מ",
              "transliteration": "מ",
              "meaningZh": "来自"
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
              "speaker": "接待员",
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
              "speaker": "接待员",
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
          "grammarNote": "复用「他 הוא、她 היא」。用第三人称转述住处。先指照片介绍，再背对照片报姓名和城市。 אני גר / אני גרה 都是「我住」。根据说话人选择形式。问女学员用 אֵיפֹה אַתְּ גָּרָה?，问男学员用 אֵיפֹה אַתָּה גָּר?。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「这是诺娅，我的朋友。」？",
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
          "closedBookDrill": "为照片另选一个城市，听者把城市写在被介绍的人名下，再请本人核对。",
          "transferTask": "用虚构资料介绍一位亲友。接待员把名字与城市写成卡，第三人凭卡配照片。卡上若出现兄弟的城市，让学员指出是哪一句导致混淆。",
          "transferReference": "复现本课关键句「זֹאת נוֹעָה, חֲבֵרָה שֶׁלִּי.」，替换具体信息独立完成。"
        }
      ]
    },
    {
      "id": "a1-u02",
      "number": 2,
      "title": "我的一天",
      "summary": "和同伴交换课表，把两人都有空的时间圈出来。头一遍听数字可以看钟面，第二遍试着自己记。",
      "coreWords": [
        {
          "hebrew": "בֹּקֶר",
          "unpointed": "בקר",
          "transliteration": "בקר",
          "meaningZh": "早晨"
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
          "unpointed": "שעור",
          "transliteration": "שעור",
          "meaningZh": "课程"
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
          "transliteration": "לומד / לומדת",
          "meaningZh": "学习"
        },
        {
          "hebrew": "בְּאֵיזוֹ שָׁעָה",
          "unpointed": "באיזו שעה",
          "transliteration": "באיזו שעה",
          "meaningZh": "在几点"
        }
      ],
      "keyExpressions": [
        "מָתַי 问「什么时候」，可以回答「晚上」。要精确到钟点，问 בְּאֵיזוֹ שָׁעָה?，答 בְּשֶׁבַע（七点）。"
      ],
      "unitTask": "听出开门与上课各在几点，记进周历。",
      "literacyTip": "ו ז ח ט י：在 ערב ובוקר 中圈出连接两项的 ו，再从 זה、חיפה、טוב、יום 找其余四个字母。比较 יוֹם 的 o 和 שׁוּק 的 u。",
      "lessons": [
        {
          "id": "a1-05",
          "number": 5,
          "title": "早上学习还是工作",
          "tag": "日常问答",
          "scenario": "诺娅想知道何时可以练口语。辨认 בַּבֹּקֶר（在早上）和 בָּעֶרֶב（在晚上）。",
          "speakingFocus": "复用「我学习 אני לומד/לומדת」。用 בבוקר、בערב 给动作加时间。先按图排序，再用自己的作息答。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（早上学习还是工作）。",
          "activeVocab": [
            {
              "hebrew": "בֹּקֶר",
              "unpointed": "בקר",
              "transliteration": "בקר",
              "meaningZh": "早晨"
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
              "unpointed": "שעור",
              "transliteration": "שעור",
              "meaningZh": "课程"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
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
              "transliteration": "לומד / לומדת",
              "meaningZh": "学习"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "מָה אַתָּה עוֹשֶׂה בַּבֹּקֶר?",
              "unpointed": "מה אתה עושה בבקר?",
              "meaningZh": "你早上做什么？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אֲנִי עוֹבֵד בַּבֹּקֶר.",
              "unpointed": "אני עובד בבקר.",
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
              "unpointed": "לא, אני לומדת בבקר.",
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
              "speaker": "同桌",
              "isLearner": false,
              "hebrew": "אַתָּה לוֹמֵד בַּבֹּקֶר?",
              "unpointed": "אתה לומד בבקר?",
              "meaningZh": "你早上学习？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לֹא, אֲנִי עוֹבֵד בַּבֹּקֶר.",
              "unpointed": "לא, אני עובד בבקר.",
              "meaningZh": "不，我早上工作。",
              "hint": "לֹא, אֲנִי…"
            },
            {
              "speaker": "同桌",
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
          "grammarNote": "复用「我学习 אני לומד/לומדת」。用 בבוקר、בערב 给动作加时间。先按图排序，再用自己的作息答。 מָתַי 问「什么时候」，可以回答「晚上」。要精确到钟点，问 בְּאֵיזוֹ שָׁעָה?，答 בְּשֶׁבַע（七点）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「我早上工作。」？",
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
          "closedBookDrill": "调换早晚，只靠回答把工作和学习卡放进日程。",
          "transferTask": "把一方的早晚对调。各画两个时段，听完填「工作／学习」，再问对方什么时候方便聊一会儿。",
          "transferReference": "复现本课关键句「אֲנִי עוֹבֵד בַּבֹּקֶר.」，替换具体信息独立完成。"
        },
        {
          "id": "a1-06",
          "number": 6,
          "title": "今天上哪一堂课",
          "tag": "日常问答",
          "scenario": "达尼看不见课表，想知道哪几天有希伯来语课。练 הַיּוֹם（今天）、מָחָר（明天）和星期名称。",
          "speakingFocus": "复用「今天 היום」。换成 מחר 时，课名也可能变化。先指日历再回答，第二遍合上日历回忆。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（今天上哪一堂课）。",
          "activeVocab": [
            {
              "hebrew": "בֹּקֶר",
              "unpointed": "בקר",
              "transliteration": "בקר",
              "meaningZh": "早晨"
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
              "unpointed": "שעור",
              "transliteration": "שעור",
              "meaningZh": "课程"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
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
              "transliteration": "לומד / לומדת",
              "meaningZh": "学习"
            }
          ],
          "dialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "הַיּוֹם יֵשׁ שִׁעוּר עִבְרִית?",
              "unpointed": "היום יש שעור עברית?",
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
              "unpointed": "כן, בבקר.",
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
              "speaker": "同桌",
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
              "speaker": "同桌",
              "isLearner": false,
              "hebrew": "בְּיוֹם רְבִיעִי יֵשׁ מוּזִיקָה.",
              "unpointed": "ביום רביעי יש מוזיקה.",
              "meaningZh": "周三有音乐课。"
            }
          ],
          "grammarNote": "复用「今天 היום」。换成 מחר 时，课名也可能变化。先指日历再回答，第二遍合上日历回忆。 מָתַי 问「什么时候」，可以回答「晚上」。要精确到钟点，问 בְּאֵיזוֹ שָׁעָה?，答 בְּשֶׁבַע（七点）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「今天星期几？」？",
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
          "closedBookDrill": "把一张课卡换位置，让同桌自己问出哪天变了。",
          "transferTask": "搭档只看新课表「שני עברית / שלישי עברית / רביעי מוזיקה」。假定今天周一，学员问今天、明天和周三上什么课，在空周历上圈出两堂希伯来语课。",
          "transferReference": "复现本课关键句「אֵיזֶה יוֹם הַיּוֹם?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-07",
          "number": 7,
          "title": "九点是上课还是开门",
          "tag": "日常问答",
          "scenario": "门上写着 09:00，课表上写着 10:00。林容易将两件事记在同一时间。重点问 בְּאֵיזוֹ שָׁעָה。",
          "speakingFocus": "复用「几点 באיזו שעה」。把 פותחים（开门）和 מתחיל（开始）配到不同钟面，再遮住钟面报时。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（九点是上课还是开门）。",
          "activeVocab": [
            {
              "hebrew": "בֹּקֶר",
              "unpointed": "בקר",
              "transliteration": "בקר",
              "meaningZh": "早晨"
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
              "unpointed": "שעור",
              "transliteration": "שעור",
              "meaningZh": "课程"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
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
              "transliteration": "לומד / לומדת",
              "meaningZh": "学习"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בְּאֵיזוֹ שָׁעָה הַשִּׁעוּר?",
              "unpointed": "באיזו שעה השעור?",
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
              "unpointed": "נכון. פותחים בתשע. השעור מתחיל בעשר.",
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
              "speaker": "学员",
              "isLearner": false,
              "hebrew": "הַשִּׁעוּר בְּתֵשַׁע?",
              "unpointed": "השעור בתשע?",
              "meaningZh": "九点上课吗？"
            },
            {
              "speaker": "前台",
              "isLearner": true,
              "hebrew": "לֹא, פָּתוּחַ מִתֵּשַׁע.",
              "unpointed": "לא, פתוח מתשע.",
              "meaningZh": "不，九点起开门。",
              "hint": "לֹא, פָּתוּחַ…"
            },
            {
              "speaker": "学员",
              "isLearner": false,
              "hebrew": "אָז מָתַי הַשִּׁעוּר?",
              "unpointed": "אז מתי השעור?",
              "meaningZh": "那何时上课？"
            },
            {
              "speaker": "前台",
              "isLearner": true,
              "hebrew": "בְּעֶשֶׂר.",
              "unpointed": "בעשר.",
              "meaningZh": "十点。",
              "hint": "בְּעֶשֶׂר.…"
            }
          ],
          "grammarNote": "复用「几点 באיזו שעה」。把 פותחים（开门）和 מתחיל（开始）配到不同钟面，再遮住钟面报时。 מָתַי 问「什么时候」，可以回答「晚上」。要精确到钟点，问 בְּאֵיזוֹ שָׁעָה?，答 בְּשֶׁבַע（七点）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「所以我有一小时？」？",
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
          "closedBookDrill": "分别写下能进门与开始上课的时间，给对方检查两格。",
          "transferTask": "老师更换开门与上课时间。学员在「פותחים（开门）」「השיעור מתחיל（开始上课）」旁写下钟点，再告诉搭档该何时到。",
          "transferReference": "复现本课关键句「בְּאֵיזוֹ שָׁעָה הַשִּׁעוּר?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-08",
          "number": 8,
          "title": "下班后几点能见面",
          "tag": "日常问答",
          "scenario": "林和诺娅想见面。林六点下班，诺娅晚上还有课。听听从下班到上课之间，他们几点都有空。",
          "speakingFocus": "复用「上课和下班的时间」。听到 עד（直到）再决定约几点。先划掉冲突时段，再口头提议。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（下班后几点能见面）。",
          "activeVocab": [
            {
              "hebrew": "בֹּקֶר",
              "unpointed": "בקר",
              "transliteration": "בקר",
              "meaningZh": "早晨"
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
              "unpointed": "שעור",
              "transliteration": "שעור",
              "meaningZh": "课程"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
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
              "transliteration": "לומד / לומדת",
              "meaningZh": "学习"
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
              "unpointed": "כן. ומתי השעור שלך?",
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
              "unpointed": "יפי, נתראה בשבע.",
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
              "unpointed": "נפגש בארבע?",
              "meaningZh": "四点见吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בְּאַרְבַּע אֲנִי עוֹבֵד.",
              "unpointed": "בארבע אני עובד.",
              "meaningZh": "四点我工作。",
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
          "grammarNote": "复用「上课和下班的时间」。听到 עד（直到）再决定约几点。先划掉冲突时段，再口头提议。 מָתַי 问「什么时候」，可以回答「晚上」。要精确到钟点，问 בְּאֵיזוֹ שָׁעָה?，答 בְּשֶׁבַע（七点）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「好，那七点见。」？",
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
              "hebrew": "עִם חָלָב?",
              "meaningZh": "加奶吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "各自圈出能见面的时间，再打开两张日程，看看圈的是不是同一个钟点。",
          "transferTask": "两张表各藏一个冲突时段。互问后各写一句可行安排；交换纸条，检查没有约在对方的工作或上课时间。",
          "transferReference": "复现本课关键句「לֹא, אֲנִי עוֹבֵד עַד שֵׁשׁ.」，替换具体信息独立完成。"
        }
      ]
    },
    {
      "id": "a1-u03",
      "number": 3,
      "title": "我在哪里",
      "summary": "你看地图，同伴看路牌。听听他已经到了哪里、接下来要去哪里，在图上指出这两处。",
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
        "把同一个市场说两遍。אֲנִי בַּשּׁוּק 是「我在市场」，אֲנִי הוֹלֵךְ לַשּׁוּק 是「我要去市场」（男性说）。"
      ],
      "unitTask": "问清位置，在简图上找到人或地点。",
      "literacyTip": "כ ל מ נ：在 כאן、ליד、מול、נועה 中找首字母。在路牌旁配对 לְיַד 和 ליד。听 לִין 与 לְיַד 的开头，留意字母下方的点。",
      "lessons": [
        {
          "id": "a1-09",
          "number": 9,
          "title": "同一条街有两个车站",
          "tag": "日常问答",
          "scenario": "林要乘火车，路人手边只有公交站牌。先说清要找哪一种车站。",
          "speakingFocus": "复用「在哪里 איפה」。把 תחנה 扩成带交通工具的名称。先选车站图标，再独立问路。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（同一条街有两个车站）。",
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
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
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
              "speaker": "旅客",
              "isLearner": false,
              "hebrew": "אֵיפֹה הַתַּחֲנָה?",
              "unpointed": "איפה התחנה?",
              "meaningZh": "车站在哪儿？"
            },
            {
              "speaker": "路人",
              "isLearner": true,
              "hebrew": "שֶׁל הָרַכֶּבֶת?",
              "unpointed": "של הרכבת?",
              "meaningZh": "火车站？",
              "hint": "שֶׁל…"
            },
            {
              "speaker": "旅客",
              "isLearner": false,
              "hebrew": "לֹא, שֶׁל הָאוֹטוֹבּוּס.",
              "unpointed": "לא, של האוטובוס.",
              "meaningZh": "不，公交站。"
            },
            {
              "speaker": "路人",
              "isLearner": true,
              "hebrew": "הִיא שָׁם, לְיַד הַבַּנְק.",
              "unpointed": "היא שם, ליד הבנק.",
              "meaningZh": "在那边，银行旁。",
              "hint": "הִיא שָׁם,…"
            }
          ],
          "grammarNote": "复用「在哪里 איפה」。把 תחנה 扩成带交通工具的名称。先选车站图标，再独立问路。 把同一个市场说两遍。אֲנִי בַּשּׁוּק 是「我在市场」，אֲנִי הוֹלֵךְ לַשּׁוּק 是「我要去市场」（男性说）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「不是，火车站。」？",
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
          "closedBookDrill": "把火车站和公交站画在两处，请问路人依据回答指站。",
          "transferTask": "换成要搭公交的旅客。地图上放两个站，学员要说出交通工具，才能把路线画到正确终点。",
          "transferReference": "复现本课关键句「סְלִיחָה, אֵיפֹה הַתַּחֲנָה?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-10",
          "number": 10,
          "title": "站在店内还是店旁",
          "tag": "日常问答",
          "scenario": "两人互相看不见。一人等在店里，一人在入口外。辨认 בַּחֲנוּת 与 לְיַד הַחֲנוּת。",
          "speakingFocus": "听 בַּחֲנוּת（在店里）和 לְיַד הַחֲנוּת（在店旁）。把两个纸人放到相应的位置，再背对图告诉同伴自己在哪儿。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（站在店内还是店旁）。",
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
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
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
              "unpointed": "כן, ליד הדלת הכחלה.",
              "meaningZh": "对，在蓝门旁边。",
              "hint": "כֵּן, לְיַד…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "עַכְשָׁו אֲנִי רוֹאָה אוֹתְךָ.",
              "unpointed": "עכשו אני רואה אותך.",
              "meaningZh": "现在我看见你了。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יֹפִי, אֲנִי נִכְנָס.",
              "unpointed": "יפי, אני נכנס.",
              "meaningZh": "太好了，我这就进去。",
              "hint": "יֹפִי, אֲנִי…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "朋友",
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
              "speaker": "朋友",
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
          "grammarNote": "听 בַּחֲנוּת（在店里）和 לְיַד הַחֲנוּת（在店旁）。把两个纸人放到相应的位置，再背对图告诉同伴自己在哪儿。 把同一个市场说两遍。אֲנִי בַּשּׁוּק 是「我在市场」，אֲנִי הוֹלֵךְ לַשּׁוּק 是「我要去市场」（男性说）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「太好了，我这就进去。」？",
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
              "hebrew": "כֵּן, בְּוַדַּאי.",
              "meaningZh": "可以，当然。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "把人物卡任选藏在店里或门旁。找到后用一句话确认。",
          "transferTask": "换成店内收银台和店外长椅。用「在……里面／旁边」说到双方地图上的点重合，再写下最后的位置。",
          "transferReference": "复现本课关键句「אֲנִי לְיַד הַחֲנוּת, בַּחוּץ.」，替换具体信息独立完成。"
        },
        {
          "id": "a1-11",
          "number": 11,
          "title": "走到街角该往哪边",
          "tag": "日常问答",
          "scenario": "达尼手中有地图，诺娅面对街角。按行人的朝向解释方向，听 לְכִי（你走，向女性说）。",
          "speakingFocus": "复用「左右方向词」。听到 שמאלה 向左转，听到 ישר 继续直走。用手比一次，再只用声音指路。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（走到街角该往哪边）。",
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
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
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
            }
          ],
          "dialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אֵיפֹה אַתְּ עַכְשָׁו?",
              "unpointed": "איפה את עכשו?",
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
              "unpointed": "מעלה, אני רואה את השלט.",
              "meaningZh": "太好了，我看见牌子了。",
              "hint": "מְעֻלֶּה, אֲנִי…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "旅客",
              "isLearner": false,
              "hebrew": "פֹּה יָמִינָה?",
              "unpointed": "פה ימינה?",
              "meaningZh": "这里右转？"
            },
            {
              "speaker": "向导",
              "isLearner": true,
              "hebrew": "עוֹד לֹא. יָשָׁר עַד הַפִּנָּה.",
              "unpointed": "עוד לא. ישר עד הפנה.",
              "meaningZh": "还不，直走到街角。",
              "hint": "עוֹד לֹא.…"
            },
            {
              "speaker": "旅客",
              "isLearner": false,
              "hebrew": "וּבַפִּנָּה יָמִינָה?",
              "unpointed": "ובפנה ימינה?",
              "meaningZh": "到街角再右转？"
            },
            {
              "speaker": "向导",
              "isLearner": true,
              "hebrew": "כֵּן, שָׁם.",
              "unpointed": "כן, שם.",
              "meaningZh": "对，在那里。",
              "hint": "כֵּן,…"
            }
          ],
          "grammarNote": "复用「左右方向词」。听到 שמאלה 向左转，听到 ישר 继续直走。用手比一次，再只用声音指路。 把同一个市场说两遍。אֲנִי בַּשּׁוּק 是「我在市场」，אֲנִי הוֹלֵךְ לַשּׁוּק 是「我要去市场」（男性说）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「往左，去市场？」？",
          "challengeOptions": [
            {
              "hebrew": "שְׂמֹאלָה, לַשּׁוּק?",
              "meaningZh": "往左，去市场？",
              "isCorrect": true
            },
            {
              "hebrew": "עִם חָלָב?",
              "meaningZh": "加奶吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כן, באיזו שעה?",
              "meaningZh": "好，几点？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "一人移动纸人，另一人只用口头提示纠正过早转弯。",
          "transferTask": "在纸上摆出街角、银行和车站；换起点后由学员指路。听者走错时，请他先复述刚听到的方向。",
          "transferReference": "复现本课关键句「בַּפִּנָּה, לְיַד הַבַּנְק.」，替换具体信息独立完成。"
        },
        {
          "id": "a1-12",
          "number": 12,
          "title": "给后来的人留路线",
          "tag": "日常问答",
          "scenario": "鲁特要去图书馆。达尼随后从市场出发，她得替他问清楚在哪儿转弯。",
          "speakingFocus": "复用「问车站的句型」。把目的地换成图书馆，区分 ב־ 和 ל־。先画箭头，再将箭头转成便条。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（给后来的人留路线）。",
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
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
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
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אַתְּ הוֹלֶכֶת לַסִּפְרִיָּה?",
              "unpointed": "את הולכת לספריה?",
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
              "speaker": "新同学",
              "isLearner": false,
              "hebrew": "מֵאֵיפֹה לָלֶכֶת?",
              "unpointed": "מאיפה ללכת?",
              "meaningZh": "从哪儿走？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "מֵהַבַּנְק.",
              "unpointed": "מהבנק.",
              "meaningZh": "从银行。",
              "hint": "מֵהַבַּנְק.…"
            },
            {
              "speaker": "新同学",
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
          "grammarNote": "复用「问车站的句型」。把目的地换成图书馆，区分 ב־ 和 ל־。先画箭头，再将箭头转成便条。 把同一个市场说两遍。אֲנִי בַּשּׁוּק 是「我在市场」，אֲנִי הוֹלֵךְ לַשּׁוּק 是「我要去市场」（男性说）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「没有，我在市场。」？",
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
              "hebrew": "את פנויה ביום שני בארבע?",
              "meaningZh": "你星期一四点有空吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "给只收到“右转”的同伴补起点和目的地，让他画出整条线。",
          "transferTask": "每人写一条含起点、转向和目的地的便条。第三人读后画线；如果只写了「向右」，须追问从哪里出发。",
          "transferReference": "复现本课关键句「אַתְּ הוֹלֶכֶת לַסִּפְרִיָּה?」，替换具体信息独立完成。"
        }
      ]
    },
    {
      "id": "a1-u04",
      "number": 4,
      "title": "我想点什么",
      "summary": "林和诺娅回到咖啡馆。这次要听清店员在问哪项选择，还要看菜单和小票。用同样的拼写 רוצה 对照林说的 רוֹצֶה 和诺娅说的 רוֹצָה。",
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
          "unpointed": "סכר",
          "transliteration": "סכר",
          "meaningZh": "糖"
        },
        {
          "hebrew": "עִם",
          "unpointed": "עם",
          "transliteration": "עם",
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
        "把自己的口味说成一对短语，如 עִם חָלָב、בְּלִי סֻכָּר。店员把其中一项说反时，只纠正那一项即可。"
      ],
      "unitTask": "点自己的饮品，听懂追问，核对小票。",
      "literacyTip": "ס ע פ צ：从 סוכר、עם、פה、צריך 找首字母。把 סֻכָּר 和 שׁוּק 中表示 u 的两种写法圈出。",
      "lessons": [
        {
          "id": "a1-13",
          "number": 13,
          "title": "先选饮品，再选大小",
          "tag": "日常问答",
          "scenario": "店里有大小两种杯子。林想喝咖啡，打算问过价钱再决定要哪一杯。",
          "speakingFocus": "复用「请 בבקשה」。用 קטן 或 גדול 选杯型。先指杯作答，再把大小说进订单。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（先选饮品，再选大小）。",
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
              "unpointed": "סכר",
              "transliteration": "סכר",
              "meaningZh": "糖"
            },
            {
              "hebrew": "עִם",
              "unpointed": "עם",
              "transliteration": "עם",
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
              "meaningZh": "我想要咖啡，谢谢。",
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
              "speaker": "顾客",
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
              "speaker": "顾客",
              "isLearner": false,
              "hebrew": "אָז קָטָן, בְּבַקָּשָׁה.",
              "unpointed": "אז קטן, בבקשה.",
              "meaningZh": "那要小杯，谢谢。"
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
          "grammarNote": "复用「请 בבקשה」。用 קטן 或 גדול 选杯型。先指杯作答，再把大小说进订单。 把自己的口味说成一对短语，如 עִם חָלָב、בְּלִי סֻכָּר。店员把其中一项说反时，只纠正那一项即可。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「大杯咖啡多少钱？」？",
          "challengeOptions": [
            {
              "hebrew": "כַּמָּה עוֹלֶה קָפֶה גָּדוֹל?",
              "meaningZh": "大杯咖啡多少钱？",
              "isCorrect": true
            },
            {
              "hebrew": "כֵּן, בְּוַדַּאי.",
              "meaningZh": "可以，当然。",
              "isCorrect": false
            },
            {
              "hebrew": "ליד בית הספר?",
              "meaningZh": "在学校旁边吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "顾客给自己留十或十三谢克尔。问清价格、选好杯型后，请店员贴上杯签。",
          "transferTask": "菜单写「קטן 9 / גדול 12」。学员有十谢克尔，自己问价、做选择。交换角色后把预算改成十三。",
          "transferReference": "复现本课关键句「אֲנִי רוֹצֶה קָפֶה, בְּבַקָּשָׁה.」，替换具体信息独立完成。"
        },
        {
          "id": "a1-14",
          "number": 14,
          "title": "加奶，不加糖",
          "tag": "日常问答",
          "scenario": "店员分两次追问。听到 עִם 或 בְּלִי 就在订单上做记号。",
          "speakingFocus": "复用「咖啡的大小」。把 עם 与 בלי 放在配料前。先勾选奶和糖，再合上表说完整偏好。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（加奶，不加糖）。",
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
              "unpointed": "סכר",
              "transliteration": "סכר",
              "meaningZh": "糖"
            },
            {
              "hebrew": "עִם",
              "unpointed": "עם",
              "transliteration": "עם",
              "meaningZh": "加"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אֲנִי רוֹצָה קָפֶה קָטָן.",
              "unpointed": "אני רוצה קפה קטן.",
              "meaningZh": "我想要一杯小咖啡。"
            },
            {
              "speaker": "店员",
              "isLearner": true,
              "hebrew": "עִם חָלָב?",
              "unpointed": "עם חלב?",
              "meaningZh": "加奶吗？",
              "hint": "עִם…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כֵּן, עִם קְצָת חָלָב.",
              "unpointed": "כן, עם קצת חלב.",
              "meaningZh": "嗯，加一点奶。"
            },
            {
              "speaker": "店员",
              "isLearner": true,
              "hebrew": "וְסֻכָּר?",
              "unpointed": "וסכר?",
              "meaningZh": "糖呢？",
              "hint": "וְסֻכָּר?…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בְּלִי סֻכָּר, תּוֹדָה.",
              "unpointed": "בלי סכר, תודה.",
              "meaningZh": "不加糖，谢谢。"
            },
            {
              "speaker": "店员",
              "isLearner": true,
              "hebrew": "בְּסֵדֶר. קָפֶה קָטָן עִם חָלָב, בְּלִי סֻכָּר.",
              "unpointed": "בסדר. קפה קטן עם חלב, בלי סכר.",
              "meaningZh": "好的，小杯咖啡，加奶，不加糖。",
              "hint": "בְּסֵדֶר. קָפֶה…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "עִם חָלָב וְסֻכָּר?",
              "unpointed": "עם חלב וסכר?",
              "meaningZh": "加奶加糖？"
            },
            {
              "speaker": "顾客",
              "isLearner": true,
              "hebrew": "עִם חָלָב, בְּלִי סֻכָּר.",
              "unpointed": "עם חלב, בלי סכר.",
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
          "grammarNote": "复用「咖啡的大小」。把 עם 与 בלי 放在配料前。先勾选奶和糖，再合上表说完整偏好。 把自己的口味说成一对短语，如 עִם חָלָב、בְּלִי סֻכָּר。店员把其中一项说反时，只纠正那一项即可。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「加奶吗？」？",
          "challengeOptions": [
            {
              "hebrew": "עִם חָלָב?",
              "meaningZh": "加奶吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כן, באיזו שעה?",
              "meaningZh": "好，几点？",
              "isCorrect": false
            },
            {
              "hebrew": "יום שישי בעשר, כמו תמיד?",
              "meaningZh": "和往常一样，星期五十点吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "顾客翻一张配料卡，店员听完勾选两项，再核对。",
          "transferTask": "学员自选是否加奶和糖，店员只看空白订单。记完复述，点单人确认或纠正。换角色再说一次 רוצה。",
          "transferReference": "复现本课关键句「עִם חָלָב?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-15",
          "number": 15,
          "title": "听名字来取杯",
          "tag": "日常问答",
          "scenario": "吧台有两杯饮品，林不能只凭杯子大小拿走。辨认 לִי（给我／我的）和 לְנוֹעָה（给诺娅）。",
          "speakingFocus": "复用「名字前的 ל־」。辨认 מוכן（好了）和 עוד רגע（再等一下）。先指已好的一杯，再告诉同伴哪杯要等。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（听名字来取杯）。",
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
              "unpointed": "סכר",
              "transliteration": "סכר",
              "meaningZh": "糖"
            },
            {
              "hebrew": "עִם",
              "unpointed": "עם",
              "transliteration": "עם",
              "meaningZh": "加"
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
          "grammarNote": "复用「名字前的 ל־」。辨认 מוכן（好了）和 עוד רגע（再等一下）。先指已好的一杯，再告诉同伴哪杯要等。 把自己的口味说成一对短语，如 עִם חָלָב、בְּלִי סֻכָּר。店员把其中一项说反时，只纠正那一项即可。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「对。那杯也好了吗？」？",
          "challengeOptions": [
            {
              "hebrew": "כֵּן. גַּם הוּא מוּכָן?",
              "meaningZh": "对。那杯也好了吗？",
              "isCorrect": true
            },
            {
              "hebrew": "את פנויה ביום שני בארבע?",
              "meaningZh": "你星期一四点有空吗？",
              "isCorrect": false
            },
            {
              "hebrew": "איפה המפתח שלי?",
              "meaningZh": "我的钥匙在哪儿？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "交换杯签的名字。只有名字和饮品都对上，才把杯子交出去。",
          "transferTask": "摆两张取杯签「לין · תה」「נועה · קפה」。店员自行决定哪杯先好。取杯人先核实名字与饮品，再告诉同伴还缺什么。",
          "transferReference": "复现本课关键句「תּוֹדָה. וְהַתֵּה לְנוֹעָה?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-16",
          "number": 16,
          "title": "看小票，结清这一单",
          "tag": "日常问答",
          "scenario": "诺娅只点了一杯茶。读小票上饮品旁的数量，决定要不要付钱。",
          "speakingFocus": "复用「多少钱 כמה עולה」。用 רק（只）纠正数量。先对数字，再遮住中文要求结账。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（看小票，结清这一单）。",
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
              "unpointed": "סכר",
              "transliteration": "סכר",
              "meaningZh": "糖"
            },
            {
              "hebrew": "עִם",
              "unpointed": "עם",
              "transliteration": "עם",
              "meaningZh": "加"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אֶפְשָׁר חֶשְׁבּוֹן, בְּבַקָּשָׁה?",
              "unpointed": "אפשר חשבון, בבקשה?",
              "meaningZh": "请给我账单，好吗？"
            },
            {
              "speaker": "店员",
              "isLearner": true,
              "hebrew": "כֵּן. שְׁתֵּי כּוֹסוֹת תֵּה, עֶשְׂרִים שְׁקָלִים.",
              "unpointed": "כן. שתי כוסות תה, עשרים שקלים.",
              "meaningZh": "好的，两杯茶，二十谢克尔。",
              "hint": "כֵּן. שְׁתֵּי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "רֶגַע, רַק כּוֹס אַחַת.",
              "unpointed": "רגע, רק כוס אחת.",
              "meaningZh": "等一下，只有一杯。"
            },
            {
              "speaker": "店员",
              "isLearner": true,
              "hebrew": "אַתְּ צוֹדֶקֶת. עֲשָׂרָה שְׁקָלִים.",
              "unpointed": "את צודקת. עשרה שקלים.",
              "meaningZh": "你说得对。十谢克尔。",
              "hint": "אַתְּ צוֹדֶקֶת.…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אֶפְשָׁר לְשַׁלֵּם בְּכַרְטִיס?",
              "unpointed": "אפשר לשלם בכרטיס?",
              "meaningZh": "可以刷卡吗？"
            },
            {
              "speaker": "店员",
              "isLearner": true,
              "hebrew": "כֵּן, בְּוַדַּאי.",
              "unpointed": "כן, בודאי.",
              "meaningZh": "可以，当然。",
              "hint": "כֵּן,…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "顾客",
              "isLearner": false,
              "hebrew": "שְׁנֵי קָפֶה? רָצִיתִי אֶחָד.",
              "unpointed": "שני קפה? רציתי אחד.",
              "meaningZh": "两杯咖啡？我要的是一杯。"
            },
            {
              "speaker": "店员",
              "isLearner": true,
              "hebrew": "נָכוֹן, קָפֶה אֶחָד.",
              "unpointed": "נכון, קפה אחד.",
              "meaningZh": "对，一杯咖啡。",
              "hint": "נָכוֹן, קָפֶה…"
            },
            {
              "speaker": "顾客",
              "isLearner": false,
              "hebrew": "כַּמָּה זֶה?",
              "unpointed": "כמה זה?",
              "meaningZh": "多少钱？"
            },
            {
              "speaker": "店员",
              "isLearner": true,
              "hebrew": "שְׁנֵים עָשָׂר שְׁקָלִים.",
              "unpointed": "שנים עשר שקלים.",
              "meaningZh": "十二谢克尔。",
              "hint": "שְׁנֵים עָשָׂר…"
            }
          ],
          "grammarNote": "复用「多少钱 כמה עולה」。用 רק（只）纠正数量。先对数字，再遮住中文要求结账。 把自己的口味说成一对短语，如 עִם חָלָב、בְּלִי סֻכָּר。店员把其中一项说反时，只纠正那一项即可。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「可以，当然。」？",
          "challengeOptions": [
            {
              "hebrew": "כֵּן, בְּוַדַּאי.",
              "meaningZh": "可以，当然。",
              "isCorrect": true
            },
            {
              "hebrew": "ליד בית הספר?",
              "meaningZh": "在学校旁边吗？",
              "isCorrect": false
            },
            {
              "hebrew": "בתיק שלי, ליד הדלת.",
              "meaningZh": "我包里，就在门边。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "按小票纠正多收的一杯，另一人擦掉一项后重报总额。",
          "transferTask": "独立点单。菜单「תה 10 / קפה 12」。点单人选饮品、答一次追问，店员自行决定小票是否多记一杯；双方以数量和金额相符结束。",
          "transferReference": "复现本课关键句「כֵּן. שְׁתֵּי כּוֹסוֹת תֵּה, עֶשְׂרִים שְׁקָלִים.」，替换具体信息独立完成。"
        }
      ]
    },
    {
      "id": "a1-u05",
      "number": 5,
      "title": "约朋友见面",
      "summary": "从两个人的日程中找出共同空档，再写一条对方照着就能赴约的短信。熟悉的姓名、日期和时间先尝试无点阅读。",
      "coreWords": [
        {
          "hebrew": "נִפָּגֵשׁ",
          "unpointed": "נפגש",
          "transliteration": "Nifgash",
          "meaningZh": "见面",
          "wordId": "nifgesh"
        },
        {
          "hebrew": "פָּנוּי / פְּנוּיָה",
          "unpointed": "פנוי / פנויה",
          "transliteration": "פנוי / פנויה",
          "meaningZh": "有空"
        },
        {
          "hebrew": "יוֹם שִׁשִּׁי",
          "unpointed": "יום ששי",
          "transliteration": "יום ששי",
          "meaningZh": "星期五"
        },
        {
          "hebrew": "כְּנִיסָה",
          "unpointed": "כניסה",
          "transliteration": "Kenisah",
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
        "נִפָּגֵשׁ בְּ…?（我们在……见好吗？）先整句使用。接时间可以说 בְּאַרְבַּע，接地点可以说 בַּפַּארְק。"
      ],
      "unitTask": "读懂邀约，协商时间和地点并回复。",
      "literacyTip": "ק ר ש ת：在 קפה、רחוב、שעה、תה 中指认四个首字母。把 שׁ（如 שָׁעָה）和 שׂ（如 שְׂמֹאל）配给听到的词。把 בְּשֶׁבַע 与无点的 בשבע 配对。",
      "lessons": [
        {
          "id": "a1-17",
          "number": 17,
          "title": "邀请中少了哪一项",
          "tag": "日常问答",
          "scenario": "诺娅只提到日期和地点。林要在日历上落笔，还缺一项信息。",
          "speakingFocus": "已经知道约在哪天、在哪儿，还差几点。试着用 באיזו שעה? 追问，把听到的时间记进日历。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（邀请中少了哪一项）。",
          "activeVocab": [
            {
              "hebrew": "נִפָּגֵשׁ",
              "unpointed": "נפגש",
              "transliteration": "Nifgash",
              "meaningZh": "见面",
              "wordId": "nifgesh"
            },
            {
              "hebrew": "פָּנוּי / פְּנוּיָה",
              "unpointed": "פנוי / פנויה",
              "transliteration": "פנוי / פנויה",
              "meaningZh": "有空"
            },
            {
              "hebrew": "יוֹם שִׁשִּׁי",
              "unpointed": "יום ששי",
              "transliteration": "יום ששי",
              "meaningZh": "星期五"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "כְּנִיסָה",
              "unpointed": "כניסה",
              "transliteration": "Kenisah",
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
              "hebrew": "ניפגש ביום שישי בבית הקפה?",
              "unpointed": "ניפגש ביום שישי בבית הקפה?",
              "meaningZh": "我们星期五在咖啡馆见好吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, באיזו שעה?",
              "unpointed": "כן, באיזו שעה?",
              "meaningZh": "好，几点？",
              "hint": "כן, באיזו…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בארבע. מתאים לך?",
              "unpointed": "בארבע. מתאים לך?",
              "meaningZh": "四点。你方便吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, אני פנוי אחר הצהריים. נתראה שם!",
              "unpointed": "כן, אני פנוי אחר הצהריים. נתראה שם!",
              "meaningZh": "可以，我下午有空。到时候见！",
              "hint": "כן, אני…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "受邀者",
              "isLearner": false,
              "hebrew": "בַּסִּפְרִיָּה בְּיוֹם שֵׁנִי?",
              "unpointed": "בספריה ביום שני?",
              "meaningZh": "周一在图书馆？"
            },
            {
              "speaker": "朋友",
              "isLearner": true,
              "hebrew": "כֵּן.",
              "unpointed": "כן.",
              "meaningZh": "对。",
              "hint": "כֵּן.…"
            },
            {
              "speaker": "受邀者",
              "isLearner": false,
              "hebrew": "בְּאֵיזוֹ שָׁעָה?",
              "unpointed": "באיזו שעה?",
              "meaningZh": "几点？"
            },
            {
              "speaker": "朋友",
              "isLearner": true,
              "hebrew": "בְּאַרְבַּע.",
              "unpointed": "בארבע.",
              "meaningZh": "四点。",
              "hint": "בְּאַרְבַּע.…"
            }
          ],
          "grammarNote": "已经知道约在哪天、在哪儿，还差几点。试着用 באיזו שעה? 追问，把听到的时间记进日历。 נִפָּגֵשׁ בְּ…?（我们在……见好吗？）先整句使用。接时间可以说 בְּאַרְבַּע，接地点可以说 בַּפַּארְק。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「好，几点？」？",
          "challengeOptions": [
            {
              "hebrew": "כן, באיזו שעה?",
              "meaningZh": "好，几点？",
              "isCorrect": true
            },
            {
              "hebrew": "יום שישי בעשר, כמו תמיד?",
              "meaningZh": "和往常一样，星期五十点吗？",
              "isCorrect": false
            },
            {
              "hebrew": "איפה לשים את הכיסא?",
              "meaningZh": "椅子放哪儿？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "发件人先藏起钟点，让对方主动问齐日历最后一格。",
          "transferTask": "读「ניפגש ביום שני בספרייה?」。盖住示范，写一句补问，再按同伴给的时间填好日历。",
          "transferReference": "复现本课关键句「כן, באיזו שעה?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-18",
          "number": 18,
          "title": "四点赶不及",
          "tag": "日常问答",
          "scenario": "一方知道下班时间，另一方知道自己最晚几点离开。协商时用 אֲבָל（但是）。",
          "speakingFocus": "听到对方四点还在上班，就用 אפשר ב…? 另约一个钟点。看看两人能在一起待多久。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（四点赶不及）。",
          "activeVocab": [
            {
              "hebrew": "נִפָּגֵשׁ",
              "unpointed": "נפגש",
              "transliteration": "Nifgash",
              "meaningZh": "见面",
              "wordId": "nifgesh"
            },
            {
              "hebrew": "פָּנוּי / פְּנוּיָה",
              "unpointed": "פנוי / פנויה",
              "transliteration": "פנוי / פנויה",
              "meaningZh": "有空"
            },
            {
              "hebrew": "יוֹם שִׁשִּׁי",
              "unpointed": "יום ששי",
              "transliteration": "יום ששי",
              "meaningZh": "星期五"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "כְּנִיסָה",
              "unpointed": "כניסה",
              "transliteration": "Kenisah",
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
              "speaker": "林",
              "isLearner": true,
              "hebrew": "את פנויה ביום שני בארבע?",
              "unpointed": "את פנויה ביום שני בארבע?",
              "meaningZh": "你星期一四点有空吗？",
              "hint": "את פנויה…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בארבע אני בעבודה. אפשר בחמש?",
              "unpointed": "בארבע אני בעבודה. אפשר בחמש?",
              "meaningZh": "四点我在上班。五点可以吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, אבל בשש אני צריך ללכת.",
              "unpointed": "כן, אבל בשש אני צריך ללכת.",
              "meaningZh": "可以，不过六点我就得走。",
              "hint": "כן, אבל…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אז יש לנו שעה. בבית הקפה?",
              "unpointed": "אז יש לנו שעה. בבית הקפה?",
              "meaningZh": "那我们有一个小时。在咖啡馆吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, בחמש בבית הקפה.",
              "unpointed": "כן, בחמש בבית הקפה.",
              "meaningZh": "对，五点在咖啡馆。",
              "hint": "כן, בחמש…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "מעולה, נתראה ביום שני.",
              "unpointed": "מעולה, נתראה ביום שני.",
              "meaningZh": "太好了，星期一见。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "朋友",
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
              "speaker": "朋友",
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
          "grammarNote": "听到对方四点还在上班，就用 אפשר ב…? 另约一个钟点。看看两人能在一起待多久。 נִפָּגֵשׁ בְּ…?（我们在……见好吗？）先整句使用。接时间可以说 בְּאַרְבַּע，接地点可以说 בַּפַּארְק。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「你星期一四点有空吗？」？",
          "challengeOptions": [
            {
              "hebrew": "את פנויה ביום שני בארבע?",
              "meaningZh": "你星期一四点有空吗？",
              "isCorrect": true
            },
            {
              "hebrew": "איפה המפתח שלי?",
              "meaningZh": "我的钥匙在哪儿？",
              "isCorrect": false
            },
            {
              "hebrew": "אפשר לכתוב לי את זה?",
              "meaningZh": "能帮我写下来吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "各自选一个最早能到的时间，两人读回同一时刻。",
          "transferTask": "甲只看「16:00–17:00 有空」，乙只看「16:30 起有空」。约一个双方都能到的时间；允许用 וחצי 表达半点。",
          "transferReference": "复现本课关键句「את פנויה ביום שני בארבע?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-19",
          "number": 19,
          "title": "约在哪一个入口",
          "tag": "日常问答",
          "scenario": "公园有两个入口。用地标补足「在入口」这条消息。",
          "speakingFocus": "复用「地点旁边 ליד」。用 מול（对面）缩小范围。先在图上找入口，再用声音描述它。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（约在哪一个入口）。",
          "activeVocab": [
            {
              "hebrew": "נִפָּגֵשׁ",
              "unpointed": "נפגש",
              "transliteration": "Nifgash",
              "meaningZh": "见面",
              "wordId": "nifgesh"
            },
            {
              "hebrew": "פָּנוּי / פְּנוּיָה",
              "unpointed": "פנוי / פנויה",
              "transliteration": "פנוי / פנויה",
              "meaningZh": "有空"
            },
            {
              "hebrew": "יוֹם שִׁשִּׁי",
              "unpointed": "יום ששי",
              "transliteration": "יום ששי",
              "meaningZh": "星期五"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "כְּנִיסָה",
              "unpointed": "כניסה",
              "transliteration": "Kenisah",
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
              "hebrew": "אני כבר בכניסה לפארק.",
              "unpointed": "אני כבר בכניסה לפארק.",
              "meaningZh": "我已经到公园入口了。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "ליד בית הספר?",
              "unpointed": "ליד בית הספר?",
              "meaningZh": "在学校旁边吗？",
              "hint": "ליד בית…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לא, מול התחנה. איפה אתה?",
              "unpointed": "לא, מול התחנה. איפה אתה?",
              "meaningZh": "不，在车站对面。你在哪儿？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אני ליד בית הספר. יש שתי כניסות!",
              "unpointed": "אני ליד בית הספר. יש שתי כניסות!",
              "meaningZh": "我在学校旁边。原来有两个入口！",
              "hint": "אני ליד…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אני מחכה כאן, מול התחנה.",
              "unpointed": "אני מחכה כאן, מול התחנה.",
              "meaningZh": "我就在这儿等，在车站对面。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בסדר, אני בא.",
              "unpointed": "בסדר, אני בא.",
              "meaningZh": "好，我这就来。",
              "hint": "בסדר, אני…"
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
          "grammarNote": "复用「地点旁边 ליד」。用 מול（对面）缩小范围。先在图上找入口，再用声音描述它。 נִפָּגֵשׁ בְּ…?（我们在……见好吗？）先整句使用。接时间可以说 בְּאַרְבַּע，接地点可以说 בַּפַּארְק。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「在学校旁边吗？」？",
          "challengeOptions": [
            {
              "hebrew": "ליד בית הספר?",
              "meaningZh": "在学校旁边吗？",
              "isCorrect": true
            },
            {
              "hebrew": "בתיק שלי, ליד הדלת.",
              "meaningZh": "我包里，就在门边。",
              "isCorrect": false
            },
            {
              "hebrew": "סליחה, יש פה עגבניות?",
              "meaningZh": "打扰一下，这儿有番茄吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "在简图上给两个入口各加一个地标。听到具体地标才放下人物卡。",
          "transferTask": "画出两个入口。两人暗选起点，交换消息后用笔标出最终会合处。若已在同一处，直接确认即可。",
          "transferReference": "复现本课关键句「ליד בית הספר?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-20",
          "number": 20,
          "title": "把改约的结果写给朋友",
          "tag": "日常问答",
          "scenario": "旧消息仍留在屏幕上。最后一条要让朋友知道何时、到哪里见面。",
          "speakingFocus": "复用「地点与整点」。听到 הפעם（这次）重新确认约定。先划掉旧时间，再从记忆写最新安排。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（把改约的结果写给朋友）。",
          "activeVocab": [
            {
              "hebrew": "נִפָּגֵשׁ",
              "unpointed": "נפגש",
              "transliteration": "Nifgash",
              "meaningZh": "见面",
              "wordId": "nifgesh"
            },
            {
              "hebrew": "פָּנוּי / פְּנוּיָה",
              "unpointed": "פנוי / פנויה",
              "transliteration": "פנוי / פנויה",
              "meaningZh": "有空"
            },
            {
              "hebrew": "יוֹם שִׁשִּׁי",
              "unpointed": "יום ששי",
              "transliteration": "יום ששי",
              "meaningZh": "星期五"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "כְּנִיסָה",
              "unpointed": "כניסה",
              "transliteration": "Kenisah",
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
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יום שישי בעשר, כמו תמיד?",
              "unpointed": "יום שישי בעשר, כמו תמיד?",
              "meaningZh": "和往常一样，星期五十点吗？",
              "hint": "יום שישי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "הפעם באחת עשרה. אפשר?",
              "unpointed": "הפעם באחת עשרה. אפשר?",
              "meaningZh": "这次十一点，可以吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן. שוב בפארק?",
              "unpointed": "כן. שוב בפארק?",
              "meaningZh": "可以。还在公园吗？",
              "hint": "כן. שוב…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לא, בבית הקפה ליד הפארק.",
              "unpointed": "לא, בבית הקפה ליד הפארק.",
              "meaningZh": "不，在公园旁的咖啡馆。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז ביום שישי באחת עשרה בבית הקפה ליד הפארק.",
              "unpointed": "אז ביום שישי באחת עשרה בבית הקפה ליד הפארק.",
              "meaningZh": "那就星期五十一点，在公园旁的咖啡馆。",
              "hint": "אז ביום…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בדיוק. נתראה שם!",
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
              "unpointed": "נפגש בשמונה?",
              "meaningZh": "八点见？",
              "hint": "נִפָּגֵשׁ…"
            },
            {
              "speaker": "朋友",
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
              "speaker": "朋友",
              "isLearner": false,
              "hebrew": "כֵּן, בְּיוֹם שְׁלִישִׁי בְּתֵשַׁע.",
              "unpointed": "כן, ביום שלישי בתשע.",
              "meaningZh": "对，周二九点。"
            }
          ],
          "grammarNote": "复用「地点与整点」。听到 הפעם（这次）重新确认约定。先划掉旧时间，再从记忆写最新安排。 נִפָּגֵשׁ בְּ…?（我们在……见好吗？）先整句使用。接时间可以说 בְּאַרְבַּע，接地点可以说 בַּפַּארְק。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「和往常一样，星期五十点吗？」？",
          "challengeOptions": [
            {
              "hebrew": "יום שישי בעשר, כמו תמיד?",
              "meaningZh": "和往常一样，星期五十点吗？",
              "isCorrect": true
            },
            {
              "hebrew": "איפה לשים את הכיסא?",
              "meaningZh": "椅子放哪儿？",
              "isCorrect": false
            },
            {
              "hebrew": "כן, חצי קילו מלפפונים.",
              "meaningZh": "还要半公斤黄瓜。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "向没听见改约的朋友说一句话，让他把星期、最后约定的时刻和地点填进日历。",
          "transferTask": "收到「ניפגש בשלישי בשמונה ליד התחנה?」。你九点才有空。写出新提议，搭档只读你们的消息填写星期、时间、地点。",
          "transferReference": "复现本课关键句「יום שישי בעשר, כמו תמיד?」，替换具体信息独立完成。"
        }
      ]
    },
    {
      "id": "a1-u06",
      "number": 6,
      "title": "在家里找东西",
      "summary": "从「东西在哪里」过渡到「谁的东西、现在放在哪里」。两个人看到的房间不同，要把位置说到能找到物品为止。",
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
          "unpointed": "שלחן",
          "transliteration": "שלחן",
          "meaningZh": "桌子"
        },
        {
          "hebrew": "מְגֵרָה",
          "unpointed": "מגרה",
          "transliteration": "מגרה",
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
          "unpointed": "כסא",
          "transliteration": "כסא",
          "meaningZh": "椅子"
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
        "同一把钥匙可以 עַל הַשֻּׁלְחָן（在桌上），也可以 בַּמְּגֵרָה（在抽屉里）。先选关系词，再加地点。"
      ],
      "unitTask": "按提示找到物品，在便条上说清放回的位置。",
      "literacyTip": "כ/ך、מ/ם、נ/ן、פ/ף、צ/ץ：从 איך、מים、כן、כסף、מיץ 圈出词尾形，配对同一字母的普通形。遮住范字写下「水、钱、果汁」三个词，再核对最后一笔。",
      "lessons": [
        {
          "id": "a1-21",
          "number": 21,
          "title": "桌上还是抽屉里",
          "tag": "生活实战",
          "scenario": "林要出门。诺娅在另一个房间，只能用话指路。比较 עַל（一物在另一物上）与 בְּ־（在里面）。",
          "speakingFocus": "复用「在哪里 איפה」。同一物品分别配 על 和 ב־。先把钥匙卡摆进去，再让同伴凭话寻找。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（桌上还是抽屉里）。",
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
              "unpointed": "שלחן",
              "transliteration": "שלחן",
              "meaningZh": "桌子"
            },
            {
              "hebrew": "מְגֵרָה",
              "unpointed": "מגרה",
              "transliteration": "מגרה",
              "meaningZh": "抽屉"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "מִטְבָּח",
              "unpointed": "מטבח",
              "transliteration": "Mitbach",
              "meaningZh": "厨房",
              "wordId": "mitbach"
            },
            {
              "hebrew": "כִּסֵּא",
              "unpointed": "כסא",
              "transliteration": "כסא",
              "meaningZh": "椅子"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "איפה המפתח שלי?",
              "unpointed": "איפה המפתח שלי?",
              "meaningZh": "我的钥匙在哪儿？",
              "hint": "איפה המפתח…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "על השולחן במטבח.",
              "unpointed": "על השולחן במטבח.",
              "meaningZh": "在厨房桌上。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יש שם רק ספר.",
              "unpointed": "יש שם רק ספר.",
              "meaningZh": "那儿只有一本书。",
              "hint": "יש שם…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אז אולי במגירה, ליד הכיסאות?",
              "unpointed": "אז אולי במגירה, ליד הכיסאות?",
              "meaningZh": "那也许在椅子旁边的抽屉里？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, הנה המפתח!",
              "unpointed": "כן, הנה המפתח!",
              "meaningZh": "对，钥匙在这儿！",
              "hint": "כן, הנה…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "יופי, אפשר לצאת.",
              "unpointed": "יופי, אפשר לצאת.",
              "meaningZh": "太好了，可以出门了。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "找钥匙的人",
              "isLearner": false,
              "hebrew": "הַמַּפְתֵּחַ עַל הַשֻּׁלְחָן?",
              "unpointed": "המפתח על השלחן?",
              "meaningZh": "钥匙在桌上？"
            },
            {
              "speaker": "室友",
              "isLearner": true,
              "hebrew": "לֹא, בַּמְּגֵרָה.",
              "unpointed": "לא, במגרה.",
              "meaningZh": "不，在抽屉。",
              "hint": "לֹא,…"
            },
            {
              "speaker": "找钥匙的人",
              "isLearner": false,
              "hebrew": "בַּמְּגֵרָה הַזֹּאת?",
              "unpointed": "במגרה הזאת?",
              "meaningZh": "这个抽屉？"
            },
            {
              "speaker": "室友",
              "isLearner": true,
              "hebrew": "כֵּן, הִנֵּה הוּא.",
              "unpointed": "כן, הנה הוא.",
              "meaningZh": "对，在这儿。",
              "hint": "כֵּן, הִנֵּה…"
            }
          ],
          "grammarNote": "复用「在哪里 איפה」。同一物品分别配 על 和 ב־。先把钥匙卡摆进去，再让同伴凭话寻找。 同一把钥匙可以 עַל הַשֻּׁלְחָן（在桌上），也可以 בַּמְּגֵרָה（在抽屉里）。先选关系词，再加地点。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「我的钥匙在哪儿？」？",
          "challengeOptions": [
            {
              "hebrew": "איפה המפתח שלי?",
              "meaningZh": "我的钥匙在哪儿？",
              "isCorrect": true
            },
            {
              "hebrew": "אפשר לכתוב לי את זה?",
              "meaningZh": "能帮我写下来吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כמה עולה קילו עגבניות?",
              "meaningZh": "一公斤番茄多少钱？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "先查一个空位置，再问第二处，找对才揭底。",
          "transferTask": "用一张桌面图和一只抽屉藏纸钥匙。找的人先说明已经看过哪里，再照第二条提示指出位置。",
          "transferReference": "复现本课关键句「איפה המפתח שלי?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-22",
          "number": 22,
          "title": "哪一个包是你的",
          "tag": "生活实战",
          "scenario": "门边有两个包，诺娅要把书放进正确的包里。辨认 שֶׁלִּי（我的）和颜色。",
          "speakingFocus": "有人问 איזה תיק?（哪个包？）时，用颜色回答。说 שלי כחול（我的是蓝色的），就能省掉已经提过的 תיק。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（哪一个包是你的）。",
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
              "unpointed": "שלחן",
              "transliteration": "שלחן",
              "meaningZh": "桌子"
            },
            {
              "hebrew": "מְגֵרָה",
              "unpointed": "מגרה",
              "transliteration": "מגרה",
              "meaningZh": "抽屉"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "מִטְבָּח",
              "unpointed": "מטבח",
              "transliteration": "Mitbach",
              "meaningZh": "厨房",
              "wordId": "mitbach"
            },
            {
              "hebrew": "כִּסֵּא",
              "unpointed": "כסא",
              "transliteration": "כסא",
              "meaningZh": "椅子"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לין, איפה לשים את הספר שלך?",
              "unpointed": "לין, איפה לשים את הספר שלך?",
              "meaningZh": "林，你的书放哪儿？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בתיק שלי, ליד הדלת.",
              "unpointed": "בתיק שלי, ליד הדלת.",
              "meaningZh": "我包里，就在门边。",
              "hint": "בתיק שלי,…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "איזה תיק? השחור?",
              "unpointed": "איזה תיק? השחור?",
              "meaningZh": "哪个包？黑色的吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לא, שלי כחול.",
              "unpointed": "לא, שלי כחול.",
              "meaningZh": "不是，我的是蓝色的。",
              "hint": "לא, שלי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "טוב, אני שמה אותו בתיק הכחול.",
              "unpointed": "טוב, אני שמה אותו בתיק הכחול.",
              "meaningZh": "好，我把书放进蓝包里。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "同桌",
              "isLearner": false,
              "hebrew": "הַתִּיק הַכָּחֹל שֶׁלְּךָ?",
              "unpointed": "התיק הכחל שלך?",
              "meaningZh": "蓝包是你的？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לֹא, הַשָּׁחֹר שֶׁלִּי.",
              "unpointed": "לא, השחר שלי.",
              "meaningZh": "不，黑的是我的。",
              "hint": "לֹא, הַשָּׁחֹר…"
            },
            {
              "speaker": "同桌",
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
          "grammarNote": "有人问 איזה תיק?（哪个包？）时，用颜色回答。说 שלי כחול（我的是蓝色的），就能省掉已经提过的 תיק。 同一把钥匙可以 עַל הַשֻּׁלְחָן（在桌上），也可以 בַּמְּגֵרָה（在抽屉里）。先选关系词，再加地点。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「我包里，就在门边。」？",
          "challengeOptions": [
            {
              "hebrew": "בתיק שלי, ליד הדלת.",
              "meaningZh": "我包里，就在门边。",
              "isCorrect": true
            },
            {
              "hebrew": "סליחה, יש פה עגבניות?",
              "meaningZh": "打扰一下，这儿有番茄吗？",
              "isCorrect": false
            },
            {
              "hebrew": "אפשר לשלם במזומן?",
              "meaningZh": "可以付现金吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "轮流换包的颜色和主人，让听者把书塞进对的包。",
          "transferTask": "给两只包着色，把归属对调。说明颜色、主人和书的位置，听的人将书卡放进对应的包。",
          "transferReference": "复现本课关键句「בתיק שלי, ליד הדלת.」，替换具体信息独立完成。"
        },
        {
          "id": "a1-23",
          "number": 23,
          "title": "把椅子搬到哪里",
          "tag": "生活实战",
          "scenario": "两人要在客厅读书。林搬椅子，诺娅选位置。听清目的地 לְיַד（到……旁边）。",
          "speakingFocus": "复用「地点旁边 ליד」。问 איפה לשים…? 确认放置点。先按指令挪动，再换角色发指令。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（把椅子搬到哪里）。",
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
              "unpointed": "שלחן",
              "transliteration": "שלחן",
              "meaningZh": "桌子"
            },
            {
              "hebrew": "מְגֵרָה",
              "unpointed": "מגרה",
              "transliteration": "מגרה",
              "meaningZh": "抽屉"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "מִטְבָּח",
              "unpointed": "מטבח",
              "transliteration": "Mitbach",
              "meaningZh": "厨房",
              "wordId": "mitbach"
            },
            {
              "hebrew": "כִּסֵּא",
              "unpointed": "כסא",
              "transliteration": "כסא",
              "meaningZh": "椅子"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "איפה לשים את הכיסא?",
              "unpointed": "איפה לשים את הכיסא?",
              "meaningZh": "椅子放哪儿？",
              "hint": "איפה לשים…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בסלון, ליד החלון.",
              "unpointed": "בסלון, ליד החלון.",
              "meaningZh": "客厅里，窗边。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כאן, ליד הדלת?",
              "unpointed": "כאן, ליד הדלת?",
              "meaningZh": "这儿，门边吗？",
              "hint": "כאן, ליד…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לא, ליד החלון. יש שם אור.",
              "unpointed": "לא, ליד החלון. יש שם אור.",
              "meaningZh": "不，窗边。那儿光线好。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כאן טוב?",
              "unpointed": "כאן טוב?",
              "meaningZh": "放这儿行吗？",
              "hint": "כאן…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כן, תודה!",
              "unpointed": "כן, תודה!",
              "meaningZh": "行，谢谢！"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "搬椅者",
              "isLearner": false,
              "hebrew": "לָשִׂים אֶת הַכִּסֵּא לְיַד הַדֶּלֶת?",
              "unpointed": "לשים את הכסא ליד הדלת?",
              "meaningZh": "把椅子放门旁吗？"
            },
            {
              "speaker": "室友",
              "isLearner": true,
              "hebrew": "לְיַד הַחַלּוֹן, בְּבַקָּשָׁה.",
              "unpointed": "ליד החלון, בבקשה.",
              "meaningZh": "请放窗旁。",
              "hint": "לְיַד הַחַלּוֹן,…"
            },
            {
              "speaker": "搬椅者",
              "isLearner": false,
              "hebrew": "פֹּה?",
              "unpointed": "פה?",
              "meaningZh": "这里？"
            },
            {
              "speaker": "室友",
              "isLearner": true,
              "hebrew": "כֵּן, פֹּה אֲנִי קוֹרֵאת.",
              "unpointed": "כן, פה אני קוראת.",
              "meaningZh": "对，我在这里读书。",
              "hint": "כֵּן, פֹּה…"
            }
          ],
          "grammarNote": "复用「地点旁边 ליד」。问 איפה לשים…? 确认放置点。先按指令挪动，再换角色发指令。 同一把钥匙可以 עַל הַשֻּׁלְחָן（在桌上），也可以 בַּמְּגֵרָה（在抽屉里）。先选关系词，再加地点。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「椅子放哪儿？」？",
          "challengeOptions": [
            {
              "hebrew": "איפה לשים את הכיסא?",
              "meaningZh": "椅子放哪儿？",
              "isCorrect": true
            },
            {
              "hebrew": "כן, חצי קילו מלפפונים.",
              "meaningZh": "还要半公斤黄瓜。",
              "isCorrect": false
            },
            {
              "hebrew": "אז רק חצי קילו, בבקשה.",
              "meaningZh": "那就请给我半公斤。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "按说话人想做的事摆椅子，再换成等人开门。",
          "transferTask": "在简图上标门和窗。甲选读书或等人开门，乙用希伯来语问椅子放哪儿并移动椅子卡。",
          "transferReference": "复现本课关键句「איפה לשים את הכיסא?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-24",
          "number": 24,
          "title": "给后来的人留张条",
          "tag": "生活实战",
          "scenario": "林稍后回家。纸条需要写明物品和最后的位置，让他拿了就能走。",
          "speakingFocus": "复用「物品及房间名」。用 עכשיו（现在）标记新位置。先说旧位置，再只写新位置。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（给后来的人留张条）。",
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
              "unpointed": "שלחן",
              "transliteration": "שלחן",
              "meaningZh": "桌子"
            },
            {
              "hebrew": "מְגֵרָה",
              "unpointed": "מגרה",
              "transliteration": "מגרה",
              "meaningZh": "抽屉"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "מִטְבָּח",
              "unpointed": "מטבח",
              "transliteration": "Mitbach",
              "meaningZh": "厨房",
              "wordId": "mitbach"
            },
            {
              "hebrew": "כִּסֵּא",
              "unpointed": "כסא",
              "transliteration": "כסא",
              "meaningZh": "椅子"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אני יוצאת. אתה צריך את המפתח?",
              "unpointed": "אני יוצאת. אתה צריך את המפתח?",
              "meaningZh": "我要出门了。你需要钥匙吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן. הוא עדיין בתיק?",
              "unpointed": "כן. הוא עדיין בתיק?",
              "meaningZh": "需要。它还在包里吗？",
              "hint": "כן. הוא…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לא, עכשיו הוא במגירה במטבח.",
              "unpointed": "לא, עכשיו הוא במגירה במטבח.",
              "meaningZh": "不，现在在厨房的抽屉里。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אפשר לכתוב לי את זה?",
              "unpointed": "אפשר לכתוב לי את זה?",
              "meaningZh": "能帮我写下来吗？",
              "hint": "אפשר לכתוב…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בטח. ״המפתח במגירה במטבח״.",
              "unpointed": "בטח. ״המפתח במגירה במטבח״.",
              "meaningZh": "当然。「钥匙在厨房抽屉里。」"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "读条人",
              "isLearner": false,
              "hebrew": "הַסֵּפֶר בַּמִּטְבָּח?",
              "unpointed": "הספר במטבח?",
              "meaningZh": "书在厨房？"
            },
            {
              "speaker": "留条人",
              "isLearner": true,
              "hebrew": "לֹא, בַּחֶדֶר.",
              "unpointed": "לא, בחדר.",
              "meaningZh": "不，在房间。",
              "hint": "לֹא,…"
            },
            {
              "speaker": "读条人",
              "isLearner": false,
              "hebrew": "עַל הַכִּסֵּא?",
              "unpointed": "על הכסא?",
              "meaningZh": "椅子上？"
            },
            {
              "speaker": "留条人",
              "isLearner": true,
              "hebrew": "כֵּן, עַל הַכִּסֵּא.",
              "unpointed": "כן, על הכסא.",
              "meaningZh": "对，在椅子上。",
              "hint": "כֵּן, עַל…"
            }
          ],
          "grammarNote": "复用「物品及房间名」。用 עכשיו（现在）标记新位置。先说旧位置，再只写新位置。 同一把钥匙可以 עַל הַשֻּׁלְחָן（在桌上），也可以 בַּמְּגֵרָה（在抽屉里）。先选关系词，再加地点。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「能帮我写下来吗？」？",
          "challengeOptions": [
            {
              "hebrew": "אפשר לכתוב לי את זה?",
              "meaningZh": "能帮我写下来吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כמה עולה קילו עגבניות?",
              "meaningZh": "一公斤番茄多少钱？",
              "isCorrect": false
            },
            {
              "hebrew": "אז עכשיו אני צריך סוודר?",
              "meaningZh": "那我现在需要毛衣吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "改用无点便条写房间和摆放处，请朋友独自找书。",
          "transferTask": "一人把书卡或钥匙卡移到两个房间之一，留一条无点便条后盖住图。另一人只读纸条，在空图上标物品，再揭图核对。",
          "transferReference": "复现本课关键句「כן. הוא עדיין בתיק?」，替换具体信息独立完成。"
        }
      ]
    },
    {
      "id": "a1-u07",
      "number": 7,
      "title": "去市场买菜",
      "summary": "带着同一张购物单，从问路练到结账。最后换个摊位，自己问价、决定买多少，也看看摊主找回的钱对不对。",
      "coreWords": [
        {
          "hebrew": "דּוּכָן",
          "unpointed": "דוכן",
          "transliteration": "דוכן",
          "meaningZh": "摊位"
        },
        {
          "hebrew": "עַגְבָנִיָּה",
          "unpointed": "עגבניה",
          "transliteration": "עגבניה",
          "meaningZh": "番茄"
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
          "transliteration": "חצי קילו",
          "meaningZh": "半公斤"
        },
        {
          "hebrew": "עֹדֶף",
          "unpointed": "עדף",
          "transliteration": "עדף",
          "meaningZh": "找零"
        }
      ],
      "keyExpressions": [
        "שְׁקָלִים 是「谢克尔」的复数形式。买菜时可以先说重量，再说品名，如 חֲצִי קִילוֹ תַּפּוּחִים（半公斤苹果）。"
      ],
      "unitTask": "独立买两样东西，核对重量、金额和找零。",
      "literacyTip": "כ/ך、מ/ם、נ/ן、פ/ף、צ/ץ：从 איך、מים、כן、כסף、מיץ 圈出词尾形，配对同一字母的普通形。遮住范字写下「水、钱、果汁」三个词，再核对最后一笔。",
      "lessons": [
        {
          "id": "a1-25",
          "number": 25,
          "title": "找到摊位",
          "tag": "生活实战",
          "scenario": "林看到的是水果，清单上先要买番茄。先打听有无，再凭地标找摊位。",
          "speakingFocus": "打听有没有番茄，可以问「יש פה עגבניות?」。要知道哪里有蔬菜，再问「איפה יש ירקות?」。换角色时把蔬菜换成水果。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（找到摊位）。",
          "activeVocab": [
            {
              "hebrew": "דּוּכָן",
              "unpointed": "דוכן",
              "transliteration": "דוכן",
              "meaningZh": "摊位"
            },
            {
              "hebrew": "עַגְבָנִיָּה",
              "unpointed": "עגבניה",
              "transliteration": "עגבניה",
              "meaningZh": "番茄"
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
              "hebrew": "תַּפּוּחַ",
              "unpointed": "תפוח",
              "transliteration": "Tapuach",
              "meaningZh": "苹果",
              "wordId": "tapuach"
            },
            {
              "hebrew": "חֲצִי קִילוֹ",
              "unpointed": "חצי קילו",
              "transliteration": "חצי קילו",
              "meaningZh": "半公斤"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "סליחה, יש פה עגבניות?",
              "unpointed": "סליחה, יש פה עגבניות?",
              "meaningZh": "打扰一下，这儿有番茄吗？",
              "hint": "סליחה, יש…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "כאן יש רק פירות.",
              "unpointed": "כאן יש רק פירות.",
              "meaningZh": "这儿只有水果。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "איפה יש ירקות?",
              "unpointed": "איפה יש ירקות?",
              "meaningZh": "哪里有蔬菜？",
              "hint": "איפה יש…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "בדוכן מול המאפייה.",
              "unpointed": "בדוכן מול המאפייה.",
              "meaningZh": "在面包店对面的摊位。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "מול המאפייה, לא ליד המאפייה?",
              "unpointed": "מול המאפייה, לא ליד המאפייה?",
              "meaningZh": "面包店对面，不是在它旁边，对吗？",
              "hint": "מול המאפייה,…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "נכון. שם יש גם מלפפונים.",
              "unpointed": "נכון. שם יש גם מלפפונים.",
              "meaningZh": "对。那儿还有黄瓜。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "顾客",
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
              "speaker": "顾客",
              "isLearner": false,
              "hebrew": "אֵיפֹה הַפֵּרוֹת?",
              "unpointed": "איפה הפרות?",
              "meaningZh": "水果在哪里？"
            },
            {
              "speaker": "摊主",
              "isLearner": true,
              "hebrew": "לְיַד הַמַּאֲפִיָּה.",
              "unpointed": "ליד המאפיה.",
              "meaningZh": "面包店旁。",
              "hint": "לְיַד…"
            }
          ],
          "grammarNote": "打听有没有番茄，可以问「יש פה עגבניות?」。要知道哪里有蔬菜，再问「איפה יש ירקות?」。换角色时把蔬菜换成水果。 שְׁקָלִים 是「谢克尔」的复数形式。买菜时可以先说重量，再说品名，如 חֲצִי קִילוֹ תַּפּוּחִים（半公斤苹果）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「打扰一下，这儿有番茄吗？」？",
          "challengeOptions": [
            {
              "hebrew": "סליחה, יש פה עגבניות?",
              "meaningZh": "打扰一下，这儿有番茄吗？",
              "isCorrect": true
            },
            {
              "hebrew": "אפשר לשלם במזומן?",
              "meaningZh": "可以付现金吗？",
              "isCorrect": false
            },
            {
              "hebrew": "נכון, והמטרייה למחר.",
              "meaningZh": "对，伞留到明天。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "摆错一次摊位牌，让顾客问清再指对新位置。",
          "transferTask": "两张牌写「פירות」「ירקות」，旁边画面包店。换成要买苹果的人，由他发问，最后指向正确的摊位。",
          "transferReference": "复现本课关键句「סליחה, יש פה עגבניות?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-26",
          "number": 26,
          "title": "要哪样、要多少",
          "tag": "生活实战",
          "scenario": "清单上有番茄和黄瓜。摊主复述重量时，留心要半公斤的是哪一样。",
          "speakingFocus": "复用「请给我…… בבקשה」。把 חצי 放在 קילו 前。先看重量卡说，再只凭购物清单下单。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（要哪样、要多少）。",
          "activeVocab": [
            {
              "hebrew": "דּוּכָן",
              "unpointed": "דוכן",
              "transliteration": "דוכן",
              "meaningZh": "摊位"
            },
            {
              "hebrew": "עַגְבָנִיָּה",
              "unpointed": "עגבניה",
              "transliteration": "עגבניה",
              "meaningZh": "番茄"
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
              "hebrew": "תַּפּוּחַ",
              "unpointed": "תפוח",
              "transliteration": "Tapuach",
              "meaningZh": "苹果",
              "wordId": "tapuach"
            },
            {
              "hebrew": "חֲצִי קִילוֹ",
              "unpointed": "חצי קילו",
              "transliteration": "חצי קילו",
              "meaningZh": "半公斤"
            }
          ],
          "dialogue": [
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "מה בשבילך?",
              "unpointed": "מה בשבילך?",
              "meaningZh": "你要点什么？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "קילו עגבניות, בבקשה.",
              "unpointed": "קילו עגבניות, בבקשה.",
              "meaningZh": "请给我一公斤番茄。",
              "hint": "קילו עגבניות,…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "ועוד משהו?",
              "unpointed": "ועוד משהו?",
              "meaningZh": "还要别的吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, חצי קילו מלפפונים.",
              "unpointed": "כן, חצי קילו מלפפונים.",
              "meaningZh": "还要半公斤黄瓜。",
              "hint": "כן, חצי…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "קילו עגבניות וחצי קילו מלפפונים, נכון?",
              "unpointed": "קילו עגבניות וחצי קילו מלפפונים, נכון?",
              "meaningZh": "一公斤番茄、半公斤黄瓜，对吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "נכון, תודה.",
              "unpointed": "נכון, תודה.",
              "meaningZh": "对，谢谢。",
              "hint": "נכון,…"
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
              "speaker": "买家",
              "isLearner": true,
              "hebrew": "חֲצִי קִילוֹ, בְּבַקָּשָׁה.",
              "unpointed": "חצי קילו, בבקשה.",
              "meaningZh": "半公斤，谢谢。",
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
              "speaker": "买家",
              "isLearner": true,
              "hebrew": "קִילוֹ אֶחָד.",
              "unpointed": "קילו אחד.",
              "meaningZh": "一公斤。",
              "hint": "קִילוֹ…"
            }
          ],
          "grammarNote": "复用「请给我…… בבקשה」。把 חצי 放在 קילו 前。先看重量卡说，再只凭购物清单下单。 שְׁקָלִים 是「谢克尔」的复数形式。买菜时可以先说重量，再说品名，如 חֲצִי קִילוֹ תַּפּוּחִים（半公斤苹果）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「还要半公斤黄瓜。」？",
          "challengeOptions": [
            {
              "hebrew": "כן, חצי קילו מלפפונים.",
              "meaningZh": "还要半公斤黄瓜。",
              "isCorrect": true
            },
            {
              "hebrew": "אז רק חצי קילו, בבקשה.",
              "meaningZh": "那就请给我半公斤。",
              "isCorrect": false
            },
            {
              "hebrew": "אפשר למדוד את המעיל העבה?",
              "meaningZh": "能试穿这件厚外套吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "只让买家看重量，把同伴复述错的一项纠正回来。",
          "transferTask": "买家看「番茄 ½ 公斤，黄瓜 1 公斤」，卖家看空秤单。买家说完，卖家复述两项，请买家核准重量。",
          "transferReference": "复现本课关键句「קילו עגבניות, בבקשה.」，替换具体信息独立完成。"
        },
        {
          "id": "a1-27",
          "number": 27,
          "title": "问价并核对总额",
          "tag": "生活实战",
          "scenario": "今日价签「番茄 8 ₪/公斤，黄瓜 12 ₪/公斤」。沿用示范采购单，听单价、算半价，再核总数。",
          "speakingFocus": "复用「咖啡馆问价」。用 כמה זה בסך הכול? 问总额。先分别读单价和重量，再不看算式报总价。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（问价并核对总额）。",
          "activeVocab": [
            {
              "hebrew": "דּוּכָן",
              "unpointed": "דוכן",
              "transliteration": "דוכן",
              "meaningZh": "摊位"
            },
            {
              "hebrew": "עַגְבָנִיָּה",
              "unpointed": "עגבניה",
              "transliteration": "עגבניה",
              "meaningZh": "番茄"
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
              "hebrew": "תַּפּוּחַ",
              "unpointed": "תפוח",
              "transliteration": "Tapuach",
              "meaningZh": "苹果",
              "wordId": "tapuach"
            },
            {
              "hebrew": "חֲצִי קִילוֹ",
              "unpointed": "חצי קילו",
              "transliteration": "חצי קילו",
              "meaningZh": "半公斤"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כמה עולה קילו עגבניות?",
              "unpointed": "כמה עולה קילו עגבניות?",
              "meaningZh": "一公斤番茄多少钱？",
              "hint": "כמה עולה…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "שמונה שקלים.",
              "unpointed": "שמונה שקלים.",
              "meaningZh": "八谢克尔。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "וכמה עולה חצי קילו מלפפונים?",
              "unpointed": "וכמה עולה חצי קילו מלפפונים?",
              "meaningZh": "那半公斤黄瓜多少钱？",
              "hint": "וכמה עולה…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "שישה שקלים. קילו עולה שנים עשר.",
              "unpointed": "שישה שקלים. קילו עולה שנים עשר.",
              "meaningZh": "六谢克尔。一公斤十二。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז כמה זה בסך הכול?",
              "unpointed": "אז כמה זה בסך הכול?",
              "meaningZh": "那一共多少钱？",
              "hint": "אז כמה…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "ארבעה עשר שקלים.",
              "unpointed": "ארבעה עשר שקלים.",
              "meaningZh": "十四谢克尔。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "买家",
              "isLearner": false,
              "hebrew": "אַרְבָּעָה שְׁקָלִים לַכֹּל?",
              "unpointed": "ארבעה שקלים לכל?",
              "meaningZh": "一共四谢克尔？"
            },
            {
              "speaker": "摊主",
              "isLearner": true,
              "hebrew": "לֹא, רַק לָעַגְבָנִיּוֹת.",
              "unpointed": "לא, רק לעגבניות.",
              "meaningZh": "不，只是番茄。",
              "hint": "לֹא, רַק…"
            },
            {
              "speaker": "买家",
              "isLearner": false,
              "hebrew": "אָז כַּמָּה הַכֹּל?",
              "unpointed": "אז כמה הכל?",
              "meaningZh": "那一共多少？"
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
          "grammarNote": "复用「咖啡馆问价」。用 כמה זה בסך הכול? 问总额。先分别读单价和重量，再不看算式报总价。 שְׁקָלִים 是「谢克尔」的复数形式。买菜时可以先说重量，再说品名，如 חֲצִי קִילוֹ תַּפּוּחִים（半公斤苹果）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「一公斤番茄多少钱？」？",
          "challengeOptions": [
            {
              "hebrew": "כמה עולה קילו עגבניות?",
              "meaningZh": "一公斤番茄多少钱？",
              "isCorrect": true
            },
            {
              "hebrew": "אז עכשיו אני צריך סוודר?",
              "meaningZh": "那我现在需要毛衣吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כתוב שיש רוח וקר ליד הים.",
              "meaningZh": "上面写着海边有风，天气冷。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "摆两张小计，顾客要听到全单金额才付款。",
          "transferTask": "沿用上一课练习的反向重量，按今日价签算出 4＋12，再向卖家核对。听见的是单价时，还要追问应付多少。",
          "transferReference": "复现本课关键句「כמה עולה קילו עגבניות?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-28",
          "number": 28,
          "title": "付现金，看看找回多少",
          "tag": "生活实战",
          "scenario": "应付十四，林给二十。两人各看一面钱卡，先把金额说出来。",
          "speakingFocus": "把 בכרטיס（刷卡）换成 במזומן（用现金）。听到 עודף（找零）时，算算找回的钱对不对。还需要袋子，可以问 אפשר גם שקית?。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（付现金，看看找回多少）。",
          "activeVocab": [
            {
              "hebrew": "דּוּכָן",
              "unpointed": "דוכן",
              "transliteration": "דוכן",
              "meaningZh": "摊位"
            },
            {
              "hebrew": "עַגְבָנִיָּה",
              "unpointed": "עגבניה",
              "transliteration": "עגבניה",
              "meaningZh": "番茄"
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
              "hebrew": "תַּפּוּחַ",
              "unpointed": "תפוח",
              "transliteration": "Tapuach",
              "meaningZh": "苹果",
              "wordId": "tapuach"
            },
            {
              "hebrew": "חֲצִי קִילוֹ",
              "unpointed": "חצי קילו",
              "transliteration": "חצי קילו",
              "meaningZh": "半公斤"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אפשר לשלם במזומן?",
              "unpointed": "אפשר לשלם במזומן?",
              "meaningZh": "可以付现金吗？",
              "hint": "אפשר לשלם…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "כן, ארבעה עשר שקלים, בבקשה.",
              "unpointed": "כן, ארבעה עשר שקלים, בבקשה.",
              "meaningZh": "可以，请付十四谢克尔。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "הנה עשרים.",
              "unpointed": "הנה עשרים.",
              "meaningZh": "给你二十。",
              "hint": "הנה…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "תודה. הנה שישה שקלים עודף.",
              "unpointed": "תודה. הנה שישה שקלים עודף.",
              "meaningZh": "谢谢，找你六谢克尔。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אפשר גם שקית?",
              "unpointed": "אפשר גם שקית?",
              "meaningZh": "也能给我一个袋子吗？",
              "hint": "אפשר גם…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "כן, הנה. יום טוב!",
              "unpointed": "כן, הנה. יום טוב!",
              "meaningZh": "可以，给你。祝你今天愉快！"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "买家",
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
              "speaker": "买家",
              "isLearner": false,
              "hebrew": "רֶגַע, זֶה שִׁשָּׁה עָשָׂר. הָעֹדֶף אַרְבָּעָה.",
              "unpointed": "רגע, זה ששה עשר. העדף ארבעה.",
              "meaningZh": "等一下，一共十六，应该找我四谢克尔。"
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
          "grammarNote": "把 בכרטיס（刷卡）换成 במזומן（用现金）。听到 עודף（找零）时，算算找回的钱对不对。还需要袋子，可以问 אפשר גם שקית?。 שְׁקָלִים 是「谢克尔」的复数形式。买菜时可以先说重量，再说品名，如 חֲצִי קִילוֹ תַּפּוּחִים（半公斤苹果）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「可以付现金吗？」？",
          "challengeOptions": [
            {
              "hebrew": "אפשר לשלם במזומן?",
              "meaningZh": "可以付现金吗？",
              "isCorrect": true
            },
            {
              "hebrew": "נכון, והמטרייה למחר.",
              "meaningZh": "对，伞留到明天。",
              "isCorrect": false
            },
            {
              "hebrew": "אני אוהב לקרוא. ואת?",
              "meaningZh": "我喜欢看书。你呢？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "一人摆零钱，另一人重算并确认。",
          "transferTask": "应付十六谢克尔，买家递二十。卖家自行决定找四谢克尔还是六谢克尔。买家看一眼零钱，如果金额不对，就告诉卖家应该找多少。",
          "transferReference": "复现本课关键句「אפשר לשלם במזומן?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-29",
          "number": 29,
          "title": "换摊位独立买一次",
          "tag": "生活实战",
          "scenario": "水果摊按公斤卖。诺娅只有十谢克尔，她得问价后自己决定重量。",
          "speakingFocus": "报上重量前，先问 כמה עולה קילו?（一公斤多少钱？）。听清回答再决定要半公斤还是一公斤。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（换摊位独立买一次）。",
          "activeVocab": [
            {
              "hebrew": "דּוּכָן",
              "unpointed": "דוכן",
              "transliteration": "דוכן",
              "meaningZh": "摊位"
            },
            {
              "hebrew": "עַגְבָנִיָּה",
              "unpointed": "עגבניה",
              "transliteration": "עגבניה",
              "meaningZh": "番茄"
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
              "hebrew": "תַּפּוּחַ",
              "unpointed": "תפוח",
              "transliteration": "Tapuach",
              "meaningZh": "苹果",
              "wordId": "tapuach"
            },
            {
              "hebrew": "חֲצִי קִילוֹ",
              "unpointed": "חצי קילו",
              "transliteration": "חצי קילו",
              "meaningZh": "半公斤"
            }
          ],
          "dialogue": [
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "תפוחים היום! כמה לשים לך?",
              "unpointed": "תפוחים היום! כמה לשים לך?",
              "meaningZh": "今天有苹果！给你称多少？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כמה עולה קילו?",
              "unpointed": "כמה עולה קילו?",
              "meaningZh": "一公斤多少钱？",
              "hint": "כמה עולה…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "שישה עשר שקלים.",
              "unpointed": "שישה עשר שקלים.",
              "meaningZh": "十六谢克尔。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אז רק חצי קילו, בבקשה.",
              "unpointed": "אז רק חצי קילו, בבקשה.",
              "meaningZh": "那就请给我半公斤。",
              "hint": "אז רק…"
            },
            {
              "speaker": "摊主",
              "isLearner": false,
              "hebrew": "הנה, שמונה שקלים.",
              "unpointed": "הנה, שמונה שקלים.",
              "meaningZh": "给，八谢克尔。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "הנה שמונה בדיוק. תודה!",
              "unpointed": "הנה שמונה בדיוק. תודה!",
              "meaningZh": "正好八谢克尔，给你。谢谢！",
              "hint": "הנה שמונה…"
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
              "speaker": "买家",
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
              "speaker": "买家",
              "isLearner": true,
              "hebrew": "הִנֵּה עֶשְׂרִים.",
              "unpointed": "הנה עשרים.",
              "meaningZh": "给你二十。",
              "hint": "הִנֵּה…"
            }
          ],
          "grammarNote": "报上重量前，先问 כמה עולה קילו?（一公斤多少钱？）。听清回答再决定要半公斤还是一公斤。 שְׁקָלִים 是「谢克尔」的复数形式。买菜时可以先说重量，再说品名，如 חֲצִי קִילוֹ תַּפּוּחִים（半公斤苹果）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「那就请给我半公斤。」？",
          "challengeOptions": [
            {
              "hebrew": "אז רק חצי קילו, בבקשה.",
              "meaningZh": "那就请给我半公斤。",
              "isCorrect": true
            },
            {
              "hebrew": "אפשר למדוד את המעיל העבה?",
              "meaningZh": "能试穿这件厚外套吗？",
              "isCorrect": false
            },
            {
              "hebrew": "אז נראה משחק ביחד בשישי?",
              "meaningZh": "那我们星期五一起看场比赛吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "买家递出二十谢克尔后，摊主接着说，边数零钱边告诉买家找多少。",
          "transferTask": "分开看卡。买家要用 20 ₪ 买苹果和番茄各半公斤；卖家看「תפוחים 18 / עגבניות 8」每公斤价签。走完询问、称重、确认、付款，最后打开两张卡核对 13 ₪、找零 7 ₪。",
          "transferReference": "复现本课关键句「כמה עולה קילו?」，替换具体信息独立完成。"
        }
      ]
    },
    {
      "id": "a1-u08",
      "number": 8,
      "title": "看天气挑衣服",
      "summary": "同一天的天气也会变。先找出说的是早晨还是晚上，再替具体的人挑衣物，最后独立读一条出门提醒。",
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
          "unpointed": "סודר",
          "transliteration": "סודר",
          "meaningZh": "毛衣"
        },
        {
          "hebrew": "מִטְרִיָּה",
          "unpointed": "מטריה",
          "transliteration": "מטריה",
          "meaningZh": "雨伞"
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
        "谈环境用 חַם הַיּוֹם（今天热）。指某样衣物则说 הַמְּעִיל חַם（外套暖和）。"
      ],
      "unitTask": "根据分时段的天气信息挑衣物，再提醒同伴。",
      "literacyTip": "有点熟词过渡到无点短句：把 חַם、סֵפֶר、מִיץ、יוֹם、שׁוּק 读给同伴，再给无点词卡配音。读 אני רוצה מים 时用角色判断 רוצה 的读音。熟悉的词直接放回短信，新词可暂看单元词卡。",
      "lessons": [
        {
          "id": "a1-30",
          "number": 30,
          "title": "早上冷，下午呢",
          "tag": "生活实战",
          "scenario": "林从家里看见阳光。诺娅已在街上，两人掌握的线索不同。",
          "speakingFocus": "复用「早上和晚上」。听 קר/חם，再认时段词。先排早晚卡，再用一句话描述想穿的衣物。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（早上冷，下午呢）。",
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
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "מְעִיל",
              "unpointed": "מעיל",
              "transliteration": "Meil",
              "meaningZh": "外套",
              "wordId": "meil"
            },
            {
              "hebrew": "סְוֶדֶר",
              "unpointed": "סודר",
              "transliteration": "סודר",
              "meaningZh": "毛衣"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יש שמש. חם בחוץ?",
              "unpointed": "יש שמש. חם בחוץ?",
              "meaningZh": "出太阳了。外面热吗？",
              "hint": "יש שמש.…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לא, עדיין קר.",
              "unpointed": "לא, עדיין קר.",
              "meaningZh": "不热，外面还冷。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "גם בצהריים יהיה קר?",
              "unpointed": "גם בצהריים יהיה קר?",
              "meaningZh": "中午也会冷吗？",
              "hint": "גם בצהריים…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לא, בצהריים יהיה חם.",
              "unpointed": "לא, בצהריים יהיה חם.",
              "meaningZh": "不会，中午会热。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז עכשיו אני צריך סוודר?",
              "unpointed": "אז עכשיו אני צריך סוודר?",
              "meaningZh": "那我现在需要毛衣吗？",
              "hint": "אז עכשיו…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כן, ובצהריים אפשר להוריד אותו.",
              "unpointed": "כן, ובצהריים אפשר להוריד אותו.",
              "meaningZh": "嗯，中午可以脱掉。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "同行人",
              "isLearner": false,
              "hebrew": "קר בבוקר?",
              "unpointed": "קר בבוקר?",
              "meaningZh": "早上冷吗？"
            },
            {
              "speaker": "朋友",
              "isLearner": true,
              "hebrew": "לא, בבוקר חם.",
              "unpointed": "לא, בבוקר חם.",
              "meaningZh": "不，早上热。",
              "hint": "לא, בבוקר…"
            },
            {
              "speaker": "同行人",
              "isLearner": false,
              "hebrew": "ובערב?",
              "unpointed": "ובערב?",
              "meaningZh": "晚上呢？"
            },
            {
              "speaker": "朋友",
              "isLearner": true,
              "hebrew": "בערב קר. קח מעיל.",
              "unpointed": "בערב קר. קח מעיל.",
              "meaningZh": "晚上冷，带外套。",
              "hint": "בערב קר.…"
            }
          ],
          "grammarNote": "复用「早上和晚上」。听 קר/חם，再认时段词。先排早晚卡，再用一句话描述想穿的衣物。 谈环境用 חַם הַיּוֹם（今天热）。指某样衣物则说 הַמְּעִיל חַם（外套暖和）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「那我现在需要毛衣吗？」？",
          "challengeOptions": [
            {
              "hebrew": "אז עכשיו אני צריך סוודר?",
              "meaningZh": "那我现在需要毛衣吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כתוב שיש רוח וקר ליד הים.",
              "meaningZh": "上面写着海边有风，天气冷。",
              "isCorrect": false
            },
            {
              "hebrew": "כן, יש כיסא ליד החלון.",
              "meaningZh": "可以，窗边有椅子。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "同伴换出门时段，听者只拿那个时段要用的衣物。",
          "transferTask": "听同伴读「בבוקר חם, בערב קר」。分别给早晚配衣物，并说出自己几点出门、那时冷还是热。",
          "transferReference": "复现本课关键句「יש שמש. חם בחוץ?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-31",
          "number": 31,
          "title": "带伞还是带太阳镜",
          "tag": "生活实战",
          "scenario": "两人看相邻两天的天气卡。出门前要确认讨论的是哪一天。",
          "speakingFocus": "复用「今天、明天」。用 היום 或 מחר 给天气定位。先指天气卡，再只听时间选伞或太阳镜。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（带伞还是带太阳镜）。",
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
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "מְעִיל",
              "unpointed": "מעיל",
              "transliteration": "Meil",
              "meaningZh": "外套",
              "wordId": "meil"
            },
            {
              "hebrew": "סְוֶדֶר",
              "unpointed": "סודר",
              "transliteration": "סודר",
              "meaningZh": "毛衣"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לקחת מטרייה לטיול?",
              "unpointed": "לקחת מטרייה לטיול?",
              "meaningZh": "出去玩要带伞吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, כתוב שיש גשם.",
              "unpointed": "כן, כתוב שיש גשם.",
              "meaningZh": "要，写着有雨。",
              "hint": "כן, כתוב…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "רגע, זה היום או מחר?",
              "unpointed": "רגע, זה היום או מחר?",
              "meaningZh": "等一下，那是今天还是明天？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אה, הגשם מחר. היום יש שמש.",
              "unpointed": "אה, הגשם מחר. היום יש שמש.",
              "meaningZh": "哦，雨是明天的。今天有太阳。",
              "hint": "אה, הגשם…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אז היום אני לוקחת משקפי שמש.",
              "unpointed": "אז היום אני לוקחת משקפי שמש.",
              "meaningZh": "那我今天带太阳镜。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "נכון, והמטרייה למחר.",
              "unpointed": "נכון, והמטרייה למחר.",
              "meaningZh": "对，伞留到明天。",
              "hint": "נכון, והמטרייה…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "朋友",
              "isLearner": false,
              "hebrew": "היום צריך מטרייה?",
              "unpointed": "היום צריך מטרייה?",
              "meaningZh": "今天需要伞吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, היום גשם.",
              "unpointed": "כן, היום גשם.",
              "meaningZh": "对，今天下雨。",
              "hint": "כן, היום…"
            },
            {
              "speaker": "朋友",
              "isLearner": false,
              "hebrew": "ומחר?",
              "unpointed": "ומחר?",
              "meaningZh": "明天呢？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "מחר שמש.",
              "unpointed": "מחר שמש.",
              "meaningZh": "明天晴。",
              "hint": "מחר…"
            }
          ],
          "grammarNote": "复用「今天、明天」。用 היום 或 מחר 给天气定位。先指天气卡，再只听时间选伞或太阳镜。 谈环境用 חַם הַיּוֹם（今天热）。指某样衣物则说 הַמְּעִיל חַם（外套暖和）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「对，伞留到明天。」？",
          "challengeOptions": [
            {
              "hebrew": "נכון, והמטרייה למחר.",
              "meaningZh": "对，伞留到明天。",
              "isCorrect": true
            },
            {
              "hebrew": "אני אוהב לקרוא. ואת?",
              "meaningZh": "我喜欢看书。你呢？",
              "isCorrect": false
            },
            {
              "hebrew": "אז ניפגש בכניסה ברבע לשבע?",
              "meaningZh": "那我们六点四十五在入口见好吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "交换天气图，只凭口述给两个日子各配一件物品。",
          "transferTask": "读两行「היום — גשם / מחר — שמש」。邀请方自己决定今天还是明天出发，听的人选物品，再用一句话解释。",
          "transferReference": "复现本课关键句「כן, כתוב שיש גשם.」，替换具体信息独立完成。"
        },
        {
          "id": "a1-32",
          "number": 32,
          "title": "试穿哪一件外套",
          "tag": "生活实战",
          "scenario": "薄外套便于携带，厚外套更暖。诺娅需要一件夜里穿的衣服。",
          "speakingFocus": "复用「小杯、大杯的形容词」。用 דק/עבה 描述厚薄。先摸或指衣物，再自己提出试穿哪件。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（试穿哪一件外套）。",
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
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "מְעִיל",
              "unpointed": "מעיל",
              "transliteration": "Meil",
              "meaningZh": "外套",
              "wordId": "meil"
            },
            {
              "hebrew": "סְוֶדֶר",
              "unpointed": "סודר",
              "transliteration": "סודר",
              "meaningZh": "毛衣"
            }
          ],
          "dialogue": [
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "את מחפשת מעיל?",
              "unpointed": "את מחפשת מעיל?",
              "meaningZh": "你在找外套吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כן, לערב. קר בחוץ.",
              "unpointed": "כן, לערב. קר בחוץ.",
              "meaningZh": "是的，晚上穿。外面冷。",
              "hint": "כן, לערב.…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "יש מעיל דק ויש מעיל עבה.",
              "unpointed": "יש מעיל דק ויש מעיל עבה.",
              "meaningZh": "有薄外套，也有厚外套。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אפשר למדוד את המעיל העבה?",
              "unpointed": "אפשר למדוד את המעיל העבה?",
              "meaningZh": "能试穿这件厚外套吗？",
              "hint": "אפשר למדוד…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "בטח, בבקשה.",
              "unpointed": "בטח, בבקשה.",
              "meaningZh": "当然，给你。"
            },
            {
              "speaker": "诺娅（试穿后）",
              "isLearner": true,
              "hebrew": "הוא נוח וחם. כמה הוא עולה?",
              "unpointed": "הוא נוח וחם. כמה הוא עולה?",
              "meaningZh": "穿着舒服，也暖和。多少钱？",
              "hint": "הוא נוח…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "מאה שקלים.",
              "unpointed": "מאה שקלים.",
              "meaningZh": "一百谢克尔。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "顾客",
              "isLearner": false,
              "hebrew": "אפשר למדוד את המעיל הזה?",
              "unpointed": "אפשר למדוד את המעיל הזה?",
              "meaningZh": "可以试这件外套吗？"
            },
            {
              "speaker": "店员",
              "isLearner": true,
              "hebrew": "את הדק?",
              "unpointed": "את הדק?",
              "meaningZh": "薄的？",
              "hint": "את…"
            },
            {
              "speaker": "顾客",
              "isLearner": false,
              "hebrew": "לא, את העבה. קר בערב.",
              "unpointed": "לא, את העבה. קר בערב.",
              "meaningZh": "不，厚的。晚上冷。"
            },
            {
              "speaker": "店员",
              "isLearner": true,
              "hebrew": "בבקשה.",
              "unpointed": "בבקשה.",
              "meaningZh": "给你。",
              "hint": "בבקשה.…"
            }
          ],
          "grammarNote": "复用「小杯、大杯的形容词」。用 דק/עבה 描述厚薄。先摸或指衣物，再自己提出试穿哪件。 谈环境用 חַם הַיּוֹם（今天热）。指某样衣物则说 הַמְּעִיל חַם（外套暖和）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「能试穿这件厚外套吗？」？",
          "challengeOptions": [
            {
              "hebrew": "אפשר למדוד את המעיל העבה?",
              "meaningZh": "能试穿这件厚外套吗？",
              "isCorrect": true
            },
            {
              "hebrew": "אז נראה משחק ביחד בשישי?",
              "meaningZh": "那我们星期五一起看场比赛吗？",
              "isCorrect": false
            },
            {
              "hebrew": "את רוצה לשבת ליד הדלת?",
              "meaningZh": "你想坐到门边吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "秘密选择穿衣时段，店员根据要求递衣物。",
          "transferTask": "买家抽「暖和的下午／寒冷的夜晚」。卖家展示标有 דק 和 עבה 的衣物卡。买家挑一件，并复用「אפשר למדוד…?」。",
          "transferReference": "复现本课关键句「כן, לערב. קר בחוץ.」，替换具体信息独立完成。"
        },
        {
          "id": "a1-33",
          "number": 33,
          "title": "把穿衣提醒发给朋友",
          "tag": "生活实战",
          "scenario": "明早先到海边散步。林看到天气提醒，要把关键信息传给没读过它的人。",
          "speakingFocus": "复用「地点旁边 ליד」。用 יש רוח（有风）把天气加进留言。先说给伙伴听，再盖住词卡写。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（把穿衣提醒发给朋友）。",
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
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "מְעִיל",
              "unpointed": "מעיל",
              "transliteration": "Meil",
              "meaningZh": "外套",
              "wordId": "meil"
            },
            {
              "hebrew": "סְוֶדֶר",
              "unpointed": "סודר",
              "transliteration": "סודר",
              "meaningZh": "毛衣"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "מחר בבוקר נלך לים?",
              "unpointed": "מחר בבוקר נלך לים?",
              "meaningZh": "明早去海边吗？",
              "hint": "מחר בבוקר…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כן. מה מזג האוויר מחר?",
              "unpointed": "כן. מה מזג האוויר מחר?",
              "meaningZh": "好。明天天气怎么样？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כתוב שיש רוח וקר ליד הים.",
              "unpointed": "כתוב שיש רוח וקר ליד הים.",
              "meaningZh": "上面写着海边有风，天气冷。",
              "hint": "כתוב שיש…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אז לקחת מעיל?",
              "unpointed": "אז לקחת מעיל?",
              "meaningZh": "那要带外套吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, תביאי מעיל.",
              "unpointed": "כן, תביאי מעיל.",
              "meaningZh": "对，你带件外套吧。",
              "hint": "כן, תביאי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בסדר, המעיל כבר בתיק.",
              "unpointed": "בסדר, המעיל כבר בתיק.",
              "meaningZh": "好，外套已经在包里了。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "收信人",
              "isLearner": false,
              "hebrew": "מחר יהיה חם?",
              "unpointed": "מחר יהיה חם?",
              "meaningZh": "明天会热吗？"
            },
            {
              "speaker": "朋友",
              "isLearner": true,
              "hebrew": "בבוקר כן, אבל בערב יש גשם ורוח.",
              "unpointed": "בבוקר כן, אבל בערב יש גשם ורוח.",
              "meaningZh": "早上会热，不过晚上有风有雨。",
              "hint": "בבוקר כן,…"
            },
            {
              "speaker": "收信人",
              "isLearner": false,
              "hebrew": "אז לקחת מעיל?",
              "unpointed": "אז לקחת מעיל?",
              "meaningZh": "那带外套？"
            },
            {
              "speaker": "朋友",
              "isLearner": true,
              "hebrew": "כן, וגם מטרייה.",
              "unpointed": "כן, וגם מטרייה.",
              "meaningZh": "对，也带伞。",
              "hint": "כן, וגם…"
            }
          ],
          "grammarNote": "复用「地点旁边 ליד」。用 יש רוח（有风）把天气加进留言。先说给伙伴听，再盖住词卡写。 谈环境用 חַם הַיּוֹם（今天热）。指某样衣物则说 הַמְּעִיל חַם（外套暖和）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「上面写着海边有风，天气冷。」？",
          "challengeOptions": [
            {
              "hebrew": "כתוב שיש רוח וקר ליד הים.",
              "meaningZh": "上面写着海边有风，天气冷。",
              "isCorrect": true
            },
            {
              "hebrew": "כן, יש כיסא ליד החלון.",
              "meaningZh": "可以，窗边有椅子。",
              "isCorrect": false
            },
            {
              "hebrew": "כן, וקצת שקט, בבקשה.",
              "meaningZh": "想，也想安静一会儿。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "把天气改掉，再发一句消息让收件人重新装包。",
          "transferTask": "独立读「בערב גשם ורוח」。包里只有太阳镜、伞和外套三样可选。写一条给同行人的消息，提到天气和至少一样该带的物品。",
          "transferReference": "复现本课关键句「מחר בבוקר נלך לים?」，替换具体信息独立完成。"
        }
      ]
    },
    {
      "id": "a1-u09",
      "number": 9,
      "title": "说说我的爱好",
      "summary": "同样是喜欢足球，一个人可能想看比赛，另一个人想上场踢。问出对方喜欢怎么过周末，再约着一起做件事。",
      "coreWords": [
        {
          "hebrew": "אוֹהֵב / אוֹהֶבֶת",
          "unpointed": "אוהב / אוהבת",
          "transliteration": "אוהב / אוהבת",
          "meaningZh": "喜欢"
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
          "unpointed": "לשמע",
          "transliteration": "לשמע",
          "meaningZh": "听"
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
          "transliteration": "הופעה",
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
        "男学员说 אֲנִי אוֹהֵב לִקְרוֹא，女学员说 אֲנִי אוֹהֶבֶת לִקְרוֹא。「喜欢」随说话人变化，后面的「读」都用 לִקְרוֹא。"
      ],
      "unitTask": "问出一项共同兴趣，再敲定一个活动。",
      "literacyTip": "有点熟词过渡到无点短句：把 חַם、סֵפֶר、מִיץ、יוֹם、שׁוּק 读给同伴，再给无点词卡配音。读 אני רוצה מים 时用角色判断 רוצה 的读音。熟悉的词直接放回短信，新词可暂看单元词卡。",
      "lessons": [
        {
          "id": "a1-34",
          "number": 34,
          "title": "读书还是听音乐",
          "tag": "综合交流",
          "scenario": "新同桌想找到一个共同话题。留意 אוהב 或 אוהבת 后面的动作保持原形。",
          "speakingFocus": "复用「个人信息后的 ואת/ואתה」。用 אוהב/אוהבת 加动作。先模仿一种兴趣，再问同伴喜欢什么。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（读书还是听音乐）。",
          "activeVocab": [
            {
              "hebrew": "אוֹהֵב / אוֹהֶבֶת",
              "unpointed": "אוהב / אוהבת",
              "transliteration": "אוהב / אוהבת",
              "meaningZh": "喜欢"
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
              "unpointed": "לשמע",
              "transliteration": "לשמע",
              "meaningZh": "听"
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
              "transliteration": "הופעה",
              "meaningZh": "演出"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "מה אתה אוהב לעשות בערב?",
              "unpointed": "מה אתה אוהב לעשות בערב?",
              "meaningZh": "晚上你喜欢做什么？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אני אוהב לקרוא. ואת?",
              "unpointed": "אני אוהב לקרוא. ואת?",
              "meaningZh": "我喜欢看书。你呢？",
              "hint": "אני אוהב…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אני אוהבת לשמוע מוזיקה.",
              "unpointed": "אני אוהבת לשמוע מוזיקה.",
              "meaningZh": "我喜欢听音乐。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "גם אני! איזו מוזיקה את אוהבת?",
              "unpointed": "גם אני! איזו מוזיקה את אוהבת?",
              "meaningZh": "我也是！你喜欢什么音乐？",
              "hint": "גם אני!…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אני אוהבת ג׳אז. גם אתה?",
              "unpointed": "אני אוהבת ג׳אז. גם אתה?",
              "meaningZh": "我喜欢爵士乐。你也喜欢吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, במיוחד בערב.",
              "unpointed": "כן, במיוחד בערב.",
              "meaningZh": "对，尤其是晚上。",
              "hint": "כן, במיוחד…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "את אוהבת לקרוא?",
              "unpointed": "את אוהבת לקרוא?",
              "meaningZh": "你喜欢读书吗？",
              "hint": "את אוהבת…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כן, וגם מוזיקה.",
              "unpointed": "כן, וגם מוזיקה.",
              "meaningZh": "喜欢，也喜欢音乐。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "איזו מוזיקה?",
              "unpointed": "איזו מוזיקה?",
              "meaningZh": "哪种音乐？",
              "hint": "איזו…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אני אוהבת מוזיקה שקטה.",
              "unpointed": "אני אוהבת מוזיקה שקטה.",
              "meaningZh": "我喜欢安静的音乐。"
            }
          ],
          "grammarNote": "复用「个人信息后的 ואת/ואתה」。用 אוהב/אוהבת 加动作。先模仿一种兴趣，再问同伴喜欢什么。 男学员说 אֲנִי אוֹהֵב לִקְרוֹא，女学员说 אֲנִי אוֹהֶבֶת לִקְרוֹא。「喜欢」随说话人变化，后面的「读」都用 לִקְרוֹא。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「我喜欢看书。你呢？」？",
          "challengeOptions": [
            {
              "hebrew": "אני אוהב לקרוא. ואת?",
              "meaningZh": "我喜欢看书。你呢？",
              "isCorrect": true
            },
            {
              "hebrew": "אז ניפגש בכניסה ברבע לשבע?",
              "meaningZh": "那我们六点四十五在入口见好吗？",
              "isCorrect": false
            },
            {
              "hebrew": "מצוין, אני רוצה לנוח שם.",
              "meaningZh": "太好了，我想在那儿休息。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "一人只说兴趣，另一人主动追问一个细节再记下。",
          "transferTask": "各暗选「阅读／音乐／两者」和一个细节。先交换兴趣，至少再问一题，把共同点或不同处写下来。",
          "transferReference": "复现本课关键句「אני אוהב לקרוא. ואת?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-35",
          "number": 35,
          "title": "看球和踢球",
          "tag": "综合交流",
          "scenario": "达尼穿着球衣。林想凑一场球，要弄清对方愿意参加哪种活动。",
          "speakingFocus": "复用「喜欢一个动作」。比较 לראות 和 לשחק。先分两张活动卡，再不看卡约朋友。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（看球和踢球）。",
          "activeVocab": [
            {
              "hebrew": "אוֹהֵב / אוֹהֶבֶת",
              "unpointed": "אוהב / אוהבת",
              "transliteration": "אוהב / אוהבת",
              "meaningZh": "喜欢"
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
              "unpointed": "לשמע",
              "transliteration": "לשמע",
              "meaningZh": "听"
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
              "transliteration": "הופעה",
              "meaningZh": "演出"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אתה אוהב כדורגל?",
              "unpointed": "אתה אוהב כדורגל?",
              "meaningZh": "你喜欢足球吗？",
              "hint": "אתה אוהב…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "כן, אני אוהב לראות משחקים.",
              "unpointed": "כן, אני אוהב לראות משחקים.",
              "meaningZh": "对，我喜欢看比赛。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "ואתה גם אוהב לשחק?",
              "unpointed": "ואתה גם אוהב לשחק?",
              "meaningZh": "那你也喜欢踢球吗？",
              "hint": "ואתה גם…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "לא כל כך. אני מעדיף לראות.",
              "unpointed": "לא כל כך. אני מעדיף לראות.",
              "meaningZh": "不太喜欢。我更爱看球。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז נראה משחק ביחד בשישי?",
              "unpointed": "אז נראה משחק ביחד בשישי?",
              "meaningZh": "那我们星期五一起看场比赛吗？",
              "hint": "אז נראה…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "בשמחה. אצלך או אצלי?",
              "unpointed": "בשמחה. אצלך או אצלי?",
              "meaningZh": "好啊。在你家还是我家？"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "朋友",
              "isLearner": false,
              "hebrew": "נשחק כדורגל?",
              "unpointed": "נשחק כדורגל?",
              "meaningZh": "踢足球吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אני אוהב לראות כדורגל.",
              "unpointed": "אני אוהב לראות כדורגל.",
              "meaningZh": "我喜欢看足球。",
              "hint": "אני אוהב…"
            },
            {
              "speaker": "朋友",
              "isLearner": false,
              "hebrew": "לראות יחד?",
              "unpointed": "לראות יחד?",
              "meaningZh": "一起看？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, בשמחה.",
              "unpointed": "כן, בשמחה.",
              "meaningZh": "好啊。",
              "hint": "כן,…"
            }
          ],
          "grammarNote": "复用「喜欢一个动作」。比较 לראות 和 לשחק。先分两张活动卡，再不看卡约朋友。 男学员说 אֲנִי אוֹהֵב לִקְרוֹא，女学员说 אֲנִי אוֹהֶבֶת לִקְרוֹא。「喜欢」随说话人变化，后面的「读」都用 לִקְרוֹא。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「那我们星期五一起看场比赛吗？」？",
          "challengeOptions": [
            {
              "hebrew": "אז נראה משחק ביחד בשישי?",
              "meaningZh": "那我们星期五一起看场比赛吗？",
              "isCorrect": true
            },
            {
              "hebrew": "את רוצה לשבת ליד הדלת?",
              "meaningZh": "你想坐到门边吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כן, בדיוק. תודה על העזרה.",
              "meaningZh": "对，就是那个。谢谢你帮忙。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "遮住活动卡，最后指向两人都想做的事。",
          "transferTask": "一人只喜欢看球，一人两样都喜欢。区分 לראות 与 לשחק，定好两人都愿意参加的活动，并回答最后一句。",
          "transferReference": "复现本课关键句「אתה אוהב כדורגל?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-36",
          "number": 36,
          "title": "要找哪一类书",
          "tag": "综合交流",
          "scenario": "书架按读者和语言分类。诺娅要选一本能读给妹妹听的书。",
          "speakingFocus": "用 ספר על… 说书讲什么，用 בעברית 或 באנגלית 说这本书用什么语言写。挑书时，两样都要问清楚。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（要找哪一类书）。",
          "activeVocab": [
            {
              "hebrew": "אוֹהֵב / אוֹהֶבֶת",
              "unpointed": "אוהב / אוהבת",
              "transliteration": "אוהב / אוהבת",
              "meaningZh": "喜欢"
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
              "unpointed": "לשמע",
              "transliteration": "לשמע",
              "meaningZh": "听"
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
              "transliteration": "הופעה",
              "meaningZh": "演出"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "איפה ספרי הילדים?",
              "unpointed": "איפה ספרי הילדים?",
              "meaningZh": "儿童书在哪儿？"
            },
            {
              "speaker": "图书管理员",
              "isLearner": true,
              "hebrew": "כאן. את מחפשת ספר בעברית?",
              "unpointed": "כאן. את מחפשת ספר בעברית?",
              "meaningZh": "在这儿。你想找希伯来语的书吗？",
              "hint": "כאן. את…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כן, לאחותי. היא אוהבת חיות.",
              "unpointed": "כן, לאחותי. היא אוהבת חיות.",
              "meaningZh": "是的，给我妹妹。她喜欢动物。"
            },
            {
              "speaker": "图书管理员",
              "isLearner": true,
              "hebrew": "הנה ספר על חתול. הוא קצר.",
              "unpointed": "הנה ספר על חתול. הוא קצר.",
              "meaningZh": "这是一本讲猫的书，很短。",
              "hint": "הנה ספר…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "יופי. אפשר לקרוא אותו כאן?",
              "unpointed": "יופי. אפשר לקרוא אותו כאן?",
              "meaningZh": "太好了。可以在这儿读吗？"
            },
            {
              "speaker": "图书管理员",
              "isLearner": true,
              "hebrew": "כן, יש כיסא ליד החלון.",
              "unpointed": "כן, יש כיסא ליד החלון.",
              "meaningZh": "可以，窗边有椅子。",
              "hint": "כן, יש…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "买书人",
              "isLearner": false,
              "hebrew": "ספר על כדורגל?",
              "unpointed": "ספר על כדורגל?",
              "meaningZh": "那本讲足球的书怎么样？"
            },
            {
              "speaker": "同伴",
              "isLearner": true,
              "hebrew": "היא אוהבת חתולים.",
              "unpointed": "היא אוהבת חתולים.",
              "meaningZh": "她喜欢猫。",
              "hint": "היא אוהבת…"
            },
            {
              "speaker": "买书人",
              "isLearner": false,
              "hebrew": "אז הספר על החתול?",
              "unpointed": "אז הספר על החתול?",
              "meaningZh": "那本讲猫的？"
            },
            {
              "speaker": "同伴",
              "isLearner": true,
              "hebrew": "כן, בעברית.",
              "unpointed": "כן, בעברית.",
              "meaningZh": "对，要希伯来语的。",
              "hint": "כן,…"
            }
          ],
          "grammarNote": "用 ספר על… 说书讲什么，用 בעברית 或 באנגלית 说这本书用什么语言写。挑书时，两样都要问清楚。 男学员说 אֲנִי אוֹהֵב לִקְרוֹא，女学员说 אֲנִי אוֹהֶבֶת לִקְרוֹא。「喜欢」随说话人变化，后面的「读」都用 לִקְרוֹא。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「可以，窗边有椅子。」？",
          "challengeOptions": [
            {
              "hebrew": "כן, יש כיסא ליד החלון.",
              "meaningZh": "可以，窗边有椅子。",
              "isCorrect": true
            },
            {
              "hebrew": "כן, וקצת שקט, בבקשה.",
              "meaningZh": "想，也想安静一会儿。",
              "isCorrect": false
            },
            {
              "hebrew": "לקרוא את השאלה?",
              "meaningZh": "要读题目吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "你只知道她喜欢猫，架上却有两本都讲猫。再问一句，弄清她想读哪种语言。",
          "transferTask": "摆出四张书卡「ספר על חתול בעברית」「ספר על חתול באנגלית」「ספר על כדורגל בעברית」「ספר על כדורגל באנגלית」。送书人暗选一张，先说收书人喜欢什么。图书管理员问清要哪种语言，再递书。换角色后先说语言，让对方来问主题。",
          "transferReference": "复现本课关键句「כאן. את מחפשת ספר בעברית?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-37",
          "number": 37,
          "title": "一起做件都喜欢的事",
          "tag": "综合交流",
          "scenario": "有两个备选活动。两人都要说出自己的偏好，最后才看日历定时间。",
          "speakingFocus": "复用「约时间 ניפגש」。用 גם אני（我也……）接住共同兴趣。先定活动，再一起读时间并发邀请。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（一起做件都喜欢的事）。",
          "activeVocab": [
            {
              "hebrew": "אוֹהֵב / אוֹהֶבֶת",
              "unpointed": "אוהב / אוהבת",
              "transliteration": "אוהב / אוהבת",
              "meaningZh": "喜欢"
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
              "unpointed": "לשמע",
              "transliteration": "לשמע",
              "meaningZh": "听"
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
              "transliteration": "הופעה",
              "meaningZh": "演出"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בשבת יש משחק ויש הופעה. מה את מעדיפה?",
              "unpointed": "בשבת יש משחק ויש הופעה. מה את מעדיפה?",
              "meaningZh": "星期六有球赛，也有演出。你更想去哪一个？",
              "hint": "בשבת יש…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "הופעה. אני לא כל כך אוהבת כדורגל.",
              "unpointed": "הופעה. אני לא כל כך אוהבת כדורגל.",
              "meaningZh": "演出。我不太喜欢足球。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "גם אני אוהב מוזיקה. באיזו שעה ההופעה?",
              "unpointed": "גם אני אוהב מוזיקה. באיזו שעה ההופעה?",
              "meaningZh": "我也喜欢音乐。演出几点？",
              "hint": "גם אני…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בשבע בערב, בפארק.",
              "unpointed": "בשבע בערב, בפארק.",
              "meaningZh": "晚上七点，在公园。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז ניפגש בכניסה ברבע לשבע?",
              "unpointed": "אז ניפגש בכניסה ברבע לשבע?",
              "meaningZh": "那我们六点四十五在入口见好吗？",
              "hint": "אז ניפגש…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כן, נתראה שם!",
              "unpointed": "כן, נתראה שם!",
              "meaningZh": "好，到时见！"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "朋友",
              "isLearner": false,
              "hebrew": "נלך לראות כדורגל?",
              "unpointed": "נלך לראות כדורגל?",
              "meaningZh": "去看足球吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אני מעדיפה מוזיקה.",
              "unpointed": "אני מעדיפה מוזיקה.",
              "meaningZh": "我更喜欢音乐。",
              "hint": "אני מעדיפה…"
            },
            {
              "speaker": "朋友",
              "isLearner": false,
              "hebrew": "נשמע מוזיקה בערב?",
              "unpointed": "נשמע מוזיקה בערב?",
              "meaningZh": "晚上听音乐？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כן, בשבע.",
              "unpointed": "כן, בשבע.",
              "meaningZh": "好，七点。",
              "hint": "כן,…"
            }
          ],
          "grammarNote": "复用「约时间 ניפגש」。用 גם אני（我也……）接住共同兴趣。先定活动，再一起读时间并发邀请。 男学员说 אֲנִי אוֹהֵב לִקְרוֹא，女学员说 אֲנִי אוֹהֶבֶת לִקְרוֹא。「喜欢」随说话人变化，后面的「读」都用 לִקְרוֹא。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「那我们六点四十五在入口见好吗？」？",
          "challengeOptions": [
            {
              "hebrew": "אז ניפגש בכניסה ברבע לשבע?",
              "meaningZh": "那我们六点四十五在入口见好吗？",
              "isCorrect": true
            },
            {
              "hebrew": "מצוין, אני רוצה לנוח שם.",
              "meaningZh": "太好了，我想在那儿休息。",
              "isCorrect": false
            },
            {
              "hebrew": "לכתוב אותו עכשיו?",
              "meaningZh": "现在就写吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "各自给一个选择，写下最终共同活动和时间。",
          "transferTask": "各写两件周末想做的事，问问对方愿不愿一起去。如果彼此都不感兴趣，就再提一件。约好以后，把做什么、几点见写成一条邀请。",
          "transferReference": "复现本课关键句「בשבת יש משחק ויש הופעה. מה את מעדיפה?」，替换具体信息独立完成。"
        }
      ]
    },
    {
      "id": "a1-u10",
      "number": 10,
      "title": "身体和感受",
      "summary": "向身边人说清「我怎么了、现在想要什么」。把谈天气的 קר（冷）带入 קַר לִי（我觉得冷），再用同类句子请求实际帮助。",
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
          "unpointed": "עיף / עיפה",
          "transliteration": "עיף / עיפה",
          "meaningZh": "累"
        },
        {
          "hebrew": "לָנוּחַ",
          "unpointed": "לנוח",
          "transliteration": "לנוח",
          "meaningZh": "休息"
        }
      ],
      "keyExpressions": [
        "כּוֹאֵב לִי הָרֹאשׁ（我头疼），כּוֹאֶבֶת לִי הַבֶּטֶן（我肚子疼）。形式跟疼的部位搭配，两种句子男女学员都可以说。"
      ],
      "unitTask": "说出感受、部位和需要的具体帮助。",
      "literacyTip": "有点熟词过渡到无点短句：把 חַם、סֵפֶר、מִיץ、יוֹם、שׁוּק 读给同伴，再给无点词卡配音。读 אני רוצה מים 时用角色判断 רוצה 的读音。熟悉的词直接放回短信，新词可暂看单元词卡。",
      "lessons": [
        {
          "id": "a1-38",
          "number": 38,
          "title": "外面暖，我却觉得冷",
          "tag": "综合交流",
          "scenario": "两人坐在教室窗边。林要弄清诺娅是想换座位，还是要关窗。",
          "speakingFocus": "复用「天气冷 קר」。加 לי 说自己的感觉。先比较两张冷热图，再说自己想开窗还是关窗。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（外面暖，我却觉得冷）。",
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
              "unpointed": "עיף / עיפה",
              "transliteration": "עיף / עיפה",
              "meaningZh": "累"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "קר לי ליד החלון.",
              "unpointed": "קר לי ליד החלון.",
              "meaningZh": "我在窗边觉得冷。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "את רוצה לשבת ליד הדלת?",
              "unpointed": "את רוצה לשבת ליד הדלת?",
              "meaningZh": "你想坐到门边吗？",
              "hint": "את רוצה…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לא, טוב לי כאן. אפשר לסגור את החלון?",
              "unpointed": "לא, טוב לי כאן. אפשר לסגור את החלון?",
              "meaningZh": "不用，我坐这儿挺好。可以关窗吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן. לסגור גם את הדלת?",
              "unpointed": "כן. לסגור גם את הדלת?",
              "meaningZh": "可以。门也要关上吗？",
              "hint": "כן. לסגור…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לא, רק את החלון, תודה.",
              "unpointed": "לא, רק את החלון, תודה.",
              "meaningZh": "不用，只关窗，谢谢。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "同伴",
              "isLearner": false,
              "hebrew": "נעים לך פה?",
              "unpointed": "נעים לך פה?",
              "meaningZh": "你坐这儿舒服吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "קצת קר לי.",
              "unpointed": "קצת קר לי.",
              "meaningZh": "我有点冷。",
              "hint": "קצת קר…"
            },
            {
              "speaker": "同伴",
              "isLearner": false,
              "hebrew": "לסגור את החלון?",
              "unpointed": "לסגור את החלון?",
              "meaningZh": "要关窗吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, בבקשה.",
              "unpointed": "כן, בבקשה.",
              "meaningZh": "对，谢谢。",
              "hint": "כן,…"
            }
          ],
          "grammarNote": "复用「天气冷 קר」。加 לי 说自己的感觉。先比较两张冷热图，再说自己想开窗还是关窗。 כּוֹאֵב לִי הָרֹאשׁ（我头疼），כּוֹאֶבֶת לִי הַבֶּטֶן（我肚子疼）。形式跟疼的部位搭配，两种句子男女学员都可以说。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「你想坐到门边吗？」？",
          "challengeOptions": [
            {
              "hebrew": "את רוצה לשבת ליד הדלת?",
              "meaningZh": "你想坐到门边吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כן, בדיוק. תודה על העזרה.",
              "meaningZh": "对，就是那个。谢谢你帮忙。",
              "isCorrect": false
            },
            {
              "hebrew": "אפשר שוב, לאט יותר?",
              "meaningZh": "能再慢一点说一遍吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "换抽热或冷的卡，让同伴按你说的动作开关。",
          "transferTask": "抽取「热，想开窗」或「冷，想关窗」。同伴先问清诉求再行动。说话人确认最后该开或该关的是什么。",
          "transferReference": "复现本课关键句「את רוצה לשבת ליד הדלת?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-39",
          "number": 39,
          "title": "说清哪里不舒服",
          "tag": "综合交流",
          "scenario": "走到公园门口，诺娅发现林想停一停。比较 הראש 与 הבטן，回答时指出自己说的部位。",
          "speakingFocus": "复用「我感觉…… לי」。听 הראש 或 הבטן 认部位。先指给搭档，再只说症状和需要。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（说清哪里不舒服）。",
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
              "unpointed": "עיף / עיפה",
              "transliteration": "עיף / עיפה",
              "meaningZh": "累"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אפשר לשבת רגע?",
              "unpointed": "אפשר לשבת רגע?",
              "meaningZh": "可以坐一会儿吗？",
              "hint": "אפשר לשבת…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בטח. מה קרה?",
              "unpointed": "בטח. מה קרה?",
              "meaningZh": "当然。怎么了？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כואב לי הראש.",
              "unpointed": "כואב לי הראש.",
              "meaningZh": "我头疼。",
              "hint": "כואב לי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אתה רוצה מים?",
              "unpointed": "אתה רוצה מים?",
              "meaningZh": "你想喝水吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, וקצת שקט, בבקשה.",
              "unpointed": "כן, וקצת שקט, בבקשה.",
              "meaningZh": "想，也想安静一会儿。",
              "hint": "כן, וקצת…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בסדר, נשב כאן.",
              "unpointed": "בסדר, נשב כאן.",
              "meaningZh": "好，我们就在这儿坐。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "朋友",
              "isLearner": false,
              "hebrew": "כואבת לך הרגל?",
              "unpointed": "כואבת לך הרגל?",
              "meaningZh": "你腿疼？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "לא, כואבת לי הבטן.",
              "unpointed": "לא, כואבת לי הבטן.",
              "meaningZh": "不，我肚子疼。",
              "hint": "לא, כואבת…"
            },
            {
              "speaker": "朋友",
              "isLearner": false,
              "hebrew": "את רוצה לשבת?",
              "unpointed": "את רוצה לשבת?",
              "meaningZh": "想坐吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כן, תודה.",
              "unpointed": "כן, תודה.",
              "meaningZh": "想，谢谢。",
              "hint": "כן,…"
            }
          ],
          "grammarNote": "复用「我感觉…… לי」。听 הראש 或 הבטן 认部位。先指给搭档，再只说症状和需要。 כּוֹאֵב לִי הָרֹאשׁ（我头疼），כּוֹאֶבֶת לִי הַבֶּטֶן（我肚子疼）。形式跟疼的部位搭配，两种句子男女学员都可以说。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「想，也想安静一会儿。」？",
          "challengeOptions": [
            {
              "hebrew": "כן, וקצת שקט, בבקשה.",
              "meaningZh": "想，也想安静一会儿。",
              "isCorrect": true
            },
            {
              "hebrew": "לקרוא את השאלה?",
              "meaningZh": "要读题目吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כן, נקרא אותם יחד מחר.",
              "meaningZh": "对，明天我们一起读。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "换一张身体部位卡。对方猜错时，告诉他哪里疼。对方提议帮忙时，说说你想不想坐下或喝水。",
          "transferTask": "换一张身体部位卡，用「כואבת לי הבטן」或「כואבת לי הרגל」纠正对方的猜测，再说一项需要的帮助。",
          "transferReference": "复现本课关键句「אפשר לשבת רגע?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-40",
          "number": 40,
          "title": "走累了，找个地方休息",
          "tag": "综合交流",
          "scenario": "休息处有远有近。诺娅要先说明自己的状态，再选能到的地点。",
          "speakingFocus": "复用「地点远近」。用 עוד עשר דקות 说明还要多久。先看两处距离，再根据同伴的体力选择。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（走累了，找个地方休息）。",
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
              "unpointed": "עיף / עיפה",
              "transliteration": "עיף / עיפה",
              "meaningZh": "累"
            }
          ],
          "dialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "נלך עד בית הקפה?",
              "unpointed": "נלך עד בית הקפה?",
              "meaningZh": "我们走到咖啡馆去吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אני עייפה. זה רחוק?",
              "unpointed": "אני עייפה. זה רחוק?",
              "meaningZh": "我累了。那里远吗？",
              "hint": "אני עייפה.…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "עוד עשר דקות ברגל.",
              "unpointed": "עוד עשר דקות ברגל.",
              "meaningZh": "还要走十分钟。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "יש פה מקום לשבת?",
              "unpointed": "יש פה מקום לשבת?",
              "meaningZh": "这附近有地方坐吗？",
              "hint": "יש פה…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "כן, יש ספסל ליד העץ.",
              "unpointed": "כן, יש ספסל ליד העץ.",
              "meaningZh": "有，树旁有一条长椅。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "מצוין, אני רוצה לנוח שם.",
              "unpointed": "מצוין, אני רוצה לנוח שם.",
              "meaningZh": "太好了，我想在那儿休息。",
              "hint": "מצוין, אני…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "同行人",
              "isLearner": false,
              "hebrew": "נלך לבית הקפה?",
              "unpointed": "נלך לבית הקפה?",
              "meaningZh": "去咖啡馆？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "זה רחוק? אני עייף.",
              "unpointed": "זה רחוק? אני עייף.",
              "meaningZh": "远吗？我累了。",
              "hint": "זה רחוק?…"
            },
            {
              "speaker": "同行人",
              "isLearner": false,
              "hebrew": "יש ספסל קרוב.",
              "unpointed": "יש ספסל קרוב.",
              "meaningZh": "附近有长椅。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז נשב פה.",
              "unpointed": "אז נשב פה.",
              "meaningZh": "那我们在这里坐。",
              "hint": "אז נשב…"
            }
          ],
          "grammarNote": "复用「地点远近」。用 עוד עשר דקות 说明还要多久。先看两处距离，再根据同伴的体力选择。 כּוֹאֵב לִי הָרֹאשׁ（我头疼），כּוֹאֶבֶת לִי הַבֶּטֶן（我肚子疼）。形式跟疼的部位搭配，两种句子男女学员都可以说。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「太好了，我想在那儿休息。」？",
          "challengeOptions": [
            {
              "hebrew": "מצוין, אני רוצה לנוח שם.",
              "meaningZh": "太好了，我想在那儿休息。",
              "isCorrect": true
            },
            {
              "hebrew": "לכתוב אותו עכשיו?",
              "meaningZh": "现在就写吗？",
              "isCorrect": false
            },
            {
              "hebrew": "יש לי שתי נועות בטלפון.",
              "meaningZh": "我手机里有两位诺娅。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "在图上调换远近，让听者选一个符合需要的地方。",
          "transferTask": "替换「近处长椅／远处咖啡馆」其中一个地点。听者只能根据同伴口述的距离和需要来指路。",
          "transferReference": "复现本课关键句「אני עייפה. זה רחוק?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-41",
          "number": 41,
          "title": "请同伴帮一个具体的忙",
          "tag": "综合交流",
          "scenario": "活动还在进行，林想先离开一下。诺娅可以帮忙拿东西。请求里要说清物品与位置。",
          "speakingFocus": "复用「物品在包里 בתיק」。用 להביא לך…? 问是否需要拿东西。先从两样中选，再由学员自己提出请求。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（请同伴帮一个具体的忙）。",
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
              "unpointed": "עיף / עיפה",
              "transliteration": "עיף / עיפה",
              "meaningZh": "累"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אתה בסדר?",
              "unpointed": "אתה בסדר?",
              "meaningZh": "你还好吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אני קצת עייף. אני רוצה לנוח.",
              "unpointed": "אני קצת עייף. אני רוצה לנוח.",
              "meaningZh": "我有点累，想休息。",
              "hint": "אני קצת…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "להביא לך מים?",
              "unpointed": "להביא לך מים?",
              "meaningZh": "要我给你拿水吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, בבקשה. הבקבוק שלי בתיק.",
              "unpointed": "כן, בבקשה. הבקבוק שלי בתיק.",
              "meaningZh": "好，麻烦你。我的水瓶在包里。",
              "hint": "כן, בבקשה.…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בתיק הכחול ליד הדלת?",
              "unpointed": "בתיק הכחול ליד הדלת?",
              "meaningZh": "门边的蓝色包里吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, בדיוק. תודה על העזרה.",
              "unpointed": "כן, בדיוק. תודה על העזרה.",
              "meaningZh": "对，就是那个。谢谢你帮忙。",
              "hint": "כן, בדיוק.…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "朋友",
              "isLearner": false,
              "hebrew": "להביא לך מים?",
              "unpointed": "להביא לך מים?",
              "meaningZh": "给你拿水吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "תודה, קר לי. אפשר את המעיל?",
              "unpointed": "תודה, קר לי. אפשר את המעיל?",
              "meaningZh": "谢谢，我冷。能把外套给我吗？",
              "hint": "תודה, קר…"
            },
            {
              "speaker": "朋友",
              "isLearner": false,
              "hebrew": "המעיל על הכיסא?",
              "unpointed": "המעיל על הכיסא?",
              "meaningZh": "在椅子上的外套？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כן, זה המעיל שלי.",
              "unpointed": "כן, זה המעיל שלי.",
              "meaningZh": "对，那是我的。",
              "hint": "כן, זה…"
            }
          ],
          "grammarNote": "复用「物品在包里 בתיק」。用 להביא לך…? 问是否需要拿东西。先从两样中选，再由学员自己提出请求。 כּוֹאֵב לִי הָרֹאשׁ（我头疼），כּוֹאֶבֶת לִי הַבֶּטֶן（我肚子疼）。形式跟疼的部位搭配，两种句子男女学员都可以说。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「对，就是那个。谢谢你帮忙。」？",
          "challengeOptions": [
            {
              "hebrew": "כן, בדיוק. תודה על העזרה.",
              "meaningZh": "对，就是那个。谢谢你帮忙。",
              "isCorrect": true
            },
            {
              "hebrew": "אפשר שוב, לאט יותר?",
              "meaningZh": "能再慢一点说一遍吗？",
              "isCorrect": false
            },
            {
              "hebrew": "אפס, שלוש, שבע, חמש.",
              "meaningZh": "零、三、七、五。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "只描述需要与位置，请对方实际递对物品。",
          "transferTask": "学员暗选「觉得冷，外套在椅子上」或「口渴，水瓶在桌上」。同伴不知道是哪项，只能听描述和追问，再在房间图上找出正确物品。",
          "transferReference": "复现本课关键句「אני קצת עייף. אני רוצה לנוח.」，替换具体信息独立完成。"
        }
      ]
    },
    {
      "id": "a1-u11",
      "number": 11,
      "title": "听懂课堂指令",
      "summary": "听一条指令，做出可观察的动作。把 Pre-A1 学过的「请再说一次」用在具体疑点上，分清页码、题号、拼写和上交日期。",
      "coreWords": [
        {
          "hebrew": "עַמּוּד",
          "unpointed": "עמוד",
          "transliteration": "עמוד",
          "meaningZh": "页"
        },
        {
          "hebrew": "מִלָּה",
          "unpointed": "מלה",
          "transliteration": "מלה",
          "meaningZh": "单词"
        },
        {
          "hebrew": "מִשְׁפָּט",
          "unpointed": "משפט",
          "transliteration": "משפט",
          "meaningZh": "句子"
        },
        {
          "hebrew": "תַּרְגִּיל",
          "unpointed": "תרגיל",
          "transliteration": "תרגיל",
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
          "unpointed": "לכתב",
          "transliteration": "לכתב",
          "meaningZh": "写"
        },
        {
          "hebrew": "שִׁעוּרֵי בַּיִת",
          "unpointed": "שעורי בית",
          "transliteration": "שעורי בית",
          "meaningZh": "作业"
        }
      ],
      "keyExpressions": [
        "课堂上老师对全班说 פִּתְחוּ（请打开）。回应时只确认易混部分，如 עַמּוּד שְׁתַּיִם?（第二页吗？）。"
      ],
      "unitTask": "听懂页码、指令和作业，能追问一个疑点。",
      "literacyTip": "有点熟词过渡到无点短句：把 חַם、סֵפֶר、מִיץ、יוֹם、שׁוּק 读给同伴，再给无点词卡配音。读 אני רוצה מים 时用角色判断 רוצה 的读音。熟悉的词直接放回短信，新词可暂看单元词卡。",
      "lessons": [
        {
          "id": "a1-42",
          "number": 42,
          "title": "打开哪一页",
          "tag": "综合交流",
          "scenario": "林没听清老师说的是第二页还是第十二页。他翻书前先问清页码，再听要做哪道题。",
          "speakingFocus": "复用「一到二十的数字」。把 עמוד 和 תרגיל 分开听。先用手指两栏，再只听口令写两个数。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（打开哪一页）。",
          "activeVocab": [
            {
              "hebrew": "עַמּוּד",
              "unpointed": "עמוד",
              "transliteration": "עמוד",
              "meaningZh": "页"
            },
            {
              "hebrew": "מִלָּה",
              "unpointed": "מלה",
              "transliteration": "מלה",
              "meaningZh": "单词"
            },
            {
              "hebrew": "מִשְׁפָּט",
              "unpointed": "משפט",
              "transliteration": "משפט",
              "meaningZh": "句子"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "תַּרְגִּיל",
              "unpointed": "תרגיל",
              "transliteration": "תרגיל",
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
          "dialogue": [
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "פתחו את הספר בעמוד שתים עשרה.",
              "unpointed": "פתחו את הספר בעמוד שתים עשרה.",
              "meaningZh": "请大家把书翻到第十二页。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "סליחה, עמוד שתיים או שתים עשרה?",
              "unpointed": "סליחה, עמוד שתיים או שתים עשרה?",
              "meaningZh": "请问，是第二页还是第十二页？",
              "hint": "סליחה, עמוד…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "שתים עשרה. תרגיל שתיים.",
              "unpointed": "שתים עשרה. תרגיל שתיים.",
              "meaningZh": "第十二页，第二题。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לקרוא את השאלה?",
              "unpointed": "לקרוא את השאלה?",
              "meaningZh": "要读题目吗？",
              "hint": "לקרוא את…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "כן, רק את השאלה הראשונה.",
              "unpointed": "כן, רק את השאלה הראשונה.",
              "meaningZh": "对，只读第一个问题。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "学员",
              "isLearner": false,
              "hebrew": "עמוד שמונה?",
              "unpointed": "עמוד שמונה?",
              "meaningZh": "第八页？"
            },
            {
              "speaker": "老师",
              "isLearner": true,
              "hebrew": "כן, עמוד שמונה. איזה תרגיל כתבת?",
              "unpointed": "כן, עמוד שמונה. איזה תרגיל כתבת?",
              "meaningZh": "对，第八页。你记的是第几题？",
              "hint": "כן, עמוד…"
            },
            {
              "speaker": "学员",
              "isLearner": false,
              "hebrew": "עמוד שמונה, תרגיל שתיים?",
              "unpointed": "עמוד שמונה, תרגיל שתיים?",
              "meaningZh": "第八页第二题？"
            },
            {
              "speaker": "老师",
              "isLearner": true,
              "hebrew": "נכון.",
              "unpointed": "נכון.",
              "meaningZh": "对。",
              "hint": "נכון.…"
            }
          ],
          "grammarNote": "复用「一到二十的数字」。把 עמוד 和 תרגיל 分开听。先用手指两栏，再只听口令写两个数。 课堂上老师对全班说 פִּתְחוּ（请打开）。回应时只确认易混部分，如 עַמּוּד שְׁתַּיִם?（第二页吗？）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「要读题目吗？」？",
          "challengeOptions": [
            {
              "hebrew": "לקרוא את השאלה?",
              "meaningZh": "要读题目吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כן, נקרא אותם יחד מחר.",
              "meaningZh": "对，明天我们一起读。",
              "isCorrect": false
            },
            {
              "hebrew": "שלום, זאת נועה מהכיתה?",
              "meaningZh": "你好，是我们班的诺娅吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "换页码或题号，只重问没听清的一项，再翻到正确处。",
          "transferTask": "师生各画「עמוד __ / תרגיל __」。老师另选页码 8 或 18、题号 1 或 2，学员可以请求重说，再把两个数字填到正确栏。",
          "transferReference": "复现本课关键句「סליחה, עמוד שתיים או שתים עשרה?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-43",
          "number": 43,
          "title": "先听，还是先写",
          "tag": "综合交流",
          "scenario": "老师有两项指令，学员要照顺序完成。听 קודם（先）和 אחר כך（然后）。",
          "speakingFocus": "复用「读 לקרוא、写 לכתוב」。用 קודם 和 אחר כך 标动作顺序。先摆箭头，再依口令做。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（先听，还是先写）。",
          "activeVocab": [
            {
              "hebrew": "עַמּוּד",
              "unpointed": "עמוד",
              "transliteration": "עמוד",
              "meaningZh": "页"
            },
            {
              "hebrew": "מִלָּה",
              "unpointed": "מלה",
              "transliteration": "מלה",
              "meaningZh": "单词"
            },
            {
              "hebrew": "מִשְׁפָּט",
              "unpointed": "משפט",
              "transliteration": "משפט",
              "meaningZh": "句子"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "תַּרְגִּיל",
              "unpointed": "תרגיל",
              "transliteration": "תרגיל",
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
          "dialogue": [
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "קודם תקשיבו למשפט.",
              "unpointed": "קודם תקשיבו למשפט.",
              "meaningZh": "先听这个句子。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "לכתוב אותו עכשיו?",
              "unpointed": "לכתוב אותו עכשיו?",
              "meaningZh": "现在就写吗？",
              "hint": "לכתוב אותו…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "עוד לא. קודם תקשיבו, אחר כך תכתבו.",
              "unpointed": "עוד לא. קודם תקשיבו, אחר כך תכתבו.",
              "meaningZh": "还不用。先听，再写。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "בספר או במחברת?",
              "unpointed": "בספר או במחברת?",
              "meaningZh": "写在书上还是本子上？",
              "hint": "בספר או…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "במחברת. המשפט הוא ״אני גרה בחיפה״.",
              "unpointed": "במחברת. המשפט הוא ״אני גרה בחיפה״.",
              "meaningZh": "写在本子上。这句话是「我住在海法」。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "学员",
              "isLearner": false,
              "hebrew": "קודם לכתוב?",
              "unpointed": "קודם לכתוב?",
              "meaningZh": "先写？"
            },
            {
              "speaker": "老师",
              "isLearner": true,
              "hebrew": "קודם לקרוא.",
              "unpointed": "קודם לקרוא.",
              "meaningZh": "先读。",
              "hint": "קודם…"
            },
            {
              "speaker": "学员",
              "isLearner": false,
              "hebrew": "ואחר כך לכתוב?",
              "unpointed": "ואחר כך לכתוב?",
              "meaningZh": "再写？"
            },
            {
              "speaker": "老师",
              "isLearner": true,
              "hebrew": "כן, משפט אחד.",
              "unpointed": "כן, משפט אחד.",
              "meaningZh": "对，写一句。",
              "hint": "כן, משפט…"
            }
          ],
          "grammarNote": "复用「读 לקרוא、写 לכתוב」。用 קודם 和 אחר כך 标动作顺序。先摆箭头，再依口令做。 课堂上老师对全班说 פִּתְחוּ（请打开）。回应时只确认易混部分，如 עַמּוּד שְׁתַּיִם?（第二页吗？）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「现在就写吗？」？",
          "challengeOptions": [
            {
              "hebrew": "לכתוב אותו עכשיו?",
              "meaningZh": "现在就写吗？",
              "isCorrect": true
            },
            {
              "hebrew": "יש לי שתי נועות בטלפון.",
              "meaningZh": "我手机里有两位诺娅。",
              "isCorrect": false
            },
            {
              "hebrew": "כן. בארבע ליד הספרייה?",
              "meaningZh": "好。四点在图书馆旁边吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "交换师生，把两张行动卡按听到的顺序排好并照做。",
          "transferTask": "搭档把顺序换成「קודם תקראו, אחר כך תכתבו」。给出一句本班熟悉的短句，学员按顺序先朗读再抄写，最后交换角色。",
          "transferReference": "复现本课关键句「לכתוב אותו עכשיו?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-44",
          "number": 44,
          "title": "请把这个词拼出来",
          "tag": "综合交流",
          "scenario": "林听见了「街道」，想知道结尾是哪一个字母。老师先说字母名，再让他自己核对。",
          "speakingFocus": "复用「请再说一次 אפשר שוב」。用 בסוף（在末尾）定位不确定的字母。先看字母卡，再听写整词。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（请把这个词拼出来）。",
          "activeVocab": [
            {
              "hebrew": "עַמּוּד",
              "unpointed": "עמוד",
              "transliteration": "עמוד",
              "meaningZh": "页"
            },
            {
              "hebrew": "מִלָּה",
              "unpointed": "מלה",
              "transliteration": "מלה",
              "meaningZh": "单词"
            },
            {
              "hebrew": "מִשְׁפָּט",
              "unpointed": "משפט",
              "transliteration": "משפט",
              "meaningZh": "句子"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "תַּרְגִּיל",
              "unpointed": "תרגיל",
              "transliteration": "תרגיל",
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
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "איך כותבים ״רחוב״?",
              "unpointed": "איך כותבים ״רחוב״?",
              "meaningZh": "「街道」怎么写？",
              "hint": "איך כותבים…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "ריש, חית, וי״ו, בי״ת.",
              "unpointed": "ריש, חית, וי״ו, בי״ת.",
              "meaningZh": "依次是 resh、ḥet、vav、bet。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אפשר שוב, לאט יותר?",
              "unpointed": "אפשר שוב, לאט יותר?",
              "meaningZh": "能再慢一点说一遍吗？",
              "hint": "אפשר שוב,…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "כן. ריש, חית, וי״ו, בי״ת.",
              "unpointed": "כן. ריש, חית, וי״ו, בי״ת.",
              "meaningZh": "可以。resh、ḥet、vav、bet。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז בסוף יש בי״ת?",
              "unpointed": "אז בסוף יש בי״ת?",
              "meaningZh": "所以最后是 bet 吗？",
              "hint": "אז בסוף…"
            },
            {
              "speaker": "老师",
              "isLearner": false,
              "hebrew": "נכון. עכשיו תכתוב את המילה.",
              "unpointed": "נכון. עכשיו תכתוב את המילה.",
              "meaningZh": "对。现在你把这个词写下来吧。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "学员",
              "isLearner": false,
              "hebrew": "אפשר לאיית שוב?",
              "unpointed": "אפשר לאיית שוב?",
              "meaningZh": "可以再拼一次吗？"
            },
            {
              "speaker": "老师",
              "isLearner": true,
              "hebrew": "דלת, למד, תו.",
              "unpointed": "דלת, למד, תו.",
              "meaningZh": "达莱特、拉梅德、塔夫。",
              "hint": "דלת, למד,…"
            },
            {
              "speaker": "学员",
              "isLearner": false,
              "hebrew": "למד באמצע?",
              "unpointed": "למד באמצע?",
              "meaningZh": "中间是拉梅德？"
            },
            {
              "speaker": "老师",
              "isLearner": true,
              "hebrew": "כן. דלת.",
              "unpointed": "כן. דלת.",
              "meaningZh": "对。这个词是“门”。",
              "hint": "כן.…"
            }
          ],
          "grammarNote": "复用「请再说一次 אפשר שוב」。用 בסוף（在末尾）定位不确定的字母。先看字母卡，再听写整词。 课堂上老师对全班说 פִּתְחוּ（请打开）。回应时只确认易混部分，如 עַמּוּד שְׁתַּיִם?（第二页吗？）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「能再慢一点说一遍吗？」？",
          "challengeOptions": [
            {
              "hebrew": "אפשר שוב, לאט יותר?",
              "meaningZh": "能再慢一点说一遍吗？",
              "isCorrect": true
            },
            {
              "hebrew": "אפס, שלוש, שבע, חמש.",
              "meaningZh": "零、三、七、五。",
              "isCorrect": false
            },
            {
              "hebrew": "קוֹרְאִים לִי לִין.",
              "meaningZh": "我叫林。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "老师另选 ספר，只报字母名；学员写完向老师核对中间字母。",
          "transferTask": "老师暗选 ספר（ס、פ、ר）或 דלת（ד、ל、ת），只念字母名。学员从右往左写，圈出不确定的字母并追问，最后揭词核对。",
          "transferReference": "复现本课关键句「איך כותבים ״רחוב״?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-45",
          "number": 45,
          "title": "记全明天的作业",
          "tag": "综合交流",
          "scenario": "黑板上有两项，今天只布置其中一项。学员离开前要核对页、题和提交时间。",
          "speakingFocus": "复用「星期和页码」。听 משפט אחד（一个句子）与 שני משפטים（两个句子）。先填记录格，再口述整项作业。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（记全明天的作业）。",
          "activeVocab": [
            {
              "hebrew": "עַמּוּד",
              "unpointed": "עמוד",
              "transliteration": "עמוד",
              "meaningZh": "页"
            },
            {
              "hebrew": "מִלָּה",
              "unpointed": "מלה",
              "transliteration": "מלה",
              "meaningZh": "单词"
            },
            {
              "hebrew": "מִשְׁפָּט",
              "unpointed": "משפט",
              "transliteration": "משפט",
              "meaningZh": "句子"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "תַּרְגִּיל",
              "unpointed": "תרגיל",
              "transliteration": "תרגיל",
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
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "מה שיעורי הבית למחר?",
              "unpointed": "מה שיעורי הבית למחר?",
              "meaningZh": "明天的作业是什么？"
            },
            {
              "speaker": "老师",
              "isLearner": true,
              "hebrew": "תרגיל שלוש בעמוד עשרים.",
              "unpointed": "תרגיל שלוש בעמוד עשרים.",
              "meaningZh": "第二十页第三题。",
              "hint": "תרגיל שלוש…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "גם תרגיל ארבע?",
              "unpointed": "גם תרגיל ארבע?",
              "meaningZh": "第四题也要做吗？"
            },
            {
              "speaker": "老师",
              "isLearner": true,
              "hebrew": "לא. בתרגיל שלוש תכתבו שני משפטים.",
              "unpointed": "לא. בתרגיל שלוש תכתבו שני משפטים.",
              "meaningZh": "不用。第三题要写两个句子。",
              "hint": "לא. בתרגיל…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "שני משפטים במחברת, למחר?",
              "unpointed": "שני משפטים במחברת, למחר?",
              "meaningZh": "在本子上写两个句子，明天交吗？"
            },
            {
              "speaker": "老师",
              "isLearner": true,
              "hebrew": "כן, נקרא אותם יחד מחר.",
              "unpointed": "כן, נקרא אותם יחד מחר.",
              "meaningZh": "对，明天我们一起读。",
              "hint": "כן, נקרא…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "同桌",
              "isLearner": false,
              "hebrew": "לכתוב שני משפטים?",
              "unpointed": "לכתוב שני משפטים?",
              "meaningZh": "写两句？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "רק משפט אחד.",
              "unpointed": "רק משפט אחד.",
              "meaningZh": "只写一句。",
              "hint": "רק משפט…"
            },
            {
              "speaker": "同桌",
              "isLearner": false,
              "hebrew": "זה למחר?",
              "unpointed": "זה למחר?",
              "meaningZh": "明天交吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לא, ליום שני.",
              "unpointed": "לא, ליום שני.",
              "meaningZh": "不，星期一交。",
              "hint": "לא, ליום…"
            }
          ],
          "grammarNote": "复用「星期和页码」。听 משפט אחד（一个句子）与 שני משפטים（两个句子）。先填记录格，再口述整项作业。 课堂上老师对全班说 פִּתְחוּ（请打开）。回应时只确认易混部分，如 עַמּוּד שְׁתַּיִם?（第二页吗？）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「对，明天我们一起读。」？",
          "challengeOptions": [
            {
              "hebrew": "כן, נקרא אותם יחד מחר.",
              "meaningZh": "对，明天我们一起读。",
              "isCorrect": true
            },
            {
              "hebrew": "שלום, זאת נועה מהכיתה?",
              "meaningZh": "你好，是我们班的诺娅吗？",
              "isCorrect": false
            },
            {
              "hebrew": "אַתְּ גָּרָה בְּחֵיפָה?",
              "meaningZh": "你住在海法吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "交换作业条，听者写下数量和日期再读回。",
          "transferTask": "独立听同伴读「ליום שני, עמוד עשר, תרגיל שתיים. תכתבו משפט אחד」。只凭听写记录星期、页、题和句数；允许只追问一项，再据记录写一个自我介绍句。",
          "transferReference": "复现本课关键句「תרגיל שלוש בעמוד עשרים.」，替换具体信息独立完成。"
        }
      ]
    },
    {
      "id": "a1-u12",
      "number": 12,
      "title": "发出第一条手机留言",
      "summary": "认识联系人、分组听号码，最后在模拟聊天框里发出让对方认得出、回得了的消息。号码可用纸上练习数字，不需要个人联系方式。",
      "coreWords": [
        {
          "hebrew": "אִישׁ קֶשֶׁר",
          "unpointed": "איש קשר",
          "transliteration": "איש קשר",
          "meaningZh": "联系人"
        },
        {
          "hebrew": "מִסְפָּר",
          "unpointed": "מספר",
          "transliteration": "מספר",
          "meaningZh": "号码"
        },
        {
          "hebrew": "טֵלֵפוֹן",
          "unpointed": "טלפון",
          "transliteration": "Telefon",
          "meaningZh": "电话",
          "wordId": "telefon"
        },
        {
          "hebrew": "הוֹדָעָה",
          "unpointed": "הודעה",
          "transliteration": "הודעה",
          "meaningZh": "消息"
        },
        {
          "hebrew": "לִשְׁלֹחַ",
          "unpointed": "לשלח",
          "transliteration": "לשלח",
          "meaningZh": "发送"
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
        "自报身份时，林可以写 זֶה לִין，诺娅可以写 זֹאת נוֹעָה。联系人已有同名者时，再补 מֵהַכִּתָּה（班上的）。"
      ],
      "unitTask": "核准号码，给新同学写一条能回复的消息。",
      "literacyTip": "有点熟词过渡到无点短句：把 חַם、סֵפֶר、מִיץ、יוֹם、שׁוּק 读给同伴，再给无点词卡配音。读 אני רוצה מים 时用角色判断 רוצה 的读音。熟悉的词直接放回短信，新词可暂看单元词卡。",
      "lessons": [
        {
          "id": "a1-46",
          "number": 46,
          "title": "通讯录里有两个诺娅",
          "tag": "综合交流",
          "scenario": "林有两位朋友都叫诺娅，一位和他上希伯来语课，一位是同事。他想问作业，消息要发给哪一位？",
          "speakingFocus": "复用「名字和工作、班级」。从 מהכיתה 或 מהעבודה 听出联系人身份。先看标签选择，再自己输入备注。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（通讯录里有两个诺娅）。",
          "activeVocab": [
            {
              "hebrew": "אִישׁ קֶשֶׁר",
              "unpointed": "איש קשר",
              "transliteration": "איש קשר",
              "meaningZh": "联系人"
            },
            {
              "hebrew": "מִסְפָּר",
              "unpointed": "מספר",
              "transliteration": "מספר",
              "meaningZh": "号码"
            },
            {
              "hebrew": "טֵלֵפוֹן",
              "unpointed": "טלפון",
              "transliteration": "Telefon",
              "meaningZh": "电话",
              "wordId": "telefon"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "הוֹדָעָה",
              "unpointed": "הודעה",
              "transliteration": "הודעה",
              "meaningZh": "消息"
            },
            {
              "hebrew": "לִשְׁלֹחַ",
              "unpointed": "לשלח",
              "transliteration": "לשלח",
              "meaningZh": "发送"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יש לי שתי נועות בטלפון.",
              "unpointed": "יש לי שתי נועות בטלפון.",
              "meaningZh": "我手机里有两位诺娅。",
              "hint": "יש לי…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "למי אתה רוצה לכתוב?",
              "unpointed": "למי אתה רוצה לכתוב?",
              "meaningZh": "你想发给谁？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לנועה מהכיתה, לא לנועה מהעבודה.",
              "unpointed": "לנועה מהכיתה, לא לנועה מהעבודה.",
              "meaningZh": "我们班的诺娅，不是单位的诺娅。",
              "hint": "לנועה מהכיתה,…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אז תכתוב ליד השם שלה ״עברית״.",
              "unpointed": "אז תכתוב ליד השם שלה ״עברית״.",
              "meaningZh": "那你在她名字旁边写上「希伯来语」。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "ככה? ״נועה — עברית״?",
              "unpointed": "ככה? ״נועה — עברית״?",
              "meaningZh": "这样吗？「诺娅——希伯来语」？",
              "hint": "ככה? ״נועה…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "כן, בדיוק.",
              "unpointed": "כן, בדיוק.",
              "meaningZh": "对，这样就行。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "朋友",
              "isLearner": false,
              "hebrew": "לשלוח לדני מהעבודה?",
              "unpointed": "לשלוח לדני מהעבודה?",
              "meaningZh": "发给工作上的达尼？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "זה על השיעור.",
              "unpointed": "זה על השיעור.",
              "meaningZh": "是关于课的。",
              "hint": "זה על…"
            },
            {
              "speaker": "朋友",
              "isLearner": false,
              "hebrew": "אז לדני מהשיעור?",
              "unpointed": "אז לדני מהשיעור?",
              "meaningZh": "那发给跟你一起上课的达尼？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, בדיוק.",
              "unpointed": "כן, בדיוק.",
              "meaningZh": "对。",
              "hint": "כן,…"
            }
          ],
          "grammarNote": "复用「名字和工作、班级」。从 מהכיתה 或 מהעבודה 听出联系人身份。先看标签选择，再自己输入备注。 自报身份时，林可以写 זֶה לִין，诺娅可以写 זֹאת נוֹעָה。联系人已有同名者时，再补 מֵהַכִּתָּה（班上的）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「我手机里有两位诺娅。」？",
          "challengeOptions": [
            {
              "hebrew": "יש לי שתי נועות בטלפון.",
              "meaningZh": "我手机里有两位诺娅。",
              "isCorrect": true
            },
            {
              "hebrew": "כן. בארבע ליד הספרייה?",
              "meaningZh": "好。四点在图书馆旁边吗？",
              "isCorrect": false
            },
            {
              "hebrew": "אֲנִי קוֹרֵא קְצָת. לָמָּה?",
              "meaningZh": "我能读一点。怎么了？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "按消息用途在同名联系人中选一位，请同伴查收件人。",
          "transferTask": "在两张写有 דני 的联系人卡上分别加「עבודה / עברית」。搭档说要问作业或上班时间，学员点出该选谁并说明原因。",
          "transferReference": "复现本课关键句「יש לי שתי נועות בטלפון.」，替换具体信息独立完成。"
        },
        {
          "id": "a1-47",
          "number": 47,
          "title": "把最后四位分组听写",
          "tag": "综合交流",
          "scenario": "两张练习联系人卡的尾号分别是 0375、0385。听电话号码逐位读数字，保留开头的零。",
          "speakingFocus": "复用「听数字、请慢说」。电话号码逐位读，零也占一位。先每两位停一次，再按完整号码分组听写。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（把最后四位分组听写）。",
          "activeVocab": [
            {
              "hebrew": "אִישׁ קֶשֶׁר",
              "unpointed": "איש קשר",
              "transliteration": "איש קשר",
              "meaningZh": "联系人"
            },
            {
              "hebrew": "מִסְפָּר",
              "unpointed": "מספר",
              "transliteration": "מספר",
              "meaningZh": "号码"
            },
            {
              "hebrew": "טֵלֵפוֹן",
              "unpointed": "טלפון",
              "transliteration": "Telefon",
              "meaningZh": "电话",
              "wordId": "telefon"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "הוֹדָעָה",
              "unpointed": "הודעה",
              "transliteration": "הודעה",
              "meaningZh": "消息"
            },
            {
              "hebrew": "לִשְׁלֹחַ",
              "unpointed": "לשלח",
              "transliteration": "לשלח",
              "meaningZh": "发送"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "מה ארבע הספרות האחרונות במספר שלך?",
              "unpointed": "מה ארבע הספרות האחרונות במספר שלך?",
              "meaningZh": "你号码的最后四位是什么？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אפס, שלוש, שבע, חמש.",
              "unpointed": "אפס, שלוש, שבע, חמש.",
              "meaningZh": "零、三、七、五。",
              "hint": "אפס, שלוש,…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אפס שלוש, שמונה חמש?",
              "unpointed": "אפס שלוש, שמונה חמש?",
              "meaningZh": "零三、八五？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לא, שבע. אפס שלוש, שבע חמש.",
              "unpointed": "לא, שבע. אפס שלוש, שבע חמש.",
              "meaningZh": "不是，是七。零三、七五。",
              "hint": "לא, שבע.…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אפס שלוש, שבע חמש?",
              "unpointed": "אפס שלוש, שבע חמש?",
              "meaningZh": "零三、七五？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, בדיוק.",
              "unpointed": "כן, בדיוק.",
              "meaningZh": "对，没错。",
              "hint": "כן,…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "听写人",
              "isLearner": false,
              "hebrew": "בסוף שלוש, שבע, חמש?",
              "unpointed": "בסוף שלוש, שבע, חמש?",
              "meaningZh": "末尾三七五？"
            },
            {
              "speaker": "报号人",
              "isLearner": true,
              "hebrew": "לא, שלוש, שמונה, חמש.",
              "unpointed": "לא, שלוש, שמונה, חמש.",
              "meaningZh": "不，三八五。",
              "hint": "לא, שלוש,…"
            },
            {
              "speaker": "听写人",
              "isLearner": false,
              "hebrew": "אפס, שלוש, שמונה, חמש?",
              "unpointed": "אפס, שלוש, שמונה, חמש?",
              "meaningZh": "零三八五？"
            },
            {
              "speaker": "报号人",
              "isLearner": true,
              "hebrew": "נכון.",
              "unpointed": "נכון.",
              "meaningZh": "对。",
              "hint": "נכון.…"
            }
          ],
          "grammarNote": "复用「听数字、请慢说」。电话号码逐位读，零也占一位。先每两位停一次，再按完整号码分组听写。 自报身份时，林可以写 זֶה לִין，诺娅可以写 זֹאת נוֹעָה。联系人已有同名者时，再补 מֵהַכִּתָּה（班上的）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「零、三、七、五。」？",
          "challengeOptions": [
            {
              "hebrew": "אפס, שלוש, שבע, חמש.",
              "meaningZh": "零、三、七、五。",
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
          "closedBookDrill": "只改变最后四位中的一位，重问这一组再核完整号码。",
          "transferTask": "先只看练习卡 052–000–0375 或 052–000–0385，逐位、分组念完整串。另一人输入十位数字，只重问不确定的一组，再连同前导零逐位核对。",
          "transferReference": "复现本课关键句「אפס, שלוש, שבע, חמש.」，替换具体信息独立完成。"
        },
        {
          "id": "a1-48",
          "number": 48,
          "title": "发消息让新同学认出你",
          "tag": "综合交流",
          "scenario": "新同学没存林的号码。收到一条没有署名的消息后，她得弄清来信人。",
          "speakingFocus": "复用「自我介绍」。在 זה לין / זאת נועה 后加共同上课的日期。先补署名，再独立写问候和问题。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（发消息让新同学认出你）。",
          "activeVocab": [
            {
              "hebrew": "אִישׁ קֶשֶׁר",
              "unpointed": "איש קשר",
              "transliteration": "איש קשר",
              "meaningZh": "联系人"
            },
            {
              "hebrew": "מִסְפָּר",
              "unpointed": "מספר",
              "transliteration": "מספר",
              "meaningZh": "号码"
            },
            {
              "hebrew": "טֵלֵפוֹן",
              "unpointed": "טלפון",
              "transliteration": "Telefon",
              "meaningZh": "电话",
              "wordId": "telefon"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "הוֹדָעָה",
              "unpointed": "הודעה",
              "transliteration": "הודעה",
              "meaningZh": "消息"
            },
            {
              "hebrew": "לִשְׁלֹחַ",
              "unpointed": "לשלח",
              "transliteration": "לשלח",
              "meaningZh": "发送"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "שלום, זאת נועה מהכיתה?",
              "unpointed": "שלום, זאת נועה מהכיתה?",
              "meaningZh": "你好，是我们班的诺娅吗？",
              "hint": "שלום, זאת…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כן. מי זה?",
              "unpointed": "כן. מי זה?",
              "meaningZh": "对。你是哪位？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "זה לין מהשיעור ביום שני.",
              "unpointed": "זה לין מהשיעור ביום שני.",
              "meaningZh": "我是星期一那节课上的林。",
              "hint": "זה לין…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "היי לין! זה המספר החדש שלך?",
              "unpointed": "היי לין! זה המספר החדש שלך?",
              "meaningZh": "嗨，林！这是你的新号码吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן. איזה תרגיל יש למחר?",
              "unpointed": "כן. איזה תרגיל יש למחר?",
              "meaningZh": "对。明天要做哪道题？",
              "hint": "כן. איזה…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "תרגיל שלוש בעמוד עשרים.",
              "unpointed": "תרגיל שלוש בעמוד עשרים.",
              "meaningZh": "第二十页第三题。"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "新同学",
              "isLearner": false,
              "hebrew": "שלום, מי זה?",
              "unpointed": "שלום, מי זה?",
              "meaningZh": "你好，你是哪位？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "זה לין מהשיעור.",
              "unpointed": "זה לין מהשיעור.",
              "meaningZh": "我是班上的林。",
              "hint": "זה לין…"
            },
            {
              "speaker": "新同学",
              "isLearner": false,
              "hebrew": "היי, לין! באיזו שעה נפגשים?",
              "unpointed": "היי, לין! באיזו שעה נפגשים?",
              "meaningZh": "嗨，林！几点见？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בחמש, ליד הכיתה.",
              "unpointed": "בחמש, ליד הכיתה.",
              "meaningZh": "五点，教室旁。",
              "hint": "בחמש, ליד…"
            }
          ],
          "grammarNote": "复用「自我介绍」。在 זה לין / זאת נועה 后加共同上课的日期。先补署名，再独立写问候和问题。 自报身份时，林可以写 זֶה לִין，诺娅可以写 זֹאת נוֹעָה。联系人已有同名者时，再补 מֵהַכִּתָּה（班上的）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「你好，是我们班的诺娅吗？」？",
          "challengeOptions": [
            {
              "hebrew": "שלום, זאת נועה מהכיתה?",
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
          "closedBookDrill": "换一个名字和问题写给搭档，他要能辨认发件人并直接答复。",
          "transferTask": "遮住示范，给角色卡上的新同学写第一条消息。把问候、自己的名字和一个具体问题写进去。收件人要能据此直接回复。",
          "transferReference": "复现本课关键句「שלום, זאת נועה מהכיתה?」，替换具体信息独立完成。"
        },
        {
          "id": "a1-49",
          "number": 49,
          "title": "见面地点改了",
          "tag": "综合交流",
          "scenario": "林原本以为要在图书馆旁边等诺娅。读完她的消息，你会去哪里等？还要带上什么？",
          "speakingFocus": "复用「改约时保留的信息」。收到新地点后用自己的话复述。先圈消息里改变的词，再盖住原文回复。",
          "listenQuestion": "第一遍听：遮住中文听完对话，听出决定下一步的关键信息（见面地点改了）。",
          "activeVocab": [
            {
              "hebrew": "אִישׁ קֶשֶׁר",
              "unpointed": "איש קשר",
              "transliteration": "איש קשר",
              "meaningZh": "联系人"
            },
            {
              "hebrew": "מִסְפָּר",
              "unpointed": "מספר",
              "transliteration": "מספר",
              "meaningZh": "号码"
            },
            {
              "hebrew": "טֵלֵפוֹן",
              "unpointed": "טלפון",
              "transliteration": "Telefon",
              "meaningZh": "电话",
              "wordId": "telefon"
            }
          ],
          "receptiveVocab": [],
          "recycledVocab": [
            {
              "hebrew": "הוֹדָעָה",
              "unpointed": "הודעה",
              "transliteration": "הודעה",
              "meaningZh": "消息"
            },
            {
              "hebrew": "לִשְׁלֹחַ",
              "unpointed": "לשלח",
              "transliteration": "לשלח",
              "meaningZh": "发送"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "היי לין, זאת נועה. ניפגש מחר?",
              "unpointed": "היי לין, זאת נועה. ניפגש מחר?",
              "meaningZh": "嗨，林，我是诺娅。明天见吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן. בארבע ליד הספרייה?",
              "unpointed": "כן. בארבע ליד הספרייה?",
              "meaningZh": "好。四点在图书馆旁边吗？",
              "hint": "כן. בארבע…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "בארבע, אבל בבית הקפה מול הספרייה.",
              "unpointed": "בארבע, אבל בבית הקפה מול הספרייה.",
              "meaningZh": "是四点，不过在图书馆对面的咖啡馆。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "הבנתי. צריך להביא את הספר?",
              "unpointed": "הבנתי. צריך להביא את הספר?",
              "meaningZh": "明白了。需要带书吗？",
              "hint": "הבנתי. צריך…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כן, נקרא יחד.",
              "unpointed": "כן, נקרא יחד.",
              "meaningZh": "要带，我们一起读。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בסדר, אביא את הספר. נתראה מחר בארבע בבית הקפה מול הספרייה.",
              "unpointed": "בסדר, אביא את הספר. נתראה מחר בארבע בבית הקפה מול הספרייה.",
              "meaningZh": "好，我带书。明天四点，图书馆对面的咖啡馆见。",
              "hint": "בסדר, אביא…"
            }
          ],
          "variantDialogueTitle": "换角再说",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "ניפגש בחמש בפארק?",
              "unpointed": "ניפגש בחמש בפארק?",
              "meaningZh": "五点公园见？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אפשר בשש?",
              "unpointed": "אפשר בשש?",
              "meaningZh": "六点可以吗？",
              "hint": "אפשר…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "כן. תביא את הכדור?",
              "unpointed": "כן. תביא את הכדור?",
              "meaningZh": "好。你带球吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, בשש בפארק עם הכדור.",
              "unpointed": "כן, בשש בפארק עם הכדור.",
              "meaningZh": "好，六点在公园，我带球。",
              "hint": "כן, בשש…"
            }
          ],
          "grammarNote": "复用「改约时保留的信息」。收到新地点后用自己的话复述。先圈消息里改变的词，再盖住原文回复。 自报身份时，林可以写 זֶה לִין，诺娅可以写 זֹאת נוֹעָה。联系人已有同名者时，再补 מֵהַכִּתָּה（班上的）。",
          "challengePrompt": "根据本课情境，下面哪一句希伯来语可以表达「好。四点在图书馆旁边吗？」？",
          "challengeOptions": [
            {
              "hebrew": "כן. בארבע ליד הספרייה?",
              "meaningZh": "好。四点在图书馆旁边吗？",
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
          "closedBookDrill": "各自记录改后的时间和带球人，最后打开日历比较。",
          "transferTask": "鲁特发来「היי, זאת רות. ניפגש ביום שני בחמש בפארק? תוכל להביא את הכדור?」。你要用新号码回复她。接受或另约时间，告诉她在哪儿见、球由谁带，最后留下自己的名字。鲁特读完，把约好的事记进日历。",
          "transferReference": "复现本课关键句「כן. בארבע ליד הספרייה?」，替换具体信息独立完成。"
        }
      ]
    }
  ],
  "surprises": [
    {
      "fromLesson": "加练 · 咖啡馆关门了",
      "twist": "诺娅到店才发现关门了，发来「בית הקפה סגור. ניפגש בבית הקפה ליד התחנה?」。",
      "learnerResponses": "回复确认改去车站旁的咖啡馆，并更新日历中的地点。",
      "partnerFollowUp": "核对日历最终地点是否已改为车站旁的咖啡馆。"
    },
    {
      "fromLesson": "加练 · 小票开错了",
      "twist": "店员误开了「קפה גדול 15 ₪」，超出预算 12 ₪。",
      "learnerResponses": "指出杯型错误：רגע, ביקשתי קפה קטן.",
      "partnerFollowUp": "店员道歉并将小票改为「קפה קטן 11 ₪」。"
    }
  ],
  "capstoneCards": [
    {
      "roleTitle": "第一站 · 看懂新邀约并赴约",
      "goal": "读懂诺娅发来的周四五点邀约（银行对面咖啡馆），提议改到五点半并确认碰面地点，把约定记进日历。",
      "checklist": "回复「בחמש אני לא פנויה. אפשר בחמש וחצי בבית הקפה מול הבנק?」，并在日历记下周四 17:30、银行对面咖啡馆。"
    },
    {
      "roleTitle": "第二站 · 到店后听问、选择并结账",
      "goal": "手握 12 ₪ 从菜单点小杯加奶不加糖咖啡（11 ₪），听懂店员追问口味并核对小票价格。",
      "checklist": "准确点出 קפה קטן，听懂奶/糖追问后答出 עם חלב 与 בלי סוכר，核对应付 11 ₪。"
    },
    {
      "roleTitle": "第三站 · 六选一生活场景实战",
      "goal": "从家里找书、市场买菜、看天气挑衣、聊共同爱好、听懂课堂作业、给新同学留言中任抽一项完成。",
      "checklist": "能主动请求慢说或重说，且同伴仅凭你的口头或文字信息能完成正确核对。"
    }
  ]
};
