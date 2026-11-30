import type { CourseStage } from '../../types/hebrew';

export const A2_COURSE: CourseStage = {
  "id": "course_a2",
  "code": "A2",
  "title": "A2 办好日常小事",
  "shortTitle": "A2 课程",
  "subtitle": "应对缺货、改约、换乘、换货、电话预约、维修与双视角信息差",
  "entryRequirement": "已能进行简单个人问答，读写熟悉场景中的短消息（建议完成 A1 或通过跳级考核）。",
  "exitTask": "读原预约、听工作人员告知时间变动，通过口头问答确定新时段，并给同伴写出含日期、地点和物品的确认消息。",
  "literacyNote": "日常熟词转为无元音点形式呈现（核心词卡提供元音点与音标对照），每单元配「材料甲 / 材料乙」双视角信息差与「对话一 / 对话二」变化演练。",
  "units": [
    {
      "id": "a2-u01",
      "number": 1,
      "title": "饮品售罄了",
      "summary": "柜台的菜单还没有更新。林替两个人下单，两人的口味不同。",
      "coreWords": [
        {
          "hebrew": "נִגְמַר",
          "unpointed": "נגמר",
          "transliteration": "Nigmar",
          "meaningZh": "卖完"
        },
        {
          "hebrew": "נִשְׁאַר",
          "unpointed": "נשאר",
          "transliteration": "Nishar",
          "meaningZh": "还剩",
          "wordId": "nishar"
        },
        {
          "hebrew": "כּוֹס",
          "unpointed": "כוס",
          "transliteration": "Kos",
          "meaningZh": "杯",
          "wordId": "kos"
        },
        {
          "hebrew": "מָנָה",
          "unpointed": "מנה",
          "transliteration": "Manah",
          "meaningZh": "一份",
          "wordId": "manah"
        },
        {
          "hebrew": "תַּפּוּזִים",
          "unpointed": "תפוזים",
          "transliteration": "Tapuzim",
          "meaningZh": "橙子"
        }
      ],
      "keyExpressions": [
        "听到 נגמר，划掉卖完的东西。听到 נשאר，留意后面还剩什么、够几个人。"
      ],
      "unitTask": "听店员解释，换一种饮品并确认数量",
      "materialA": {
        "title": "材料甲（视角一）",
        "hebrew": "תפריט הבוקר: תה קר, מיץ תפוזים, מים, מרק ירקות.",
        "unpointed": "תפריט הבוקר: תה קר, מיץ תפוזים, מים, מרק ירקות.",
        "noteZh": "早间菜单"
      },
      "materialB": {
        "title": "材料乙（视角二）",
        "hebrew": "פתק מהמטבח: אין מיץ תפוזים. נשאר מרק אחד. יש סלט.",
        "unpointed": "פתק מהמטבח: אין מיץ תפוזים. נשאר מרק אחד. יש סלט.",
        "noteZh": "厨房便条"
      },
      "lessons": [
        {
          "id": "a2-01",
          "number": 1,
          "title": "哪种饮料刚卖完",
          "tag": "双对话变式",
          "scenario": "早间菜单还没划掉售罄饮品。林替两个人点橙汁时得知刚卖完，需要在冰茶和水之间重新选择。",
          "speakingFocus": "本课要会用：המיץ נגמר（果汁卖完了）。",
          "listenQuestion": "店里哪种饮料已经卖完？对话二里苹果汁还剩几杯，店员在杯盖上写了什么？",
          "activeVocab": [
            {
              "hebrew": "הַמִּיץ נִגְמַר",
              "unpointed": "המיץ נגמר",
              "transliteration": "Hamitz nigmar",
              "meaningZh": "果汁卖完了"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "תַּפְרִיט הַבֹּקֶר",
              "unpointed": "תפריט הבוקר",
              "transliteration": "Tafrit haboker",
              "meaningZh": "早间菜单"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "עִם אוֹ בְּלִי",
              "unpointed": "עם או בלי",
              "transliteration": "Im o bli",
              "meaningZh": "加不加"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אפשר שתי כוסות מיץ תפוזים?",
              "unpointed": "אפשר שתי כוסות מיץ תפוזים?",
              "meaningZh": "可以来两杯橙汁吗？",
              "hint": "אפשר שתי…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "המיץ נגמר. יש תה קר או מים.",
              "unpointed": "המיץ נגמר. יש תה קר או מים.",
              "meaningZh": "果汁卖完了。有冰茶或水。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אפשר לטעום את התה?",
              "unpointed": "אפשר לטעום את התה?",
              "meaningZh": "可以尝一口茶吗？",
              "hint": "אפשר לטעום…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "בטח. הנה, תטעם.",
              "unpointed": "בטח. הנה, תטעם.",
              "meaningZh": "当然。给，尝尝。"
            }
          ],
          "variantDialogueTitle": "这次卖完的是冰茶",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "שתי כוסות תה קר, בבקשה.",
              "unpointed": "שתי כוסות תה קר, בבקשה.",
              "meaningZh": "请给我两杯冰茶。",
              "hint": "שתי כוסות…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "בדיוק נגמר התה. נשאר מיץ תפוחים, אבל רק כוס אחת.",
              "unpointed": "בדיוק נגמר התה. נשאר מיץ תפוחים, אבל רק כוס אחת.",
              "meaningZh": "茶刚卖完。还有苹果汁，但只够一杯。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז כוס מיץ וכוס מים. אפשר לסמן מה יש בכל כוס?",
              "unpointed": "אז כוס מיץ וכוס מים. אפשר לסמן מה יש בכל כוס?",
              "meaningZh": "那一杯果汁、一杯水。可以标一下每杯是什么吗？",
              "hint": "אז כוס…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "כן. אכתוב על המכסים ״מיץ״ ו״מים״.",
              "unpointed": "כן. אכתוב על המכסים ״מיץ״ ו״מים״.",
              "meaningZh": "可以。我在杯盖上写「果汁」和「水」。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「המיץ נגמר」，并在变化情境中灵活改口。",
          "challengePrompt": "想用希伯来语说出「可以来两杯橙汁吗？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "אפשר שתי כוסות מיץ תפוזים?",
              "meaningZh": "可以来两杯橙汁吗？",
              "isCorrect": true
            },
            {
              "hebrew": "רגע, כתוב כאן פעמיים תה.",
              "meaningZh": "等一下，上面记了两份茶。",
              "isCorrect": false
            },
            {
              "hebrew": "אם נדחה למחר, נוכל לשבת בספרייה?",
              "meaningZh": "如果推到明天，能坐在图书馆吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：顾客想点两杯不同的饮料。　店员：店员暗选冰茶或橙汁售罄，可另供水。",
          "swapCheck": "顾客用 מה נשאר?（还剩什么？）追问，取餐人摆出两杯不同且有货的饮品。",
          "transferTask": "在菜单上圈出两种替代品。搭档改说 נגמר התה，只听回答，说出还能点什么。",
          "transferReference": "参考变化情境（这次卖完的是冰茶）：林：「שתי כוסות תה קר, בבקשה.」（请给我两杯冰茶。） → 店员：「בדיוק נגמר התה. נשאר מיץ תפוחים, אבל רק כוס אחת.」（茶刚卖完。还有苹果汁，但只够一杯。）",
          "coachingTip": "顾客看菜单，店员看厨房便条。第一遍听店员说完，顾客划掉卖完的饮品；再演一遍时，顾客可以先问能不能尝一口。第二段交换角色。最后收起对白，店员暗选一种饮品，只留一杯；顾客替两个人点单，说清每人喝什么。店员写好杯签，顾客核对两杯有没有拿反。"
        },
        {
          "id": "a2-02",
          "number": 2,
          "title": "有人要甜，有人不喝甜的",
          "tag": "双对话变式",
          "scenario": "林给自己和鲁特买饮料，但鲁特不喝带糖的。点单时要先问清茶是不是已经调甜了。",
          "speakingFocus": "本课要会用：בשבילה（给她）。",
          "listenQuestion": "店里的茶是提前加好糖的还是现场加糖？给鲁特的那杯装在什么杯子里？",
          "activeVocab": [
            {
              "hebrew": "בִּשְׁבִילָהּ",
              "unpointed": "בשבילה",
              "transliteration": "Bishvilah",
              "meaningZh": "给她"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "מָתוֹק",
              "unpointed": "מתוק",
              "transliteration": "Matok",
              "meaningZh": "甜",
              "wordId": "matok"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "הַמִּיץ נִגְמַר",
              "unpointed": "המיץ נגמר",
              "transliteration": "Hamitz nigmar",
              "meaningZh": "果汁卖完了"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "התה עם סוכר? חברה שלי לא רוצה סוכר.",
              "unpointed": "התה עם סוכר? חברה שלי לא רוצה סוכר.",
              "meaningZh": "茶加糖了吗？我朋友不想喝甜的。",
              "hint": "התה עם…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "כן, התה מתוק. אז בשבילה מים, ובשבילך תה?",
              "unpointed": "כן, התה מתוק. אז בשבילה מים, ובשבילך תה?",
              "meaningZh": "加了，茶是甜的。那给她水，给你茶？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן. אפשר לכתוב ״רות״ על הכוס שלה?",
              "unpointed": "כן. אפשר לכתוב ״רות״ על הכוס שלה?",
              "meaningZh": "对。可以在她的杯子上写「鲁特」吗？",
              "hint": "כן. אפשר…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "בטח. והתה שלך בכוס עם המכסה הכחול.",
              "unpointed": "בטח. והתה שלך בכוס עם המכסה הכחול.",
              "meaningZh": "可以。蓝盖子那杯茶是你的。"
            }
          ],
          "variantDialogueTitle": "无糖茶也可以选",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "התה כבר ממותק, או שמוסיפים סוכר כאן?",
              "unpointed": "התה כבר ממותק, או שמוסיפים סוכר כאן?",
              "meaningZh": "茶已经调甜了，还是在这儿另加糖？",
              "hint": "התה כבר…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "מוסיפים כאן. למי להכין תה בלי סוכר?",
              "unpointed": "מוסיפים כאן. למי להכין תה בלי סוכר?",
              "meaningZh": "糖在这儿加。哪位要无糖茶？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לחברה שלי. לי תה עם סוכר, בבקשה.",
              "unpointed": "לחברה שלי. לי תה עם סוכר, בבקשה.",
              "meaningZh": "给我的朋友。请给我加糖的茶。",
              "hint": "לחברה שלי.…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "שתי כוסות תה. סוכר רק בכוס שלך.",
              "unpointed": "שתי כוסות תה. סוכר רק בכוס שלך.",
              "meaningZh": "两杯茶。只有你那杯加糖。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「בשבילה」，并在变化情境中灵活改口。",
          "challengePrompt": "轮到你回应「对。可以在她的杯子上写「鲁特」吗？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "כן. אפשר לכתוב ״רות״ על הכוס שלה?",
              "meaningZh": "对。可以在她的杯子上写「鲁特」吗？",
              "isCorrect": true
            },
            {
              "hebrew": "השיעור ביום שני מבוטל?",
              "meaningZh": "星期一的课取消了吗？",
              "isCorrect": false
            },
            {
              "hebrew": "אז מחר בחמש בספרייה?",
              "meaningZh": "那明天五点图书馆见？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你自己想喝甜的，给鲁特带无糖的。　店员：店员手里拿着两张空杯签，先只问「加糖吗」。",
          "swapCheck": "顾客用 בשבילי 或 בשבילה 说明每杯给谁，两人把杯签分别贴到各自对应的杯子上。",
          "transferTask": "先用 בשבילה 指出喝饮品的人，再把对象换成男性朋友，用 בשבילו 反问对方，两人各自写好杯签。",
          "transferReference": "参考变化情境（无糖茶也可以选）：林：「התה כבר ממותק, או שמוסיפים סוכר כאן?」（茶已经调甜了，还是在这儿另加糖？） → 店员：「מוסיפים כאן. למי להכין תה בלי סוכר?」（糖在这儿加。哪位要无糖茶？）"
        },
        {
          "id": "a2-03",
          "number": 3,
          "title": "一份汤要怎样分",
          "tag": "双对话变式",
          "scenario": "厨房只剩最后一份蔬菜汤。林和同伴得商量第二份改点沙拉，还是选热米饭。",
          "speakingFocus": "本课要会用：במקום המנה השנייה（替换第二份）。",
          "listenQuestion": "汤只剩一份时，对话一和对话二里第二份主食分别换成了什么？",
          "activeVocab": [
            {
              "hebrew": "בִּמְקוֹם הַמָּנָה הַשְּׁנִיָּה",
              "unpointed": "במקום המנה השנייה",
              "transliteration": "Bimkom hamanah hashniyah",
              "meaningZh": "替换第二份"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "נִשְׁאַר",
              "unpointed": "נשאר",
              "transliteration": "Nishar",
              "meaningZh": "还剩",
              "wordId": "nishar"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "בִּשְׁבִילָהּ",
              "unpointed": "בשבילה",
              "transliteration": "Bishvilah",
              "meaningZh": "给她"
            }
          ],
          "dialogue": [
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "נשאר רק מרק אחד. מה להביא במקום המנה השנייה?",
              "unpointed": "נשאר רק מרק אחד. מה להביא במקום המנה השנייה?",
              "meaningZh": "只剩一份汤。第二份换什么？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אפשר סלט במקום מרק?",
              "unpointed": "אפשר סלט במקום מרק?",
              "meaningZh": "可以把汤换成沙拉吗？",
              "hint": "אפשר סלט…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "כן. תרצו לחלק גם את המרק לשתי קערות?",
              "unpointed": "כן. תרצו לחלק גם את המרק לשתי קערות?",
              "meaningZh": "可以。汤也要分装在两个碗里吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לא, המרק בשבילי והסלט בשבילה.",
              "unpointed": "לא, המרק בשבילי והסלט בשבילה.",
              "meaningZh": "不用，汤给我，沙拉给她。",
              "hint": "לא, המרק…"
            }
          ],
          "variantDialogueTitle": "两人都想吃热的",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אם נשארה רק מנה אחת של מרק, מה עוד יש?",
              "unpointed": "אם נשארה רק מנה אחת של מרק, מה עוד יש?",
              "meaningZh": "如果汤只剩一份了，还有什么？",
              "hint": "אם נשארה…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "יש סלט קר או אורז חם. מה יתאים לכם?",
              "unpointed": "יש סלט קר או אורז חם. מה יתאים לכם?",
              "meaningZh": "有凉沙拉或热米饭。你们要哪样？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אנחנו רוצים משהו חם. מנה אחת של אורז ומרק אחד, בבקשה.",
              "unpointed": "אנחנו רוצים משהו חם. מנה אחת של אורז ומרק אחד, בבקשה.",
              "meaningZh": "我们想吃热的。请给一份米饭和一份汤。",
              "hint": "אנחנו רוצים…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "רשמתי. מי מכם מקבל את האורז?",
              "unpointed": "רשמתי. מי מכם מקבל את האורז?",
              "meaningZh": "记好了。你们哪位吃米饭？"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「במקום המנה השנייה」，并在变化情境中灵活改口。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「可以把汤换成沙拉吗？」？",
          "challengeOptions": [
            {
              "hebrew": "אפשר סלט במקום מרק?",
              "meaningZh": "可以把汤换成沙拉吗？",
              "isCorrect": true
            },
            {
              "hebrew": "רות מגיעה בחצי. נתחיל בלעדיה?",
              "meaningZh": "鲁特半点到。我们先开始吗？",
              "isCorrect": false
            },
            {
              "hebrew": "הקו הזה מגיע למלון?",
              "meaningZh": "这趟车到旅馆吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "店员：你和朋友各想要一份汤，如果只剩一份，两人可以分。　林：厨房只剩一份汤，可提供两个碗；沙拉卖完了，还有面包。",
          "swapCheck": "买家问 אפשר שתי קערות?（可以要两个碗吗？），把一份汤、两个碗和实际配菜说清楚。",
          "transferTask": "读厨房便条，只改售罄的一项。换成「אין סלט, יש לחם」时，划掉缺货项并提出一种可行的替换。",
          "transferReference": "参考变化情境（两人都想吃热的）：林：「אם נשארה רק מנה אחת של מרק, מה עוד יש?」（如果汤只剩一份了，还有什么？） → 店员：「יש סלט קר או אורז חם. מה יתאים לכם?」（有凉沙拉或热米饭。你们要哪样？）"
        },
        {
          "id": "a2-04",
          "number": 4,
          "title": "收银单和杯签对得上吗",
          "tag": "三场递进实战",
          "scenario": "取餐时收银单上误记了两杯茶，而且杯签上的名字也贴反了。核对清楚后转告取餐同伴。",
          "speakingFocus": "本课要会用：פעמיים תה（两杯茶（字面：两次茶）。",
          "listenQuestion": "收银单和杯签各出了什么差错？最后鲁特和朋友各自拿到了什么饮品？",
          "activeVocab": [
            {
              "hebrew": "פַּעֲמַיִם תֵּה",
              "unpointed": "פעמיים תה",
              "transliteration": "Paamayim teh",
              "meaningZh": "两杯茶（字面：两次茶"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "לְשַׁנּוֹת",
              "unpointed": "לשנות",
              "transliteration": "Leshanot",
              "meaningZh": "更改",
              "wordId": "leshanot"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "בִּמְקוֹם הַמָּנָה הַשְּׁנִיָּה",
              "unpointed": "במקום המנה השנייה",
              "transliteration": "Bimkom hamanah hashniyah",
              "meaningZh": "替换第二份"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "רגע, כתוב כאן פעמיים תה.",
              "unpointed": "רגע, כתוב כאן פעמיים תה.",
              "meaningZh": "等一下，上面记了两份茶。",
              "hint": "רגע, כתוב…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "נכון, אני משנה לתה אחד ולמים. עכשיו זה בסדר?",
              "unpointed": "נכון, אני משנה לתה אחד ולמים. עכשיו זה בסדר?",
              "meaningZh": "对，我改成一杯茶和一份水。现在对了吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כן, תודה. והסלט בשביל החברה שלי.",
              "unpointed": "כן, תודה. והסלט בשביל החברה שלי.",
              "meaningZh": "对，谢谢。沙拉给我朋友。",
              "hint": "כן, תודה.…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "אשים את הסלט ליד המים שלה. עוד משהו?",
              "unpointed": "אשים את הסלט ליד המים שלה. עוד משהו?",
              "meaningZh": "我把沙拉放她的水旁边。还要别的吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "זה הכול, תודה.",
              "unpointed": "זה הכול, תודה.",
              "meaningZh": "就这些，谢谢。",
              "hint": "זה הכול,…"
            }
          ],
          "variantDialogueTitle": "金额没错，名字写反了",
          "variantDialogue": [
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "שתי הכוסות כאן. למה את מחזירה אותן?",
              "unpointed": "שתי הכוסות כאן. למה את מחזירה אותן?",
              "meaningZh": "两杯都在，你为什么把杯子递回来？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "המשקאות נכונים, אבל השמות הפוכים. התה בשביל רות.",
              "unpointed": "המשקאות נכונים, אבל השמות הפוכים. התה בשביל רות.",
              "meaningZh": "饮料对了，可名字写反了。茶给鲁特。",
              "hint": "המשקאות נכונים,…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "אז אחליף את הפתקים. ומי מקבלת מים?",
              "unpointed": "אז אחליף את הפתקים. ומי מקבלת מים?",
              "meaningZh": "那我换一下标签。谁要水？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אני. תודה!",
              "unpointed": "אני. תודה!",
              "meaningZh": "我。谢谢！",
              "hint": "אני.…"
            }
          ],
          "thirdDialogueTitle": "信息接力",
          "thirdDialogue": [
            {
              "speaker": "收银员",
              "isLearner": false,
              "hebrew": "הזמנתם שני מיצים?",
              "unpointed": "הזמנתם שני מיצים?",
              "meaningZh": "你们点了两杯果汁？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "רק מיץ אחד. בשבילי תה בלי סוכר.",
              "unpointed": "רק מיץ אחד. בשבילי תה בלי סוכר.",
              "meaningZh": "只点了一杯。我自己要无糖茶。",
              "hint": "רק מיץ…"
            },
            {
              "speaker": "收银员",
              "isLearner": false,
              "hebrew": "נגמר המיץ. יש מים או תה קר.",
              "unpointed": "נגמר המיץ. יש מים או תה קר.",
              "meaningZh": "果汁没了，有水或冰茶。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז מים בשבילו, ותה בשבילי.",
              "unpointed": "אז מים בשבילו, ותה בשבילי.",
              "meaningZh": "那给他水，我要茶。",
              "hint": "אז מים…"
            },
            {
              "speaker": "收银员",
              "isLearner": false,
              "hebrew": "רגע, על הפתק מהמטבח כתוב בטעות פעמיים תה. לשנות גם את הקבלה?",
              "unpointed": "רגע, על הפתק מהמטבח כתוב בטעות פעמיים תה. לשנות גם את הקבלה?",
              "meaningZh": "等等，厨房便条上错写成了两杯茶。小票也一起改吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן. כוס מים וכוס תה בלי סוכר.",
              "unpointed": "כן. כוס מים וכוס תה בלי סוכר.",
              "meaningZh": "对，一杯水，一杯无糖茶。",
              "hint": "כן. כוס…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「פעמיים תה」，并在变化情境中灵活改口。",
          "challengePrompt": "想用希伯来语说出「等一下，上面记了两份茶。」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "רגע, כתוב כאן פעמיים תה.",
              "meaningZh": "等一下，上面记了两份茶。",
              "isCorrect": true
            },
            {
              "hebrew": "אם נדחה למחר, נוכל לשבת בספרייה?",
              "meaningZh": "如果推到明天，能坐在图书馆吗？",
              "isCorrect": false
            },
            {
              "hebrew": "המזוודה שלי אצלך?",
              "meaningZh": "我的箱子在你那儿吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "第三人只看改后的小票摆杯签，看看哪杯还需要标明无糖。重演时，店员另藏一种缺货饮料。",
          "transferTask": "顾客点两种不同饮品，店员暗选一种缺货，提出两种备选。顾客复述两人的新订单，随后核对杯签与小票上的数量。",
          "transferReference": "参考变化情境（金额没错，名字写反了）：店员：「שתי הכוסות כאן. למה את מחזירה אותן?」（两杯都在，你为什么把杯子递回来？） → 诺娅：「המשקאות נכונים, אבל השמות הפוכים. התה בשביל רות.」（饮料对了，可名字写反了。茶给鲁特。）"
        }
      ]
    },
    {
      "id": "a2-u02",
      "number": 2,
      "title": "时间地点改了",
      "summary": "鲁特与林约好一起复习，后来各收到一条不同的消息。",
      "coreWords": [
        {
          "hebrew": "לִדְחוֹת",
          "unpointed": "לדחות",
          "transliteration": "Lidchot",
          "meaningZh": "推迟",
          "wordId": "ledachot"
        },
        {
          "hebrew": "לְאַחֵר",
          "unpointed": "לאחר",
          "transliteration": "Le’acher",
          "meaningZh": "迟到"
        },
        {
          "hebrew": "פָּנוּי",
          "unpointed": "פנוי",
          "transliteration": "Panui",
          "meaningZh": "有空",
          "wordId": "panui"
        },
        {
          "hebrew": "נוֹחַ",
          "unpointed": "נוח",
          "transliteration": "Noach",
          "meaningZh": "方便",
          "wordId": "noach"
        },
        {
          "hebrew": "סָגוּר",
          "unpointed": "סגור",
          "transliteration": "Sagur",
          "meaningZh": "关闭",
          "wordId": "sagur"
        }
      ],
      "keyExpressions": [
        "对照 השיעור מבוטל（课取消了）和 הספרייה סגורה（图书馆关门了）。听清变的是哪一件事，再看当天还能不能一起学习。"
      ],
      "unitTask": "核对两条消息，约定双方都方便的时间",
      "materialA": {
        "title": "材料甲（视角一）",
        "hebrew": "ההזמנה המקורית: יום שני, 16:00, בספרייה.",
        "unpointed": "ההזמנה המקורית: יום שני, 16:00, בספרייה."
      },
      "materialB": {
        "title": "材料乙（视角二）",
        "hebrew": "עדכון מנועה: הספרייה סגורה ביום שני. בית הקפה פתוח עד שש.",
        "unpointed": "עדכון מנועה: הספרייה סגורה ביום שני. בית הקפה פתוח עד שש."
      },
      "lessons": [
        {
          "id": "a2-05",
          "number": 5,
          "title": "哪一项安排取消了",
          "tag": "双对话变式",
          "scenario": "周一的安排临时有变。林和达尼各自收到半截消息，需要先核对到底是停课还是图书馆闭馆。",
          "speakingFocus": "本课要会用：רק המקום משתנה（只换地点）。",
          "listenQuestion": "对话一和对话二里，周一真正取消的分别是哪一项安排？两人改去哪里自习？",
          "activeVocab": [
            {
              "hebrew": "רַק הַמָּקוֹם מִשְׁתַּנֶּה",
              "unpointed": "רק המקום משתנה",
              "transliteration": "Rak hamakom mishtaneh",
              "meaningZh": "只换地点"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "הַזְמָנָה מְקוֹרִית",
              "unpointed": "הזמנה מקורית",
              "transliteration": "Hazmanah mekorit",
              "meaningZh": "原邀约"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "בְּאֵיזוֹ שָׁעָה",
              "unpointed": "באיזו שעה",
              "transliteration": "Be-eizo shaah",
              "meaningZh": "几点"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "השיעור ביום שני מבוטל?",
              "unpointed": "השיעור ביום שני מבוטל?",
              "meaningZh": "星期一的课取消了吗？",
              "hint": "השיעור ביום…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "לא השיעור. הספרייה סגורה, אז רק המקום משתנה.",
              "unpointed": "לא השיעור. הספרייה סגורה, אז רק המקום משתנה.",
              "meaningZh": "课没取消。图书馆关门了，所以只换地点。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז אפשר עדיין ללמוד יחד היום?",
              "unpointed": "אז אפשר עדיין ללמוד יחד היום?",
              "meaningZh": "那今天仍然可以一起学习吗？",
              "hint": "אז אפשר…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "כן, בבית הקפה. הוא פתוח עד שש.",
              "unpointed": "כן, בבית הקפה. הוא פתוח עד שש.",
              "meaningZh": "可以，去咖啡馆。那里开到六点。"
            }
          ],
          "variantDialogueTitle": "课取消了，图书馆还开着",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "הספרייה פתוחה. למה כולם יוצאים?",
              "unpointed": "הספרייה פתוחה. למה כולם יוצאים?",
              "meaningZh": "图书馆开着，为什么大家往外走？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "השיעור בוטל. אפשר להישאר לקרוא, אבל המורה לא תגיע.",
              "unpointed": "השיעור בוטל. אפשר להישאר לקרוא, אבל המורה לא תגיע.",
              "meaningZh": "课取消了。可以留下看书，但老师不会来。",
              "hint": "השיעור בוטל.…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אז אודיע ללין שלא יחכה למורה.",
              "unpointed": "אז אודיע ללין שלא יחכה למורה.",
              "meaningZh": "那我告诉林，不用等老师。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "תכתוב גם שהספרייה פתוחה אם הוא רוצה ללמוד לבד.",
              "unpointed": "תכתוב גם שהספרייה פתוחה אם הוא רוצה ללמוד לבד.",
              "meaningZh": "也写一句图书馆开着，他可以自己来学。",
              "hint": "תכתוב גם…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「רק המקום משתנה」，并在变化情境中灵活改口。",
          "challengePrompt": "轮到你回应「星期一的课取消了吗？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "השיעור ביום שני מבוטל?",
              "meaningZh": "星期一的课取消了吗？",
              "isCorrect": true
            },
            {
              "hebrew": "אז מחר בחמש בספרייה?",
              "meaningZh": "那明天五点图书馆见？",
              "isCorrect": false
            },
            {
              "hebrew": "אם ארצה להישאר גם בחמישי, צריך להוסיף לילה?",
              "meaningZh": "如果周四也想住，就要加一晚吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你只知道周一图书馆开放。　达尼：朋友收到「课取消，图书馆开放」的消息。",
          "swapCheck": "用 מה מבוטל?（取消的是什么？）确认，只从日历上划掉课程。",
          "transferTask": "用两种颜色标出活动与地点。换成「השיעור מבוטל, הספרייה פתוחה」后，用仍然成立的信息纠正对方。",
          "transferReference": "参考变化情境（课取消了，图书馆还开着）：达尼：「הספרייה פתוחה. למה כולם יוצאים?」（图书馆开着，为什么大家往外走？） → 诺娅：「השיעור בוטל. אפשר להישאר לקרוא, אבל המורה לא תגיע.」（课取消了。可以留下看书，但老师不会来。）"
        },
        {
          "id": "a2-06",
          "number": 6,
          "title": "能晚到多久",
          "tag": "双对话变式",
          "scenario": "原定四点集合复习，有人路上要晚一刻钟，还有人要四点半才到，甚至钥匙也在迟到的人手里。",
          "speakingFocus": "本课要会用：אאחר ברבע שעה（我会晚一刻钟）。",
          "listenQuestion": "鲁特几点才能赶到？对话二里大门钥匙在谁手里、他还要晚几分钟？",
          "activeVocab": [
            {
              "hebrew": "אֲאַחֵר בְּרֶבַע שָׁעָה",
              "unpointed": "אאחר ברבע שעה",
              "transliteration": "Aacher bereva shaah",
              "meaningZh": "我会晚一刻钟"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "לְאַחֵר",
              "unpointed": "לאחר",
              "transliteration": "Leacher",
              "meaningZh": "迟到",
              "wordId": "leachar"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "רַק הַמָּקוֹם מִשְׁתַּנֶּה",
              "unpointed": "רק המקום משתנה",
              "transliteration": "Rak hamakom mishtaneh",
              "meaningZh": "只换地点"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אני אאחר ברבע שעה. אפשר להתחיל בארבע ורבע?",
              "unpointed": "אני אאחר ברבע שעה. אפשר להתחיל בארבע ורבע?",
              "meaningZh": "我会迟到一刻钟。能四点一刻开始吗？",
              "hint": "אני אאחר…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לי נוח, אבל מתי תגיע רות?",
              "unpointed": "לי נוח, אבל מתי תגיע רות?",
              "meaningZh": "我方便，不过鲁特几点到？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "רות מגיעה בארבע וחצי. נתחיל בלעדיה?",
              "unpointed": "רות מגיעה בארבע וחצי. נתחיל בלעדיה?",
              "meaningZh": "鲁特四点半到。我们先开始吗？",
              "hint": "רות מגיעה…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "נחכה לה. אכתוב לכולם שנפגשים בארבע וחצי.",
              "unpointed": "נחכה לה. אכתוב לכולם שנפגשים בארבע וחצי.",
              "meaningZh": "等她吧。我告诉大家四点半见。"
            }
          ],
          "variantDialogueTitle": "迟到的人是带钥匙的人",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אני כבר ליד הדלת. מי פותח?",
              "unpointed": "אני כבר ליד הדלת. מי פותח?",
              "meaningZh": "我已经在门口了。谁开门？",
              "hint": "אני כבר…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "המפתח אצל דני והוא יאחר בעשר דקות.",
              "unpointed": "המפתח אצל דני והוא יאחר בעשר דקות.",
              "meaningZh": "钥匙在达尼那里，他会晚十分钟。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז לחכות כאן או ללכת לבית הקפה?",
              "unpointed": "אז לחכות כאן או ללכת לבית הקפה?",
              "meaningZh": "那在这儿等，还是去咖啡馆？",
              "hint": "אז לחכות…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "חכה ליד הדלת. הוא יבוא ישר אליך.",
              "unpointed": "חכה ליד הדלת. הוא יבוא ישר אליך.",
              "meaningZh": "在门边等。他会直接过来找你。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「אאחר ברבע שעה」，并在变化情境中灵活改口。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「鲁特四点半到。我们先开始吗？」？",
          "challengeOptions": [
            {
              "hebrew": "רות מגיעה בארבע וחצי. נתחיל בלעדיה?",
              "meaningZh": "鲁特四点半到。我们先开始吗？",
              "isCorrect": true
            },
            {
              "hebrew": "הקו הזה מגיע למלון?",
              "meaningZh": "这趟车到旅馆吗？",
              "isCorrect": false
            },
            {
              "hebrew": "ואם נגיע אחרי שהקבלה תיסגר?",
              "meaningZh": "如果我们在前台下班后到呢？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：原约四点，你要晚半小时。　诺娅：搭档以为你只晚一刻钟，最多能等到四点二十。",
          "swapCheck": "先问 עד מתי אפשר לחכות?（能等到几点？），再商量可行的见面时间。",
          "transferTask": "在钟表图上标出四点和四点一刻。另一人要晚半小时，只说一次，让搭档记下新的到达时间。",
          "transferReference": "参考变化情境（迟到的人是带钥匙的人）：林：「אני כבר ליד הדלת. מי פותח?」（我已经在门口了。谁开门？） → 诺娅：「המפתח אצל דני והוא יאחר בעשר דקות.」（钥匙在达尼那里，他会晚十分钟。）"
        },
        {
          "id": "a2-07",
          "number": 7,
          "title": "追问还没定下的碰面地点",
          "tag": "双对话变式",
          "scenario": "想把复习推迟到明天，但图书馆和咖啡馆的开放时段不同，两人的空闲时间也需要重新对齐。",
          "speakingFocus": "本课要会用：אפשר לדחות（可以延期吗）。",
          "listenQuestion": "如果改到明天下午，两人几点在哪里碰面？对话二里为什么没法约在明天上午？",
          "activeVocab": [
            {
              "hebrew": "אֶפְשָׁר לִדְחוֹת",
              "unpointed": "אפשר לדחות",
              "transliteration": "Efshar lidchot",
              "meaningZh": "可以延期吗"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "פָּתוּחַ עַד",
              "unpointed": "פתוח עד",
              "transliteration": "Patuach ad",
              "meaningZh": "开到……"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "אֲאַחֵר בְּרֶבַע שָׁעָה",
              "unpointed": "אאחר ברבע שעה",
              "transliteration": "Aacher bereva shaah",
              "meaningZh": "我会晚一刻钟"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אם נדחה למחר, נוכל לשבת בספרייה?",
              "unpointed": "אם נדחה למחר, נוכל לשבת בספרייה?",
              "meaningZh": "如果推到明天，能坐在图书馆吗？",
              "hint": "אם נדחה…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "כן, מחר היא פתוחה. אני פנויה מחמש.",
              "unpointed": "כן, מחר היא פתוחה. אני פנויה מחמש.",
              "meaningZh": "可以，明天开门。我五点起有空。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בחמש אני עוד בדרך. חמש וחצי מתאים?",
              "unpointed": "בחמש אני עוד בדרך. חמש וחצי מתאים?",
              "meaningZh": "五点我还在路上。五点半可以吗？",
              "hint": "בחמש אני…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "כן, אשמור לנו שולחן ליד החלון.",
              "unpointed": "כן, אשמור לנו שולחן ליד החלון.",
              "meaningZh": "好，我给我们留靠窗的桌子。"
            }
          ],
          "variantDialogueTitle": "改到明天却没有共同时间",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אפשר לדחות למחר בבוקר? רק אז הספרייה פתוחה.",
              "unpointed": "אפשר לדחות למחר בבוקר? רק אז הספרייה פתוחה.",
              "meaningZh": "能改到明天上午吗？图书馆明天只有上午开门。",
              "hint": "אפשר לדחות…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "בבוקר אני בעבודה. אולי היום אחרי הלימודים?",
              "unpointed": "בבוקר אני בעבודה. אולי היום אחרי הלימודים?",
              "meaningZh": "上午我上班。也许今天放学后？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אבל הספרייה סגורה היום.",
              "unpointed": "אבל הספרייה סגורה היום.",
              "meaningZh": "但图书馆今天关门。",
              "hint": "אבל הספרייה…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "אז ניפגש בבית הקפה ליד התחנה.",
              "unpointed": "אז ניפגש בבית הקפה ליד התחנה.",
              "meaningZh": "那去车站旁边的咖啡馆见吧。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「אפשר לדחות」，并在变化情境中灵活改口。",
          "challengePrompt": "想用希伯来语说出「如果推到明天，能坐在图书馆吗？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "אם נדחה למחר, נוכל לשבת בספרייה?",
              "meaningZh": "如果推到明天，能坐在图书馆吗？",
              "isCorrect": true
            },
            {
              "hebrew": "המזוודה שלי אצלך?",
              "meaningZh": "我的箱子在你那儿吗？",
              "isCorrect": false
            },
            {
              "hebrew": "קניתי מעיל כחול. הנה הקבלה.",
              "meaningZh": "我买了件蓝外套。给你小票。",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你想明天下午在图书馆碰面。　鲁特：朋友知道明天图书馆只开上午，下午咖啡馆开门。",
          "swapCheck": "先用 מתי פתוח?（几点开放？）询问，收信人写下最终地点和时间。",
          "transferTask": "先用 אם 提出条件，再追问还缺的时段。乙把开放时间改成早上，甲必须改时间，或保留当天、改换地点。",
          "transferReference": "参考变化情境（改到明天却没有共同时间）：林：「אפשר לדחות למחר בבוקר? רק אז הספרייה פתוחה.」（能改到明天上午吗？图书馆明天只有上午开门。） → 鲁特：「בבוקר אני בעבודה. אולי היום אחרי הלימודים?」（上午我上班。也许今天放学后？）"
        },
        {
          "id": "a2-08",
          "number": 8,
          "title": "把新的时间和地点发给朋友",
          "tag": "三场递进实战",
          "scenario": "复习时间和地点改过两次，有人手机里还留着旧消息。发一条包含星期、钟点和地点的最终确认。",
          "speakingFocus": "本课要会用：איזה יום זה（星期几）。",
          "listenQuestion": "最新敲定的见面时间是星期几几点、在哪个地点？谁还不知道这次改动？",
          "activeVocab": [
            {
              "hebrew": "אֵיזֶה יוֹם זֶה",
              "unpointed": "איזה יום זה",
              "transliteration": "Eizeh yom zeh",
              "meaningZh": "星期几"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "שֶׁלֹּא נִתְבַּלְבֵּל",
              "unpointed": "שלא נתבלבל",
              "transliteration": "Shelo nitbalbel",
              "meaningZh": "以免弄混"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "אֶפְשָׁר לִדְחוֹת",
              "unpointed": "אפשר לדחות",
              "transliteration": "Efshar lidchot",
              "meaningZh": "可以延期吗"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז מחר בחמש בספרייה?",
              "unpointed": "אז מחר בחמש בספרייה?",
              "meaningZh": "那明天五点图书馆见？",
              "hint": "אז מחר…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "כן. תכתוב גם איזה יום זה, שלא נתבלבל.",
              "unpointed": "כן. תכתוב גם איזה יום זה, שלא נתבלבל.",
              "meaningZh": "好。也写星期几，免得弄混。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יום שלישי בחמש, בספרייה. נתראה!",
              "unpointed": "יום שלישי בחמש, בספרייה. נתראה!",
              "meaningZh": "周二五点，图书馆见！",
              "hint": "יום שלישי…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "גם רות יודעת?",
              "unpointed": "גם רות יודעת?",
              "meaningZh": "鲁特也知道吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "עוד לא. אני כבר שולח לה.",
              "unpointed": "עוד לא. אני כבר שולח לה.",
              "meaningZh": "还不知道。我这就发给她。",
              "hint": "עוד לא.…"
            }
          ],
          "variantDialogueTitle": "有人手机上只剩上一版",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "אצלי כתוב ״שלישי בחמש״. זאת ההודעה האחרונה?",
              "unpointed": "אצלי כתוב ״שלישי בחמש״. זאת ההודעה האחרונה?",
              "meaningZh": "我这里写「周二五点」。这是最新一条吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לא, עברנו לרביעי בחמש וחצי, בבית הקפה.",
              "unpointed": "לא, עברנו לרביעי בחמש וחצי, בבית הקפה.",
              "meaningZh": "不是，改为周三五点半，在咖啡馆。",
              "hint": "לא, עברנו…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "אפשר לשלוח לי את השעה ואת המקום בהודעה אחת?",
              "unpointed": "אפשר לשלוח לי את השעה ואת המקום בהודעה אחת?",
              "meaningZh": "能把时间、地点一起发给我吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן. ״רביעי, 17:30, בית הקפה מול התחנה״.",
              "unpointed": "כן. ״רביעי, 17:30, בית הקפה מול התחנה״.",
              "meaningZh": "可以。「周三，17:30，车站对面的咖啡馆」。",
              "hint": "כן. ״רביעי,…"
            }
          ],
          "thirdDialogueTitle": "信息接力",
          "thirdDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "אני מול הספרייה. איפה אתם?",
              "unpointed": "אני מול הספרייה. איפה אתם?",
              "meaningZh": "我在图书馆对面。你们在哪？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "רגע, ראית את ההודעה החדשה?",
              "unpointed": "רגע, ראית את ההודעה החדשה?",
              "meaningZh": "等等，你看到新消息了吗？",
              "hint": "רגע, ראית…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "יש לי רק ״שני בארבע״.",
              "unpointed": "יש לי רק ״שני בארבע״.",
              "meaningZh": "我只有「周一四点」。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "עברנו לבית הקפה. הפגישה ברביעי בחמש וחצי.",
              "unpointed": "עברנו לבית הקפה. הפגישה ברביעי בחמש וחצי.",
              "meaningZh": "改去咖啡馆了。周三五点半见。",
              "hint": "עברנו לבית…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "אז היום אין פגישה בספרייה?",
              "unpointed": "אז היום אין פגישה בספרייה?",
              "meaningZh": "所以今天不在图书馆见？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "נכון. אשלח שוב: רביעי, חמש וחצי, בבית הקפה.",
              "unpointed": "נכון. אשלח שוב: רביעי, חמש וחצי, בבית הקפה.",
              "meaningZh": "对，我重发：周三五点半，咖啡馆。",
              "hint": "נכון. אשלח…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「איזה יום זה」，并在变化情境中灵活改口。",
          "challengePrompt": "轮到你回应「那明天五点图书馆见？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "אז מחר בחמש בספרייה?",
              "meaningZh": "那明天五点图书馆见？",
              "isCorrect": true
            },
            {
              "hebrew": "אם ארצה להישאר גם בחמישי, צריך להוסיף לילה?",
              "meaningZh": "如果周四也想住，就要加一晚吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כן, תודה. נראה אם הוא נוח יותר.",
              "meaningZh": "想，谢谢。看看这件会不会舒服点。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "让另一位同伴拿着原日历，听完转述后划掉旧约，写下新安排。再演时，从日期、时刻和地点里任选一项改动。",
          "transferTask": "你的新安排是周三 17:30 在咖啡馆见。把短信发给手里只有原邀约的同伴，请他在日历上写下哪天、几点、在哪儿见。",
          "transferReference": "参考变化情境（有人手机上只剩上一版）：鲁特：「אצלי כתוב ״שלישי בחמש״. זאת ההודעה האחרונה?」（我这里写「周二五点」。这是最新一条吗？） → 林：「לא, עברנו לרביעי בחמש וחצי, בבית הקפה.」（不是，改为周三五点半，在咖啡馆。）"
        }
      ]
    },
    {
      "id": "a2-u03",
      "number": 3,
      "title": "搭车和入住",
      "summary": "林拖着箱子赶往旅馆。路线、车站和订房日期分别在不同人手里。",
      "coreWords": [
        {
          "hebrew": "לְהַחְלִיף",
          "unpointed": "להחליף",
          "transliteration": "Lehachlif",
          "meaningZh": "换乘"
        },
        {
          "hebrew": "מִזְוָדָה",
          "unpointed": "מזוודה",
          "transliteration": "Mizvadah",
          "meaningZh": "行李箱",
          "wordId": "mizvadah"
        },
        {
          "hebrew": "לַיְלָה",
          "unpointed": "לילה",
          "transliteration": "Laylah",
          "meaningZh": "一夜",
          "wordId": "lailah"
        },
        {
          "hebrew": "הַזְמָנָה",
          "unpointed": "הזמנה",
          "transliteration": "Hazmanah",
          "meaningZh": "预订",
          "wordId": "pack_biz_hazmana"
        },
        {
          "hebrew": "תַּחֲנָה",
          "unpointed": "תחנה",
          "transliteration": "Tachanah",
          "meaningZh": "车站",
          "wordId": "tachanah"
        }
      ],
      "keyExpressions": [
        "听车号时，分清在哪站 יורדים（下车）、接下来换哪辆车。看到订房单上的 עד חמישי（到周四），数一数周二入住一共住几晚。"
      ],
      "unitTask": "听简短指示，找对车次或房间并确认到达安排",
      "materialA": {
        "title": "材料甲（视角一）",
        "hebrew": "קו 4 לשוק. מהשוק קו 7 לתחנת גן העיר.",
        "unpointed": "קו 4 לשוק. מהשוק קו 7 לתחנת גן העיר."
      },
      "materialB": {
        "title": "材料乙（视角二）",
        "hebrew": "הזמנה על שם לין: מיום שלישי עד חמישי, שני לילות.",
        "unpointed": "הזמנה על שם לין: מיום שלישי עד חמישי, שני לילות."
      },
      "lessons": [
        {
          "id": "a2-09",
          "number": 9,
          "title": "哪站下车换乘",
          "tag": "双对话变式",
          "scenario": "林搭公交赶往旅馆，车不直达，得在市场站下车过马路换乘七路，或者等八点才发的直达车。",
          "speakingFocus": "本课要会用：מחליפים בשוק（在市场换乘）。",
          "listenQuestion": "在市场站下车后，七路车站在马路哪一侧？九路直达车为什么现在坐不上？",
          "activeVocab": [
            {
              "hebrew": "מַחְלִיפִים בַּשּׁוּק",
              "unpointed": "מחליפים בשוק",
              "transliteration": "Machlifim bashuk",
              "meaningZh": "在市场换乘"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "יְשִׁירוּת",
              "unpointed": "ישירות",
              "transliteration": "Yeshirut",
              "meaningZh": "直达"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "אֵיפֹה הַתַּחֲנָה",
              "unpointed": "איפה התחנה",
              "transliteration": "Eifo hatachanah",
              "meaningZh": "车站在哪"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "הקו הזה מגיע למלון?",
              "unpointed": "הקו הזה מגיע למלון?",
              "meaningZh": "这趟车到旅馆吗？",
              "hint": "הקו הזה…"
            },
            {
              "speaker": "司机",
              "isLearner": false,
              "hebrew": "לא ישירות. יורדים בשוק ומחליפים לקו שבע.",
              "unpointed": "לא ישירות. יורדים בשוק ומחליפים לקו שבע.",
              "meaningZh": "不直达。在市场下车，换七路。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כשנרד בשוק, התחנה של קו שבע באותו צד?",
              "unpointed": "כשנרד בשוק, התחנה של קו שבע באותו צד?",
              "meaningZh": "在市场下车后，七路站也在这一侧吗？",
              "hint": "כשנרד בשוק,…"
            },
            {
              "speaker": "司机",
              "isLearner": false,
              "hebrew": "לא. תחצו את הכביש. התחנה מול המאפייה.",
              "unpointed": "לא. תחצו את הכביש. התחנה מול המאפייה.",
              "meaningZh": "不在这一侧。过马路，车站在面包店对面。"
            }
          ],
          "variantDialogueTitle": "直达车八点才发",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יש דרך בלי להחליף?",
              "unpointed": "יש דרך בלי להחליף?",
              "meaningZh": "有不用换乘的走法吗？",
              "hint": "יש דרך…"
            },
            {
              "speaker": "司机",
              "isLearner": false,
              "hebrew": "כן, קו תשע ישיר, אבל עכשיו רק שש והוא יוצא בשמונה.",
              "unpointed": "כן, קו תשע ישיר, אבל עכשיו רק שש והוא יוצא בשמונה.",
              "meaningZh": "有，九路直达，但现在才六点，它八点才发。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז נחליף בשוק. איזה קו ניקח משם?",
              "unpointed": "אז נחליף בשוק. איזה קו ניקח משם?",
              "meaningZh": "那我们在市场换车。从那里搭几路？",
              "hint": "אז נחליף…"
            },
            {
              "speaker": "司机",
              "isLearner": false,
              "hebrew": "שבע. הוא עוצר מול המלון.",
              "unpointed": "שבע. הוא עוצר מול המלון.",
              "meaningZh": "七路，停在旅馆对面。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「מחליפים בשוק」，并在变化情境中灵活改口。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「这趟车到旅馆吗？」？",
          "challengeOptions": [
            {
              "hebrew": "הקו הזה מגיע למלון?",
              "meaningZh": "这趟车到旅馆吗？",
              "isCorrect": true
            },
            {
              "hebrew": "ואם נגיע אחרי שהקבלה תיסגר?",
              "meaningZh": "如果我们在前台下班后到呢？",
              "isCorrect": false
            },
            {
              "hebrew": "כן, אם יש שחור במידה L.",
              "meaningZh": "好，如果有黑色 L 码的话。",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你在四路车上，只知道要在市场下车。　司机：司机知道今天第二段改乘六路。",
          "swapCheck": "乘客问清在哪站下车、换乘几路，听的一方按口述顺序排好两张乘车卡。",
          "transferTask": "先写好两段线路，再换同伴口述「קו שש מהשוק」。乘客要复述换乘点与第二趟车号。",
          "transferReference": "参考变化情境（直达车八点才发）：林：「יש דרך בלי להחליף?」（有不用换乘的走法吗？） → 司机：「כן, קו תשע ישיר, אבל עכשיו רק שש והוא יוצא בשמונה.」（有，九路直达，但现在才六点，它八点才发。）"
        },
        {
          "id": "a2-10",
          "number": 10,
          "title": "箱子跟谁走",
          "tag": "双对话变式",
          "scenario": "换乘时大家分开走，林在市场站找自己的行李箱，站台上有两只外观很像的箱子，得靠行李牌区分。",
          "speakingFocus": "本课要会用：המזוודה איתי（箱子在我这）。",
          "listenQuestion": "达尼在市场对面哪个标志旁边等林？林的行李牌是什么颜色、写着什么？",
          "activeVocab": [
            {
              "hebrew": "הַמִּזְוָדָה אִתִּי",
              "unpointed": "המזוודה איתי",
              "transliteration": "Hamizvadah iti",
              "meaningZh": "箱子在我这"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "מוּל",
              "unpointed": "מול",
              "transliteration": "Mul",
              "meaningZh": "对面",
              "wordId": "mul"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "מַחְלִיפִים בַּשּׁוּק",
              "unpointed": "מחליפים בשוק",
              "transliteration": "Machlifim bashuk",
              "meaningZh": "在市场换乘"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "המזוודה שלי אצלך?",
              "unpointed": "המזוודה שלי אצלך?",
              "meaningZh": "我的箱子在你那儿吗？",
              "hint": "המזוודה שלי…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "כן, היא איתי. נחכה לך בתחנה מול השוק.",
              "unpointed": "כן, היא איתי. נחכה לך בתחנה מול השוק.",
              "meaningZh": "对，在我这儿。我们在市场对面的站等你。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אתם ליד השלט הירוק או ליד המאפייה?",
              "unpointed": "אתם ליד השלט הירוק או ליד המאפייה?",
              "meaningZh": "你们在绿牌子旁还是面包店旁？",
              "hint": "אתם ליד…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "ליד השלט הירוק. אני עם המזוודה האדומה.",
              "unpointed": "ליד השלט הירוק. אני עם המזוודה האדומה.",
              "meaningZh": "绿牌子旁边。我拿着红箱子。"
            }
          ],
          "variantDialogueTitle": "两人拖了相似的箱子",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "רגע, אולי זאת המזוודה שלי?",
              "unpointed": "רגע, אולי זאת המזוודה שלי?",
              "meaningZh": "等等，这只会不会是我的箱子？",
              "hint": "רגע, אולי…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "עליה כתוב ״רות״. איך נראה התג שלך?",
              "unpointed": "עליה כתוב ״רות״. איך נראה התג שלך?",
              "meaningZh": "上面写「鲁特」。你的标签长什么样？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "שלי כחול וכתוב עליו ״לין״. אולי הוא על המזוודה לידי.",
              "unpointed": "שלי כחול וכתוב עליו ״לין״. אולי הוא על המזוודה לידי.",
              "meaningZh": "我的是蓝色，写着「林」。也许在我旁边的箱子上。",
              "hint": "שלי כחול…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "הנה התג הכחול! המזוודה שלידך שלך.",
              "unpointed": "הנה התג הכחול! המזוודה שלידך שלך.",
              "meaningZh": "蓝标签在这儿！你旁边的箱子是你的。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「המזוודה איתי」，并在变化情境中灵活改口。",
          "challengePrompt": "想用希伯来语说出「我的箱子在你那儿吗？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "המזוודה שלי אצלך?",
              "meaningZh": "我的箱子在你那儿吗？",
              "isCorrect": true
            },
            {
              "hebrew": "קניתי מעיל כחול. הנה הקבלה.",
              "meaningZh": "我买了件蓝外套。给你小票。",
              "isCorrect": false
            },
            {
              "hebrew": "כן. זה אותו מחיר?",
              "meaningZh": "对。价格一样吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你在市场站，以为箱子在达尼那儿。　达尼：达尼知道箱子其实跟鲁特在车上，她下一站就下车。",
          "swapCheck": "电话里问 אצל מי המזוודה?（箱子在谁那里？），再约定取回的车站。",
          "transferTask": "让说者和听者分别练习 איתי 和 אצלך；交换拿箱子的角色后重演，乘客打电话确认箱子跟谁在一起、在哪一站会合。",
          "transferReference": "参考变化情境（两人拖了相似的箱子）：林：「רגע, אולי זאת המזוודה שלי?」（等等，这只会不会是我的箱子？） → 达尼：「עליה כתוב ״רות״. איך נראה התג שלך?」（上面写「鲁特」。你的标签长什么样？）"
        },
        {
          "id": "a2-11",
          "number": 11,
          "title": "周四是入住还是退房",
          "tag": "双对话变式",
          "scenario": "订房单上写着「截至周四」，林打电话向旅馆前台确认周四当晚包不包含在内，以及能否修改退房日期。",
          "speakingFocus": "本课要会用：שני לילות（两晚）。",
          "listenQuestion": "订单写「到周四」是指周四早上退房还是能住周四晚？对话二里确认单多算了几晚？",
          "activeVocab": [
            {
              "hebrew": "שְׁנֵי לֵילוֹת",
              "unpointed": "שני לילות",
              "transliteration": "Shnei leilot",
              "meaningZh": "两晚"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "כָּלוּל",
              "unpointed": "כלול",
              "transliteration": "Kalul",
              "meaningZh": "包含"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "הַמִּזְוָדָה אִתִּי",
              "unpointed": "המזוודה איתי",
              "transliteration": "Hamizvadah iti",
              "meaningZh": "箱子在我这"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יש לי הזמנה עד יום חמישי. גם חמישי בלילה כלול?",
              "unpointed": "יש לי הזמנה עד יום חמישי. גם חמישי בלילה כלול?",
              "meaningZh": "我订到周四，周四晚上也能住吗？",
              "hint": "יש לי…"
            },
            {
              "speaker": "旅馆前台",
              "isLearner": false,
              "hebrew": "לא, יוצאים בחמישי בבוקר.",
              "unpointed": "לא, יוצאים בחמישי בבוקר.",
              "meaningZh": "不包括，周四早上退房。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אם ארצה להישאר גם בחמישי, צריך להוסיף לילה?",
              "unpointed": "אם ארצה להישאר גם בחמישי, צריך להוסיף לילה?",
              "meaningZh": "如果周四也想住，就要加一晚吗？",
              "hint": "אם ארצה…"
            },
            {
              "speaker": "旅馆前台",
              "isLearner": false,
              "hebrew": "כן. אבדוק אם החדר פנוי ללילה נוסף.",
              "unpointed": "כן. אבדוק אם החדר פנוי ללילה נוסף.",
              "meaningZh": "对。我查一下这个房间还能不能多订一晚。"
            }
          ],
          "variantDialogueTitle": "订单多出了一晚",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "קיבלתי אישור לשלושה לילות. ביקשתי שניים.",
              "unpointed": "קיבלתי אישור לשלושה לילות. ביקשתי שניים.",
              "meaningZh": "确认单上是三晚，我只要两晚。",
              "hint": "קיבלתי אישור…"
            },
            {
              "speaker": "旅馆前台",
              "isLearner": false,
              "hebrew": "באיזה יום תרצה לצאת?",
              "unpointed": "באיזה יום תרצה לצאת?",
              "meaningZh": "您想哪天退房？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בחמישי בבוקר. אגיע בשלישי בערב.",
              "unpointed": "בחמישי בבוקר. אגיע בשלישי בערב.",
              "meaningZh": "周四早晨，周二晚入住。",
              "hint": "בחמישי בבוקר.…"
            },
            {
              "speaker": "旅馆前台",
              "isLearner": false,
              "hebrew": "הבנתי, אתקן את תאריך היציאה ואשלח אישור חדש.",
              "unpointed": "הבנתי, אתקן את תאריך היציאה ואשלח אישור חדש.",
              "meaningZh": "明白，我改退房日期，重发确认单。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「שני לילות」，并在变化情境中灵活改口。",
          "challengePrompt": "轮到你回应「如果周四也想住，就要加一晚吗？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "אם ארצה להישאר גם בחמישי, צריך להוסיף לילה?",
              "meaningZh": "如果周四也想住，就要加一晚吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כן, תודה. נראה אם הוא נוח יותר.",
              "meaningZh": "想，谢谢。看看这件会不会舒服点。",
              "isCorrect": false
            },
            {
              "hebrew": "שלום, אפשר לקבוע תור?",
              "meaningZh": "您好，我想预约看诊，可以吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：订单写周二入住、周五退房。　旅馆前台：住客想住到周五晚上。",
          "swapCheck": "住客问 גם שישי בלילה כלול?（周五晚上也包括吗？）。前台标出已订的三晚，再问住客要不要多住一晚。",
          "transferTask": "用两个夜晚标记周二至周四。再看「עד שישי」的新订单，向前台确认是否包含周五晚上。",
          "transferReference": "参考变化情境（订单多出了一晚）：林：「קיבלתי אישור לשלושה לילות. ביקשתי שניים.」（确认单上是三晚，我只要两晚。） → 旅馆前台：「באיזה יום תרצה לצאת?」（您想哪天退房？）"
        },
        {
          "id": "a2-12",
          "number": 12,
          "title": "晚到旅馆，去哪儿拿钥匙",
          "tag": "三场递进实战",
          "scenario": "换乘的五路公交晚点，赶到旅馆时前台可能已经下班。提前问清八点以后去哪里领房门钥匙。",
          "speakingFocus": "本课要会用：בסביבות שבע（七点左右）。",
          "listenQuestion": "旅馆前台几点关门？如果八点以后才赶到，钥匙会留在哪里、交给谁？",
          "activeVocab": [
            {
              "hebrew": "בִּסְבִיבוֹת שֶׁבַע",
              "unpointed": "בסביבות שבע",
              "transliteration": "Bisvivot sheva",
              "meaningZh": "七点左右"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "קַבָּלָה",
              "unpointed": "קבלה",
              "transliteration": "Kabalah",
              "meaningZh": "前台"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "שְׁנֵי לֵילוֹת",
              "unpointed": "שני לילות",
              "transliteration": "Shnei leilot",
              "meaningZh": "两晚"
            }
          ],
          "dialogue": [
            {
              "speaker": "旅馆前台",
              "isLearner": false,
              "hebrew": "מתי תגיעו?",
              "unpointed": "מתי תגיעו?",
              "meaningZh": "你们几点到？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בסביבות שבע, אחרי שנחליף אוטובוס בשוק.",
              "unpointed": "בסביבות שבע, אחרי שנחליף אוטובוס בשוק.",
              "meaningZh": "大约七点，在市场换车以后。",
              "hint": "בסביבות שבע,…"
            },
            {
              "speaker": "旅馆前台",
              "isLearner": false,
              "hebrew": "בסדר, החדר יהיה מוכן. המפתח בקבלה.",
              "unpointed": "בסדר, החדר יהיה מוכן. המפתח בקבלה.",
              "meaningZh": "好，房间会准备好，钥匙在前台。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "ואם נגיע אחרי שהקבלה תיסגר?",
              "unpointed": "ואם נגיע אחרי שהקבלה תיסגר?",
              "meaningZh": "如果我们在前台下班后到呢？",
              "hint": "ואם נגיע…"
            },
            {
              "speaker": "旅馆前台",
              "isLearner": false,
              "hebrew": "תתקשרו לפני שמונה. נחכה לכם בכניסה.",
              "unpointed": "תתקשרו לפני שמונה. נחכה לכם בכניסה.",
              "meaningZh": "八点以前打电话，我们会在入口等你们。"
            }
          ],
          "variantDialogueTitle": "临时换乘导致晚到",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אנחנו עוד בשוק. קו חמש מאחר.",
              "unpointed": "אנחנו עוד בשוק. קו חמש מאחר.",
              "meaningZh": "我们还在市场，五路晚点了。",
              "hint": "אנחנו עוד…"
            },
            {
              "speaker": "旅馆前台",
              "isLearner": false,
              "hebrew": "תגיעו אחרי שמונה? הקבלה תהיה סגורה.",
              "unpointed": "תגיעו אחרי שמונה? הקבלה תהיה סגורה.",
              "meaningZh": "你们会在八点以后到吗？前台会关闭。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כנראה. איפה נקבל את המפתח?",
              "unpointed": "כנראה. איפה נקבל את המפתח?",
              "meaningZh": "大概会。我们到哪拿钥匙？",
              "hint": "כנראה. איפה…"
            },
            {
              "speaker": "旅馆前台",
              "isLearner": false,
              "hebrew": "ליד הכניסה. אתן לשומר את השם שלכם.",
              "unpointed": "ליד הכניסה. אתן לשומר את השם שלכם.",
              "meaningZh": "在入口旁。我把你们的名字告诉值班员。"
            }
          ],
          "thirdDialogueTitle": "信息接力",
          "thirdDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אני מגיע אחריך. לקחת את קו שבע?",
              "unpointed": "אני מגיע אחריך. לקחת את קו שבע?",
              "meaningZh": "我比你晚到。坐七路吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בהודעה החדשה כתוב להחליף לקו חמש.",
              "unpointed": "בהודעה החדשה כתוב להחליף לקו חמש.",
              "meaningZh": "新通知说换五路。",
              "hint": "בהודעה החדשה…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "בשוק, כמו קודם?",
              "unpointed": "בשוק, כמו קודם?",
              "meaningZh": "还是在市场站换乘吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן. האוטובוס מגיע בשמונה. הקבלה כבר תהיה סגורה.",
              "unpointed": "כן. האוטובוס מגיע בשמונה. הקבלה כבר תהיה סגורה.",
              "meaningZh": "对，车八点到。那时前台已经关了。",
              "hint": "כן. האוטובוס…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אז איפה אקבל את המפתח?",
              "unpointed": "אז איפה אקבל את המפתח?",
              "meaningZh": "那去哪里拿钥匙？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בכניסה. אשלח לך את המספר של מי שמחכה שם.",
              "unpointed": "בכניסה. אשלח לך את המספר של מי שמחכה שם.",
              "meaningZh": "入口处。我把在那里等的人的号码发给你。",
              "hint": "בכניסה. אשלח…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「בסביבות שבע」，并在变化情境中灵活改口。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「如果我们在前台下班后到呢？」？",
          "challengeOptions": [
            {
              "hebrew": "ואם נגיע אחרי שהקבלה תיסגר?",
              "meaningZh": "如果我们在前台下班后到呢？",
              "isCorrect": true
            },
            {
              "hebrew": "כן, אם יש שחור במידה L.",
              "meaningZh": "好，如果有黑色 L 码的话。",
              "isCorrect": false
            },
            {
              "hebrew": "בי״ת, רי״ש, קו״ף. ברק.",
              "meaningZh": "ב（bet）、ר（resh）、ק（kof）。巴拉克。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "请另一位同伴扮演晚到的旅客，只听你的留言，在路线卡上指出哪里换几路车，再说出自己几点到、去哪儿拿钥匙。",
          "transferTask": "新卡内容为「换五路，八点到，钥匙在入口」。乘客先确认换乘路线，再给同行者留言；听者凭留言说明乘哪趟车、几点到、到哪儿拿钥匙。",
          "transferReference": "参考变化情境（临时换乘导致晚到）：林：「אנחנו עוד בשוק. קו חמש מאחר.」（我们还在市场，五路晚点了。） → 旅馆前台：「תגיעו אחרי שמונה? הקבלה תהיה סגורה.」（你们会在八点以后到吗？前台会关闭。）"
        }
      ]
    },
    {
      "id": "a2-u04",
      "number": 4,
      "title": "购物与过去的事",
      "summary": "顾客想换昨天买的外套。店员看到的是一张小票，顾客知道衣服哪里不合身。",
      "coreWords": [
        {
          "hebrew": "קָנִיתִי",
          "unpointed": "קניתי",
          "transliteration": "Kaniti",
          "meaningZh": "我买了"
        },
        {
          "hebrew": "מִדָּה",
          "unpointed": "מידה",
          "transliteration": "Midah",
          "meaningZh": "尺码"
        },
        {
          "hebrew": "מִדָּה גְּדוֹלָה יוֹתֵר",
          "unpointed": "מידה גדולה יותר",
          "transliteration": "Midah gdolah yoter",
          "meaningZh": "更大的尺码"
        },
        {
          "hebrew": "קַבָּלָה",
          "unpointed": "קבלה",
          "transliteration": "Kabalah",
          "meaningZh": "小票"
        },
        {
          "hebrew": "לִמְדֹּד",
          "unpointed": "למדוד",
          "transliteration": "Limdod",
          "meaningZh": "试穿"
        }
      ],
      "keyExpressions": [
        "把顾客说的颜色、尺码与小票核对。听到 החזרתי（我退回了）和 קיבלתי（我拿到了）时，分别记下是哪件外套。"
      ],
      "unitTask": "告诉店员昨天买了什么，提出换货请求",
      "materialA": {
        "title": "材料甲（视角一）",
        "hebrew": "קבלה מיום ראשון: מעיל כחול במידה M וחולצה לבנה.",
        "unpointed": "קבלה מיום ראשון: מעיל כחול במידה M וחולצה לבנה."
      },
      "materialB": {
        "title": "材料乙（视角二）",
        "hebrew": "על המדף: כחול S בלבד. שחור M או L.",
        "unpointed": "על המדף: כחול S בלבד. שחור M או L."
      },
      "lessons": [
        {
          "id": "a2-13",
          "number": 13,
          "title": "用过去时找对商品",
          "tag": "双对话变式",
          "scenario": "诺娅拿着小票回服装店换外套，小票上同时印着外套和衬衫，或者分属周日、周一两张不同的小票。",
          "speakingFocus": "本课要会用：קניתי אתמול（我昨天买了）。",
          "listenQuestion": "诺娅昨天买了哪两件衣服？她今天想换掉哪一件、保留哪一件？",
          "activeVocab": [
            {
              "hebrew": "קָנִיתִי אֶתְמוֹל",
              "unpointed": "קניתי אתמול",
              "transliteration": "Kaniti etmol",
              "meaningZh": "我昨天买了"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "קַבָּלָה",
              "unpointed": "קבלה",
              "transliteration": "Kabala",
              "meaningZh": "小票"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "קָטָן לִי",
              "unpointed": "קטן לי",
              "transliteration": "Katan li",
              "meaningZh": "我穿着小"
            }
          ],
          "dialogue": [
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "מה קנית אתמול?",
              "unpointed": "מה קנית אתמול?",
              "meaningZh": "你昨天买了什么？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "קניתי מעיל כחול. הנה הקבלה.",
              "unpointed": "קניתי מעיל כחול. הנה הקבלה.",
              "meaningZh": "我买了件蓝外套。给你小票。",
              "hint": "קניתי מעיל…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "הקבלה על שני פריטים. את שניהם את רוצה להחליף?",
              "unpointed": "הקבלה על שני פריטים. את שניהם את רוצה להחליף?",
              "meaningZh": "小票上有两件，两件都要换吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "רק את המעיל. החולצה מתאימה לי.",
              "unpointed": "רק את המעיל. החולצה מתאימה לי.",
              "meaningZh": "只换外套。衬衫挺合身。",
              "hint": "רק את…"
            }
          ],
          "variantDialogueTitle": "购买日期不同，别翻错记录",
          "variantDialogue": [
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "זה המעיל שקנית ביום ראשון?",
              "unpointed": "זה המעיל שקנית ביום ראשון?",
              "meaningZh": "这是你周日买的外套吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "את המעיל קניתי בשני. בראשון קניתי חולצה.",
              "unpointed": "את המעיל קניתי בשני. בראשון קניתי חולצה.",
              "meaningZh": "外套是周一买的，周日买的是衬衫。",
              "hint": "את המעיל…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "אז זו הקבלה של החולצה. יש לך את השנייה?",
              "unpointed": "אז זו הקבלה של החולצה. יש לך את השנייה?",
              "meaningZh": "那这张是衬衫的小票。还有另一张吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כן, הנה. רשום כאן ״מעיל״.",
              "unpointed": "כן, הנה. רשום כאן ״מעיל״.",
              "meaningZh": "有，在这儿。这里写着「外套」。",
              "hint": "כן, הנה.…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「קניתי אתמול」，并在变化情境中灵活改口。",
          "challengePrompt": "想用希伯来语说出「我买了件蓝外套。给你小票。」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "קניתי מעיל כחול. הנה הקבלה.",
              "meaningZh": "我买了件蓝外套。给你小票。",
              "isCorrect": true
            },
            {
              "hebrew": "כן. זה אותו מחיר?",
              "meaningZh": "对。价格一样吗？",
              "isCorrect": false
            },
            {
              "hebrew": "אמרת ארבע וחצי?",
              "meaningZh": "你说四点半？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "店员：你前天买了衬衫。　诺娅：店员手里有两张小票，一张是昨天的外套，一张是前天的衬衫。",
          "swapCheck": "顾客用 קניתי（我买了）说出商品和日期，店员只凭口述挑出对应的小票。",
          "transferTask": "区分 קניתי 与 קנית。换成两天前买的衬衫，店员凭回答找出对应小票。",
          "transferReference": "参考变化情境（购买日期不同，别翻错记录）：店员：「זה המעיל שקנית ביום ראשון?」（这是你周日买的外套吗？） → 诺娅：「את המעיל קניתי בשני. בראשון קניתי חולצה.」（外套是周一买的，周日买的是衬衫。）"
        },
        {
          "id": "a2-14",
          "number": 14,
          "title": "解释为什么想换",
          "tag": "双对话变式",
          "scenario": "店员问起外套哪里不合身：有时是肩膀太紧需要大一号，有时是宽度合适但衣长太长。",
          "speakingFocus": "本课要会用：מידה גדולה יותר（更大的尺码）。",
          "listenQuestion": "对话一和对话二里，诺娅的外套分别哪里不合身？店员各推荐了什么替代款？",
          "activeVocab": [
            {
              "hebrew": "מִדָּה גְּדוֹלָה יוֹתֵר",
              "unpointed": "מידה גדולה יותר",
              "transliteration": "Midah gdolah yoter",
              "meaningZh": "更大的尺码"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "כְּתֵפַיִם",
              "unpointed": "כתפיים",
              "transliteration": "Ktefayim",
              "meaningZh": "肩膀"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "קָנִיתִי אֶתְמוֹל",
              "unpointed": "קניתי אתמול",
              "transliteration": "Kaniti etmol",
              "meaningZh": "我昨天买了"
            }
          ],
          "dialogue": [
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "מה לא מתאים במעיל?",
              "unpointed": "מה לא מתאים במעיל?",
              "meaningZh": "这件外套哪里不合适？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "הוא קטן לי בכתפיים. יש מידה גדולה יותר?",
              "unpointed": "הוא קטן לי בכתפיים. יש מידה גדולה יותר?",
              "meaningZh": "肩膀这儿有点紧。有大一号的吗？",
              "hint": "הוא קטן…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "יש, אבל רק בשחור. תרצי למדוד?",
              "unpointed": "יש, אבל רק בשחור. תרצי למדוד?",
              "meaningZh": "有，但只有黑色。想试试吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כן, תודה. נראה אם הוא נוח יותר.",
              "unpointed": "כן, תודה. נראה אם הוא נוח יותר.",
              "meaningZh": "想，谢谢。看看这件会不会舒服点。",
              "hint": "כן, תודה.…"
            }
          ],
          "variantDialogueTitle": "尺码合适，问题出在衣长",
          "variantDialogue": [
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "להביא לך מידה גדולה יותר?",
              "unpointed": "להביא לך מידה גדולה יותר?",
              "meaningZh": "给你拿大一号的吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "דווקא הרוחב בסדר. המעיל ארוך לי מדי.",
              "unpointed": "דווקא הרוחב בסדר. המעיל ארוך לי מדי.",
              "meaningZh": "宽度倒挺合适，就是外套对我来说太长了。",
              "hint": "דווקא הרוחב…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "יש דגם קצר באותה מידה. תנסי אותו?",
              "unpointed": "יש דגם קצר באותה מידה. תנסי אותו?",
              "meaningZh": "有一款相同尺码的短款，要试试吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כן, תודה. איפה אפשר למדוד?",
              "unpointed": "כן, תודה. איפה אפשר למדוד?",
              "meaningZh": "好，谢谢。在哪儿试？",
              "hint": "כן, תודה.…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「מידה גדולה יותר」，并在变化情境中灵活改口。",
          "challengePrompt": "轮到你回应「想，谢谢。看看这件会不会舒服点。」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "כן, תודה. נראה אם הוא נוח יותר.",
              "meaningZh": "想，谢谢。看看这件会不会舒服点。",
              "isCorrect": true
            },
            {
              "hebrew": "שלום, אפשר לקבוע תור?",
              "meaningZh": "您好，我想预约看诊，可以吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כן, תודה. אפשר באותה הודעה?",
              "meaningZh": "要，谢谢。能发在同一条短信里吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "店员：顾客觉得袖子太短，肩部正好。　诺娅：店员以为是肩部太紧，手里有两种袖长的款式。",
          "swapCheck": "顾客解释哪里合适、哪里要换，双方确认同一件衣服后再试穿。",
          "transferTask": "先指着肩部说出不合适的原因，再换「太长／太短」的衣物卡，用 ארוך מדי 或 קצר מדי 说明。",
          "transferReference": "参考变化情境（尺码合适，问题出在衣长）：店员：「להביא לך מידה גדולה יותר?」（给你拿大一号的吗？） → 诺娅：「דווקא הרוחב בסדר. המעיל ארוך לי מדי.」（宽度倒挺合适，就是外套对我来说太长了。）"
        },
        {
          "id": "a2-15",
          "number": 15,
          "title": "颜色和尺码不能都保留",
          "tag": "双对话变式",
          "scenario": "同款蓝色外套只剩小号，大一号只有黑色。诺娅需要决定是改试黑色 L 码，还是请店员查其他分店。",
          "speakingFocus": "本课要会用：למדוד שחור（试黑色款）。",
          "listenQuestion": "本店的 L 码只剩什么颜色？市场旁的分店虽然有蓝色，却只有什么尺码？",
          "activeVocab": [
            {
              "hebrew": "לִמְדֹּד שָׁחֹר",
              "unpointed": "למדוד שחור",
              "transliteration": "Limdod shachor",
              "meaningZh": "试黑色款"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "בִּלְבַד",
              "unpointed": "בלבד",
              "transliteration": "Bilvad",
              "meaningZh": "仅"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "מִדָּה גְּדוֹלָה יוֹתֵר",
              "unpointed": "מידה גדולה יותר",
              "transliteration": "Midah gdolah yoter",
              "meaningZh": "更大的尺码"
            }
          ],
          "dialogue": [
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "בכחול נשאר רק במידה S. תרצי למדוד שחור?",
              "unpointed": "בכחול נשאר רק במידה S. תרצי למדוד שחור?",
              "meaningZh": "蓝色只剩 S 码。想试试黑色吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כן, אם יש שחור במידה L.",
              "unpointed": "כן, אם יש שחור במידה L.",
              "meaningZh": "好，如果有黑色 L 码的话。",
              "hint": "כן, אם…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "הנה השחור. איך הוא בכתפיים עכשיו?",
              "unpointed": "הנה השחור. איך הוא בכתפיים עכשיו?",
              "meaningZh": "给你黑色的。这次肩膀那里怎样？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "הרבה יותר נוח. אשאיר את הכחול כאן.",
              "unpointed": "הרבה יותר נוח. אשאיר את הכחול כאן.",
              "meaningZh": "舒服多了。我把蓝色的留在这儿。",
              "hint": "הרבה יותר…"
            }
          ],
          "variantDialogueTitle": "想保留蓝色，但分店也缺码",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אחותי רוצה דווקא כחול. יש במידה L בסניף אחר?",
              "unpointed": "אחותי רוצה דווקא כחול. יש במידה L בסניף אחר?",
              "meaningZh": "我姐姐就想要蓝色。别的分店有 L 码吗？",
              "hint": "אחותי רוצה…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "אבדוק. בסניף ליד השוק נשאר כחול, אבל רק במידה XL.",
              "unpointed": "אבדוק. בסניף ליד השוק נשאר כחול, אבל רק במידה XL.",
              "meaningZh": "我查查。市场旁的分店还剩蓝色，但只有 XL 码。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "ומה לגבי שחור במידה L?",
              "unpointed": "ומה לגבי שחור במידה L?",
              "meaningZh": "那黑色 L 码呢？",
              "hint": "ומה לגבי…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "יש כאן בחנות. תרצי לקחת אותו?",
              "unpointed": "יש כאן בחנות. תרצי לקחת אותו?",
              "meaningZh": "本店就有。你想拿这件吗？"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「למדוד שחור」，并在变化情境中灵活改口。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「好，如果有黑色 L 码的话。」？",
          "challengeOptions": [
            {
              "hebrew": "כן, אם יש שחור במידה L.",
              "meaningZh": "好，如果有黑色 L 码的话。",
              "isCorrect": true
            },
            {
              "hebrew": "בי״ת, רי״ש, קו״ף. ברק.",
              "meaningZh": "ב（bet）、ר（resh）、ק（kof）。巴拉克。",
              "isCorrect": false
            },
            {
              "hebrew": "הברז מטפטף גם כשהוא סגור.",
              "meaningZh": "水龙头关着也滴水。",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "店员：你想保留蓝色，但只能穿 M 码。　诺娅：货架上仅有蓝 S 和黑 M，可帮忙查别家分店库存。",
          "swapCheck": "听完选择后问 יש כחול בסניף אחר?（别家分店有蓝色吗？），由顾客决定等待调货还是换色。",
          "transferTask": "读货架标签，提出一个实际有货的组合。新角色坚持保留蓝色，店员须说明哪些选项可行。",
          "transferReference": "参考变化情境（想保留蓝色，但分店也缺码）：诺娅：「אחותי רוצה דווקא כחול. יש במידה L בסניף אחר?」（我姐姐就想要蓝色。别的分店有 L 码吗？） → 店员：「אבדוק. בסניף ליד השוק נשאר כחול, אבל רק במידה XL.」（我查查。市场旁的分店还剩蓝色，但只有 XL 码。）"
        },
        {
          "id": "a2-16",
          "number": 16,
          "title": "把换货结果记清",
          "tag": "三场递进实战",
          "scenario": "换好外套后核对新小票：确认退回和拿走的颜色、尺码有没有写反，以及换同款是否需要补差价。",
          "speakingFocus": "本课要会用：אותו מחיר（同价）。",
          "listenQuestion": "为什么对话二的新小票上多出了十谢克尔？改回同款 L 码后还需要补差价吗？",
          "activeVocab": [
            {
              "hebrew": "אוֹתוֹ מְחִיר",
              "unpointed": "אותו מחיר",
              "transliteration": "Oto mechir",
              "meaningZh": "同价"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "מַחְזִירָה",
              "unpointed": "מחזירה",
              "transliteration": "Machzirah",
              "meaningZh": "退回"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "לִמְדֹּד שָׁחֹר",
              "unpointed": "למדוד שחור",
              "transliteration": "Limdod shachor",
              "meaningZh": "试黑色款"
            }
          ],
          "dialogue": [
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "את מחזירה את הכחול ולוקחת את השחור?",
              "unpointed": "את מחזירה את הכחול ולוקחת את השחור?",
              "meaningZh": "您是退掉蓝色这件，换走黑色那件吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כן. זה אותו מחיר?",
              "unpointed": "כן. זה אותו מחיר?",
              "meaningZh": "对。价格一样吗？",
              "hint": "כן. זה…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "כן, הנה הקבלה החדשה.",
              "unpointed": "כן, הנה הקבלה החדשה.",
              "meaningZh": "一样，给你新小票。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "צריך לשמור גם את הקבלה הישנה?",
              "unpointed": "צריך לשמור גם את הקבלה הישנה?",
              "meaningZh": "旧小票也要留着吗？",
              "hint": "צריך לשמור…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "ההחלפה רשומה בחדשה. קחי אותה איתך.",
              "unpointed": "ההחלפה רשומה בחדשה. קחי אותה איתך.",
              "meaningZh": "换货已记在新票上，把它带上。"
            }
          ],
          "variantDialogueTitle": "新款贵十谢克尔",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כתוב כאן מאה ועשרה. על הקבלה הישנה כתוב מאה.",
              "unpointed": "כתוב כאן מאה ועשרה. על הקבלה הישנה כתוב מאה.",
              "meaningZh": "这里写一百一十，旧票是一百。",
              "hint": "כתוב כאן…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "נכון. זה דגם אחר, וההפרש עשרה שקלים.",
              "unpointed": "נכון. זה דגם אחר, וההפרש עשרה שקלים.",
              "meaningZh": "对，是另一款，差价十谢克尔。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אז אשאר עם הדגם הקודם ואחליף רק מידה.",
              "unpointed": "אז אשאר עם הדגם הקודם ואחליף רק מידה.",
              "meaningZh": "那我还是选原来那款，只换个尺码。",
              "hint": "אז אשאר…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "בסדר, במקרה הזה אין תוספת.",
              "unpointed": "בסדר, במקרה הזה אין תוספת.",
              "meaningZh": "好，那样就不加钱。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "רגע, בקבלה החדשה שוב רשום הדגם שעולה יותר.",
              "unpointed": "רגע, בקבלה החדשה שוב רשום הדגם שעולה יותר.",
              "meaningZh": "等一下，新小票还是记了较贵的款式。",
              "hint": "רגע, בקבלה…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "את צודקת. בחרתי בשורה הלא נכונה. עכשיו כתוב ״אותו דגם, מידה L״.",
              "unpointed": "את צודקת. בחרתי בשורה הלא נכונה. עכשיו כתוב ״אותו דגם, מידה L״.",
              "meaningZh": "你说得对，我选错了一行。现在写「同款，L 码」。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אז אני לא צריכה להוסיף כלום?",
              "unpointed": "אז אני לא צריכה להוסיף כלום?",
              "meaningZh": "那我不用再补钱了？",
              "hint": "אז אני…"
            },
            {
              "speaker": "店员",
              "isLearner": false,
              "hebrew": "נכון. כאן כתוב אפס ליד ״הפרש״.",
              "unpointed": "נכון. כאן כתוב אפס ליד ״הפרש״.",
              "meaningZh": "对，「差额」旁写着零。"
            }
          ],
          "thirdDialogueTitle": "信息接力",
          "thirdDialogue": [
            {
              "speaker": "接班店员",
              "isLearner": false,
              "hebrew": "בקבלה כתוב מעיל כחול. גם החדש כחול?",
              "unpointed": "בקבלה כתוב מעיל כחול. גם החדש כחול?",
              "meaningZh": "小票写蓝外套。新的也是蓝色？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "לא. הכחול במידה שלי נגמר. לקחתי שחור.",
              "unpointed": "לא. הכחול במידה שלי נגמר. לקחתי שחור.",
              "meaningZh": "不，我要的尺码没有蓝色了，拿了黑色。",
              "hint": "לא. הכחול…"
            },
            {
              "speaker": "接班店员",
              "isLearner": false,
              "hebrew": "ובאיזו מידה המעיל שקיבלת?",
              "unpointed": "ובאיזו מידה המעיל שקיבלת?",
              "meaningZh": "拿到的是多大？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "שחור במידה L. הכחול במידה M היה קטן.",
              "unpointed": "שחור במידה L. הכחול במידה M היה קטן.",
              "meaningZh": "黑色 L。蓝色 M 小了。",
              "hint": "שחור במידה…"
            },
            {
              "speaker": "接班店员",
              "isLearner": false,
              "hebrew": "אז לרשום שהחזרת שחור וקיבלת כחול?",
              "unpointed": "אז לרשום שהחזרת שחור וקיבלת כחול?",
              "meaningZh": "那我记下您退掉黑色、换走蓝色？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "להפך. החזרתי כחול, קיבלתי שחור.",
              "unpointed": "להפך. החזרתי כחול, קיבלתי שחור.",
              "meaningZh": "反了。退蓝色，拿黑色。",
              "hint": "להפך. החזרתי…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「אותו מחיר」，并在变化情境中灵活改口。",
          "challengePrompt": "想用希伯来语说出「对。价格一样吗？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "כן. זה אותו מחיר?",
              "meaningZh": "对。价格一样吗？",
              "isCorrect": true
            },
            {
              "hebrew": "אמרת ארבע וחצי?",
              "meaningZh": "你说四点半？",
              "isCorrect": false
            },
            {
              "hebrew": "כל היום אין מים?",
              "meaningZh": "全天停水吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "让第三人凭交接单把两张衣物卡分别放进「退回」和「换得」两栏，再核对尺码。",
          "transferTask": "交换角色，用两张自己写的货架卡和小票重演。交接单要能看出原商品、换货原因、新颜色与尺码。",
          "transferReference": "参考变化情境（新款贵十谢克尔）：诺娅：「כתוב כאן מאה ועשרה. על הקבלה הישנה כתוב מאה.」（这里写一百一十，旧票是一百。） → 店员：「נכון. זה דגם אחר, וההפרש עשרה שקלים.」（对，是另一款，差价十谢克尔。）"
        }
      ]
    },
    {
      "id": "a2-u05",
      "number": 5,
      "title": "打电话预约",
      "summary": "打电话时看不见屏幕。前台有两个空档，鲁特只能去其中一个。",
      "coreWords": [
        {
          "hebrew": "תּוֹר",
          "unpointed": "תור",
          "transliteration": "Tor",
          "meaningZh": "预约",
          "wordId": "pack_health_tor"
        },
        {
          "hebrew": "מִרְפָּאָה",
          "unpointed": "מרפאה",
          "transliteration": "Mirpaah",
          "meaningZh": "诊所",
          "wordId": "pack_health_mirpaa"
        },
        {
          "hebrew": "לִקְבֹּעַ",
          "unpointed": "לקבוע",
          "transliteration": "Likboa",
          "meaningZh": "约定"
        },
        {
          "hebrew": "לְאַיֵּת",
          "unpointed": "לאיית",
          "transliteration": "Leayet",
          "meaningZh": "拼写"
        },
        {
          "hebrew": "תִּזְכֹּרֶת",
          "unpointed": "תזכורת",
          "transliteration": "Tizkoret",
          "meaningZh": "提醒"
        }
      ],
      "keyExpressions": [
        "电话里注意 רבע 的位置。ארבע ורבע 是四点一刻，רבע לחמש 是差一刻五点。收到提醒短信，再看上面写的时间和电话里约好的一不一样。"
      ],
      "unitTask": "完成一次预约，读懂随后发来的提醒并回复",
      "materialA": {
        "title": "材料甲（视角一）",
        "hebrew": "תורים פנויים במרפאה: שני ב־09:15 או רביעי ב־16:15.",
        "unpointed": "תורים פנויים במרפאה: שני ב־09:15 או רביעי ב־16:15."
      },
      "materialB": {
        "title": "材料乙（视角二）",
        "hebrew": "רות בעבודה בכל בוקר. להביא כרטיס קופת חולים.",
        "unpointed": "רות בעבודה בכל בוקר. להביא כרטיס קופת חולים.",
        "noteZh": "鲁特的预约便条"
      },
      "lessons": [
        {
          "id": "a2-17",
          "number": 17,
          "title": "先说明要预约",
          "tag": "双对话变式",
          "scenario": "鲁特打电话给诊所预约下午的号；如果是替父亲约，还要分清预约名下写谁、提醒短信发给谁。",
          "speakingFocus": "本课要会用：לקבוע תור（预约）。",
          "listenQuestion": "诊所周三下午几点的号有空？对话二里预约登记在谁名下，提醒短信发到谁的手机？",
          "activeVocab": [
            {
              "hebrew": "לִקְבֹּעַ תּוֹר",
              "unpointed": "לקבוע תור",
              "transliteration": "Likboa tor",
              "meaningZh": "预约",
              "wordId": "likboa-tor"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "עַל שֵׁם מִי",
              "unpointed": "על שם מי",
              "transliteration": "Al shem mi",
              "meaningZh": "用谁的名字"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "אֶפְשָׁר שׁוּב",
              "unpointed": "אפשר שוב",
              "transliteration": "Efshar shuv",
              "meaningZh": "能再说一次吗"
            }
          ],
          "dialogue": [
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "שלום, אפשר לקבוע תור?",
              "unpointed": "שלום, אפשר לקבוע תור?",
              "meaningZh": "您好，我想预约看诊，可以吗？",
              "hint": "שלום, אפשר…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "כן. על שם מי?",
              "unpointed": "כן. על שם מי?",
              "meaningZh": "可以。用谁的名字？"
            },
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "על שם רות ברק. עדיף אחר הצהריים.",
              "unpointed": "על שם רות ברק. עדיף אחר הצהריים.",
              "meaningZh": "用鲁特·巴拉克的名字。最好约在下午。",
              "hint": "על שם…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "יש תור ברביעי בארבע ורבע. מתאים לך?",
              "unpointed": "יש תור ברביעי בארבע ורבע. מתאים לך?",
              "meaningZh": "周三四点一刻有个空档，你方便吗？"
            }
          ],
          "variantDialogueTitle": "替另一个人预约",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "אני מתקשרת בשביל אבא שלי. לרשום את השם שלי?",
              "unpointed": "אני מתקשרת בשביל אבא שלי. לרשום את השם שלי?",
              "meaningZh": "我是替我爸爸打的。登记我的名字吗？",
              "hint": "אני מתקשרת…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "את התור נרשום על שמו. למי לשלוח תזכורת?",
              "unpointed": "את התור נרשום על שמו. למי לשלוח תזכורת?",
              "meaningZh": "预约登记他的名字。提醒发给谁？"
            },
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "אליי, בבקשה. אגיע איתו.",
              "unpointed": "אליי, בבקשה. אגיע איתו.",
              "meaningZh": "请发给我。我和他一起来。",
              "hint": "אליי, בבקשה.…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "בסדר. מה השם המלא שלו? לשלוח למספר שממנו את מתקשרת?",
              "unpointed": "בסדר. מה השם המלא שלו? לשלוח למספר שממנו את מתקשרת?",
              "meaningZh": "好。他的全名是什么？提醒发到你现在用的号码吗？"
            },
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "יוסי ברק. וכן, תשלחו למספר הזה.",
              "unpointed": "יוסי ברק. וכן, תשלחו למספר הזה.",
              "meaningZh": "约西·巴拉克。对，就发到这个号码。",
              "hint": "יוסי ברק.…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「לקבוע תור」，并在变化情境中灵活改口。",
          "challengePrompt": "轮到你回应「您好，我想预约看诊，可以吗？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "שלום, אפשר לקבוע תור?",
              "meaningZh": "您好，我想预约看诊，可以吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כן, תודה. אפשר באותה הודעה?",
              "meaningZh": "要，谢谢。能发在同一条短信里吗？",
              "isCorrect": false
            },
            {
              "hebrew": "מתי הטכנאי יכול להגיע?",
              "meaningZh": "师傅什么时候能来？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "鲁特：你替父亲预约，提醒短信要发给你。　诊所前台：前台登记表上只有一个「预约姓名栏」和一个「提醒联系人栏」。",
          "swapCheck": "两人各自复述核对一栏信息，用 על שם מי?（约在谁名下？）加以区分。",
          "transferTask": "先练习 על שם，遮住答案报一个虚构名字。前台听到后复述，来电者只纠正读错的音。",
          "transferReference": "参考变化情境（替另一个人预约）：鲁特：「אני מתקשרת בשביל אבא שלי. לרשום את השם שלי?」（我是替我爸爸打的。登记我的名字吗？） → 诊所前台：「את התור נרשום על שמו. למי לשלוח תזכורת?」（预约登记他的名字。提醒发给谁？）"
        },
        {
          "id": "a2-18",
          "number": 18,
          "title": "隔着电话拼姓氏",
          "tag": "双对话变式",
          "scenario": "隔着电话听不清姓氏，前台请来电人逐个字母拼出「巴拉克（ברק）」或「塔尔（טל）」，并确认容易听混的字母。",
          "speakingFocus": "本课要会用：איך מאייתים（怎么拼写）。",
          "listenQuestion": "「巴拉克（ברק）」最后一个字母是什么？「塔尔（טל）」第一个字母是什么？",
          "activeVocab": [
            {
              "hebrew": "אֵיךְ מְאַיְּתִים",
              "unpointed": "איך מאייתים",
              "transliteration": "Eich meaytim",
              "meaningZh": "怎么拼写"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "שֵׁם מִשְׁפָּחָה",
              "unpointed": "שם משפחה",
              "transliteration": "Shem mishpachah",
              "meaningZh": "姓",
              "wordId": "shem-mishpachah"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "לִקְבֹּעַ תּוֹר",
              "unpointed": "לקבוע תור",
              "transliteration": "Likboa tor",
              "meaningZh": "预约",
              "wordId": "likboa-tor"
            }
          ],
          "dialogue": [
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "איך מאייתים את שם המשפחה, ברק?",
              "unpointed": "איך מאייתים את שם המשפחה, ברק?",
              "meaningZh": "姓巴拉克怎么拼？"
            },
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "בי״ת, רי״ש, קו״ף. ברק.",
              "unpointed": "בי״ת, רי״ש, קו״ף. ברק.",
              "meaningZh": "ב（bet）、ר（resh）、ק（kof）。巴拉克。",
              "hint": "בי״ת, רי״ש,…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "ברק, עם קו״ף בסוף?",
              "unpointed": "ברק, עם קו״ף בסוף?",
              "meaningZh": "巴拉克，最后一个字母是 ק（kof）？"
            },
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "נכון, ככה כתוב בכרטיס שלי.",
              "unpointed": "נכון, ככה כתוב בכרטיס שלי.",
              "meaningZh": "对，我卡上就是这样写的。",
              "hint": "נכון, ככה…"
            }
          ],
          "variantDialogueTitle": "同音字母怎么写",
          "variantDialogue": [
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "אמרת ״טל״? איך מאייתים את זה?",
              "unpointed": "אמרת ״טל״? איך מאייתים את זה?",
              "meaningZh": "你说你的姓是塔尔（Tal）？怎么拼？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "טי״ת, למ״ד. טל.",
              "unpointed": "טי״ת, למ״ד. טל.",
              "meaningZh": "ט（tet）、ל（lamed）。塔尔。",
              "hint": "טי״ת,…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "רגע, לא שמעתי טוב. בהתחלה טי״ת או ת״ו?",
              "unpointed": "רגע, לא שמעתי טוב. בהתחלה טי״ת או ת״ו?",
              "meaningZh": "等等，我没听清。开头是 ט（tet）还是 ת（tav）？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "טי״ת, כמו ״טלפון״.",
              "unpointed": "טי״ת, כמו ״טלפון״.",
              "meaningZh": "是 ט（tet），就像「电话（טלפון）」里的那个。",
              "hint": "טי״ת…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「איך מאייתים」，并在变化情境中灵活改口。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「ב（bet）、ר（resh）、ק（kof）。巴拉克。」？",
          "challengeOptions": [
            {
              "hebrew": "בי״ת, רי״ש, קו״ף. ברק.",
              "meaningZh": "ב（bet）、ר（resh）、ק（kof）。巴拉克。",
              "isCorrect": true
            },
            {
              "hebrew": "הברז מטפטף גם כשהוא סגור.",
              "meaningZh": "水龙头关着也滴水。",
              "isCorrect": false
            },
            {
              "hebrew": "לוי. אם אין תשובה, תתקשר אליי.",
              "meaningZh": "莱维。如果没人应门，就给我打电话。",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你的姓是 טל。　诊所前台：你在前台登记，听清了读音，还想确认开头写的是 טי״ת 还是 ת״ו。",
          "swapCheck": "两人背对背。前台说出自己写的是 טי״ת 还是 ת״ו，让来电人纠正或确认；通话结束后再对照两人的拼写。",
          "transferTask": "先用字母卡拼出 ברק。换成 טל 时，听搭档报字母名，自己写下这个姓，再报给对方听，确认开头是 טי״ת 还是 ת״ו。",
          "transferReference": "参考变化情境（同音字母怎么写）：诊所前台：「אמרת ״טל״? איך מאייתים את זה?」（你说你的姓是塔尔（Tal）？怎么拼？） → 林：「טי״ת, למ״ד. טל.」（ט（tet）、ל（lamed）。塔尔。）"
        },
        {
          "id": "a2-19",
          "number": 19,
          "title": "四点一刻还是四点半",
          "tag": "双对话变式",
          "scenario": "电话里「四点一刻」和「四点半」容易听混，或者只听清了「差一刻十点」却没分清是上午还是下午。",
          "speakingFocus": "本课要会用：בארבע ורבע（四点一刻）。",
          "listenQuestion": "鲁特最后约在了周三几点？对话二里因为上午要上班，改约到了下午几点？",
          "activeVocab": [
            {
              "hebrew": "בְּאַרְבַּע וָרֶבַע",
              "unpointed": "בארבע ורבע",
              "transliteration": "Be-arba vareva",
              "meaningZh": "四点一刻"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "תּוֹר אַחֵר",
              "unpointed": "תור אחר",
              "transliteration": "Tor acher",
              "meaningZh": "另一时段"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "אֵיךְ מְאַיְּתִים",
              "unpointed": "איך מאייתים",
              "transliteration": "Eich meaytim",
              "meaningZh": "怎么拼写"
            }
          ],
          "dialogue": [
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "אמרת ארבע וחצי?",
              "unpointed": "אמרת ארבע וחצי?",
              "meaningZh": "你说四点半？",
              "hint": "אמרת ארבע…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "ארבע ורבע, ביום רביעי. בבוקר יש תור אחר.",
              "unpointed": "ארבע ורבע, ביום רביעי. בבוקר יש תור אחר.",
              "meaningZh": "是四点一刻，周三。早上还有另一个时段。"
            },
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "אחר הצהריים מתאים. תרשמי לי רביעי בארבע ורבע?",
              "unpointed": "אחר הצהריים מתאים. תרשמי לי רביעי בארבע ורבע?",
              "meaningZh": "下午合适。能给我登记周三四点一刻吗？",
              "hint": "אחר הצהריים…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "כן. עכשיו אשלח לך את השעה גם בכתב.",
              "unpointed": "כן. עכשיו אשלח לך את השעה גם בכתב.",
              "meaningZh": "可以。我现在也把时间写给你。"
            }
          ],
          "variantDialogueTitle": "听清了钟点，没听清上午还是下午",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "שמעתי ״רבע לעשר״. בבוקר או בערב?",
              "unpointed": "שמעתי ״רבע לעשר״. בבוקר או בערב?",
              "meaningZh": "我听到「差一刻十点」。是上午还是晚上？",
              "hint": "שמעתי ״רבע…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "מחר בבוקר, בתשע ארבעים וחמש.",
              "unpointed": "מחר בבוקר, בתשע ארבעים וחמש.",
              "meaningZh": "明天上午，九点四十五。"
            },
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "בבוקר אני עובדת. אפשר אחר הצהריים?",
              "unpointed": "בבוקר אני עובדת. אפשר אחר הצהריים?",
              "meaningZh": "我早上工作，下午可以吗？",
              "hint": "בבוקר אני…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "כן, יש מקום ברבע לחמש. אשלח לך 16:45 בכתב.",
              "unpointed": "כן, יש מקום ברבע לחמש. אשלח לך 16:45 בכתב.",
              "meaningZh": "可以，四点四十五有位。我把 16:45 写给你。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「בארבע ורבע」，并在变化情境中灵活改口。",
          "challengePrompt": "想用希伯来语说出「你说四点半？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "אמרת ארבע וחצי?",
              "meaningZh": "你说四点半？",
              "isCorrect": true
            },
            {
              "hebrew": "כל היום אין מים?",
              "meaningZh": "全天停水吗？",
              "isCorrect": false
            },
            {
              "hebrew": "יש מספיק ביצים לשש לביבות?",
              "meaningZh": "六张薄饼的鸡蛋够吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "鲁特：你周三下午有空，上午不能去。　诊所前台：前台先报周三 16:45，也可另给周一 09:15。",
          "swapCheck": "用 רבע לחמש?（差一刻五点吗？）核对，把 16:45 填入日历。",
          "transferTask": "根据上班时间卡选时段，只追问没听清的一项。让前台换成周三 16:45，再用数字写入日历。",
          "transferReference": "参考变化情境（听清了钟点，没听清上午还是下午）：鲁特：「שמעתי ״רבע לעשר״. בבוקר או בערב?」（我听到「差一刻十点」。是上午还是晚上？） → 诊所前台：「מחר בבוקר, בתשע ארבעים וחמש.」（明天上午，九点四十五。）"
        },
        {
          "id": "a2-20",
          "number": 20,
          "title": "提醒短信和电话不一样",
          "tag": "三场递进实战",
          "scenario": "诊所发来的提醒短信把周三写成了周一早上，或者还印着搬家前的赫茨尔街旧址，需要致电重发。",
          "speakingFocus": "本课要会用：קבענו לרביעי（我们约的是周三）。",
          "listenQuestion": "提醒短信上的时间和地址分别错在了哪里？就诊当天除了医保卡还要带别的东西吗？",
          "activeVocab": [
            {
              "hebrew": "קָבַעְנוּ לִרְבִיעִי",
              "unpointed": "קבענו לרביעי",
              "transliteration": "Kavanu lirvii",
              "meaningZh": "我们约的是周三"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "תִּזְכֹּרֶת חֲדָשָׁה",
              "unpointed": "תזכורת חדשה",
              "transliteration": "Tizkoret chadashah",
              "meaningZh": "新提醒"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "בְּאַרְבַּע וָרֶבַע",
              "unpointed": "בארבע ורבע",
              "transliteration": "Be-arba vareva",
              "meaningZh": "四点一刻"
            }
          ],
          "dialogue": [
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "בהודעה כתוב יום שני בבוקר. קבענו לרביעי, נכון?",
              "unpointed": "בהודעה כתוב יום שני בבוקר. קבענו לרביעי, נכון?",
              "meaningZh": "短信上写周一早上。我们约的是周三，对吗？",
              "hint": "בהודעה כתוב…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "נכון, אשלח תזכורת חדשה.",
              "unpointed": "נכון, אשלח תזכורת חדשה.",
              "meaningZh": "对，我再发一条提醒。"
            },
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "תודה. צריך להביא משהו חוץ מכרטיס קופת החולים?",
              "unpointed": "תודה. צריך להביא משהו חוץ מכרטיס קופת החולים?",
              "meaningZh": "谢谢。除了医保卡，还要带什么吗？",
              "hint": "תודה. צריך…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "הכרטיס מספיק. לשלוח לך גם את הכתובת של המרפאה?",
              "unpointed": "הכרטיס מספיק. לשלוח לך גם את הכתובת של המרפאה?",
              "meaningZh": "带卡就够了。要把诊所地址也发给你吗？"
            },
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "כן, תודה. אפשר באותה הודעה?",
              "unpointed": "כן, תודה. אפשר באותה הודעה?",
              "meaningZh": "要，谢谢。能发在同一条短信里吗？",
              "hint": "כן, תודה.…"
            }
          ],
          "variantDialogueTitle": "时刻正确，地址是旧的",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "בהודעה כתוב רחוב הרצל. לא עברתם לרחוב הגן?",
              "unpointed": "בהודעה כתוב רחוב הרצל. לא עברתם לרחוב הגן?",
              "meaningZh": "提醒上写着赫茨尔街。你们不是迁到花园街了吗？",
              "hint": "בהודעה כתוב…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "נכון, זו כתובת ישנה. התור באותה שעה ברחוב הגן שלוש.",
              "unpointed": "נכון, זו כתובת ישנה. התור באותה שעה ברחוב הגן שלוש.",
              "meaningZh": "对，那是旧址。时间不变，在花园街三号。"
            },
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "תשלחו שוב כדי שאוכל להעביר למי שבא איתי?",
              "unpointed": "תשלחו שוב כדי שאוכל להעביר למי שבא איתי?",
              "meaningZh": "能重发吗？我要转给陪我来的人。",
              "hint": "תשלחו שוב…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "כבר שולחת את הכתובת ואת השעה יחד.",
              "unpointed": "כבר שולחת את הכתובת ואת השעה יחד.",
              "meaningZh": "我这就把地址和时间一起发给你。"
            }
          ],
          "thirdDialogueTitle": "信息接力",
          "thirdDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "קבעתי לרביעי אחר הצהריים, ובהודעה כתוב שני בבוקר.",
              "unpointed": "קבעתי לרביעי אחר הצהריים, ובהודעה כתוב שני בבוקר.",
              "meaningZh": "我约周三下午，消息却写周一上午。",
              "hint": "קבעתי לרביעי…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "אבדוק. על איזה שם התור?",
              "unpointed": "אבדוק. על איזה שם התור?",
              "meaningZh": "我查一下。约的是谁？"
            },
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "רות ברק. אני בעבודה ביום שני בבוקר.",
              "unpointed": "רות ברק. אני בעבודה ביום שני בבוקר.",
              "meaningZh": "鲁特·巴拉克。我周一早上上班。",
              "hint": "רות ברק.…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "מצאתי: רביעי בארבע ורבע. אשלח תיקון.",
              "unpointed": "מצאתי: רביעי בארבע ורבע. אשלח תיקון.",
              "meaningZh": "查到了，周三四点一刻。我发更正。"
            },
            {
              "speaker": "鲁特",
              "isLearner": true,
              "hebrew": "צריך להביא משהו?",
              "unpointed": "צריך להביא משהו?",
              "meaningZh": "要带什么吗？",
              "hint": "צריך להביא…"
            },
            {
              "speaker": "诊所前台",
              "isLearner": false,
              "hebrew": "כן, את כרטיס קופת החולים שלך.",
              "unpointed": "כן, את כרטיס קופת החולים שלך.",
              "meaningZh": "要，带上你的医保卡。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「קבענו לרביעי」，并在变化情境中灵活改口。",
          "challengePrompt": "轮到你回应「要，谢谢。能发在同一条短信里吗？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "כן, תודה. אפשר באותה הודעה?",
              "meaningZh": "要，谢谢。能发在同一条短信里吗？",
              "isCorrect": true
            },
            {
              "hebrew": "מתי הטכנאי יכול להגיע?",
              "meaningZh": "师傅什么时候能来？",
              "isCorrect": false
            },
            {
              "hebrew": "כן, ביצים זה בסדר. והסלט?",
              "meaningZh": "嗯，鸡蛋我吃。沙拉呢？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "新同行者只看学员写的更正短信，在日历上填好时刻，并在包里放入对应的物品卡。",
          "transferTask": "前台暗改星期或时间，发一条带有一处错误的提醒。来电人指出差异，回信落实日期、时间和要带的物品。",
          "transferReference": "参考变化情境（时刻正确，地址是旧的）：鲁特：「בהודעה כתוב רחוב הרצל. לא עברתם לרחוב הגן?」（提醒上写着赫茨尔街。你们不是迁到花园街了吗？） → 诊所前台：「נכון, זו כתובת ישנה. התור באותה שעה ברחוב הגן שלוש.」（对，那是旧址。时间不变，在花园街三号。）"
        }
      ]
    },
    {
      "id": "a2-u06",
      "number": 6,
      "title": "新家和维修",
      "summary": "新公寓水龙头滴水，维修员有地址却找不到门。",
      "coreWords": [
        {
          "hebrew": "בֶּרֶז",
          "unpointed": "ברז",
          "transliteration": "Berez",
          "meaningZh": "水龙头"
        },
        {
          "hebrew": "מְטַפְטֵף",
          "unpointed": "מטפטף",
          "transliteration": "Metaftef",
          "meaningZh": "滴水"
        },
        {
          "hebrew": "טֶכְנַאי",
          "unpointed": "טכנאי",
          "transliteration": "Technai",
          "meaningZh": "维修员"
        },
        {
          "hebrew": "קוֹמָה",
          "unpointed": "קומה",
          "transliteration": "Komah",
          "meaningZh": "楼层"
        },
        {
          "hebrew": "פַּעֲמוֹן",
          "unpointed": "פעמון",
          "transliteration": "Paamon",
          "meaningZh": "门铃"
        }
      ],
      "keyExpressions": [
        "没有水时会听到 אין מים，龙头关不严会听到 הברז מטפטף。把停水时段和住户回家的时间写在一起，找出师傅既能进门又能试水的时间。"
      ],
      "unitTask": "为漏水的水龙头约一次上门维修",
      "materialA": {
        "title": "材料甲（视角一）",
        "hebrew": "הודעה בבניין: מחר אין מים בין תשע לעשר.",
        "unpointed": "הודעה בבניין: מחר אין מים בין תשע לעשר."
      },
      "materialB": {
        "title": "材料乙（视角二）",
        "hebrew": "הטכנאי פנוי מחר ב־11:00 או ב־15:00. הדיירת חוזרת ב־14:00.",
        "unpointed": "הטכנאי פנוי מחר ב־11:00 או ב־15:00. הדיירת חוזרת ב־14:00."
      },
      "lessons": [
        {
          "id": "a2-21",
          "number": 21,
          "title": "报出坏的是哪一个",
          "tag": "双对话变式",
          "scenario": "新公寓报修时要先向物业说清是厨房窗边的水龙头关不严滴水，还是浴室淋浴完全不出水。",
          "speakingFocus": "本课要会用：הברז מטפטף（水龙头滴水）。",
          "listenQuestion": "对话一里坏掉的是厨房哪个位置的水龙头？对话二里是全屋停水还是只有浴室没水？",
          "activeVocab": [
            {
              "hebrew": "הַבֶּרֶז מְטַפְטֵף",
              "unpointed": "הברז מטפטף",
              "transliteration": "Haberez metaftef",
              "meaningZh": "水龙头滴水"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "סָגוּר",
              "unpointed": "סגור",
              "transliteration": "Sagur",
              "meaningZh": "关着",
              "wordId": "sagur"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "בַּמִּטְבָּח",
              "unpointed": "במטבח",
              "transliteration": "Bamitbach",
              "meaningZh": "在厨房"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יש בעיה במטבח.",
              "unpointed": "יש בעיה במטבח.",
              "meaningZh": "厨房出了问题。",
              "hint": "יש בעיה…"
            },
            {
              "speaker": "物业前台",
              "isLearner": false,
              "hebrew": "מה בדיוק לא עובד?",
              "unpointed": "מה בדיוק לא עובד?",
              "meaningZh": "是什么坏了？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "הברז מטפטף גם כשהוא סגור.",
              "unpointed": "הברז מטפטף גם כשהוא סגור.",
              "meaningZh": "水龙头关着也滴水。",
              "hint": "הברז מטפטף…"
            },
            {
              "speaker": "物业前台",
              "isLearner": false,
              "hebrew": "איזה ברז במטבח?",
              "unpointed": "איזה ברז במטבח?",
              "meaningZh": "厨房里的哪个龙头？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "זה שליד החלון. שמתי קערה מתחתיו.",
              "unpointed": "זה שליד החלון. שמתי קערה מתחתיו.",
              "meaningZh": "窗边那个。我在下面放了个碗。",
              "hint": "זה שליד…"
            }
          ],
          "variantDialogueTitle": "只有浴室没水",
          "variantDialogue": [
            {
              "speaker": "物业前台",
              "isLearner": false,
              "hebrew": "אין מים בדירה?",
              "unpointed": "אין מים בדירה?",
              "meaningZh": "公寓没水吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "במטבח יש. רק במקלחת לא יוצאים מים.",
              "unpointed": "במטבח יש. רק במקלחת לא יוצאים מים.",
              "meaningZh": "厨房有，只有浴室不出水。",
              "hint": "במטבח יש.…"
            },
            {
              "speaker": "物业前台",
              "isLearner": false,
              "hebrew": "אז אכתוב לטכנאי שאין מים במקלחת.",
              "unpointed": "אז אכתוב לטכנאי שאין מים במקלחת.",
              "meaningZh": "那我给师傅发消息，说浴室没水。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "תודה, תגיד שגם אתמול זה קרה.",
              "unpointed": "תודה, תגיד שגם אתמול זה קרה.",
              "meaningZh": "谢谢，也说一下昨天就发生过。",
              "hint": "תודה, תגיד…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「הברז מטפטף」，并在变化情境中灵活改口。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「水龙头关着也滴水。」？",
          "challengeOptions": [
            {
              "hebrew": "הברז מטפטף גם כשהוא סגור.",
              "meaningZh": "水龙头关着也滴水。",
              "isCorrect": true
            },
            {
              "hebrew": "לוי. אם אין תשובה, תתקשר אליי.",
              "meaningZh": "莱维。如果没人应门，就给我打电话。",
              "isCorrect": false
            },
            {
              "hebrew": "הלביבה כבר מוכנה? להעביר לצלחת?",
              "meaningZh": "这张饼煎好了吗？可以盛出来吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：厨房有水，浴室水龙头滴水。　物业前台：维修员只听说「和水有关」，登记单上有「没水／滴水」两栏。",
          "swapCheck": "维修员追问 באיזה חדר?（哪个房间？），再复述确认位置和故障。",
          "transferTask": "复用房间名称，从「厨房／浴室」中暗选一处，描述「ברז מטפטף」或「אין מים」，让维修员写准故障。",
          "transferReference": "参考变化情境（只有浴室没水）：物业前台：「אין מים בדירה?」（公寓没水吗？） → 林：「במטבח יש. רק במקלחת לא יוצאים מים.」（厨房有，只有浴室不出水。）"
        },
        {
          "id": "a2-22",
          "number": 22,
          "title": "楼内通知影响哪个时段",
          "tag": "双对话变式",
          "scenario": "楼道贴出停水通知，住户询问停水是全天还是九点到十点，以及一楼邻居家受不受影响。",
          "speakingFocus": "本课要会用：בין תשע לעשר（九到十点）。",
          "listenQuestion": "停水从几点到几点？为什么停水期间还能去一楼邻居家接水？",
          "activeVocab": [
            {
              "hebrew": "בֵּין תֵּשַׁע לְעֶשֶׂר",
              "unpointed": "בין תשע לעשר",
              "transliteration": "Bein tesha le-eser",
              "meaningZh": "九到十点"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "בִּנְיָן",
              "unpointed": "בניין",
              "transliteration": "Binyan",
              "meaningZh": "楼房",
              "wordId": "binyan"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "הַבֶּרֶז מְטַפְטֵף",
              "unpointed": "הברז מטפטף",
              "transliteration": "Haberez metaftef",
              "meaningZh": "水龙头滴水"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כל היום אין מים?",
              "unpointed": "כל היום אין מים?",
              "meaningZh": "全天停水吗？",
              "hint": "כל היום…"
            },
            {
              "speaker": "楼管",
              "isLearner": false,
              "hebrew": "רק בין תשע לעשר. אחרי עשר יהיו מים.",
              "unpointed": "רק בין תשע לעשר. אחרי עשר יהיו מים.",
              "meaningZh": "只在九点到十点。十点以后会来水。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אז אפשר לבדוק את הברז בעשר וחצי?",
              "unpointed": "אז אפשר לבדוק את הברז בעשר וחצי?",
              "meaningZh": "那十点半可以检查龙头吗？",
              "hint": "אז אפשר…"
            },
            {
              "speaker": "楼管",
              "isLearner": false,
              "hebrew": "כן, אם המים יחזרו בזמן.",
              "unpointed": "כן, אם המים יחזרו בזמן.",
              "meaningZh": "可以，前提是按时来水。"
            }
          ],
          "variantDialogueTitle": "一楼也停水吗",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "גם בקומה הראשונה לא יהיו מים?",
              "unpointed": "גם בקומה הראשונה לא יהיו מים?",
              "meaningZh": "一楼也会停水吗？",
              "hint": "גם בקומה…"
            },
            {
              "speaker": "楼管",
              "isLearner": false,
              "hebrew": "כתוב ״קומות שתיים ושלוש בלבד״.",
              "unpointed": "כתוב ״קומות שתיים ושלוש בלבד״.",
              "meaningZh": "写的是「仅二、三楼」。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אז אוכל למלא בקבוק אצל השכנה למטה?",
              "unpointed": "אז אוכל למלא בקבוק אצל השכנה למטה?",
              "meaningZh": "那我能去楼下邻居家装水吗？",
              "hint": "אז אוכל…"
            },
            {
              "speaker": "楼管",
              "isLearner": false,
              "hebrew": "כן, היא בקומה הראשונה.",
              "unpointed": "כן, היא בקומה הראשונה.",
              "meaningZh": "可以，她住一楼。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「בין תשע לעשר」，并在变化情境中灵活改口。",
          "challengePrompt": "想用希伯来语说出「全天停水吗？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "כל היום אין מים?",
              "meaningZh": "全天停水吗？",
              "isCorrect": true
            },
            {
              "hebrew": "יש מספיק ביצים לשש לביבות?",
              "meaningZh": "六张薄饼的鸡蛋够吗？",
              "isCorrect": false
            },
            {
              "hebrew": "אני אקנה ביצים. מה את מביאה?",
              "meaningZh": "我去买鸡蛋。你带什么？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "诺娅：原通知写九点至十点停水。　楼管：楼管收到更新，恢复供水改到十一点。",
          "swapCheck": "问 עד איזו שעה?（到几点？），在钟表图上标出十点半还能不能试水。",
          "transferTask": "画出停水起止时间。新便条写「עד אחת עשרה」，搭档只听口头更新，划出不能测试水龙头的时段。",
          "transferReference": "参考变化情境（一楼也停水吗）：诺娅：「גם בקומה הראשונה לא יהיו מים?」（一楼也会停水吗？） → 楼管：「כתוב ״קומות שתיים ושלוש בלבד״.」（写的是「仅二、三楼」。）"
        },
        {
          "id": "a2-23",
          "number": 23,
          "title": "约个你在家的时间",
          "tag": "双对话变式",
          "scenario": "维修师傅只有上午十一点或下午三点有空。住户如果四点才下班，就得把上门时间改约到周四下午五点。",
          "speakingFocus": "本课要会用：אהיה בבית（我会在家）。",
          "listenQuestion": "对话一里诺娅选了十一点还是三点？对话二里因为明天四点才到家，改约到了哪天几点？",
          "activeVocab": [
            {
              "hebrew": "אֶהְיֶה בַּבַּיִת",
              "unpointed": "אהיה בבית",
              "transliteration": "Ehyeh babayit",
              "meaningZh": "我会在家"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "טֶכְנַאי",
              "unpointed": "טכנאי",
              "transliteration": "Technai",
              "meaningZh": "维修员"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "בֵּין תֵּשַׁע לְעֶשֶׂר",
              "unpointed": "בין תשע לעשר",
              "transliteration": "Bein tesha le-eser",
              "meaningZh": "九到十点"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "מתי הטכנאי יכול להגיע?",
              "unpointed": "מתי הטכנאי יכול להגיע?",
              "meaningZh": "师傅什么时候能来？",
              "hint": "מתי הטכנאי…"
            },
            {
              "speaker": "维修调度",
              "isLearner": false,
              "hebrew": "באחת עשרה או בשלוש. איזו שעה נוחה לך?",
              "unpointed": "באחת עשרה או בשלוש. איזו שעה נוחה לך?",
              "meaningZh": "十一点或三点。你几点方便？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "בשלוש. בבוקר אני בעבודה.",
              "unpointed": "בשלוש. בבוקר אני בעבודה.",
              "meaningZh": "三点。上午我上班。",
              "hint": "בשלוש. בבוקר…"
            },
            {
              "speaker": "维修调度",
              "isLearner": false,
              "hebrew": "תוכלי לפתוח לו בשלוש בדיוק?",
              "unpointed": "תוכלי לפתוח לו בשלוש בדיוק?",
              "meaningZh": "三点整能给他开门吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כן, אהיה בבית משתיים.",
              "unpointed": "כן, אהיה בבית משתיים.",
              "meaningZh": "能，我两点起就在家。",
              "hint": "כן, אהיה…"
            }
          ],
          "variantDialogueTitle": "明天师傅来时家里没人",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "מחר אני חוזרת רק בארבע. יש תור מאוחר?",
              "unpointed": "מחר אני חוזרת רק בארבע. יש תור מאוחר?",
              "meaningZh": "明天我四点才回来，还有晚些的时段吗？",
              "hint": "מחר אני…"
            },
            {
              "speaker": "维修调度",
              "isLearner": false,
              "hebrew": "האחרון בשלוש. ביום חמישי אפשר גם בחמש.",
              "unpointed": "האחרון בשלוש. ביום חמישי אפשר גם בחמש.",
              "meaningZh": "明天最晚三点。要是改到周四，下午五点也行。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אז אפשר להעביר את הביקור לחמישי בחמש?",
              "unpointed": "אז אפשר להעביר את הביקור לחמישי בחמש?",
              "meaningZh": "那能把上门时间改到周四五点吗？",
              "hint": "אז אפשר…"
            },
            {
              "speaker": "维修调度",
              "isLearner": false,
              "hebrew": "כן. רשמתי חמישי בחמש וביטלתי את הביקור של מחר.",
              "unpointed": "כן. רשמתי חמישי בחמש וביטלתי את הביקור של מחר.",
              "meaningZh": "可以。已经改约周四五点，明天那趟取消了。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「אהיה בבית」，并在变化情境中灵活改口。",
          "challengePrompt": "轮到你回应「师傅什么时候能来？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "מתי הטכנאי יכול להגיע?",
              "meaningZh": "师傅什么时候能来？",
              "isCorrect": true
            },
            {
              "hebrew": "כן, ביצים זה בסדר. והסלט?",
              "meaningZh": "嗯，鸡蛋我吃。沙拉呢？",
              "isCorrect": false
            },
            {
              "hebrew": "למי צריך להודיע מראש?",
              "meaningZh": "哪一边得提前说一声？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "诺娅：住户明天下午四点才回家。　维修调度：师傅明天只能十一点或十五点来，后天十七点有空。",
          "swapCheck": "问 יש שעה אחרת?（有别的时间吗？），约到双方都在的那一天。",
          "transferTask": "把住户在家的时间和师傅能来的时间对照一下。要是住户明天四点才回家，就问师傅另一天能不能来。",
          "transferReference": "参考变化情境（明天师傅来时家里没人）：诺娅：「מחר אני חוזרת רק בארבע. יש תור מאוחר?」（明天我四点才回来，还有晚些的时段吗？） → 维修调度：「האחרון בשלוש. ביום חמישי אפשר גם בחמש.」（明天最晚三点。要是改到周四，下午五点也行。）"
        },
        {
          "id": "a2-24",
          "number": 24,
          "title": "门铃没人应怎么办",
          "tag": "三场递进实战",
          "scenario": "维修员到了楼下或二楼，却发现门铃不响、对讲机也没声音，需要电话核对楼层、门牌姓氏并下楼开门。",
          "speakingFocus": "本课要会用：תתקשר אליי（给我打电话）。",
          "listenQuestion": "住户莱维住在几楼？对讲机坏了或者家里开不了楼门时，住户分别怎么处理？",
          "activeVocab": [
            {
              "hebrew": "תִּתְקַשֵּׁר אֵלַי",
              "unpointed": "תתקשר אליי",
              "transliteration": "Titkasher elai",
              "meaningZh": "给我打电话"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "פַּעֲמוֹן",
              "unpointed": "פעמון",
              "transliteration": "Paamon",
              "meaningZh": "门铃"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "אֶהְיֶה בַּבַּיִת",
              "unpointed": "אהיה בבית",
              "transliteration": "Ehyeh babayit",
              "meaningZh": "我会在家"
            }
          ],
          "dialogue": [
            {
              "speaker": "维修员",
              "isLearner": false,
              "hebrew": "אני בקומה השנייה, אבל הפעמון לא עובד.",
              "unpointed": "אני בקומה השנייה, אבל הפעמון לא עובד.",
              "meaningZh": "我已经到二楼了，可是门铃按了没反应。"
            },
            {
              "speaker": "住户",
              "isLearner": true,
              "hebrew": "אני בקומה השלישית. תעלה עוד קומה.",
              "unpointed": "אני בקומה השלישית. תעלה עוד קומה.",
              "meaningZh": "我住三楼。你再上一层。",
              "hint": "אני בקומה…"
            },
            {
              "speaker": "维修员",
              "isLearner": false,
              "hebrew": "איזה שם כתוב על הדלת?",
              "unpointed": "איזה שם כתוב על הדלת?",
              "meaningZh": "门上写着什么名字？"
            },
            {
              "speaker": "住户",
              "isLearner": true,
              "hebrew": "לוי. אם אין תשובה, תתקשר אליי.",
              "unpointed": "לוי. אם אין תשובה, תתקשר אליי.",
              "meaningZh": "莱维。如果没人应门，就给我打电话。",
              "hint": "לוי. אם…"
            }
          ],
          "variantDialogueTitle": "对讲机听不见声音",
          "variantDialogue": [
            {
              "speaker": "维修员",
              "isLearner": false,
              "hebrew": "לחצתי על הפעמון, אבל לא שומעים כלום.",
              "unpointed": "לחצתי על הפעמון, אבל לא שומעים כלום.",
              "meaningZh": "我按了门铃，但听不见任何声音。"
            },
            {
              "speaker": "住户",
              "isLearner": true,
              "hebrew": "האינטרקום מקולקל. אני פותחת לך את הדלת למטה עכשיו.",
              "unpointed": "האינטרקום מקולקל. אני פותחת לך את הדלת למטה עכשיו.",
              "meaningZh": "对讲机坏了。我现在给你开楼下的门。",
              "hint": "האינטרקום מקולקל.…"
            },
            {
              "speaker": "维修员",
              "isLearner": false,
              "hebrew": "הדלת נפתחה. באיזו קומה הדירה?",
              "unpointed": "הדלת נפתחה. באיזו קומה הדירה?",
              "meaningZh": "门开了。公寓在几楼？"
            },
            {
              "speaker": "住户",
              "isLearner": true,
              "hebrew": "קומה שלישית, דלת מימין.",
              "unpointed": "קומה שלישית, דלת מימין.",
              "meaningZh": "三楼，右手边的门。",
              "hint": "קומה שלישית,…"
            }
          ],
          "thirdDialogueTitle": "信息接力",
          "thirdDialogue": [
            {
              "speaker": "维修员",
              "isLearner": false,
              "hebrew": "כבר שלוש, אני בכניסה. על איזה פעמון ללחוץ?",
              "unpointed": "כבר שלוש, אני בכניסה. על איזה פעמון ללחוץ?",
              "meaningZh": "三点了，我到楼门口了。按哪家门铃？"
            },
            {
              "speaker": "住户",
              "isLearner": true,
              "hebrew": "על הפעמון כתוב ״ברק״. אני בקומה השנייה.",
              "unpointed": "על הפעמון כתוב ״ברק״. אני בקומה השנייה.",
              "meaningZh": "门铃上写着「巴拉克」。我住二楼。",
              "hint": "על הפעמון…"
            },
            {
              "speaker": "维修员",
              "isLearner": false,
              "hebrew": "לחצתי ואין תשובה. לעלות בכל זאת?",
              "unpointed": "לחצתי ואין תשובה. לעלות בכל זאת?",
              "meaningZh": "按了没回应，还是上去吗？"
            },
            {
              "speaker": "住户",
              "isLearner": true,
              "hebrew": "רגע, אני לא מצליחה לפתוח מכאן.",
              "unpointed": "רגע, אני לא מצליחה לפתוח מכאן.",
              "meaningZh": "等等，我从家里开不了楼门。",
              "hint": "רגע, אני…"
            },
            {
              "speaker": "维修员",
              "isLearner": false,
              "hebrew": "אז לחכות בכניסה לבניין?",
              "unpointed": "אז לחכות בכניסה לבניין?",
              "meaningZh": "那在楼门口等？"
            },
            {
              "speaker": "住户",
              "isLearner": true,
              "hebrew": "כן, אני כבר יורדת.",
              "unpointed": "כן, אני כבר יורדת.",
              "meaningZh": "对，我这就下来。",
              "hint": "כן, אני…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「תתקשר אליי」，并在变化情境中灵活改口。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「莱维。如果没人应门，就给我打电话。」？",
          "challengeOptions": [
            {
              "hebrew": "לוי. אם אין תשובה, תתקשר אליי.",
              "meaningZh": "莱维。如果没人应门，就给我打电话。",
              "isCorrect": true
            },
            {
              "hebrew": "הלביבה כבר מוכנה? להעביר לצלחת?",
              "meaningZh": "这张饼煎好了吗？可以盛出来吗？",
              "isCorrect": false
            },
            {
              "hebrew": "תודה, אני מסיים מאוחר. אשמח לבוא בפעם הבאה.",
              "meaningZh": "谢谢，我下班很晚，下次很愿意来。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "把维修任务转交给没见过住户的师傅，只留一张便条，让他按时间、楼层和失联时的联络办法走一遍。",
          "transferTask": "住户留一条包含时间、楼层和联络方式的便条。更换楼层和门铃姓名后重演，维修员凭消息找到住户家门。",
          "transferReference": "参考变化情境（对讲机听不见声音）：维修员：「לחצתי על הפעמון, אבל לא שומעים כלום.」（我按了门铃，但听不见任何声音。） → 住户：「האינטרקום מקולקל. אני פותחת לך את הדלת למטה עכשיו.」（对讲机坏了。我现在给你开楼下的门。）"
        }
      ]
    },
    {
      "id": "a2-u07",
      "number": 7,
      "title": "做饭和招待客人",
      "summary": "三位同学要做六张小薄饼，诺娅不喝牛奶。",
      "coreWords": [
        {
          "hebrew": "קֶמַח",
          "unpointed": "קמח",
          "transliteration": "Kemach",
          "meaningZh": "面粉"
        },
        {
          "hebrew": "בֵּיצָה",
          "unpointed": "ביצה",
          "transliteration": "Beitzah",
          "meaningZh": "鸡蛋",
          "wordId": "beitzah"
        },
        {
          "hebrew": "כּוֹס",
          "unpointed": "כוס",
          "transliteration": "Kos",
          "meaningZh": "杯",
          "wordId": "kos"
        },
        {
          "hebrew": "לְעַרְבֵּב",
          "unpointed": "לערבב",
          "transliteration": "Learbev",
          "meaningZh": "搅拌"
        },
        {
          "hebrew": "לְטַגֵּן",
          "unpointed": "לטגן",
          "transliteration": "Letagen",
          "meaningZh": "煎"
        }
      ],
      "keyExpressions": [
        "菜谱写 שתי ביצים，家里有 ביצה אחת。听到 עוד ביצה 时，只把还缺的那个蛋写进购物单。"
      ],
      "unitTask": "看简短菜谱列购物单，再确认同伴能吃什么",
      "materialA": {
        "title": "材料甲（视角一）",
        "hebrew": "לשש לביבות: שתי ביצים, כוס קמח, חצי כוס מים. לערבב ולטגן.",
        "unpointed": "לשש לביבות: שתי ביצים, כוס קמח, חצי כוס מים. לערבב ולטגן."
      },
      "materialB": {
        "title": "材料乙（视角二）",
        "hebrew": "בבית יש ביצה אחת וקמח. נועה אוכלת ביצים, אבל לא שותה חלב.",
        "unpointed": "בבית יש ביצה אחת וקמח. נועה אוכלת ביצים, אבל לא שותה חלב."
      },
      "lessons": [
        {
          "id": "a2-25",
          "number": 25,
          "title": "按菜谱清点缺什么",
          "tag": "双对话变式",
          "scenario": "按照食谱做六张小煎饼需要两个鸡蛋和一杯面粉。林清点厨房现存食材，看还要补买多少。",
          "speakingFocus": "本课要会用：עוד ביצה（再一个蛋）。",
          "listenQuestion": "做六张小煎饼还缺几个鸡蛋、缺不缺面粉？如果改做三张饼，还需要买鸡蛋吗？",
          "activeVocab": [
            {
              "hebrew": "עוֹד בֵּיצָה",
              "unpointed": "עוד ביצה",
              "transliteration": "Od beitzah",
              "meaningZh": "再一个蛋"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "לְבִיבוֹת",
              "unpointed": "לביבות",
              "transliteration": "Leviviot",
              "meaningZh": "小煎饼"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "חֲצִי קִילוֹ",
              "unpointed": "חצי קילו",
              "transliteration": "Chatzi kilo",
              "meaningZh": "半公斤"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יש מספיק ביצים לשש לביבות?",
              "unpointed": "יש מספיק ביצים לשש לביבות?",
              "meaningZh": "六张薄饼的鸡蛋够吗？",
              "hint": "יש מספיק…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "יש רק אחת. צריך לקנות עוד ביצה.",
              "unpointed": "יש רק אחת. צריך לקנות עוד ביצה.",
              "meaningZh": "只有一个。还得买一个。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "וגם קמח חסר?",
              "unpointed": "וגם קמח חסר?",
              "meaningZh": "也缺面粉吗？",
              "hint": "וגם קמח…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "יש אצלנו כוס מלאה, בדיוק למתכון.",
              "unpointed": "יש אצלנו כוס מלאה, בדיוק למתכון.",
              "meaningZh": "家里有满满一杯，正好够这个食谱。"
            }
          ],
          "variantDialogueTitle": "临时只做一半分量",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בסוף נאכל רק שלוש לביבות. כמה ביצים צריך?",
              "unpointed": "בסוף נאכל רק שלוש לביבות. כמה ביצים צריך?",
              "meaningZh": "最后只吃三张饼，需要几只蛋？",
              "hint": "בסוף נאכל…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "ביצה אחת. זאת שבבית מספיקה.",
              "unpointed": "ביצה אחת. זאת שבבית מספיקה.",
              "meaningZh": "一只，家里的就够。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז למחוק ביצים מהרשימה?",
              "unpointed": "אז למחוק ביצים מהרשימה?",
              "meaningZh": "那把鸡蛋从购物单上划掉吗？",
              "hint": "אז למחוק…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "כן, ולהכין רק חצי כוס קמח.",
              "unpointed": "כן, ולהכין רק חצי כוס קמח.",
              "meaningZh": "对，也只准备半杯面粉。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「עוד ביצה」，并在变化情境中灵活改口。",
          "challengePrompt": "想用希伯来语说出「六张薄饼的鸡蛋够吗？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "יש מספיק ביצים לשש לביבות?",
              "meaningZh": "六张薄饼的鸡蛋够吗？",
              "isCorrect": true
            },
            {
              "hebrew": "אני אקנה ביצים. מה את מביאה?",
              "meaningZh": "我去买鸡蛋。你带什么？",
              "isCorrect": false
            },
            {
              "hebrew": "אפשר להביא חברה למרכז?",
              "meaningZh": "能带一位朋友来中心吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你要做十二张饼，手里只有一个蛋。　鲁特：搭档掌握「六张饼需两个蛋」的配方。",
          "swapCheck": "先问 לכמה לביבות?（做几张？），分别报出总用量（四个）和实际需购买的数量（三个）。",
          "transferTask": "看配料后盖住，写出缺的食材。把份数翻倍、库存不变，重新确认要买几只蛋。",
          "transferReference": "参考变化情境（临时只做一半分量）：林：「בסוף נאכל רק שלוש לביבות. כמה ביצים צריך?」（最后只吃三张饼，需要几只蛋？） → 鲁特：「ביצה אחת. זאת שבבית מספיקה.」（一只，家里的就够。）"
        },
        {
          "id": "a2-26",
          "number": 26,
          "title": "客人能吃哪一种",
          "tag": "双对话变式",
          "scenario": "请同学吃自制小煎饼前先核对忌口：诺娅不喝牛奶，另一位客人不吃鸡蛋，需要把沙拉盛在单独碗里。",
          "speakingFocus": "本课要会用：יש בזה חלב?（里面有奶吗？）。",
          "listenQuestion": "小煎饼的面糊里有没有牛奶、有没有鸡蛋？不吃鸡蛋的客人最后改吃什么？",
          "activeVocab": [
            {
              "hebrew": "יֵשׁ בָּזֶה חָלָב?",
              "unpointed": "יש בזה חלב?",
              "transliteration": "Yesh bazeh chalav?",
              "meaningZh": "里面有奶吗？"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "בְּלִילָה",
              "unpointed": "בלילה",
              "transliteration": "Blilah",
              "meaningZh": "面糊"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "עוֹד בֵּיצָה",
              "unpointed": "עוד ביצה",
              "transliteration": "Od beitzah",
              "meaningZh": "再一个蛋"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "יש בזה חלב?",
              "unpointed": "יש בזה חלב?",
              "meaningZh": "这里面有牛奶吗？",
              "hint": "יש בזה…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "לא, בבלילה יש מים וביצים. את אוכלת ביצים?",
              "unpointed": "לא, בבלילה יש מים וביצים. את אוכלת ביצים?",
              "meaningZh": "没有，面糊里有水和鸡蛋。你吃蛋吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כן, ביצים זה בסדר. והסלט?",
              "unpointed": "כן, ביצים זה בסדר. והסלט?",
              "meaningZh": "嗯，鸡蛋我吃。沙拉呢？",
              "hint": "כן, ביצים…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "רק ירקות ולימון. אשים אותו בקערה נפרדת.",
              "unpointed": "רק ירקות ולימון. אשים אותו בקערה נפרדת.",
              "meaningZh": "只有蔬菜和柠檬，我会另装一碗。"
            }
          ],
          "variantDialogueTitle": "客人还不吃鸡蛋",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "את רוצה לטעום לביבה?",
              "unpointed": "את רוצה לטעום לביבה?",
              "meaningZh": "你想尝张小饼吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "יש בה ביצים? אני לא אוכלת ביצים.",
              "unpointed": "יש בה ביצים? אני לא אוכלת ביצים.",
              "meaningZh": "里面有蛋吗？我不吃蛋。",
              "hint": "יש בה…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "כן. רוצה סלט ולחם במקום?",
              "unpointed": "כן. רוצה סלט ולחם במקום?",
              "meaningZh": "有。那你要沙拉和面包吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כן, בשמחה. תודה!",
              "unpointed": "כן, בשמחה. תודה!",
              "meaningZh": "好啊，谢谢！",
              "hint": "כן, בשמחה.…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「יש בזה חלב?」，并在变化情境中灵活改口。",
          "challengePrompt": "轮到你回应「嗯，鸡蛋我吃。沙拉呢？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "כן, ביצים זה בסדר. והסלט?",
              "meaningZh": "嗯，鸡蛋我吃。沙拉呢？",
              "isCorrect": true
            },
            {
              "hebrew": "למי צריך להודיע מראש?",
              "meaningZh": "哪一边得提前说一声？",
              "isCorrect": false
            },
            {
              "hebrew": "מצוין, נביא שתייה לשנינו.",
              "meaningZh": "好，我们会带够两个人的饮料。",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "诺娅：客人不吃蛋，但可以吃奶制品。　鲁特：厨师只准备了含蛋的饼和不含蛋的沙拉。",
          "swapCheck": "用 יש בזה ביצים?（这里面有蛋吗？）询问，客人听完后自行选菜。",
          "transferTask": "客人只看自己的饮食忌口卡，问 יש בזה ביצים? 厨师按菜谱回答。客人选一道能吃的菜，厨师把它盛给客人。",
          "transferReference": "参考变化情境（客人还不吃鸡蛋）：鲁特：「את רוצה לטעום לביבה?」（你想尝张小饼吗？） → 诺娅：「יש בה ביצים? אני לא אוכלת ביצים.」（里面有蛋吗？我不吃蛋。）"
        },
        {
          "id": "a2-27",
          "number": 27,
          "title": "先搅拌还是先煎",
          "tag": "双对话变式",
          "scenario": "第一次照菜谱煎薄饼，先在碗里把蛋、水和面粉慢慢搅匀，检查没有面疙瘩后再下锅，等两面煎熟再装盘。",
          "speakingFocus": "本课要会用：קודם מערבבים（先搅拌）。",
          "listenQuestion": "为什么现在还不能下锅煎，也不能马上盛进盘子里？碗里加完鸡蛋和水后要怎么加面粉？",
          "activeVocab": [
            {
              "hebrew": "קֹדֶם מְעַרְבְּבִים",
              "unpointed": "קודם מערבבים",
              "transliteration": "Kodem mearbevim",
              "meaningZh": "先搅拌"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "קְעָרָה",
              "unpointed": "קערה",
              "transliteration": "Kearah",
              "meaningZh": "碗"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "יֵשׁ בָּזֶה חָלָב?",
              "unpointed": "יש בזה חלב?",
              "transliteration": "Yesh bazeh chalav?",
              "meaningZh": "里面有奶吗？"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לטגן עכשיו?",
              "unpointed": "לטגן עכשיו?",
              "meaningZh": "现在煎吗？",
              "hint": "לטגן…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "עוד לא. קודם מערבבים בקערה, אחר כך מטגנים.",
              "unpointed": "עוד לא. קודם מערבבים בקערה, אחר כך מטגנים.",
              "meaningZh": "还不用。先在碗里搅拌，然后煎。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "הלביבה כבר מוכנה? להעביר לצלחת?",
              "unpointed": "הלביבה כבר מוכנה? להעביר לצלחת?",
              "meaningZh": "这张饼煎好了吗？可以盛出来吗？",
              "hint": "הלביבה כבר…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "עוד רגע. הצד השני עוד לא מוכן.",
              "unpointed": "עוד רגע. הצד השני עוד לא מוכן.",
              "meaningZh": "再等一下，另一面还没熟。"
            }
          ],
          "variantDialogueTitle": "另一位同学把备料顺序听反了",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "שמתי ביצים בקערה. להוסיף עכשיו מים?",
              "unpointed": "שמתי ביצים בקערה. להוסיף עכשיו מים?",
              "meaningZh": "我把蛋放进碗里了，现在加水吗？",
              "hint": "שמתי ביצים…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "כן, ואחר כך קמח לאט, כדי שתוכל לערבב.",
              "unpointed": "כן, ואחר כך קמח לאט, כדי שתוכל לערבב.",
              "meaningZh": "对，再慢慢加粉，这样才搅得开。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז עוד לא לשפוך למחבת?",
              "unpointed": "אז עוד לא לשפוך למחבת?",
              "meaningZh": "那还不倒进锅里？",
              "hint": "אז עוד…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "נכון. קודם תבדוק שאין גושי קמח.",
              "unpointed": "נכון. קודם תבדוק שאין גושי קמח.",
              "meaningZh": "对，先看看有没有面疙瘩。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「קודם מערבבים」，并在变化情境中灵活改口。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「这张饼煎好了吗？可以盛出来吗？」？",
          "challengeOptions": [
            {
              "hebrew": "הלביבה כבר מוכנה? להעביר לצלחת?",
              "meaningZh": "这张饼煎好了吗？可以盛出来吗？",
              "isCorrect": true
            },
            {
              "hebrew": "תודה, אני מסיים מאוחר. אשמח לבוא בפעם הבאה.",
              "meaningZh": "谢谢，我下班很晚，下次很愿意来。",
              "isCorrect": false
            },
            {
              "hebrew": "עברנו לכיתה עשרים ואחת?",
              "meaningZh": "我们改到二十一号教室了吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你没看过三步菜谱，准备先把食物装盘。　鲁特：厨师知道正确顺序是搅拌、煎、装盘。",
          "swapCheck": "用 ומה אחר כך?（然后呢？）问出漏掉的一步，按口述排列动作顺序。",
          "transferTask": "读完后打乱两张步骤卡，加入「לשים בצלחת」（装盘），由搭档听三步指令并复原顺序。",
          "transferReference": "参考变化情境（另一位同学把备料顺序听反了）：林：「שמתי ביצים בקערה. להוסיף עכשיו מים?」（我把蛋放进碗里了，现在加水吗？） → 鲁特：「כן, ואחר כך קמח לאט, כדי שתוכל לערבב.」（对，再慢慢加粉，这样才搅得开。）"
        },
        {
          "id": "a2-28",
          "number": 28,
          "title": "把两个人的购物单合在一起",
          "tag": "三场递进实战",
          "scenario": "大家分工采购食材，临时又多来三位客人，得把六张饼的食谱翻倍成十二张，重新合计要买几只蛋和几杯面粉。",
          "speakingFocus": "本课要会用：מי מביא（谁带来）。",
          "listenQuestion": "食谱翻倍做十二张饼一共要用几个鸡蛋？家里已有一个，去超市还要再买几个？",
          "activeVocab": [
            {
              "hebrew": "מִי מֵבִיא",
              "unpointed": "מי מביא",
              "transliteration": "Mi mevi",
              "meaningZh": "谁带来"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "מַתְכּוֹן",
              "unpointed": "מתכון",
              "transliteration": "Matkon",
              "meaningZh": "食谱"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "קֹדֶם מְעַרְבְּבִים",
              "unpointed": "קודם מערבבים",
              "transliteration": "Kodem mearbevim",
              "meaningZh": "先搅拌"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אני אקנה ביצים. מה את מביאה?",
              "unpointed": "אני אקנה ביצים. מה את מביאה?",
              "meaningZh": "我去买鸡蛋。你带什么？",
              "hint": "אני אקנה…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "קמח ומים. צריך גם חלב?",
              "unpointed": "קמח ומים. צריך גם חלב?",
              "meaningZh": "面粉和水。还需要牛奶吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לא למתכון הזה. נועה תביא סלט.",
              "unpointed": "לא למתכון הזה. נועה תביא סלט.",
              "meaningZh": "这个配方不用。诺娅带沙拉。",
              "hint": "לא למתכון…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "מי בודק כמה ביצים נשארו?",
              "unpointed": "מי בודק כמה ביצים נשארו?",
              "meaningZh": "谁来查剩几个蛋？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אני במטבח. נשארה ביצה אחת. אקנה עוד אחת.",
              "unpointed": "אני במטבח. נשארה ביצה אחת. אקנה עוד אחת.",
              "meaningZh": "我在厨房，还剩一个蛋。我再买一个。",
              "hint": "אני במטבח.…"
            }
          ],
          "variantDialogueTitle": "再来三位客人，需要把原食谱翻倍",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יספיקו שתי ביצים לכולם?",
              "unpointed": "יספיקו שתי ביצים לכולם?",
              "meaningZh": "两个蛋够所有人吃吗？",
              "hint": "יספיקו שתי…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "לשש לביבות כן, אבל עכשיו נכין שתים עשרה.",
              "unpointed": "לשש לביבות כן, אבל עכשיו נכין שתים עשרה.",
              "meaningZh": "做六张够，但现在要做十二张。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז נקנה עוד שלוש, כי בבית יש אחת.",
              "unpointed": "אז נקנה עוד שלוש, כי בבית יש אחת.",
              "meaningZh": "那再买三个，家里有一个。",
              "hint": "אז נקנה…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "נכון. נבדוק גם אם יש שתי כוסות קמח.",
              "unpointed": "נכון. נבדוק גם אם יש שתי כוסות קמח.",
              "meaningZh": "对，也看看有没有两杯面粉。"
            }
          ],
          "thirdDialogueTitle": "信息接力",
          "thirdDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לשש לביבות או לשתים עשרה?",
              "unpointed": "לשש לביבות או לשתים עשרה?",
              "meaningZh": "做六张还是十二张饼？",
              "hint": "לשש לביבות…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "לשתים עשרה. יש בבית ביצה אחת וכוס קמח.",
              "unpointed": "לשתים עשרה. יש בבית ביצה אחת וכוס קמח.",
              "meaningZh": "十二张。家里有一个蛋和一杯面粉。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז לקנות ארבע ביצים?",
              "unpointed": "אז לקנות ארבע ביצים?",
              "meaningZh": "那买四个蛋？",
              "hint": "אז לקנות…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "צריך ארבע בסך הכול. קנה רק שלוש.",
              "unpointed": "צריך ארבע בסך הכול. קנה רק שלוש.",
              "meaningZh": "一共要用四个，再买三个就够了。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "ועוד כוס קמח. להוסיף חלב?",
              "unpointed": "ועוד כוס קמח. להוסיף חלב?",
              "meaningZh": "还要一杯面粉。加牛奶吗？",
              "hint": "ועוד כוס…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "לא, במתכון יש מים. אשאל את נועה אם זה מתאים לה.",
              "unpointed": "לא, במתכון יש מים. אשאל את נועה אם זה מתאים לה.",
              "meaningZh": "不用，菜谱用水。我问问诺娅合不合适。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「מי מביא」，并在变化情境中灵活改口。",
          "challengePrompt": "想用希伯来语说出「我去买鸡蛋。你带什么？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "אני אקנה ביצים. מה את מביאה?",
              "meaningZh": "我去买鸡蛋。你带什么？",
              "isCorrect": true
            },
            {
              "hebrew": "אפשר להביא חברה למרכז?",
              "meaningZh": "能带一位朋友来中心吗？",
              "isCorrect": false
            },
            {
              "hebrew": "עד מתי צריך להגיש את הדף?",
              "meaningZh": "作业纸最晚什么时候交？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "把购物单交给没看过菜谱的同伴，请他报出要买几个蛋、多少面粉。再请一位同伴扮演客人，问问她吃不吃蛋。",
          "transferTask": "改为做十二张饼，家中只有一杯面粉和一个蛋。写出采购量（另需一杯面粉、三个蛋），再给客人发一句核实忌口的消息。",
          "transferReference": "参考变化情境（再来三位客人，需要把原食谱翻倍）：林：「יספיקו שתי ביצים לכולם?」（两个蛋够所有人吃吗？） → 鲁特：「לשש לביבות כן, אבל עכשיו נכין שתים עשרה.」（做六张够，但现在要做十二张。）"
        }
      ]
    },
    {
      "id": "a2-u08",
      "number": 8,
      "title": "周末、节日和邀请",
      "summary": "一张是周五晚餐邀请，一张是节日社区午餐。林周五晚上工作。",
      "coreWords": [
        {
          "hebrew": "חַג",
          "unpointed": "חג",
          "transliteration": "Chag",
          "meaningZh": "节日",
          "wordId": "chag"
        },
        {
          "hebrew": "שַׁבָּת",
          "unpointed": "שבת",
          "transliteration": "Shabat",
          "meaningZh": "安息日／周六",
          "wordId": "shabat"
        },
        {
          "hebrew": "אוֹרֵחַ",
          "unpointed": "אורח",
          "transliteration": "Oreach",
          "meaningZh": "客人",
          "wordId": "oreach"
        },
        {
          "hebrew": "אֲרוּחָה",
          "unpointed": "ארוחה",
          "transliteration": "Aruchah",
          "meaningZh": "一餐",
          "wordId": "aruchah"
        },
        {
          "hebrew": "הַזְמָנָה",
          "unpointed": "הזמנה",
          "transliteration": "Hazmana",
          "meaningZh": "邀请"
        }
      ],
      "keyExpressions": [
        "两场饭都在周末。听到 אצל רות，在邀请上找鲁特家的晚餐时间。听到 במרכז，再看社区午餐最迟哪天要报人数。"
      ],
      "unitTask": "从两张活动卡选择一场，用两句短信落实安排",
      "materialA": {
        "title": "材料甲（视角一）",
        "hebrew": "ארוחת שבת אצל רות: שישי ב־19:00. אפשר להביא חבר.",
        "unpointed": "ארוחת שבת אצל רות: שישי ב־19:00. אפשר להביא חבר."
      },
      "materialB": {
        "title": "材料乙（视角二）",
        "hebrew": "ארוחת חג במרכז: שבת ב־12:30. להודיע עד חמישי כמה אורחים יגיעו.",
        "unpointed": "ארוחת חג במרכז: שבת ב־12:30. להודיע עד חמישי כמה אורחים יגיעו."
      },
      "lessons": [
        {
          "id": "a2-29",
          "number": 29,
          "title": "周五晚上的邀请写在哪里",
          "tag": "双对话变式",
          "scenario": "桌上放着两张周末请柬：鲁特家的晚餐在周五晚上，社区中心的节日聚餐在周六中午且须提前报名。",
          "speakingFocus": "本课要会用：בשישי בערב（周五晚）。",
          "listenQuestion": "周五晚上和周六中午分别是哪一场聚餐？去哪一场必须在周四前提前报人数？",
          "activeVocab": [
            {
              "hebrew": "בְּשִׁשִּׁי בָּעֶרֶב",
              "unpointed": "בשישי בערב",
              "transliteration": "Beshishi baerev",
              "meaningZh": "周五晚"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "אֲרוּחַת חַג",
              "unpointed": "ארוחת חג",
              "transliteration": "Aruchat chag",
              "meaningZh": "节日餐"
            }
          ],
          "recycledVocab": [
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
              "hebrew": "ארוחת השבת בשבת בצהריים?",
              "unpointed": "ארוחת השבת בשבת בצהריים?",
              "meaningZh": "这顿安息日聚餐是周六中午吗？",
              "hint": "ארוחת השבת…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אצל רות היא בשישי בערב. בשבת יש ארוחה במרכז.",
              "unpointed": "אצל רות היא בשישי בערב. בשבת יש ארוחה במרכז.",
              "meaningZh": "鲁特家的是周五晚上。周六是中心的聚餐。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "למי צריך להודיע מראש?",
              "unpointed": "למי צריך להודיע מראש?",
              "meaningZh": "哪一边得提前说一声？",
              "hint": "למי צריך…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "למרכז. כתוב להודיע עד חמישי.",
              "unpointed": "למרכז. כתוב להודיע עד חמישי.",
              "meaningZh": "社区中心。上面写最迟周四告诉他们。"
            }
          ],
          "variantDialogueTitle": "两张卡的地址相同却不是同一场",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "גם הארוחה של רות במרכז השנה?",
              "unpointed": "גם הארוחה של רות במרכז השנה?",
              "meaningZh": "今年鲁特家的聚餐也在社区中心吗？",
              "hint": "גם הארוחה…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כן, בשישי בערב. ארוחת החג בשבת בצהריים.",
              "unpointed": "כן, בשישי בערב. ארוחת החג בשבת בצהריים.",
              "meaningZh": "对，周五晚上。节日午餐是周六中午。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אני רשום רק לארוחת החג.",
              "unpointed": "אני רשום רק לארוחת החג.",
              "meaningZh": "我只报了节日午餐那场。",
              "hint": "אני רשום…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אז נתראה בשבת!",
              "unpointed": "אז נתראה בשבת!",
              "meaningZh": "那周六见！"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「בשישי בערב」，并在变化情境中灵活改口。",
          "challengePrompt": "轮到你回应「哪一边得提前说一声？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "למי צריך להודיע מראש?",
              "meaningZh": "哪一边得提前说一声？",
              "isCorrect": true
            },
            {
              "hebrew": "מצוין, נביא שתייה לשנינו.",
              "meaningZh": "好，我们会带够两个人的饮料。",
              "isCorrect": false
            },
            {
              "hebrew": "רביעי בבוקר מתאים לי. מי יודיע למאיה?",
              "meaningZh": "我周三早上行。谁通知玛雅？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你要去鲁特家，手里却拿着中心午餐卡。　诺娅：朋友知道两份邀请的时间和地点。",
          "swapCheck": "先问 אצל מי?（在谁家？），按地点把周五晚餐和周六午餐分别填进日历。",
          "transferTask": "把两张卡对应填进日历，听同伴读出场地，回答星期和钟点。交换场地测试是否仍分得清。",
          "transferReference": "参考变化情境（两张卡的地址相同却不是同一场）：林：「גם הארוחה של רות במרכז השנה?」（今年鲁特家的聚餐也在社区中心吗？） → 诺娅：「כן, בשישי בערב. ארוחת החג בשבת בצהריים.」（对，周五晚上。节日午餐是周六中午。）"
        },
        {
          "id": "a2-30",
          "number": 30,
          "title": "婉拒时保留下一次",
          "tag": "双对话变式",
          "scenario": "林周五晚上要上班，连下班后的甜点也赶不上，只能礼貌婉拒并改约周六中午十二点半的聚餐。",
          "speakingFocus": "本课要会用：בפעם אחרת（下次）。",
          "listenQuestion": "林周五晚上为什么去不了？周六中午那场他几点必须离开，聚餐实际几点开始？",
          "activeVocab": [
            {
              "hebrew": "בְּפַעַם אַחֶרֶת",
              "unpointed": "בפעם אחרת",
              "transliteration": "Bepaam acheret",
              "meaningZh": "下次"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "הַזְמָנָה",
              "unpointed": "הזמנה",
              "transliteration": "Hazmanah",
              "meaningZh": "邀请",
              "wordId": "pack_biz_hazmana"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "בְּשִׁשִּׁי בָּעֶרֶב",
              "unpointed": "בשישי בערב",
              "transliteration": "Beshishi baerev",
              "meaningZh": "周五晚"
            }
          ],
          "dialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "תבוא לארוחה בשישי?",
              "unpointed": "תבוא לארוחה בשישי?",
              "meaningZh": "周五来吃饭吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "תודה על ההזמנה. אני עובד בערב. אולי בפעם אחרת?",
              "unpointed": "תודה על ההזמנה. אני עובד בערב. אולי בפעם אחרת?",
              "meaningZh": "谢谢邀请。我晚上工作，也许下次吧？",
              "hint": "תודה על…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "אולי תוכל להצטרף לקינוח אחרי העבודה?",
              "unpointed": "אולי תוכל להצטרף לקינוח אחרי העבודה?",
              "meaningZh": "那你下班后能赶过来一起吃甜点吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "תודה, אני מסיים מאוחר. אשמח לבוא בפעם הבאה.",
              "unpointed": "תודה, אני מסיים מאוחר. אשמח לבוא בפעם הבאה.",
              "meaningZh": "谢谢，我下班很晚，下次很愿意来。",
              "hint": "תודה, אני…"
            }
          ],
          "variantDialogueTitle": "可以来，但没法待到最后",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "נוח לך לבוא בשבת בצהריים?",
              "unpointed": "נוח לך לבוא בשבת בצהריים?",
              "meaningZh": "周六中午来方便吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בשמחה, אבל אצטרך לצאת בשתיים.",
              "unpointed": "בשמחה, אבל אצטרך לצאת בשתיים.",
              "meaningZh": "很愿意，不过两点得走。",
              "hint": "בשמחה, אבל…"
            },
            {
              "speaker": "鲁特",
              "isLearner": false,
              "hebrew": "זה בסדר. נתחיל באחת וחצי כמו שקבענו?",
              "unpointed": "זה בסדר. נתחיל באחת וחצי כמו שקבענו?",
              "meaningZh": "没问题，按约定一点半开始？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "התכוונת לשתים עשרה וחצי? כך כתוב בכרטיס. אגיע אז.",
              "unpointed": "התכוונת לשתים עשרה וחצי? כך כתוב בכרטיס. אגיע אז.",
              "meaningZh": "你是说十二点半吗？卡上是这样写的，我到时来。",
              "hint": "התכוונת לשתים…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「בפעם אחרת」，并在变化情境中灵活改口。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「谢谢，我下班很晚，下次很愿意来。」？",
          "challengeOptions": [
            {
              "hebrew": "תודה, אני מסיים מאוחר. אשמח לבוא בפעם הבאה.",
              "meaningZh": "谢谢，我下班很晚，下次很愿意来。",
              "isCorrect": true
            },
            {
              "hebrew": "עברנו לכיתה עשרים ואחת?",
              "meaningZh": "我们改到二十一号教室了吗？",
              "isCorrect": false
            },
            {
              "hebrew": "אכתוב לה מי עובד בכל משמרת.",
              "meaningZh": "我写给她，告诉她每班由谁上。",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "鲁特：你周五晚上有事，周六中午有空。　林：主人先邀周五的晚餐，随后改邀周六的午餐。",
          "swapCheck": "先婉拒并说明一个原因，再决定是否接受第二个邀请。",
          "transferTask": "先遮住参考理由，自己选一个真实可说的原因；换到能出席的午餐时，改用 בשמחה 接受邀请。",
          "transferReference": "参考变化情境（可以来，但没法待到最后）：鲁特：「נוח לך לבוא בשבת בצהריים?」（周六中午来方便吗？） → 林：「בשמחה, אבל אצטרך לצאת בשתיים.」（很愿意，不过两点得走。）"
        },
        {
          "id": "a2-31",
          "number": 31,
          "title": "能不能多带一个人",
          "tag": "双对话变式",
          "scenario": "诺娅想多带一位朋友去社区中心，需要先确认周四早上报人数还来不来得及，或者满员后能否排候补。",
          "speakingFocus": "本课要会用：כמה אורחים（几位客人）。",
          "listenQuestion": "报名最晚截止到星期几？对话二里名额已满，主办方答应怎么帮诺娅留意空位？",
          "activeVocab": [
            {
              "hebrew": "כַּמָּה אוֹרְחִים",
              "unpointed": "כמה אורחים",
              "transliteration": "Kamah orchim",
              "meaningZh": "几位客人"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "עַד חֲמִישִׁי",
              "unpointed": "עד חמישי",
              "transliteration": "Ad chamishi",
              "meaningZh": "最迟周四"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "בְּפַעַם אַחֶרֶת",
              "unpointed": "בפעם אחרת",
              "transliteration": "Bepaam acheret",
              "meaningZh": "下次"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אפשר להביא חברה למרכז?",
              "unpointed": "אפשר להביא חברה למרכז?",
              "meaningZh": "能带一位朋友来中心吗？",
              "hint": "אפשר להביא…"
            },
            {
              "speaker": "主办人",
              "isLearner": false,
              "hebrew": "כן. רק תכתבו עד חמישי כמה אנשים באים.",
              "unpointed": "כן. רק תכתבו עד חמישי כמה אנשים באים.",
              "meaningZh": "可以，最迟周四告诉我们来几个人。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "ואם היא תדע רק בחמישי בבוקר?",
              "unpointed": "ואם היא תדע רק בחמישי בבוקר?",
              "meaningZh": "要是她周四早晨才知道呢？",
              "hint": "ואם היא…"
            },
            {
              "speaker": "主办人",
              "isLearner": false,
              "hebrew": "גם זה בסדר. רק אל תחכו עד שישי.",
              "unpointed": "גם זה בסדר. רק אל תחכו עד שישי.",
              "meaningZh": "也行，别等到周五就好。"
            }
          ],
          "variantDialogueTitle": "报名已经截止",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אני יודעת שההרשמה נסגרה אתמול. נשאר אולי מקום לעוד אורח?",
              "unpointed": "אני יודעת שההרשמה נסגרה אתמול. נשאר אולי מקום לעוד אורח?",
              "meaningZh": "我知道昨天就截止报名了。还有空位多来一个人吗？",
              "hint": "אני יודעת…"
            },
            {
              "speaker": "主办人",
              "isLearner": false,
              "hebrew": "כרגע הכול מלא. אבדוק אם מישהו ביטל.",
              "unpointed": "כרגע הכול מלא. אבדוק אם מישהו ביטל.",
              "meaningZh": "现在都满了。我看看有没有人取消。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "תודה. תכתבי לי אם יתפנה מקום?",
              "unpointed": "תודה. תכתבי לי אם יתפנה מקום?",
              "meaningZh": "谢谢。如果有位子，你给我发条消息好吗？",
              "hint": "תודה. תכתבי…"
            },
            {
              "speaker": "主办人",
              "isLearner": false,
              "hebrew": "בטח.",
              "unpointed": "בטח.",
              "meaningZh": "没问题。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「כמה אורחים」，并在变化情境中灵活改口。",
          "challengePrompt": "想用希伯来语说出「能带一位朋友来中心吗？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "אפשר להביא חברה למרכז?",
              "meaningZh": "能带一位朋友来中心吗？",
              "isCorrect": true
            },
            {
              "hebrew": "עד מתי צריך להגיש את הדף?",
              "meaningZh": "作业纸最晚什么时候交？",
              "isCorrect": false
            },
            {
              "hebrew": "להקליד שוב גם את הסיסמה?",
              "meaningZh": "密码也再输一次吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "诺娅：你想多带一位朋友，还没给他报名。　主办人：报名截止到周四，当天也可以报，今天正好是周四上午。",
          "swapCheck": "问 עד מתי להירשם?（最迟什么时候登记？），登记后复述确认总人数。",
          "transferTask": "先写人数，再辨清 עד 表示最晚答复时间。新卡规定「רק בהרשמה」，先替朋友登记再确认。",
          "transferReference": "参考变化情境（报名已经截止）：诺娅：「אני יודעת שההרשמה נסגרה אתמול. נשאר אולי מקום לעוד אורח?」（我知道昨天就截止报名了。还有空位多来一个人吗？） → 主办人：「כרגע הכול מלא. אבדוק אם מישהו ביטל.」（现在都满了。我看看有没有人取消。）"
        },
        {
          "id": "a2-32",
          "number": 32,
          "title": "让主办方能摆对餐具",
          "tag": "三场递进实战",
          "scenario": "出发前跟主办方最终核对留几个座位、几点到场、顺便带什么饮品或沙拉；如果同伴临时加班也要及时退掉一个位子。",
          "speakingFocus": "本课要会用：לשמור מקום（留位）。",
          "listenQuestion": "对话一里两人约好周六几点到、带什么去？对话二里为什么从两个位子改成只留一个？",
          "activeVocab": [
            {
              "hebrew": "לִשְׁמֹר מָקוֹם",
              "unpointed": "לשמור מקום",
              "transliteration": "Lishmor makom",
              "meaningZh": "留位"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "שְׁתִיָּה",
              "unpointed": "שתייה",
              "transliteration": "Shtiyah",
              "meaningZh": "饮品"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "כַּמָּה אוֹרְחִים",
              "unpointed": "כמה אורחים",
              "transliteration": "Kamah orchim",
              "meaningZh": "几位客人"
            }
          ],
          "dialogue": [
            {
              "speaker": "主办人",
              "isLearner": false,
              "hebrew": "אז לשמור לכם שני מקומות בשבת?",
              "unpointed": "אז לשמור לכם שני מקומות בשבת?",
              "meaningZh": "那周六为你们留两个位子？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן. נגיע בשתים עשרה וחצי. מה להביא?",
              "unpointed": "כן. נגיע בשתים עשרה וחצי. מה להביא?",
              "meaningZh": "对，十二点半到。要带什么？",
              "hint": "כן. נגיע…"
            },
            {
              "speaker": "主办人",
              "isLearner": false,
              "hebrew": "רק שתייה, תודה!",
              "unpointed": "רק שתייה, תודה!",
              "meaningZh": "带饮品就好，谢谢！"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "מצוין, נביא שתייה לשנינו.",
              "unpointed": "מצוין, נביא שתייה לשנינו.",
              "meaningZh": "好，我们会带够两个人的饮料。",
              "hint": "מצוין, נביא…"
            },
            {
              "speaker": "主办人",
              "isLearner": false,
              "hebrew": "מעולה, ואם מספר האורחים ישתנה, תודיעו לי עד חמישי.",
              "unpointed": "מעולה, ואם מספר האורחים ישתנה, תודיעו לי עד חמישי.",
              "meaningZh": "好，如果人数有变，请最迟周四告诉我。"
            }
          ],
          "variantDialogueTitle": "原先留了两个位子，朋友临时要上班",
          "variantDialogue": [
            {
              "speaker": "主办人",
              "isLearner": false,
              "hebrew": "שמרתי לכם שני מקומות.",
              "unpointed": "שמרתי לכם שני מקומות.",
              "meaningZh": "给你们留了两个位子。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "תודה, אבל רק אני מגיעה. החברה שלי עובדת בשבת.",
              "unpointed": "תודה, אבל רק אני מגיעה. החברה שלי עובדת בשבת.",
              "meaningZh": "谢谢，不过只有我来。我朋友周六要上班。",
              "hint": "תודה, אבל…"
            },
            {
              "speaker": "主办人",
              "isLearner": false,
              "hebrew": "אז אשמור לך מקום אחד. נתראה בשתים עשרה וחצי?",
              "unpointed": "אז אשמור לך מקום אחד. נתראה בשתים עשרה וחצי?",
              "meaningZh": "那给你留一个位子。十二点半见？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כן, ואביא שתייה. ואם היא תסיים מוקדם, היא תוכל להצטרף?",
              "unpointed": "כן, ואביא שתייה. ואם היא תסיים מוקדם, היא תוכל להצטרף?",
              "meaningZh": "对，我带饮料。她要是提早下班，还能来吗？",
              "hint": "כן, ואביא…"
            },
            {
              "speaker": "主办人",
              "isLearner": false,
              "hebrew": "תתקשרי אליי קודם. יש עוד מישהו שמחכה למקום.",
              "unpointed": "תתקשרי אליי קודם. יש עוד מישהו שמחכה למקום.",
              "meaningZh": "到时候先给我打个电话。还有人在等位子。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "בסדר, תודה.",
              "unpointed": "בסדר, תודה.",
              "meaningZh": "好，谢谢。",
              "hint": "בסדר,…"
            }
          ],
          "thirdDialogueTitle": "信息接力",
          "thirdDialogue": [
            {
              "speaker": "聚餐主人",
              "isLearner": false,
              "hebrew": "כתבת ״אנחנו באים״. כמה מקומות לשמור?",
              "unpointed": "כתבת ״אנחנו באים״. כמה מקומות לשמור?",
              "meaningZh": "你写的是「我们来」，要帮你们留几个位子？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "שניים, לי ולחבר. זה בשישי בערב אצל רות?",
              "unpointed": "שניים, לי ולחבר. זה בשישי בערב אצל רות?",
              "meaningZh": "两个，我和朋友。是周五晚上去鲁特家吗？",
              "hint": "שניים, לי…"
            },
            {
              "speaker": "聚餐主人",
              "isLearner": false,
              "hebrew": "כן, בשבע. אתם מביאים משהו?",
              "unpointed": "כן, בשבע. אתם מביאים משהו?",
              "meaningZh": "对，七点。你们带东西吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "נביא סלט. רגע, החבר יוכל לבוא רק בשמונה.",
              "unpointed": "נביא סלט. רגע, החבר יוכל לבוא רק בשמונה.",
              "meaningZh": "带沙拉。等等，朋友八点才能来。",
              "hint": "נביא סלט.…"
            },
            {
              "speaker": "聚餐主人",
              "isLearner": false,
              "hebrew": "אין בעיה. נשמור לו מקום.",
              "unpointed": "אין בעיה. נשמור לו מקום.",
              "meaningZh": "没问题，我们给他留个位子。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "תודה. אכתוב לו: שישי בשמונה אצל רות.",
              "unpointed": "תודה. אכתוב לו: שישי בשמונה אצל רות.",
              "meaningZh": "谢谢，我给他写：周五八点到鲁特家。",
              "hint": "תודה. אכתוב…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「לשמור מקום」，并在变化情境中灵活改口。",
          "challengePrompt": "轮到你回应「好，我们会带够两个人的饮料。」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "מצוין, נביא שתייה לשנינו.",
              "meaningZh": "好，我们会带够两个人的饮料。",
              "isCorrect": true
            },
            {
              "hebrew": "רביעי בבוקר מתאים לי. מי יודיע למאיה?",
              "meaningZh": "我周三早上行。谁通知玛雅？",
              "isCorrect": false
            },
            {
              "hebrew": "לא קיבלתי הודעה. אפשר לשלוח שוב?",
              "meaningZh": "我没收到消息，能再发一次吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "一人扮演主办人摆餐具，一人扮演晚到的朋友核对自己的到场时间。随后换另一张邀约卡重演。",
          "transferTask": "任选一张和自己日程不冲突的活动卡，写两句应邀短信，交给只拿座位表的伙伴，核对时间、人数和要带的物品。",
          "transferReference": "参考变化情境（原先留了两个位子，朋友临时要上班）：主办人：「שמרתי לכם שני מקומות.」（给你们留了两个位子。） → 诺娅：「תודה, אבל רק אני מגיעה. החברה שלי עובדת בשבת.」（谢谢，不过只有我来。我朋友周六要上班。）"
        }
      ]
    },
    {
      "id": "a2-u09",
      "number": 9,
      "title": "校园和排班",
      "summary": "教室、作业和兼职班次挤在同一天。",
      "coreWords": [
        {
          "hebrew": "מִשְׁמֶרֶת",
          "unpointed": "משמרת",
          "transliteration": "Mishmeret",
          "meaningZh": "班次"
        },
        {
          "hebrew": "לְהַגִּישׁ",
          "unpointed": "להגיש",
          "transliteration": "Lehagish",
          "meaningZh": "提交"
        },
        {
          "hebrew": "כִּתָּה",
          "unpointed": "כיתה",
          "transliteration": "Kitah",
          "meaningZh": "教室",
          "wordId": "kita"
        },
        {
          "hebrew": "אִשּׁוּר",
          "unpointed": "אישור",
          "transliteration": "Ishur",
          "meaningZh": "批准",
          "wordId": "ishur"
        },
        {
          "hebrew": "עַד מָתַי",
          "unpointed": "עד מתי",
          "transliteration": "Ad matai",
          "meaningZh": "最迟什么时候"
        }
      ],
      "keyExpressions": [
        "通知写着 בכיתה 12 במקום 21。听同伴从头念一遍，只记今天要去的教室。读班表时，找出谁值周二晚班、谁能批准换班。"
      ],
      "unitTask": "从通知找到新教室，或给同事发一条换班请求",
      "materialA": {
        "title": "材料甲（视角一）",
        "hebrew": "הודעה: היום השיעור בכיתה 12 במקום 21. להגיש את הדף עד יום חמישי.",
        "unpointed": "הודעה: היום השיעור בכיתה 12 במקום 21. להגיש את הדף עד יום חמישי."
      },
      "materialB": {
        "title": "材料乙（视角二）",
        "hebrew": "לוח משמרות: לין בשלישי בערב, דני ברביעי בבוקר. לשינוי צריך אישור ממאיה.",
        "unpointed": "לוח משמרות: לין בשלישי בערב, דני ברביעי בבוקר. לשינוי צריך אישור ממאיה."
      },
      "lessons": [
        {
          "id": "a2-33",
          "number": 33,
          "title": "听清反过来的房间号",
          "tag": "双对话变式",
          "scenario": "新通知把 21 号和 12 号教室对调了，或者房号没变却从 A 楼换到了 B 楼。上课前先找对楼栋和教室。",
          "speakingFocus": "本课要会用：מכיתה… לכיתה…（从……教室到……）。",
          "listenQuestion": "今天到底是从哪间教室搬到了哪间教室？对话二里为什么林站在 12 号房门口却空无一人？",
          "activeVocab": [
            {
              "hebrew": "מִכִּתָּה… לְכִתָּה…",
              "unpointed": "מכיתה… לכיתה…",
              "transliteration": "Mikitah... lechitah...",
              "meaningZh": "从……教室到……"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "הוֹדָעָה",
              "unpointed": "הודעה",
              "transliteration": "Hodaah",
              "meaningZh": "公告"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "שִׁעוּרֵי בַּיִת",
              "unpointed": "שיעורי בית",
              "transliteration": "Shiurei bayit",
              "meaningZh": "作业",
              "wordId": "shiyurei-bayit"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "עברנו לכיתה עשרים ואחת?",
              "unpointed": "עברנו לכיתה עשרים ואחת?",
              "meaningZh": "我们改到二十一号教室了吗？",
              "hint": "עברנו לכיתה…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "מכיתה עשרים ואחת לכיתה שתים עשרה.",
              "unpointed": "מכיתה עשרים ואחת לכיתה שתים עשרה.",
              "meaningZh": "从二十一号教室改到十二号。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "ואת הדף לוקחים לכיתה הישנה?",
              "unpointed": "ואת הדף לוקחים לכיתה הישנה?",
              "meaningZh": "作业纸要带去旧教室？",
              "hint": "ואת הדף…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לא, מביאים אותו לשיעור בכיתה שתים עשרה.",
              "unpointed": "לא, מביאים אותו לשיעור בכיתה שתים עשרה.",
              "meaningZh": "不用，带到十二号教室上课。"
            }
          ],
          "variantDialogueTitle": "班级换楼不换房号",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אני ליד חדר 12 ואין כאן אף אחד.",
              "unpointed": "אני ליד חדר 12 ואין כאן אף אחד.",
              "meaningZh": "我在十二号教室旁，没人啊。",
              "hint": "אני ליד…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "באיזה בניין אתה? היום אנחנו בבניין ב׳, בחדר 12.",
              "unpointed": "באיזה בניין אתה? היום אנחנו בבניין ב׳, בחדר 12.",
              "meaningZh": "你在哪栋楼？今天在 B 楼十二号教室。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אה, אני בבניין א׳. אני בא.",
              "unpointed": "אה, אני בבניין א׳. אני בא.",
              "meaningZh": "啊，我在 A 楼。这就过来。",
              "hint": "אה, אני…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אחכה לך בכניסה לבניין ב׳.",
              "unpointed": "אחכה לך בכניסה לבניין ב׳.",
              "meaningZh": "我在 B 楼入口等你。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「מכיתה… לכיתה…」，并在变化情境中灵活改口。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「我们改到二十一号教室了吗？」？",
          "challengeOptions": [
            {
              "hebrew": "עברנו לכיתה עשרים ואחת?",
              "meaningZh": "我们改到二十一号教室了吗？",
              "isCorrect": true
            },
            {
              "hebrew": "אכתוב לה מי עובד בכל משמרת.",
              "meaningZh": "我写给她，告诉她每班由谁上。",
              "isCorrect": false
            },
            {
              "hebrew": "חיפה היא שם הרחוב?",
              "meaningZh": "海法是街名吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你按旧消息走到了十二号教室。　诺娅：同学有最新通知，今天从十二号改到了二十一号。",
          "swapCheck": "用 לאיזו כיתה עוברים?（要换到哪间教室？）询问，对方只凭新消息移动教室卡。",
          "transferTask": "分别写出 מ־ 和 ל־ 后面的房号。新通知把原教室与新教室对调，同伴只听方向走到新教室。",
          "transferReference": "参考变化情境（班级换楼不换房号）：林：「אני ליד חדר 12 ואין כאן אף אחד.」（我在十二号教室旁，没人啊。） → 诺娅：「באיזה בניין אתה? היום אנחנו בבניין ב׳, בחדר 12.」（你在哪栋楼？今天在 B 楼十二号教室。）"
        },
        {
          "id": "a2-34",
          "number": 34,
          "title": "周四交作业，书哪天还",
          "tag": "双对话变式",
          "scenario": "作业纸和借阅的图书截止日期不同，交还的地点也不一样：作业纸交到老师那儿，图书得还回图书馆。",
          "speakingFocus": "本课要会用：עד מתי（最晚何时）。",
          "listenQuestion": "作业纸最晚星期几交？把借来的书也一并放在老师桌上可以吗，应该还到哪里？",
          "activeVocab": [
            {
              "hebrew": "עַד מָתַי",
              "unpointed": "עד מתי",
              "transliteration": "Ad matai",
              "meaningZh": "最晚何时"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "הַדַּף",
              "unpointed": "הדף",
              "transliteration": "Hadaf",
              "meaningZh": "这张纸"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "מִכִּתָּה… לְכִתָּה…",
              "unpointed": "מכיתה… לכיתה…",
              "transliteration": "Mikitah... lechitah...",
              "meaningZh": "从……教室到……"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "עד מתי צריך להגיש את הדף?",
              "unpointed": "עד מתי צריך להגיש את הדף?",
              "meaningZh": "作业纸最晚什么时候交？",
              "hint": "עד מתי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "עד חמישי. את הספר אפשר להחזיר בשבוע הבא.",
              "unpointed": "עד חמישי. את הספר אפשר להחזיר בשבוע הבא.",
              "meaningZh": "最晚周四交。书可以留到下周再还。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אפשר להגיש את הדף כבר מחר?",
              "unpointed": "אפשר להגיש את הדף כבר מחר?",
              "meaningZh": "我明天就交作业纸行吗？",
              "hint": "אפשר להגיש…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כן, חמישי הוא המועד האחרון.",
              "unpointed": "כן, חמישי הוא המועד האחרון.",
              "meaningZh": "可以，周四是最后期限。"
            }
          ],
          "variantDialogueTitle": "两件东西交给不同的人",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "שמתי את הספר ואת הדף אצל המורה. זה בסדר?",
              "unpointed": "שמתי את הספר ואת הדף אצל המורה. זה בסדר?",
              "meaningZh": "我把书和作业纸都放老师那儿了，可以吗？",
              "hint": "שמתי את…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "את הדף כן. את הספר צריך להחזיר לספרייה.",
              "unpointed": "את הדף כן. את הספר צריך להחזיר לספרייה.",
              "meaningZh": "作业纸可以。书得还图书馆。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "גם אותו עד חמישי?",
              "unpointed": "גם אותו עד חמישי?",
              "meaningZh": "书也最迟周四还？",
              "hint": "גם אותו…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לא, עד יום ראשון. את הדף תשאיר אצל המורה.",
              "unpointed": "לא, עד יום ראשון. את הדף תשאיר אצל המורה.",
              "meaningZh": "不，书最迟周日还。作业纸留给老师就行。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「עד מתי」，并在变化情境中灵活改口。",
          "challengePrompt": "想用希伯来语说出「作业纸最晚什么时候交？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "עד מתי צריך להגיש את הדף?",
              "meaningZh": "作业纸最晚什么时候交？",
              "isCorrect": true
            },
            {
              "hebrew": "להקליד שוב גם את הסיסמה?",
              "meaningZh": "密码也再输一次吗？",
              "isCorrect": false
            },
            {
              "hebrew": "תרצה שאשלח גם את שם נקודת האיסוף?",
              "meaningZh": "也需要我发取件点名称吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "今天是周一。林：你以为作业纸和书都可以周四再交。　诺娅：你收到通知，书明天就要还，作业纸还是周四交。",
          "swapCheck": "给缺席的同学写条消息，先说哪天还书，再说哪天交作业，请对方把两个日期分别记进日历。",
          "transferTask": "用 צריך 和 אפשר 分别对应两件事。换成「הספר עד מחר」，把最紧迫的一项发给缺席的同学。",
          "transferReference": "参考变化情境（两件东西交给不同的人）：林：「שמתי את הספר ואת הדף אצל המורה. זה בסדר?」（我把书和作业纸都放老师那儿了，可以吗？） → 诺娅：「את הדף כן. את הספר צריך להחזיר לספרייה.」（作业纸可以。书得还图书馆。）"
        },
        {
          "id": "a2-35",
          "number": 35,
          "title": "能帮我换班吗",
          "tag": "双对话变式",
          "scenario": "林周二晚上有事想跟达尼换班，达尼要么改顶周三上午，要么周二只能顶到七点，七点后得另请塔玛尔接班。",
          "speakingFocus": "本课要会用：לעבוד במקומי（替我上班）。",
          "listenQuestion": "对话一里两人怎么互换班次？对话二里达尼周二晚为什么只能顶到七点，七点后找谁接替？",
          "activeVocab": [
            {
              "hebrew": "לַעֲבֹד בִּמְקוֹמִי",
              "unpointed": "לעבוד במקומי",
              "transliteration": "Laavod bimkomi",
              "meaningZh": "替我上班"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "מִשְׁמֶרֶת",
              "unpointed": "משמרת",
              "transliteration": "Mishmeret",
              "meaningZh": "班次"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "עַד מָתַי",
              "unpointed": "עד מתי",
              "transliteration": "Ad matai",
              "meaningZh": "最晚何时"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אני לא יכול להגיע בשלישי בערב. נוכל להחליף?",
              "unpointed": "אני לא יכול להגיע בשלישי בערב. נוכל להחליף?",
              "meaningZh": "我周二晚上来不了。咱们能换班吗？",
              "hint": "אני לא…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אני יכול בשלישי. תוכל לעבוד ברביעי במקומי?",
              "unpointed": "אני יכול בשלישי. תוכל לעבוד ברביעי במקומי?",
              "meaningZh": "我周二可以。你能替我上周三的班吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "רביעי בבוקר מתאים לי. מי יודיע למאיה?",
              "unpointed": "רביעי בבוקר מתאים לי. מי יודיע למאיה?",
              "meaningZh": "我周三早上行。谁通知玛雅？",
              "hint": "רביעי בבוקר…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אני אכתוב לה. אעדכן אותך כשהיא תענה.",
              "unpointed": "אני אכתוב לה. אעדכן אותך כשהיא תענה.",
              "meaningZh": "我给她发消息。她回了我再告诉你。"
            }
          ],
          "variantDialogueTitle": "同伴只能顶半班",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "תוכל לעבוד במקומי כל הערב?",
              "unpointed": "תוכל לעבוד במקומי כל הערב?",
              "meaningZh": "你能帮我顶整个晚班吗？",
              "hint": "תוכל לעבוד…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "רק עד שבע. אחר כך יש לי שיעור.",
              "unpointed": "רק עד שבע. אחר כך יש לי שיעור.",
              "meaningZh": "我只能帮到七点，之后我有课。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז אבקש מתמר משבע עד הסגירה.",
              "unpointed": "אז אבקש מתמר משבע עד הסגירה.",
              "meaningZh": "那我请塔玛尔从七点顶到关门。",
              "hint": "אז אבקש…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "טוב. תעדכן אותי רק כשיש כיסוי לכל הערב.",
              "unpointed": "טוב. תעדכן אותי רק כשיש כיסוי לכל הערב.",
              "meaningZh": "好，整晚都有人了再通知我。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「לעבוד במקומי」，并在变化情境中灵活改口。",
          "challengePrompt": "轮到你回应「我周三早上行。谁通知玛雅？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "רביעי בבוקר מתאים לי. מי יודיע למאיה?",
              "meaningZh": "我周三早上行。谁通知玛雅？",
              "isCorrect": true
            },
            {
              "hebrew": "לא קיבלתי הודעה. אפשר לשלוח שוב?",
              "meaningZh": "我没收到消息，能再发一次吗？",
              "isCorrect": false
            },
            {
              "hebrew": "ואם ניסע לחוף באוטובוס?",
              "meaningZh": "如果搭公交去海滩？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你需要人顶周二的晚班，可以替对方上周三上午的班。　达尼：你周二晚上要上课，最多只能帮到七点；塔玛尔可能有空顶后半班。",
          "swapCheck": "问 מי יכול לעבוד במקומי?（谁能代我的班？），没有合适人选时写下「待确认」。",
          "transferTask": "用 במקומי 或 במקומך 说清谁替谁。问清对方最晚能帮到几点，再给塔玛尔写一句话，请她接手后半班。",
          "transferReference": "参考变化情境（同伴只能顶半班）：林：「תוכל לעבוד במקומי כל הערב?」（你能帮我顶整个晚班吗？） → 达尼：「רק עד שבע. אחר כך יש לי שיעור.」（我只能帮到七点，之后我有课。）"
        },
        {
          "id": "a2-36",
          "number": 36,
          "title": "谁还需要确认",
          "tag": "三场递进实战",
          "scenario": "同事之间私下谈妥了换班，但排班表还不能马上改，必须等主管玛雅回复「已批准」后新表才正式生效。",
          "speakingFocus": "本课要会用：צריך אישור（需要批准）。",
          "listenQuestion": "达尼已经同意换班了，为什么排班员还不改班表？收到玛雅批准前按哪张表出勤？",
          "activeVocab": [
            {
              "hebrew": "צָרִיךְ אִשּׁוּר",
              "unpointed": "צריך אישור",
              "transliteration": "Tzarich ishur",
              "meaningZh": "需要批准"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "מְאֻשָּׁר",
              "unpointed": "מאושר",
              "transliteration": "Meushar",
              "meaningZh": "已获准"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "לַעֲבֹד בִּמְקוֹמִי",
              "unpointed": "לעבוד במקומי",
              "transliteration": "Laavod bimkomi",
              "meaningZh": "替我上班"
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "דני מסכים. כבר שינית את הלוח?",
              "unpointed": "דני מסכים. כבר שינית את הלוח?",
              "meaningZh": "达尼同意了。你改排班表了吗？",
              "hint": "דני מסכים.…"
            },
            {
              "speaker": "排班员",
              "isLearner": false,
              "hebrew": "עוד לא, מאיה צריכה לאשר.",
              "unpointed": "עוד לא, מאיה צריכה לאשר.",
              "meaningZh": "还没有，玛雅得批准。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אכתוב לה מי עובד בכל משמרת.",
              "unpointed": "אכתוב לה מי עובד בכל משמרת.",
              "meaningZh": "我写给她，告诉她每班由谁上。",
              "hint": "אכתוב לה…"
            },
            {
              "speaker": "排班员",
              "isLearner": false,
              "hebrew": "אז בינתיים אני משאיר את הלוח כמו שהוא.",
              "unpointed": "אז בינתיים אני משאיר את הלוח כמו שהוא.",
              "meaningZh": "那我暂时先不改排班表。"
            }
          ],
          "variantDialogueTitle": "同事同意了，主管还没回复",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "דני כבר הסכים. להגיע ברביעי?",
              "unpointed": "דני כבר הסכים. להגיע ברביעי?",
              "meaningZh": "达尼已经同意了，我周三来吗？",
              "hint": "דני כבר…"
            },
            {
              "speaker": "排班员",
              "isLearner": false,
              "hebrew": "חכי לאישור ממאיה. בינתיים הלוח הישן בתוקף.",
              "unpointed": "חכי לאישור ממאיה. בינתיים הלוח הישן בתוקף.",
              "meaningZh": "等玛雅批准。眼下旧表有效。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אם אין תשובה עד הערב, למי לכתוב?",
              "unpointed": "אם אין תשובה עד הערב, למי לכתוב?",
              "meaningZh": "到晚上还没答复，写给谁？",
              "hint": "אם אין…"
            },
            {
              "speaker": "排班员",
              "isLearner": false,
              "hebrew": "למאיה. תכתבי גם מי יעבוד בשלישי.",
              "unpointed": "למאיה. תכתבי גם מי יעבוד בשלישי.",
              "meaningZh": "写给玛雅，也写清周二谁上班。"
            }
          ],
          "thirdDialogueTitle": "信息接力",
          "thirdDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "דני הסכים להחליף איתי. לשנות את הלוח?",
              "unpointed": "דני הסכים להחליף איתי. לשנות את הלוח?",
              "meaningZh": "达尼同意跟我换班了。改班表吗？",
              "hint": "דני הסכים…"
            },
            {
              "speaker": "排班员",
              "isLearner": false,
              "hebrew": "מי אישר את השינוי?",
              "unpointed": "מי אישר את השינוי?",
              "meaningZh": "谁批准的变更？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "רק דני ענה. מאיה עוד לא ראתה.",
              "unpointed": "רק דני ענה. מאיה עוד לא ראתה.",
              "meaningZh": "只有达尼回了，玛雅还没看。",
              "hint": "רק דני…"
            },
            {
              "speaker": "排班员",
              "isLearner": false,
              "hebrew": "אז בקשי ממנה אישור לשתי המשמרות.",
              "unpointed": "אז בקשי ממנה אישור לשתי המשמרות.",
              "meaningZh": "那请她确认两个班次。"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "הנה, עכשיו כתבה ״מאושר״. אני בראשון ודני בחמישי?",
              "unpointed": "הנה, עכשיו כתבה ״מאושר״. אני בראשון ודני בחמישי?",
              "meaningZh": "你看，她刚回复「已批准」。那就是我上周日、达尼上周四？",
              "hint": "הנה, עכשיו…"
            },
            {
              "speaker": "排班员",
              "isLearner": false,
              "hebrew": "כן. נשלח לשניכם את הלוח החדש.",
              "unpointed": "כן. נשלח לשניכם את הלוח החדש.",
              "meaningZh": "对，给你们俩发新表。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「צריך אישור」，并在变化情境中灵活改口。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「我写给她，告诉她每班由谁上。」？",
          "challengeOptions": [
            {
              "hebrew": "אכתוב לה מי עובד בכל משמרת.",
              "meaningZh": "我写给她，告诉她每班由谁上。",
              "isCorrect": true
            },
            {
              "hebrew": "חיפה היא שם הרחוב?",
              "meaningZh": "海法是街名吗？",
              "isCorrect": false
            },
            {
              "hebrew": "יש שם מקום למלא מים?",
              "meaningZh": "那里能装水吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "让审批人暗选「批准」或「待定」；两人展示日历，只有收到批准才能交换日期。",
          "transferTask": "班表换为周日与周四，只给一人审批权限。写换班申请，收到「מאושר」后才修改两人的日历。",
          "transferReference": "参考变化情境（同事同意了，主管还没回复）：诺娅：「דני כבר הסכים. להגיע ברביעי?」（达尼已经同意了，我周三来吗？） → 排班员：「חכי לאישור ממאיה. בינתיים הלוח הישן בתוקף.」（等玛雅批准。眼下旧表有效。）"
        }
      ]
    },
    {
      "id": "a2-u10",
      "number": 10,
      "title": "手机、网络与寄件",
      "summary": "林想改包裹取件点，账号验证码却发到了旧手机号。",
      "coreWords": [
        {
          "hebrew": "סִיסְמָה",
          "unpointed": "סיסמה",
          "transliteration": "Sismah",
          "meaningZh": "密码"
        },
        {
          "hebrew": "חֲבִילָה",
          "unpointed": "חבילה",
          "transliteration": "Chavilah",
          "meaningZh": "包裹",
          "wordId": "chavilah"
        },
        {
          "hebrew": "כְּתֹבֶת",
          "unpointed": "כתובת",
          "transliteration": "Ktovet",
          "meaningZh": "地址",
          "wordId": "ktovet"
        },
        {
          "hebrew": "אִסּוּף",
          "unpointed": "איסוף",
          "transliteration": "Isuf",
          "meaningZh": "领取"
        },
        {
          "hebrew": "קוֹד",
          "unpointed": "קוד",
          "transliteration": "Kod",
          "meaningZh": "验证码",
          "wordId": "pack_tech_kod"
        }
      ],
      "keyExpressions": [
        "看到 סיסמה 要填密码，看到 קוד 才去看短信。到了取件地址那一栏，在 הרצל 8, חיפה 里找出街名、门牌和城市。"
      ],
      "unitTask": "请人重发消息，再填写一个取件地址",
      "materialA": {
        "title": "材料甲（视角一）",
        "hebrew": "מסך כניסה: להקליד סיסמה, אחר כך קוד מההודעה.",
        "unpointed": "מסך כניסה: להקליד סיסמה, אחר כך קוד מההודעה."
      },
      "materialB": {
        "title": "材料乙（视角二）",
        "hebrew": "טופס משלוח: שם, רחוב ומספר בית, עיר. נקודת איסוף: הרצל 8, חיפה.",
        "unpointed": "טופס משלוח: שם, רחוב ומספר בית, עיר. נקודת איסוף: הרצל 8, חיפה."
      },
      "lessons": [
        {
          "id": "a2-37",
          "number": 37,
          "title": "屏幕现在要填什么",
          "tag": "双对话变式",
          "scenario": "登录包裹系统时，有时输完密码还要填短信验证码，有时新用户先停留在「收件地址」页，到下一页才输验证码。",
          "speakingFocus": "本课要会用：להקליד סיסמה（输入密码）。",
          "listenQuestion": "输完密码为什么还没登录成功？对话二里屏幕上显示「收件地址」时应该先填什么？",
          "activeVocab": [
            {
              "hebrew": "לְהַקְלִיד סִיסְמָה",
              "unpointed": "להקליד סיסמה",
              "transliteration": "Lehaklid sismah",
              "meaningZh": "输入密码"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "כְּנִיסָה",
              "unpointed": "כניסה",
              "transliteration": "Knisah",
              "meaningZh": "登录",
              "wordId": "kenisah"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "זֶה הַמִּסְפָּר שֶׁלִּי",
              "unpointed": "זה המספר שלי",
              "transliteration": "Zeh hamispar sheli",
              "meaningZh": "这是我的号码"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כבר כתבתי את הסיסמה. למה לא נכנסתי?",
              "unpointed": "כבר כתבתי את הסיסמה. למה לא נכנסתי?",
              "meaningZh": "我已经输了密码，怎么还没进去？",
              "hint": "כבר כתבתי…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "עכשיו צריך את הקוד מההודעה.",
              "unpointed": "עכשיו צריך את הקוד מההודעה.",
              "meaningZh": "现在要输入消息里的验证码。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "להקליד שוב גם את הסיסמה?",
              "unpointed": "להקליד שוב גם את הסיסמה?",
              "meaningZh": "密码也再输一次吗？",
              "hint": "להקליד שוב…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לא, רק את הקוד בשדה הריק.",
              "unpointed": "לא, רק את הקוד בשדה הריק.",
              "meaningZh": "不用，只把验证码填入空栏。"
            }
          ],
          "variantDialogueTitle": "一位新用户先看见地址页",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "קיבלתי קוד, אבל אני לא רואה איפה להקליד אותו.",
              "unpointed": "קיבלתי קוד, אבל אני לא רואה איפה להקליד אותו.",
              "meaningZh": "收到验证码了，可我没看到在哪儿填。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "מה כתוב על המסך?",
              "unpointed": "מה כתוב על המסך?",
              "meaningZh": "屏幕上写着什么？",
              "hint": "מה כתוב…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "״כתובת למשלוח״.",
              "unpointed": "״כתובת למשלוח״.",
              "meaningZh": "「收件地址」。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז קודם תמלאי את הכתובת. את הקוד תקלידי במסך הבא.",
              "unpointed": "אז קודם תמלאי את הכתובת. את הקוד תקלידי במסך הבא.",
              "meaningZh": "那先填地址。到下一页再输验证码。",
              "hint": "אז קודם…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「להקליד סיסמה」，并在变化情境中灵活改口。",
          "challengePrompt": "想用希伯来语说出「密码也再输一次吗？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "להקליד שוב גם את הסיסמה?",
              "meaningZh": "密码也再输一次吗？",
              "isCorrect": true
            },
            {
              "hebrew": "תרצה שאשלח גם את שם נקודת האיסוף?",
              "meaningZh": "也需要我发取件点名称吗？",
              "isCorrect": false
            },
            {
              "hebrew": "מתי נודיע לכולם אם יוצאים?",
              "meaningZh": "几点告诉大家出不出发？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你看着屏幕上的两个空框，不知道当前要填什么。　诺娅：搭档手里拿着纸卡，上面写着本轮要先填模拟验证码、后填密码。",
          "swapCheck": "用 מה להקליד עכשיו?（现在输入什么？）确认步骤，只指纸框作答，无须提供真实凭据。",
          "transferTask": "用两个空框分开密码和模拟验证码。调换提示的先后次序，听提示指出当下应填的输入框。",
          "transferReference": "参考变化情境（一位新用户先看见地址页）：诺娅：「קיבלתי קוד, אבל אני לא רואה איפה להקליד אותו.」（收到验证码了，可我没看到在哪儿填。） → 林：「מה כתוב על המסך?」（屏幕上写着什么？）"
        },
        {
          "id": "a2-38",
          "number": 38,
          "title": "短信没来先问发到哪里",
          "tag": "双对话变式",
          "scenario": "迟迟收不到验证码短信，原来系统发到了尾号为 6 的旧号码；重发后如果收到两条，要按接收时间挑最新的一条。",
          "speakingFocus": "本课要会用：לשלוח שוב（重发）。",
          "listenQuestion": "林的旧号码和新号码尾号各是多少？同时收到十点和十点零五两条验证码时该填哪一个？",
          "activeVocab": [
            {
              "hebrew": "לִשְׁלֹחַ שׁוּב",
              "unpointed": "לשלוח שוב",
              "transliteration": "Lishloach shuv",
              "meaningZh": "重发"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "מִסְתַּיֵּם בְּ־",
              "unpointed": "מסתיים ב־",
              "transliteration": "Mistayem be-",
              "meaningZh": "以……结尾"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "לְהַקְלִיד סִיסְמָה",
              "unpointed": "להקליד סיסמה",
              "transliteration": "Lehaklid sismah",
              "meaningZh": "输入密码"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לא קיבלתי הודעה. אפשר לשלוח שוב?",
              "unpointed": "לא קיבלתי הודעה. אפשר לשלוח שוב?",
              "meaningZh": "我没收到消息，能再发一次吗？",
              "hint": "לא קיבלתי…"
            },
            {
              "speaker": "客服",
              "isLearner": false,
              "hebrew": "שלחתי למספר שמסתיים בשש. זה המספר שלך?",
              "unpointed": "שלחתי למספר שמסתיים בשש. זה המספר שלך?",
              "meaningZh": "我发到了尾号是六的号码。是你的号码吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "זה המספר הישן שלי. המספר החדש מסתיים בשלוש.",
              "unpointed": "זה המספר הישן שלי. המספר החדש מסתיים בשלוש.",
              "meaningZh": "那是我的旧号码。新号码的尾号是三。",
              "hint": "זה המספר…"
            },
            {
              "speaker": "客服",
              "isLearner": false,
              "hebrew": "מצאתי את המספר החדש. אשלח אליו שוב.",
              "unpointed": "מצאתי את המספר החדש. אשלח אליו שוב.",
              "meaningZh": "找到新号码了，我再往这个号发一次。"
            }
          ],
          "variantDialogueTitle": "新旧两条消息同时到达",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "קיבלתי שני קודים. באיזה להשתמש?",
              "unpointed": "קיבלתי שני קודים. באיזה להשתמש?",
              "meaningZh": "我收到了两个验证码，用哪个？",
              "hint": "קיבלתי שני…"
            },
            {
              "speaker": "客服",
              "isLearner": false,
              "hebrew": "מה השעה ליד כל הודעה?",
              "unpointed": "מה השעה ליד כל הודעה?",
              "meaningZh": "每条消息旁边是什么时间？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "אחת בעשר ואחת בעשר וחמש.",
              "unpointed": "אחת בעשר ואחת בעשר וחמש.",
              "meaningZh": "一条十点，一条十点零五。",
              "hint": "אחת בעשר…"
            },
            {
              "speaker": "客服",
              "isLearner": false,
              "hebrew": "הכניסי את הקוד מההודעה האחרונה.",
              "unpointed": "הכניסי את הקוד מההודעה האחרונה.",
              "meaningZh": "请输入最后收到那条短信里的验证码。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「לשלוח שוב」，并在变化情境中灵活改口。",
          "challengePrompt": "轮到你回应「我没收到消息，能再发一次吗？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "לא קיבלתי הודעה. אפשר לשלוח שוב?",
              "meaningZh": "我没收到消息，能再发一次吗？",
              "isCorrect": true
            },
            {
              "hebrew": "ואם ניסע לחוף באוטובוס?",
              "meaningZh": "如果搭公交去海滩？",
              "isCorrect": false
            },
            {
              "hebrew": "לפארק, בתשע, לפני הגשם. תביא מים וכובע.",
              "meaningZh": "去公园，九点，赶在下雨前。带水和帽子。",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你在等模拟短信，虚构号码末四位是 0385。　客服：客服记录的尾号是旧的 0375。",
          "swapCheck": "两个号码都以 5 结尾。客服读出最后四位，来电人纠正和新号码不同的那一位，再问「אפשר לשלוח שוב?」（可以再发一次吗？），收到短信后告诉对方。",
          "transferTask": "用虚构尾号确认发送对象。搭档透露是旧号码时，先纠正尾号，再请求重发。",
          "transferReference": "参考变化情境（新旧两条消息同时到达）：诺娅：「קיבלתי שני קודים. באיזה להשתמש?」（我收到了两个验证码，用哪个？） → 客服：「מה השעה ליד כל הודעה?」（每条消息旁边是什么时间？）"
        },
        {
          "id": "a2-39",
          "number": 39,
          "title": "街道和城市填反了",
          "tag": "双对话变式",
          "scenario": "填写自提点地址时别把城市名「海法」填进街道栏；遇到赫茨尔街八号在阿卡和海法都有时，先选对城市再核对门牌。",
          "speakingFocus": "本课要会用：מספר הבית（门牌）。",
          "listenQuestion": "海法是城市名还是街道名？为什么搜「赫茨尔街八号」会跳出两个结果？",
          "activeVocab": [
            {
              "hebrew": "מִסְפַּר הַבַּיִת",
              "unpointed": "מספר הבית",
              "transliteration": "Mispar habayit",
              "meaningZh": "门牌"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "טֹפֶס",
              "unpointed": "טופס",
              "transliteration": "Tofes",
              "meaningZh": "表格"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "לִשְׁלֹחַ שׁוּב",
              "unpointed": "לשלוח שוב",
              "transliteration": "Lishloach shuv",
              "meaningZh": "重发"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "חיפה היא שם הרחוב?",
              "unpointed": "חיפה היא שם הרחוב?",
              "meaningZh": "海法是街名吗？",
              "hint": "חיפה היא…"
            },
            {
              "speaker": "客服",
              "isLearner": false,
              "hebrew": "לא, זאת העיר. הרחוב הוא הרצל ומספר הבית שמונה.",
              "unpointed": "לא, זאת העיר. הרחוב הוא הרצל ומספר הבית שמונה.",
              "meaningZh": "不是，是城市。街道是赫茨尔街，门牌是八号。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "צריך לכתוב גם את מספר הדירה?",
              "unpointed": "צריך לכתוב גם את מספר הדירה?",
              "meaningZh": "还写公寓号吗？",
              "hint": "צריך לכתוב…"
            },
            {
              "speaker": "客服",
              "isLearner": false,
              "hebrew": "זו נקודת איסוף, אז מספיק שם הרחוב, מספר הבית והעיר.",
              "unpointed": "זו נקודת איסוף, אז מספיק שם הרחוב, מספר הבית והעיר.",
              "meaningZh": "这是取件点，街名、门牌和城市就够了。"
            }
          ],
          "variantDialogueTitle": "同一条街名出现在两个城市",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כתבתי הרצל שמונה. למה הופיעו שתי תוצאות?",
              "unpointed": "כתבתי הרצל שמונה. למה הופיעו שתי תוצאות?",
              "meaningZh": "我填了赫茨尔街八号，为什么有两个结果？",
              "hint": "כתבתי הרצל…"
            },
            {
              "speaker": "客服",
              "isLearner": false,
              "hebrew": "חסר שם העיר. כתוב עכו או חיפה?",
              "unpointed": "חסר שם העיר. כתוב עכו או חיפה?",
              "meaningZh": "少了城市。是阿卡还是海法？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בהודעה כתוב עכו.",
              "unpointed": "בהודעה כתוב עכו.",
              "meaningZh": "短信里写的是阿卡。",
              "hint": "בהודעה כתוב…"
            },
            {
              "speaker": "客服",
              "isLearner": false,
              "hebrew": "אז בחר בעכו ובדוק שוב את מספר הבית.",
              "unpointed": "אז בחר בעכו ובדוק שוב את מספר הבית.",
              "meaningZh": "那就选阿卡，再核对一下门牌号。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「מספר הבית」，并在变化情境中灵活改口。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「海法是街名吗？」？",
          "challengeOptions": [
            {
              "hebrew": "חיפה היא שם הרחוב?",
              "meaningZh": "海法是街名吗？",
              "isCorrect": true
            },
            {
              "hebrew": "יש שם מקום למלא מים?",
              "meaningZh": "那里能装水吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כן, בשוק בדקתי והוא כבר לא היה שם.",
              "meaningZh": "看过，在市场查的时候已经不在里面了。",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你只听到了城市 עכו 和数字八。　客服：寄件人卡上写的是 דרך הים 18, עכו。",
          "swapCheck": "没听清街名就问街名，没听清门牌就问门牌。把街道、门牌和城市填进相应的栏位，再读一遍完整地址。",
          "transferTask": "把三项地址信息分栏填写。新卡为「דרך הים 18, עכו」，同伴读、学员填，核对 8 与 18。",
          "transferReference": "参考变化情境（同一条街名出现在两个城市）：林：「כתבתי הרצל שמונה. למה הופיעו שתי תוצאות?」（我填了赫茨尔街八号，为什么有两个结果？） → 客服：「חסר שם העיר. כתוב עכו או חיפה?」（少了城市。是阿卡还是海法？）"
        },
        {
          "id": "a2-40",
          "number": 40,
          "title": "将取件点发给代领人",
          "tag": "三场递进实战",
          "scenario": "包裹不送上门而是放在赫茨尔街自提点，而且新通知把 8 号改成了 18 号。发完整地址和店名给代领朋友。",
          "speakingFocus": "本课要会用：נקודת איסוף（取件点）。",
          "listenQuestion": "包裹寄到了家里还是自提点？代领人走到赫茨尔街 8 号为什么找不到包裹，新门牌是多少？",
          "activeVocab": [
            {
              "hebrew": "נְקֻדַּת אִסּוּף",
              "unpointed": "נקודת איסוף",
              "transliteration": "Nekudat isuf",
              "meaningZh": "取件点"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "הַבַּיְתָה",
              "unpointed": "הביתה",
              "transliteration": "Habaytah",
              "meaningZh": "到家"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "מִסְפַּר הַבַּיִת",
              "unpointed": "מספר הבית",
              "transliteration": "Mispar habayit",
              "meaningZh": "门牌"
            }
          ],
          "dialogue": [
            {
              "speaker": "代领人",
              "isLearner": false,
              "hebrew": "החבילה מגיעה הביתה?",
              "unpointed": "החבילה מגיעה הביתה?",
              "meaningZh": "包裹送到家吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לא, לנקודת האיסוף. אשלח לך את הכתובת.",
              "unpointed": "לא, לנקודת האיסוף. אשלח לך את הכתובת.",
              "meaningZh": "不，送到取件点。我把地址发你。",
              "hint": "לא, לנקודת…"
            },
            {
              "speaker": "代领人",
              "isLearner": false,
              "hebrew": "קיבלתי. הרצל שמונה בחיפה.",
              "unpointed": "קיבלתי. הרצל שמונה בחיפה.",
              "meaningZh": "收到了，海法赫茨尔街八号。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "תרצה שאשלח גם את שם נקודת האיסוף?",
              "unpointed": "תרצה שאשלח גם את שם נקודת האיסוף?",
              "meaningZh": "也需要我发取件点名称吗？",
              "hint": "תרצה שאשלח…"
            },
            {
              "speaker": "代领人",
              "isLearner": false,
              "hebrew": "כן, תודה. יש שם שתי חנויות.",
              "unpointed": "כן, תודה. יש שם שתי חנויות.",
              "meaningZh": "好，谢谢。那儿有两家店。"
            }
          ],
          "variantDialogueTitle": "代领人听见八号，实际新地址是十八号",
          "variantDialogue": [
            {
              "speaker": "代领人",
              "isLearner": false,
              "hebrew": "אני ליד הרצל שמונה. איפה החבילה?",
              "unpointed": "אני ליד הרצל שמונה. איפה החבילה?",
              "meaningZh": "我在赫茨尔街八号附近，包裹在哪？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "קיבלת את ההודעה החדשה? הכתובת עכשיו הרצל שמונה עשרה.",
              "unpointed": "קיבלת את ההודעה החדשה? הכתובת עכשיו הרצל שמונה עשרה.",
              "meaningZh": "你收到新消息了吗？现在是十八号。",
              "hint": "קיבלת את…"
            },
            {
              "speaker": "代领人",
              "isLearner": false,
              "hebrew": "אותה עיר?",
              "unpointed": "אותה עיר?",
              "meaningZh": "同一个城市？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, בחיפה. אשלח שוב את הכתובת המלאה.",
              "unpointed": "כן, בחיפה. אשלח שוב את הכתובת המלאה.",
              "meaningZh": "对，海法。我再发一次完整地址。",
              "hint": "כן, בחיפה.…"
            }
          ],
          "thirdDialogueTitle": "信息接力",
          "thirdDialogue": [
            {
              "speaker": "代领人",
              "isLearner": false,
              "hebrew": "אני ליד הרצל שמונה בחיפה. איפה החבילה?",
              "unpointed": "אני ליד הרצל שמונה בחיפה. איפה החבילה?",
              "meaningZh": "我在海法赫茨尔街八号。包裹呢？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "זה המקום הישן. שלחו כתובת חדשה.",
              "unpointed": "זה המקום הישן. שלחו כתובת חדשה.",
              "meaningZh": "那是旧点，发了新地址。",
              "hint": "זה המקום…"
            },
            {
              "speaker": "代领人",
              "isLearner": false,
              "hebrew": "שמעתי ״שמונה״. אפשר שוב, רק המספר?",
              "unpointed": "שמעתי ״שמונה״. אפשר שוב, רק המספר?",
              "meaningZh": "我听成了八。能再说一下，只说号码吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "שמונה עשרה. אותו רחוב ואותה עיר.",
              "unpointed": "שמונה עשרה. אותו רחוב ואותה עיר.",
              "meaningZh": "十八。同一条街，同一座城。",
              "hint": "שמונה עשרה.…"
            },
            {
              "speaker": "代领人",
              "isLearner": false,
              "hebrew": "אז הרצל שמונה עשרה, חיפה?",
              "unpointed": "אז הרצל שמונה עשרה, חיפה?",
              "meaningZh": "就是海法赫茨尔街十八号？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "נכון. אשלח לך את ההודעה החדשה.",
              "unpointed": "נכון. אשלח לך את ההודעה החדשה.",
              "meaningZh": "对。我把新消息转给你。",
              "hint": "נכון. אשלח…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「נקודת איסוף」，并在变化情境中灵活改口。",
          "challengePrompt": "想用希伯来语说出「也需要我发取件点名称吗？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "תרצה שאשלח גם את שם נקודת האיסוף?",
              "meaningZh": "也需要我发取件点名称吗？",
              "isCorrect": true
            },
            {
              "hebrew": "מתי נודיע לכולם אם יוצאים?",
              "meaningZh": "几点告诉大家出不出发？",
              "isCorrect": false
            },
            {
              "hebrew": "השם שלי, לין.",
              "meaningZh": "我的名字，林。",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "第三人扮演店员，只把新地址告诉委托人；代领人只能听留言选门牌号。第二轮保留门牌号、改换街名。",
          "transferTask": "甲有新取件地址，乙只有旧短信。请求重发后填写完整地址，请乙复述门牌号，检查会不会走到旧地址。",
          "transferReference": "参考变化情境（代领人听见八号，实际新地址是十八号）：代领人：「אני ליד הרצל שמונה. איפה החבילה?」（我在赫茨尔街八号附近，包裹在哪？） → 林：「קיבלת את ההודעה החדשה? הכתובת עכשיו הרצל שמונה עשרה.」（你收到新消息了吗？现在是十八号。）"
        }
      ]
    },
    {
      "id": "a2-u11",
      "number": 11,
      "title": "周末去郊外",
      "summary": "同学们周末去郊外。两条路线的路程、天气和装备要求不同。",
      "coreWords": [
        {
          "hebrew": "חוֹף",
          "unpointed": "חוף",
          "transliteration": "Chof",
          "meaningZh": "海滩",
          "wordId": "hof"
        },
        {
          "hebrew": "מַסְלוּל",
          "unpointed": "מסלול",
          "transliteration": "Maslul",
          "meaningZh": "路线",
          "wordId": "maslul"
        },
        {
          "hebrew": "צֵל",
          "unpointed": "צל",
          "transliteration": "Tzel",
          "meaningZh": "阴凉"
        },
        {
          "hebrew": "כּוֹבַע",
          "unpointed": "כובע",
          "transliteration": "Kova",
          "meaningZh": "帽子",
          "wordId": "kova"
        },
        {
          "hebrew": "תַּחֲזִית",
          "unpointed": "תחזית",
          "transliteration": "Tachazit",
          "meaningZh": "预报"
        }
      ],
      "keyExpressions": [
        "海滩和公园旁边写的都是单程用时。听到 הלוך וחזור（往返），就把回程也算进去。再看预报里的 בבוקר 和 אחר הצהריים，选出发时段。"
      ],
      "unitTask": "看天气图决定去海边还是公园，提醒同伴带一样东西",
      "materialA": {
        "title": "材料甲（视角一）",
        "hebrew": "חוף: שעה הליכה, אין צל. פארק: עשרים דקות, יש עצים.",
        "unpointed": "חוף: שעה הליכה, אין צל. פארק: עשרים דקות, יש עצים."
      },
      "materialB": {
        "title": "材料乙（视角二）",
        "hebrew": "תחזית מזג האוויר: שבת בבוקר שמש, אחר הצהריים גשם.",
        "unpointed": "תחזית מזג האוויר: שבת בבוקר שמש, אחר הצהריים גשם."
      },
      "lessons": [
        {
          "id": "a2-41",
          "number": 41,
          "title": "哪条路能在午前走完",
          "tag": "双对话变式",
          "scenario": "周末出游只有半小时或同伴走半小时就累，对比步行一小时的海滩线和步行二十分钟的公园线，挑一条来得及往返的路线。",
          "speakingFocus": "本课要会用：נספיק ללכת（来得及走到）。",
          "listenQuestion": "步行去公园要多久？对话二里明明有两个小时，为什么两人还是放弃长线改去公园？",
          "activeVocab": [
            {
              "hebrew": "נַסְפִּיק לָלֶכֶת",
              "unpointed": "נספיק ללכת",
              "transliteration": "Naspik lalechet",
              "meaningZh": "来得及走到"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "מַסְלוּל",
              "unpointed": "מסלול",
              "transliteration": "Maslul",
              "meaningZh": "路线",
              "wordId": "maslul"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "קַר הַיּוֹם",
              "unpointed": "קר היום",
              "transliteration": "Kar hayom",
              "meaningZh": "今天冷"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יש לנו רק חצי שעה. נספיק ללכת לחוף?",
              "unpointed": "יש לנו רק חצי שעה. נספיק ללכת לחוף?",
              "meaningZh": "只有半小时，来得及走到海滩吗？",
              "hint": "יש לנו…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לא במסלול הזה. לפארק הולכים עשרים דקות.",
              "unpointed": "לא במסלול הזה. לפארק הולכים עשרים דקות.",
              "meaningZh": "走这条路来不及。到公园要走二十分钟。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "ואם ניסע לחוף באוטובוס?",
              "unpointed": "ואם ניסע לחוף באוטובוס?",
              "meaningZh": "如果搭公交去海滩？",
              "hint": "ואם ניסע…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "אולי נספיק. מתי יוצא האוטובוס?",
              "unpointed": "אולי נספיק. מתי יוצא האוטובוס?",
              "meaningZh": "也许来得及。公交车几点发？"
            }
          ],
          "variantDialogueTitle": "时间够，体力有限",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יש לנו שעתיים. נלך במסלול הארוך?",
              "unpointed": "יש לנו שעתיים. נלך במסלול הארוך?",
              "meaningZh": "我们有两小时，走长线吗？",
              "hint": "יש לנו…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "הזמן מספיק, אבל אני מתעייפת אחרי חצי שעה.",
              "unpointed": "הזמן מספיק, אבל אני מתעייפת אחרי חצי שעה.",
              "meaningZh": "时间够，可我走半小时就累。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז נבחר בפארק וננוח מתחת לעץ?",
              "unpointed": "אז נבחר בפארק וננוח מתחת לעץ?",
              "meaningZh": "那我们选公园路线，走累了在树下歇会儿？",
              "hint": "אז נבחר…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כן. כך נוכל גם לחזור ברגל.",
              "unpointed": "כן. כך נוכל גם לחזור ברגל.",
              "meaningZh": "好，这样也能走回来。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「נספיק ללכת」，并在变化情境中灵活改口。",
          "challengePrompt": "轮到你回应「如果搭公交去海滩？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "ואם ניסע לחוף באוטובוס?",
              "meaningZh": "如果搭公交去海滩？",
              "isCorrect": true
            },
            {
              "hebrew": "לפארק, בתשע, לפני הגשם. תביא מים וכובע.",
              "meaningZh": "去公园，九点，赶在下雨前。带水和帽子。",
              "isCorrect": false
            },
            {
              "hebrew": "כבר מצאתם אותו?",
              "meaningZh": "你们已经找到了吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你有七十分钟，打算走到目的地再原路返回。　诺娅：搭档持单程用时卡，海滩六十分钟、公园二十分钟。",
          "swapCheck": "先问 זה לכיוון אחד?（这是单程吗？），给能往返的地点留出实际总时长。",
          "transferTask": "同伴问「只有七十分钟，够来回吗？」，用路线卡选一个目的地，告诉他走到那里再回来一共要多久。",
          "transferReference": "参考变化情境（时间够，体力有限）：林：「יש לנו שעתיים. נלך במסלול הארוך?」（我们有两小时，走长线吗？） → 诺娅：「הזמן מספיק, אבל אני מתעייפת אחרי חצי שעה.」（时间够，可我走半小时就累。）"
        },
        {
          "id": "a2-42",
          "number": 42,
          "title": "包里只剩一点地方，带什么",
          "tag": "双对话变式",
          "scenario": "背包空间有限，只能在帽子和外套之间二选一；而且地图上没标饮水点，得根据日晒和返程时间决定带什么。",
          "speakingFocus": "本课要会用：כדאי להביא（最好带）。",
          "listenQuestion": "公园和海边路线为什么要戴帽子？公园里能接水吗，水瓶需要从哪里带？",
          "activeVocab": [
            {
              "hebrew": "כְּדַאי לְהָבִיא",
              "unpointed": "כדאי להביא",
              "transliteration": "Kedai lehavi",
              "meaningZh": "最好带"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "צֵל",
              "unpointed": "צל",
              "transliteration": "Tzel",
              "meaningZh": "阴凉"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "נַסְפִּיק לָלֶכֶת",
              "unpointed": "נספיק ללכת",
              "transliteration": "Naspik lalechet",
              "meaningZh": "来得及走到"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "צריך כובע גם בפארק?",
              "unpointed": "צריך כובע גם בפארק?",
              "meaningZh": "在公园也要帽子吗？",
              "hint": "צריך כובע…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "כדאי. יש עצים, אבל חלק מהדרך בשמש.",
              "unpointed": "כדאי. יש עצים, אבל חלק מהדרך בשמש.",
              "meaningZh": "最好带。有树，但部分路段晒得到太阳。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "יש שם מקום למלא מים?",
              "unpointed": "יש שם מקום למלא מים?",
              "meaningZh": "那里能装水吗？",
              "hint": "יש שם…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "לא לפי המפה. עדיף להביא בקבוק מהבית.",
              "unpointed": "לא לפי המפה. עדיף להביא בקבוק מהבית.",
              "meaningZh": "图上没标。最好从家带一瓶。"
            }
          ],
          "variantDialogueTitle": "包里只有一件东西的位置",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "נשאר לי מקום לכובע או למעיל. מה לקחת בבוקר?",
              "unpointed": "נשאר לי מקום לכובע או למעיל. מה לקחת בבוקר?",
              "meaningZh": "包里只装得下帽子或外套，早上带哪个？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "למסלול ליד הים קחי כובע. אין צל והשמש חזקה.",
              "unpointed": "למסלול ליד הים קחי כובע. אין צל והשמש חזקה.",
              "meaningZh": "海边路线带帽子，没有阴凉，太阳也强。",
              "hint": "למסלול ליד…"
            },
            {
              "speaker": "诺娅",
              "isLearner": false,
              "hebrew": "ומה נעשה אם נישאר עד שיירד גשם?",
              "unpointed": "ומה נעשה אם נישאר עד שיירד גשם?",
              "meaningZh": "如果待到下雨呢？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "נחזור לפני הצהריים כמו שקבענו.",
              "unpointed": "נחזור לפני הצהריים כמו שקבענו.",
              "meaningZh": "照原定中午前回来。",
              "hint": "נחזור לפני…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「כדאי להביא」，并在变化情境中灵活改口。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「那里能装水吗？」？",
          "challengeOptions": [
            {
              "hebrew": "יש שם מקום למלא מים?",
              "meaningZh": "那里能装水吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כן, בשוק בדקתי והוא כבר לא היה שם.",
              "meaningZh": "看过，在市场查的时候已经不在里面了。",
              "isCorrect": false
            },
            {
              "hebrew": "אגיע בארבע וחצי, תודה.",
              "meaningZh": "我四点半到，谢谢。",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：同行人想少带一件东西。　诺娅：向导知道本轮路线全程没有阴凉，集合处有饮用水。",
          "swapCheck": "分别用 כדאי（建议）和 צריך（需要）提建议，让同行人自己决定最终带什么。",
          "transferTask": "再走一次有树荫的路线，这次沿途没有补水处。给负责打包的同伴提个建议，看他会给水瓶留位置还是给帽子留位置。",
          "transferReference": "参考变化情境（包里只有一件东西的位置）：诺娅：「נשאר לי מקום לכובע או למעיל. מה לקחת בבוקר?」（包里只装得下帽子或外套，早上带哪个？） → 林：「למסלול ליד הים קחי כובע. אין צל והשמש חזקה.」（海边路线带帽子，没有阴凉，太阳也强。）"
        },
        {
          "id": "a2-43",
          "number": 43,
          "title": "给计划加个下雨条件",
          "tag": "双对话变式",
          "scenario": "天气预报说周六早上有雨、下午放晴。大家商量早上八点看天色发群消息，或者把短线徒步推迟到下午四点。",
          "speakingFocus": "本课要会用：אם יירד גשם（如果下雨）。",
          "listenQuestion": "如果早上真下雨，大家几点在群里发通知？对话二里为什么不用取消出游，改到了几点出发？",
          "activeVocab": [
            {
              "hebrew": "אִם יֵרֵד גֶּשֶׁם",
              "unpointed": "אם יירד גשם",
              "transliteration": "Im yered geshem",
              "meaningZh": "如果下雨"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "תַּחֲזִית",
              "unpointed": "תחזית",
              "transliteration": "Tachazit",
              "meaningZh": "预报"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "כְּדַאי לְהָבִיא",
              "unpointed": "כדאי להביא",
              "transliteration": "Kedai lehavi",
              "meaningZh": "最好带"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "מה נעשה אם יירד גשם כבר בבוקר?",
              "unpointed": "מה נעשה אם יירד גשם כבר בבוקר?",
              "meaningZh": "要是早上就下雨怎么办？",
              "hint": "מה נעשה…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אם יירד גשם, נישאר בבית וניפגש בשבוע הבא.",
              "unpointed": "אם יירד גשם, נישאר בבית וניפגש בשבוע הבא.",
              "meaningZh": "如果下雨，就待在家里，下周再见。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "מתי נודיע לכולם אם יוצאים?",
              "unpointed": "מתי נודיע לכולם אם יוצאים?",
              "meaningZh": "几点告诉大家出不出发？",
              "hint": "מתי נודיע…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "בשמונה נבדוק מה קורה בחוץ ונשלח הודעה אחת לקבוצה.",
              "unpointed": "בשמונה נבדוק מה קורה בחוץ ונשלח הודעה אחת לקבוצה.",
              "meaningZh": "八点看看外面情况，在群里统一发消息。"
            }
          ],
          "variantDialogueTitle": "预报改了，上午有雨，下午放晴",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "מחר בבוקר צפוי גשם. לבטל את הטיול?",
              "unpointed": "מחר בבוקר צפוי גשם. לבטל את הטיול?",
              "meaningZh": "明早预计有雨，要取消出游吗？",
              "hint": "מחר בבוקר…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "חכה, אחר הצהריים כבר לא צפוי גשם.",
              "unpointed": "חכה, אחר הצהריים כבר לא צפוי גשם.",
              "meaningZh": "等等，预报说下午就没雨了。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז נצא בארבע למסלול הקצר?",
              "unpointed": "אז נצא בארבע למסלול הקצר?",
              "meaningZh": "那四点出发走短线？",
              "hint": "אז נצא…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "כן, אם השביל פתוח. אבדוק לפני שניפגש.",
              "unpointed": "כן, אם השביל פתוח. אבדוק לפני שניפגש.",
              "meaningZh": "好，前提是步道开放。我在会合前查一下。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「אם יירד גשם」，并在变化情境中灵活改口。",
          "challengePrompt": "想用希伯来语说出「几点告诉大家出不出发？」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "מתי נודיע לכולם אם יוצאים?",
              "meaningZh": "几点告诉大家出不出发？",
              "isCorrect": true
            },
            {
              "hebrew": "השם שלי, לין.",
              "meaningZh": "我的名字，林。",
              "isCorrect": false
            },
            {
              "hebrew": "אפשר שתי כוסות מיץ תפוזים?",
              "meaningZh": "可以来两杯橙汁吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你想周六晚上出门。　达尼：搭档暗选「很热」或「下午下雨」，手上另有清早的短程路线。",
          "swapCheck": "用 אם（如果）说出条件，等对方确认天气后再发最终出发时段。",
          "transferTask": "把条件与结果两半配对。另抽一张写着「יהיה חם מאוד」（天会很热）的卡片，讨论改早出发还是走短线。",
          "transferReference": "参考变化情境（预报改了，上午有雨，下午放晴）：林：「מחר בבוקר צפוי גשם. לבטל את הטיול?」（明早预计有雨，要取消出游吗？） → 达尼：「חכה, אחר הצהריים כבר לא צפוי גשם.」（等等，预报说下午就没雨了。）"
        },
        {
          "id": "a2-44",
          "number": 44,
          "title": "发出能照做的出行通知",
          "tag": "三场递进实战",
          "scenario": "结合最新天气和路程，给同伴发出可执行的出游通知：九点赶在下雨前去公园、带水和帽子，并在公交站旁的入口集合。",
          "speakingFocus": "本课要会用：נחכה בכניסה（在入口等）。",
          "listenQuestion": "明天九点去海滩还是去公园？集合地点定在哪个入口，出门要带哪两样东西？",
          "activeVocab": [
            {
              "hebrew": "נְחַכֶּה בַּכְּנִיסָה",
              "unpointed": "נחכה בכניסה",
              "transliteration": "Nechakeh baknisah",
              "meaningZh": "在入口等"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "לִפְנֵי הַגֶּשֶׁם",
              "unpointed": "לפני הגשם",
              "transliteration": "Lifnei hageshem",
              "meaningZh": "下雨前"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "אִם יֵרֵד גֶּשֶׁם",
              "unpointed": "אם יירד גשם",
              "transliteration": "Im yered geshem",
              "meaningZh": "如果下雨"
            }
          ],
          "dialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אז מחר יוצאים לחוף?",
              "unpointed": "אז מחר יוצאים לחוף?",
              "meaningZh": "所以明天去海滩？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לפארק, בתשע, לפני הגשם. תביא מים וכובע.",
              "unpointed": "לפארק, בתשע, לפני הגשם. תביא מים וכובע.",
              "meaningZh": "去公园，九点，赶在下雨前。带水和帽子。",
              "hint": "לפארק, בתשע,…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "בסדר, אחכה בכניסה.",
              "unpointed": "בסדר, אחכה בכניסה.",
              "meaningZh": "好，我在入口等。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "נוח לך לחכות בכניסה שליד תחנת האוטובוס?",
              "unpointed": "נוח לך לחכות בכניסה שליד תחנת האוטובוס?",
              "meaningZh": "在公交站旁边那个入口等，你方便吗？",
              "hint": "נוח לך…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "כן, נתראה שם בתשע!",
              "unpointed": "כן, נתראה שם בתשע!",
              "meaningZh": "方便，那就在那个入口九点见！"
            }
          ],
          "variantDialogueTitle": "集合时间不能改，但路线可以改",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אפשר לצאת מוקדם יותר לחוף?",
              "unpointed": "אפשר לצאת מוקדם יותר לחוף?",
              "meaningZh": "能早些出发去海滩吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לא לפני תשע. יש לנו רק חצי שעה, לא נספיק לחוף.",
              "unpointed": "לא לפני תשע. יש לנו רק חצי שעה, לא נספיק לחוף.",
              "meaningZh": "九点前走不了，我们只有半小时，去海滩来不及。",
              "hint": "לא לפני…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "אז לפארק בתשע. להביא מים?",
              "unpointed": "אז לפארק בתשע. להביא מים?",
              "meaningZh": "那九点去公园。要带水吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, וגם כובע. נפגשים ליד השער.",
              "unpointed": "כן, וגם כובע. נפגשים ליד השער.",
              "meaningZh": "带，也带帽子。门边见。",
              "hint": "כן, וגם…"
            }
          ],
          "thirdDialogueTitle": "信息接力",
          "thirdDialogue": [
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "בהודעה הישנה כתוב ״שבת בבוקר בחוף״. יוצאים?",
              "unpointed": "בהודעה הישנה כתוב ״שבת בבוקר בחוף״. יוצאים?",
              "meaningZh": "旧消息写「周六早上海边」。还去吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בבוקר צפוי גשם. אחר הצהריים יהיה בהיר.",
              "unpointed": "בבוקר צפוי גשם. אחר הצהריים יהיה בהיר.",
              "meaningZh": "早上预计有雨，下午会放晴。",
              "hint": "בבוקר צפוי…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "בכל זאת לחוף? זו שעה הליכה.",
              "unpointed": "בכל זאת לחוף? זו שעה הליכה.",
              "meaningZh": "还去海边？要走一小时。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "נלך לפארק. עשרים דקות ברגל.",
              "unpointed": "נלך לפארק. עשרים דקות ברגל.",
              "meaningZh": "去公园吧，步行二十分钟。",
              "hint": "נלך לפארק.…"
            },
            {
              "speaker": "达尼",
              "isLearner": false,
              "hebrew": "מתי ואיפה נפגשים? מה להביא?",
              "unpointed": "מתי ואיפה נפגשים? מה להביא?",
              "meaningZh": "几点在哪里见，带什么？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בשלוש בכניסה לפארק. תביא מים.",
              "unpointed": "בשלוש בכניסה לפארק. תביא מים.",
              "meaningZh": "三点在公园入口，带水。",
              "hint": "בשלוש בכניסה…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「נחכה בכניסה」，并在变化情境中灵活改口。",
          "challengePrompt": "轮到你回应「去公园，九点，赶在下雨前。带水和帽子。」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "לפארק, בתשע, לפני הגשם. תביא מים וכובע.",
              "meaningZh": "去公园，九点，赶在下雨前。带水和帽子。",
              "isCorrect": true
            },
            {
              "hebrew": "כבר מצאתם אותו?",
              "meaningZh": "你们已经找到了吗？",
              "isCorrect": false
            },
            {
              "hebrew": "כן. אפשר לכתוב ״רות״ על הכוס שלה?",
              "meaningZh": "对。可以在她的杯子上写「鲁特」吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "另一位同伴只看新消息选路线并收拾背包；如果听见的时段和天气预报对不上，就主动追问。",
          "transferTask": "新天气卡改为「早雨晚晴」。学员选一条路线，告知集合时间、地点和装备，收消息的同伴对照天气预报，判断能不能成行。",
          "transferReference": "参考变化情境（集合时间不能改，但路线可以改）：达尼：「אפשר לצאת מוקדם יותר לחוף?」（能早些出发去海滩吗？） → 林：「לא לפני תשע. יש לנו רק חצי שעה, לא נספיק לחוף.」（九点前走不了，而且我们一共只有半小时，去海滩来不及。）"
        }
      ]
    },
    {
      "id": "a2-u12",
      "number": 12,
      "title": "遗失物品与找回",
      "summary": "林下车后发现钱包不见了。失物处有两个外观相似的钱包。",
      "coreWords": [
        {
          "hebrew": "אַרְנָק",
          "unpointed": "ארנק",
          "transliteration": "Arnak",
          "meaningZh": "钱包"
        },
        {
          "hebrew": "אִבַּדְתִּי",
          "unpointed": "איבדתי",
          "transliteration": "Ibadeti",
          "meaningZh": "我丢了"
        },
        {
          "hebrew": "מָצָאתִי",
          "unpointed": "מצאתי",
          "transliteration": "Matzati",
          "meaningZh": "我找到了"
        },
        {
          "hebrew": "בִּפְנִים",
          "unpointed": "בפנים",
          "transliteration": "Bifnim",
          "meaningZh": "里面"
        },
        {
          "hebrew": "דֶּלְפֵּק",
          "unpointed": "דלפק",
          "transliteration": "Delpek",
          "meaningZh": "柜台"
        }
      ],
      "keyExpressions": [
        "两份登记都写着 ארנק שחור。哪一个是从市场站送来的？听对方描述里面装着什么，再决定去不去柜台。"
      ],
      "unitTask": "向失物处描述物品，听出何时何地去取",
      "materialA": {
        "title": "材料甲（视角一）",
        "hebrew": "רישום: ארנק שחור קטן מתחנת השוק. בפנים כרטיס ספרייה.",
        "unpointed": "רישום: ארנק שחור קטן מתחנת השוק. בפנים כרטיס ספרייה."
      },
      "materialB": {
        "title": "材料乙（视角二）",
        "hebrew": "ארנק שחור גדול מהפארק. איסוף בדלפק בכניסה עד 17:00.",
        "unpointed": "ארנק שחור גדול מהפארק. איסוף בדלפק בכניסה עד 17:00."
      },
      "lessons": [
        {
          "id": "a2-45",
          "number": 45,
          "title": "最后一次见到钱包",
          "tag": "双对话变式",
          "scenario": "林在市场站下车后发现钱包不见了，失物处职员仔细询问最后一次看见钱包是在车上还是在车站旁的长椅上。",
          "speakingFocus": "本课要会用：בפעם האחרונה（最后一次）。",
          "listenQuestion": "林最后一次看见钱包是在下车前还是下车后？对话二里捡到钱包的人在哪儿、大约几点捡到的？",
          "activeVocab": [
            {
              "hebrew": "בַּפַּעַם הָאַחֲרוֹנָה",
              "unpointed": "בפעם האחרונה",
              "transliteration": "Bapaam haacharonah",
              "meaningZh": "最后一次"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "לִפְנֵי שֶׁיָּרַדְתִּי",
              "unpointed": "לפני שירדתי",
              "transliteration": "Lifnei sheyaradeti",
              "meaningZh": "下车之前"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "אֵיפֹה הַתִּיק?",
              "unpointed": "איפה התיק?",
              "transliteration": "Eifo hatik?",
              "meaningZh": "包在哪儿？"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "שלום, איבדתי את הארנק שלי.",
              "unpointed": "שלום, איבדתי את הארנק שלי.",
              "meaningZh": "您好，我把钱包弄丢了。"
            },
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "איפה ראית את הארנק בפעם האחרונה?",
              "unpointed": "איפה ראית את הארנק בפעם האחרונה?",
              "meaningZh": "你最后一次看见钱包是在哪儿？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בפעם האחרונה ראיתי אותו באוטובוס, לפני שירדתי בשוק.",
              "unpointed": "בפעם האחרונה ראיתי אותו באוטובוס, לפני שירדתי בשוק.",
              "meaningZh": "最后一次看到它是在公交车上，在市场下车之前。",
              "hint": "בפעם האחרונה…"
            },
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "והסתכלת בתיק אחרי שירדת?",
              "unpointed": "והסתכלת בתיק אחרי שירדת?",
              "meaningZh": "下车以后看过包吗？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן, בשוק בדקתי והוא כבר לא היה שם.",
              "unpointed": "כן, בשוק בדקתי והוא כבר לא היה שם.",
              "meaningZh": "看过，在市场查的时候已经不在里面了。",
              "hint": "כן, בשוק…"
            }
          ],
          "variantDialogueTitle": "捡到者记得地点却不记得时间",
          "variantDialogue": [
            {
              "speaker": "失物处职员",
              "isLearner": true,
              "hebrew": "מתי בדיוק מצאת את הארנק?",
              "unpointed": "מתי בדיוק מצאת את הארנק?",
              "meaningZh": "你具体是什么时候捡到钱包的？",
              "hint": "מתי בדיוק…"
            },
            {
              "speaker": "捡到者",
              "isLearner": false,
              "hebrew": "אני זוכר את הספסל ליד התחנה, אבל לא את השעה המדויקת.",
              "unpointed": "אני זוכר את הספסל ליד התחנה, אבל לא את השעה המדויקת.",
              "meaningZh": "我记得是在车站旁的长椅上，具体几点记不清了。"
            },
            {
              "speaker": "失物处职员",
              "isLearner": true,
              "hebrew": "זה היה לפני שנסעת או אחרי שירדת?",
              "unpointed": "זה היה לפני שנסעת או אחרי שירדת?",
              "meaningZh": "在你上车前还是下车后？",
              "hint": "זה היה…"
            },
            {
              "speaker": "捡到者",
              "isLearner": false,
              "hebrew": "אחרי שירדתי. זה היה קצת אחרי שלוש.",
              "unpointed": "אחרי שירדתי. זה היה קצת אחרי שלוש.",
              "meaningZh": "下车以后。那时候刚过三点。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「בפעם האחרונה」，并在变化情境中灵活改口。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「看过，在市场查的时候已经不在里面了。」？",
          "challengeOptions": [
            {
              "hebrew": "כן, בשוק בדקתי והוא כבר לא היה שם.",
              "meaningZh": "看过，在市场查的时候已经不在里面了。",
              "isCorrect": true
            },
            {
              "hebrew": "אגיע בארבע וחצי, תודה.",
              "meaningZh": "我四点半到，谢谢。",
              "isCorrect": false
            },
            {
              "hebrew": "אפשר סלט במקום מרק?",
              "meaningZh": "可以把汤换成沙拉吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "失物处职员：你下车后才在长椅上看到钱包。　林：职员原来只登记了「可能掉在车上」。",
          "swapCheck": "追问 לפני או אחרי שירדת?（下车前还是下车后？），只按最后一次确实见到的地点更新记录。",
          "transferTask": "这次改成下车前最后看见钱包。听到 לפני שירדתי 或 אחרי שירדתי 后，职员记下该去车上还是长椅旁寻找。",
          "transferReference": "参考变化情境（捡到者记得地点却不记得时间）：失物处职员：「מתי בדיוק מצאת את הארנק?」（你具体是什么时候捡到钱包的？） → 捡到者：「אני זוכר את הספסל ליד התחנה, אבל לא את השעה המדויקת.」（我记得是在车站旁的长椅上，具体几点记不清了。）"
        },
        {
          "id": "a2-46",
          "number": 46,
          "title": "区分两只黑色钱包",
          "tag": "双对话变式",
          "scenario": "失物处有两只黑色小钱包和两只蓝包，外观几乎一样，职员通过里面的借书卡姓名或侧面口袋的拉链颜色来核对失主。",
          "speakingFocus": "本课要会用：קטן ושחור（又小又黑）。",
          "listenQuestion": "林的黑色小钱包里装了什么卡、上面写着谁的名字？对话二里两只蓝包的拉链颜色有什么不同？",
          "activeVocab": [
            {
              "hebrew": "קָטָן וְשָׁחֹר",
              "unpointed": "קטן ושחור",
              "transliteration": "Katan veshachor",
              "meaningZh": "又小又黑"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "כַּרְטִיס סִפְרִיָּה",
              "unpointed": "כרטיס ספרייה",
              "transliteration": "Kartis sifriyah",
              "meaningZh": "借书卡"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "בַּפַּעַם הָאַחֲרוֹנָה",
              "unpointed": "בפעם האחרונה",
              "transliteration": "Bapaam haacharonah",
              "meaningZh": "最后一次"
            }
          ],
          "dialogue": [
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "איך נראה הארנק שלך?",
              "unpointed": "איך נראה הארנק שלך?",
              "meaningZh": "你的钱包长什么样？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "קטן ושחור. בפנים יש כרטיס ספרייה.",
              "unpointed": "קטן ושחור. בפנים יש כרטיס ספרייה.",
              "meaningZh": "黑色小钱包，里面有借书卡。",
              "hint": "קטן ושחור.…"
            },
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "מה כתוב על הכרטיס?",
              "unpointed": "מה כתוב על הכרטיס?",
              "meaningZh": "卡上写什么？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "השם שלי, לין.",
              "unpointed": "השם שלי, לין.",
              "meaningZh": "我的名字，林。",
              "hint": "השם שלי,…"
            }
          ],
          "variantDialogueTitle": "外面都一样，拉链不同",
          "variantDialogue": [
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "יש כאן שני תיקים כחולים. איפה המפתח שלך?",
              "unpointed": "יש כאן שני תיקים כחולים. איפה המפתח שלך?",
              "meaningZh": "这儿有两个蓝包。你的钥匙放哪？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "בכיס הקטן שבצד, עם רוכסן אדום.",
              "unpointed": "בכיס הקטן שבצד, עם רוכסן אדום.",
              "meaningZh": "在侧面小袋里，红拉链。",
              "hint": "בכיס הקטן…"
            },
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "בתיק הזה הרוכסן שחור. לפתוח את השני?",
              "unpointed": "בתיק הזה הרוכסן שחור. לפתוח את השני?",
              "meaningZh": "这个拉链是黑色的，要打开另一个吗？"
            },
            {
              "speaker": "诺娅",
              "isLearner": true,
              "hebrew": "כן, צריך להיות שם מפתח אחד, בלי מחזיק מפתחות.",
              "unpointed": "כן, צריך להיות שם מפתח אחד, בלי מחזיק מפתחות.",
              "meaningZh": "好，里面应该有一把钥匙，没挂钥匙扣。",
              "hint": "כן, צריך…"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「קטן ושחור」，并在变化情境中灵活改口。",
          "challengePrompt": "想用希伯来语说出「我的名字，林。」，下面哪一句最自然？",
          "challengeOptions": [
            {
              "hebrew": "השם שלי, לין.",
              "meaningZh": "我的名字，林。",
              "isCorrect": true
            },
            {
              "hebrew": "אפשר שתי כוסות מיץ תפוזים?",
              "meaningZh": "可以来两杯橙汁吗？",
              "isCorrect": false
            },
            {
              "hebrew": "רגע, כתוב כאן פעמיים תה.",
              "meaningZh": "等一下，上面记了两份茶。",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "失物处职员：你丢的小黑钱包里有借书证。　林：职员拿着两个小黑钱包，只有一个里面有借书证。",
          "swapCheck": "职员先问 מה יש בפנים?（里面有什么？），等失主自己说出一样物品，再对照两份登记找钱包。",
          "transferTask": "先读登记表，遮住后描述外观与内物；新物品只有外观相同，须问清内部特征再认领。",
          "transferReference": "参考变化情境（外面都一样，拉链不同）：失物处职员：「יש כאן שני תיקים כחולים. איפה המפתח שלך?」（这儿有两个蓝包。你的钥匙放哪？） → 诺娅：「בכיס הקטן שבצד, עם רוכסן אדום.」（在侧面小袋里，红拉链。）"
        },
        {
          "id": "a2-47",
          "number": 47,
          "title": "登记不等于已经找到",
          "tag": "双对话变式",
          "scenario": "柜台有一只相似的钱包但还没核对完，先登记失主姓名；如果失主回家后在包的内袋找到了自己的钱包，也要主动致电销案。",
          "speakingFocus": "本课要会用：אפשר לרשום（可以登记吗）。",
          "listenQuestion": "如果今天没收到失物处回复，明天几点后可以打电话询问？对话二里失主最后在哪儿找到了钱包？",
          "activeVocab": [
            {
              "hebrew": "אֶפְשָׁר לִרְשֹׁם",
              "unpointed": "אפשר לרשום",
              "transliteration": "Efshar lirshom",
              "meaningZh": "可以登记吗"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "דּוֹמֶה",
              "unpointed": "דומה",
              "transliteration": "Domeh",
              "meaningZh": "相似",
              "wordId": "domeh"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "קָטָן וְשָׁחֹר",
              "unpointed": "קטן ושחור",
              "transliteration": "Katan veshachor",
              "meaningZh": "又小又黑"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כבר מצאתם אותו?",
              "unpointed": "כבר מצאתם אותו?",
              "meaningZh": "你们已经找到了吗？",
              "hint": "כבר מצאתם…"
            },
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "יש ארנק דומה. אפשר לרשום את השם שלך? נבדוק אם זה שלך.",
              "unpointed": "יש ארנק דומה. אפשר לרשום את השם שלך? נבדוק אם זה שלך.",
              "meaningZh": "有一个很像。我可以先记下你的名字吗？我们查一下是不是你的。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כן. למי לפנות אם לא אקבל תשובה היום?",
              "unpointed": "כן. למי לפנות אם לא אקבל תשובה היום?",
              "meaningZh": "可以。要是我今天没收到回复，该找谁？",
              "hint": "כן. למי…"
            },
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "מחר אחרי תשע אפשר להתקשר לדלפק ולמסור את השם.",
              "unpointed": "מחר אחרי תשע אפשר להתקשר לדלפק ולמסור את השם.",
              "meaningZh": "明天九点后可以给柜台打电话，报登记名字。"
            }
          ],
          "variantDialogueTitle": "登记后物主自己找到了",
          "variantDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "שלום, התקשרתם אליי בקשר לארנק שחור. כבר מצאתי את שלי.",
              "unpointed": "שלום, התקשרתם אליי בקשר לארנק שחור. כבר מצאתי את שלי.",
              "meaningZh": "你好，你们之前打过电话，问起一个黑色钱包。我自己的已经找到了。",
              "hint": "שלום, התקשרתם…"
            },
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "יופי! איפה הוא היה?",
              "unpointed": "יופי! איפה הוא היה?",
              "meaningZh": "太好了！在哪儿找到的？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בכיס הפנימי של התיק. הארנק שאצלכם לא שלי.",
              "unpointed": "בכיס הפנימי של התיק. הארנק שאצלכם לא שלי.",
              "meaningZh": "在包的内袋。你们那个不是我的。",
              "hint": "בכיס הפנימי…"
            },
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "תודה שהודעת. נסמן שמצאת את שלך.",
              "unpointed": "תודה שהודעת. נסמן שמצאת את שלך.",
              "meaningZh": "谢谢通知，我们会注明你已找到。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「אפשר לרשום」，并在变化情境中灵活改口。",
          "challengePrompt": "轮到你回应「你们已经找到了吗？」时，应该选哪一句？",
          "challengeOptions": [
            {
              "hebrew": "כבר מצאתם אותו?",
              "meaningZh": "你们已经找到了吗？",
              "isCorrect": true
            },
            {
              "hebrew": "כן. אפשר לכתוב ״רות״ על הכוס שלה?",
              "meaningZh": "对。可以在她的杯子上写「鲁特」吗？",
              "isCorrect": false
            },
            {
              "hebrew": "השיעור ביום שני מבוטל?",
              "meaningZh": "星期一的课取消了吗？",
              "isCorrect": false
            }
          ],
          "splitRoleCard": "林：你只听说柜台有个钱包和你的很像。　失物处职员：你在柜台值班，选一种情况告诉失主——借书卡上的名字已经对上了，或者你还没来得及查。",
          "swapCheck": "问 אפשר כבר לבוא לקחת אותו?（现在就可以去取了吗？），根据答复决定立刻出门还是等消息。",
          "transferTask": "比较 דומה 与 זה שלי。让职员暗选「已核实／待核实」，失主根据答复决定是否去取。",
          "transferReference": "参考变化情境（登记后物主自己找到了）：林：「שלום, התקשרתם אליי בקשר לארנק שחור. כבר מצאתי את שלי.」（你好，你们之前打过电话，问起一个黑色钱包。我自己的已经找到了。） → 失物处职员：「יופי! איפה הוא היה?」（太好了！在哪儿找到的？）"
        },
        {
          "id": "a2-48",
          "number": 48,
          "title": "别在柜台关门后赶到",
          "tag": "三场递进实战",
          "scenario": "入口失物柜台下午五点关门。林约好四点半凭借书卡姓名去领；如果找回的钱包里只有公交卡，说明还不是他的。",
          "speakingFocus": "本课要会用：עד חמש（五点前）。",
          "listenQuestion": "入口柜台开到几点、林约好几点去取？对话二里怎么判断找到的那个钱包不是林的？",
          "activeVocab": [
            {
              "hebrew": "עַד חָמֵשׁ",
              "unpointed": "עד חמש",
              "transliteration": "Ad chamesh",
              "meaningZh": "五点前"
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "דֶּלְפֵּק",
              "unpointed": "דלפק",
              "transliteration": "Delpek",
              "meaningZh": "柜台"
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "אֶפְשָׁר לִרְשֹׁם",
              "unpointed": "אפשר לרשום",
              "transliteration": "Efshar lirshom",
              "meaningZh": "可以登记吗"
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "איפה ומתי אפשר לאסוף אותו?",
              "unpointed": "איפה ומתי אפשר לאסוף אותו?",
              "meaningZh": "什么时候、去哪里可以领？",
              "hint": "איפה ומתי…"
            },
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "בדלפק בכניסה, עד חמש.",
              "unpointed": "בדלפק בכניסה, עד חמש.",
              "meaningZh": "入口柜台，五点以前。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אגיע בארבע וחצי, תודה.",
              "unpointed": "אגיע בארבע וחצי, תודה.",
              "meaningZh": "我四点半到，谢谢。",
              "hint": "אגיע בארבע…"
            },
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "רגע, מה השם שמופיע על כרטיס הספרייה?",
              "unpointed": "רגע, מה השם שמופיע על כרטיס הספרייה?",
              "meaningZh": "等一下，借书卡上写的是什么名字？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "לין.",
              "unpointed": "לין.",
              "meaningZh": "林。",
              "hint": "לין.…"
            },
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "נכון, זה מה שכתוב. נתראה בארבע וחצי.",
              "unpointed": "נכון, זה מה שכתוב. נתראה בארבע וחצי.",
              "meaningZh": "对，卡上写的是这个名字。四点半见。"
            }
          ],
          "variantDialogueTitle": "找到的钱包里放着别人的卡",
          "variantDialogue": [
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "בארנק שמצאנו יש רק כרטיס אוטובוס.",
              "unpointed": "בארנק שמצאנו יש רק כרטיס אוטובוס.",
              "meaningZh": "我们找到的钱包里只有一张公交卡。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "אז הוא לא שלי. בשלי יש כרטיס ספרייה.",
              "unpointed": "אז הוא לא שלי. בשלי יש כרטיס ספרייה.",
              "meaningZh": "那就不是我的。我钱包里有借书卡。",
              "hint": "אז הוא…"
            },
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "טוב, נמשיך לחפש.",
              "unpointed": "טוב, נמשיך לחפש.",
              "meaningZh": "好，我们接着找。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "תודה. תוכלו להתקשר אם תמצאו אותו?",
              "unpointed": "תודה. תוכלו להתקשר אם תמצאו אותו?",
              "meaningZh": "谢谢。如果找到了能给我打电话吗？",
              "hint": "תודה. תוכלו…"
            },
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "כן. אין צורך להגיע היום. נתקשר אליך.",
              "unpointed": "כן. אין צורך להגיע היום. נתקשר אליך.",
              "meaningZh": "可以，今天不用特地过来了。我们会给你打电话。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בסדר, תודה.",
              "unpointed": "בסדר, תודה.",
              "meaningZh": "好，谢谢。",
              "hint": "בסדר,…"
            }
          ],
          "thirdDialogueTitle": "信息接力",
          "thirdDialogue": [
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "כתבתם שמצאתם תיק כחול. יש בו ספר?",
              "unpointed": "כתבתם שמצאתם תיק כחול. יש בו ספר?",
              "meaningZh": "你们发消息说捡到了一个蓝包，里面有书吗？",
              "hint": "כתבתם שמצאתם…"
            },
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "כן. איפה איבדת את התיק?",
              "unpointed": "כן. איפה איבדת את התיק?",
              "meaningZh": "有。你在哪儿丢的包？"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "בתחנת השוק. חבר שלי יבוא לקחת אותו.",
              "unpointed": "בתחנת השוק. חבר שלי יבוא לקחת אותו.",
              "meaningZh": "在市场站丢的。我朋友会过去代领。",
              "hint": "בתחנת השוק.…"
            },
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "היום הדלפק בכניסה פתוח עד חמש.",
              "unpointed": "היום הדלפק בכניסה פתוח עד חמש.",
              "meaningZh": "今天入口柜台开到五点。"
            },
            {
              "speaker": "林",
              "isLearner": true,
              "hebrew": "הוא מגיע בחמש ועשרה. אפשר מחר?",
              "unpointed": "הוא מגיע בחמש ועשרה. אפשר מחר?",
              "meaningZh": "他五点十分才到。明天可以吗？",
              "hint": "הוא מגיע…"
            },
            {
              "speaker": "失物处职员",
              "isLearner": false,
              "hebrew": "כן, מחר בתשע באותו דלפק.",
              "unpointed": "כן, מחר בתשע באותו דלפק.",
              "meaningZh": "可以，明天九点还是这个柜台。"
            }
          ],
          "grammarNote": "核心词卡配完整元音点与音标，对话采用现代无元音点日常拼写；重点掌握「עד חמש」，并在变化情境中灵活改口。",
          "challengePrompt": "在本课场景里，哪一句希伯来语表示「我四点半到，谢谢。」？",
          "challengeOptions": [
            {
              "hebrew": "אגיע בארבע וחצי, תודה.",
              "meaningZh": "我四点半到，谢谢。",
              "isCorrect": true
            },
            {
              "hebrew": "אפשר סלט במקום מרק?",
              "meaningZh": "可以把汤换成沙拉吗？",
              "isCorrect": false
            },
            {
              "hebrew": "רות מגיעה בחצי. נתחיל בלעדיה?",
              "meaningZh": "鲁特半点到。我们先开始吗？",
              "isCorrect": false
            }
          ],
          "closedBookDrill": "把新安排转告给没听电话的朋友，等他说明今晚能否领取、何时去哪个柜台，再对照职员私卡核对。",
          "transferTask": "物品改成蓝色包，领取点和截止时间由职员暗定。失主描述、核实后把领取安排转告同伴；同伴只看留言判断赶不赶得上。  ## 阶段结业与换题复测  **学员的预约单**　「יום שני, 11 במאי, 10:00. מרכז הלמידה, חדר 2. להביא מחברת」。你和一位同学原打算一起去。你 12 日上午上班，下午有空。听完工作人员给的时段，选一个你能到的，再问清在哪里见、要带什么，最后给同学留一条能照着赴约的消息。  **工作人员私卡**　先说「ביום שני המרכז סגור. יש מקום ביום שלישי, ב־12 במאי, בתשע בבוקר או בארבע אחר הצהריים」。等对方选好时间，问起房间时答「הפעם בחדר חמש」，问起要带什么时答「צריך להביא מחברת וגם את הספר」。如果对方没听清，可以重说。  **同行者的卡**　你没听到工作人员的电话，只看同学发来的消息，把日期、时间和地点写进日历，再记下要带的东西。消息里漏了什么，直接向发信人追问。  **复测**　楼内纸条写「טכנאי המים מגיע ברביעי בין עשר לשתים עשרה」。邻居临时来电「דחו לחמישי, משתיים עד ארבע. הכניסה מהחצר」。请转告住户哪天、哪个时段、从何处进楼。交换角色，把时间再改一次。  **尝试后核对**　可以先答「ביום שלישי בארבע אני פנויה. באיזה חדר נפגשים?」，再问「מה צריך להביא?」。同行者的日历应记为 5 月 12 日周二 16:00、学习中心五号房，包里要有本子和书。复测时，住户应知道周四 14:00–16:00 从院子进楼。分别记下学员听出了什么变化、自己追问了什么，以及收件人还需要问什么；主动请人重说后办成，也算完成",
          "transferReference": "参考变化情境（找到的钱包里放着别人的卡）：失物处职员：「בארנק שמצאנו יש רק כרטיס אוטובוס.」（我们找到的钱包里只有一张公交卡。） → 林：「אז הוא לא שלי. בשלי יש כרטיס ספרייה.」（那就不是我的。我钱包里有借书卡。）"
        }
      ]
    }
  ],
  "surprises": [
    {
      "fromLesson": "预约改期 · 房间与物品追加变动",
      "twist": "工作人员确认周二下午四点有空后，追加告知：הפעם בחדר חמש. תביאו גם את הספר.（这次在五号房，还要带书。）",
      "learnerResponses": "复述确认房间和物品：חדר חמש, מחברת וספר. תודה.",
      "partnerFollowUp": "核对发给同行者的留言是否同时包含 5 号房、笔记本和书。"
    }
  ],
  "capstoneCards": [
    {
      "roleTitle": "主任务 · 预约变动改期与转告",
      "goal": "原预约「周一 5月11日 10:00，学习中心2号房，带笔记本」改期；你12日上午上班、下午有空，听工作人员给的时段后选周二下午四点、问清房间与携带物，再发消息给同行者。",
      "checklist": "回复「ביום שלישי בארבע אני פנויה. באיזה חדר נפגשים?」与「מה צריך להביא?」，同行者日历记下5月12日周二16:00、五号房、本子和书。"
    },
    {
      "roleTitle": "换题复测 · 维修时间变动转告",
      "goal": "楼内通知水工周三 10:00–12:00 到，邻居临时来电改到周四 14:00–16:00、从院子进，向住户转告完整新安排。",
      "checklist": "准确传达周四 14:00–16:00 与「从院子进（הכניסה מהחצר）」，交换角色再改一次时间复测。"
    }
  ]
};
