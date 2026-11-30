import type { CourseStage } from '../../types/hebrew';

export const B1_COURSE: CourseStage = {
  "id": "course_b1",
  "code": "B1",
  "title": "B1 独立解决问题",
  "shortTitle": "B1 课程",
  "subtitle": "独立解决问题",
  "entryRequirement": "已能办好可预测的生活事务（建议完成上一阶段或通过跳级考核）。",
  "exitTask": "原定班车取消。学员读通知、听工作人员解释，询问仍缺的信息，向同伴口头说明并写下新安排。评价重点是能否在出现意外后继续交谈，以及同伴能否按说明行动。 换到未排演的生活任务，如讲清一次爽约的经过并提出补救办法。观察是否能用已知词解释陌生词、让对方听明白。",
  "literacyNote": "对话与材料使用无元音点文本。先借材料讲清经过，再合卷换角，向没看过材料的人说明下一步。",
  "units": [
    {
      "id": "b1-u01",
      "number": 1,
      "title": "讲清发生了什么",
      "summary": "林没赶上公交。他记得自己为什么折回家，车票和到站时拍的照片还能帮他想起两个钟点。",
      "coreWords": [
        {
          "hebrew": "לצאת",
          "unpointed": "לצאת",
          "meaningZh": "出发",
          "transliteration": ""
        },
        {
          "hebrew": "לחזור",
          "unpointed": "לחזור",
          "meaningZh": "返回",
          "transliteration": ""
        },
        {
          "hebrew": "לפספס",
          "unpointed": "לפספס",
          "meaningZh": "错过",
          "transliteration": ""
        },
        {
          "hebrew": "כשהגעתי",
          "unpointed": "כשהגעתי",
          "meaningZh": "我到时",
          "transliteration": ""
        },
        {
          "hebrew": "בסוף",
          "unpointed": "בסוף",
          "meaningZh": "最后",
          "transliteration": ""
        }
      ],
      "keyExpressions": [
        "听人讲一段 חוויה（经历）时，留意 כשהגעתי（我到的时候）之后讲的是亲眼看见的事，还是根据车票作的推测。听到 בסוף（最后），再补上下一步的安排。"
      ],
      "unitTask": "看行程单讲述一次误车经过，让听者还原先后顺序",
      "materialA": {
        "title": "材料甲",
        "hebrew": "כרטיס: קו 12, רציף 2, יציאה 08:10. לין צילם את הרציף כשהגיע. שעת הצילום: 08:12.",
        "unpointed": "כרטיס: קו 12, רציף 2, יציאה 08:10. לין צילם את הרציף כשהגיע. שעת הצילום: 08:12."
      },
      "materialB": {
        "title": "材料乙",
        "hebrew": "לין: יצאתי מוקדם, אבל חזרתי הביתה לקחת את הארנק. כשהגעתי, הרציף היה ריק.",
        "unpointed": "לין: יצאתי מוקדם, אבל חזרתי הביתה לקחת את הארנק. כשהגעתי, הרציף היה ריק."
      },
      "lessons": [
        {
          "id": "b1-01",
          "number": 1,
          "title": "哪件事先发生",
          "tag": "独立解决问题",
          "scenario": "林没赶上公交。他记得自己为什么折回家，车票和到站时拍的照片还能帮他想起两个钟点。",
          "speakingFocus": "כשהגעתי（我到时）",
          "listenQuestion": "听人讲一段 חוויה（经历）时，留意 כשהגעתי（我到的时候）之后讲的是亲眼看见的事，还是根据车票作的推测。听到 בסוף（最后），再补上下一步的安排。",
          "activeVocab": [
            {
              "hebrew": "כשהגעתי",
              "unpointed": "כשהגעתי",
              "meaningZh": "我到时",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "רציף",
              "unpointed": "רציף",
              "meaningZh": "站台",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "לפני ש־",
              "unpointed": "לפני ש־",
              "meaningZh": "在……前",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "חזרת הביתה אחרי שהגעת לתחנה?",
              "unpointed": "חזרת הביתה אחרי שהגעת לתחנה?",
              "meaningZh": "你是到了车站之后才回家吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לא. כבר בדרך שמתי לב שאין לי ארנק, אז חזרתי.",
              "unpointed": "לא. כבר בדרך שמתי לב שאין לי ארנק, אז חזרתי.",
              "meaningZh": "不是。我在路上就发现没带钱包，所以回去了。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "והספקת להגיע לאוטובוס אחרי שחזרת לקחת אותו?",
              "unpointed": "והספקת להגיע לאוטובוס אחרי שחזרת לקחת אותו?",
              "meaningZh": "那你回去拿了钱包以后，还赶上公交了吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לא. כשהגעתי לתחנה, הרציף כבר היה ריק.",
              "unpointed": "לא. כשהגעתי לתחנה, הרציף כבר היה ריק.",
              "meaningZh": "没有。我到车站时，站台上已经没人了。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　这次忘东西的人已经上了车",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "חזרת מהתחנה לקחת את הכרטיס?",
              "unpointed": "חזרת מהתחנה לקחת את הכרטיס?",
              "meaningZh": "你从车站回去拿卡了？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לא, כבר ישבתי באוטובוס כשגיליתי שהוא בבית.",
              "unpointed": "לא, כבר ישבתי באוטובוס כשגיליתי שהוא בבית.",
              "meaningZh": "不，我发现卡忘在家里时，已经坐上公交了。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "אז מה עשית לפני שהנהג יצא?",
              "unpointed": "אז מה עשית לפני שהנהג יצא?",
              "meaningZh": "司机发车前你做了什么？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "ביקשתי לרדת. רק אחרי שירדתי התקשרתי לאחותי.",
              "unpointed": "ביקשתי לרדת. רק אחרי שירדתי התקשרתי לאחותי.",
              "meaningZh": "我请求下车，下车后才给姐姐打电话。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　你去了几趟车站",
          "thirdDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "חזרת הביתה לפני שהגעת לתחנה או אחרי כן?",
              "unpointed": "חזרת הביתה לפני שהגעת לתחנה או אחרי כן?",
              "meaningZh": "你是到站前还是到站后回家的？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לפני כן. כבר הייתי בדרך כששמתי לב שאין לי ארנק.",
              "unpointed": "לפני כן. כבר הייתי בדרך כששמתי לב שאין לי ארנק.",
              "meaningZh": "之前。我已经在路上了，才发现没带钱包。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "רגע, אז הגעת לתחנה פעמיים?",
              "unpointed": "רגע, אז הגעת לתחנה פעמיים?",
              "meaningZh": "等等，那你去了两趟车站？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "יצאתי פעמיים מהבית, אבל הגעתי לתחנה רק פעם אחת.",
              "unpointed": "יצאתי פעמיים מהבית, אבל הגעתי לתחנה רק פעם אחת.",
              "meaningZh": "我出了两次门，但只到过一次车站。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "ומה ראית כשהגעת?",
              "unpointed": "ומה ראית כשהגעת?",
              "meaningZh": "到站时看见什么了？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "רציף ריק. רק אחר כך בדקתי מתי האוטובוס הבא.",
              "unpointed": "רציף ריק. רק אחר כך בדקתי מתי האוטובוס הבא.",
              "meaningZh": "空荡荡的站台。之后我才查下一班车。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "乘客暗选一张卡：「在街角发现没带票，折回家，再去车站」或「在站台才发现没带票，回家后又去车站」。同伴问清乘客到过几次车站，再把经过画出来。",
          "transferTask": "从叙述里摘出三个过去时动词排顺序。把忘带的东西改成车票，隐去动词后再说一遍，让搭档还原先后顺序。",
          "transferReference": "林：רציף ריק. רק אחר כך בדקתי מתי האוטובוס הבא.\n空荡荡的站台。之后我才查下一班车。",
          "grammarNote": "听人讲一段 חוויה（经历）时，留意 כשהגעתי（我到的时候）之后讲的是亲眼看见的事，还是根据车票作的推测。听到 בסוף（最后），再补上下一步的安排。",
          "challengePrompt": "哪一项是本课表达「我到时」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "כשהגעתי",
              "meaningZh": "我到时",
              "isCorrect": true
            },
            {
              "hebrew": "כבר יצא",
              "meaningZh": "已经开走",
              "isCorrect": false
            },
            {
              "hebrew": "לא הבאתי בחשבון",
              "meaningZh": "没算进去",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-02",
          "number": 2,
          "title": "用车票解释空站台",
          "tag": "独立解决问题",
          "scenario": "林没赶上公交。他记得自己为什么折回家，车票和到站时拍的照片还能帮他想起两个钟点。",
          "speakingFocus": "כבר יצא（已经开走）",
          "listenQuestion": "听人讲一段 חוויה（经历）时，留意 כשהגעתי（我到的时候）之后讲的是亲眼看见的事，还是根据车票作的推测。听到 בסוף（最后），再补上下一步的安排。",
          "activeVocab": [
            {
              "hebrew": "כבר יצא",
              "unpointed": "כבר יצא",
              "meaningZh": "已经开走",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "צילום",
              "unpointed": "צילום",
              "meaningZh": "照片",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "כשהגעתי",
              "unpointed": "כשהגעתי",
              "meaningZh": "我到时",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "达尼",
              "hebrew": "למה אתה חושב שהאוטובוס כבר יצא?",
              "unpointed": "למה אתה חושב שהאוטובוס כבר יצא?",
              "meaningZh": "你为什么认为车已开走？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "הכרטיס היה לשמונה ועשרה, ובצילום רואים שהגעתי שתי דקות אחר כך.",
              "unpointed": "הכרטיס היה לשמונה ועשרה, ובצילום רואים שהגעתי שתי דקות אחר כך.",
              "meaningZh": "票是八点十分的，照片上能看出我晚了两分钟。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "וראית אותו יוצא?",
              "unpointed": "וראית אותו יוצא?",
              "meaningZh": "那你看见车开走了吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לא, רק ראיתי שהרציף ריק. אני יודע מה כתוב בכרטיס, אבל לא מתי הוא יצא בפועל.",
              "unpointed": "לא, רק ראיתי שהרציף ריק. אני יודע מה כתוב בכרטיס, אבל לא מתי הוא יצא בפועל.",
              "meaningZh": "没有，我只看到空站台。我知道票上写的是几点，车到底几点开的我不知道。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　电子牌上的发车时间推迟了三分钟",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "hebrew": "בלוח האלקטרוני כתוב עכשיו 08:13. עדיין פספסת?",
              "unpointed": "בלוח האלקטרוני כתוב עכשיו 08:13. עדיין פספסת?",
              "meaningZh": "电子牌现在写着 08:13，你还是错过了吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "אני הגעתי ב־08:12. לפי הלוח החדש הייתי אמור להספיק.",
              "unpointed": "אני הגעתי ב־08:12. לפי הלוח החדש הייתי אמור להספיק.",
              "meaningZh": "我 08:12 到。按新时间本来应该赶得上的。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "אז למה הרציף היה ריק?",
              "unpointed": "אז למה הרציף היה ריק?",
              "meaningZh": "那站台为何是空的？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "אולי החליפו רציף. אלך לשאול איפה הקו עוצר היום.",
              "unpointed": "אולי החליפו רציף. אלך לשאול איפה הקו עוצר היום.",
              "meaningZh": "也许换站台了。我去问问这趟车今天停在哪儿。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　到站比票面时间早，车在哪儿",
          "thirdDialogue": [
            {
              "speaker": "值班员",
              "hebrew": "לפי הכרטיס היציאה בשמונה ועשר. מתי צילמת?",
              "unpointed": "לפי הכרטיס היציאה בשמונה ועשר. מתי צילמת?",
              "meaningZh": "票上八点十分发车，你几点拍的照片？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "בשמונה ושמונה. לא ראיתי אוטובוס ברציף שתיים.",
              "unpointed": "בשמונה ושמונה. לא ראיתי אוטובוס ברציף שתיים.",
              "meaningZh": "八点零八，二号站台没看到车。",
              "isLearner": true
            },
            {
              "speaker": "值班员",
              "hebrew": "ראית אותו יוצא מרציף שתיים?",
              "unpointed": "ראית אותו יוצא מרציף שתיים?",
              "meaningZh": "你看见它从二号站台开走了吗？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "לא. הגעתי לפני שעת היציאה. יכול להיות שחיכיתי במקום הלא נכון?",
              "unpointed": "לא. הגעתי לפני שעת היציאה. יכול להיות שחיכיתי במקום הלא נכון?",
              "meaningZh": "没有。我在票上写的发车时间之前就到了。会不会是我等错地方了？",
              "isLearner": true
            },
            {
              "speaker": "值班员",
              "hebrew": "בואי נבדוק בלוח היציאות. איזה קו חיפשת?",
              "unpointed": "בואי נבדוק בלוח היציאות. איזה קו חיפשת?",
              "meaningZh": "一起查发车屏吧。你找哪一路车？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "קו שתים עשרה. מאיזה רציף הוא יוצא היום?",
              "unpointed": "קו שתים עשרה. מאיזה רציף הוא יוצא היום?",
              "meaningZh": "十二路。今天从几号站台发车？",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "乘客只看「十二路，二号站台，08:10 发车；08:09 到站时站台空着」。值班员只看「今天十二路改从三号站台发车」。乘客说出看到的情形，问清该去哪里等。",
          "transferTask": "圈出 כבר 与 אחר כך。若照片时间改为 08:08，重新判断哪些是亲眼所见、哪些只是推测。",
          "transferReference": "诺娅：קו שתים עשרה. מאיזה רציף הוא יוצא היום?\n十二路。今天从几号站台发车？",
          "grammarNote": "听人讲一段 חוויה（经历）时，留意 כשהגעתי（我到的时候）之后讲的是亲眼看见的事，还是根据车票作的推测。听到 בסוף（最后），再补上下一步的安排。",
          "challengePrompt": "哪一项是本课表达「已经开走」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "לא הבאתי בחשבון",
              "meaningZh": "没算进去",
              "isCorrect": false
            },
            {
              "hebrew": "באוטובוס הבא",
              "meaningZh": "搭下一班车",
              "isCorrect": false
            },
            {
              "hebrew": "כבר יצא",
              "meaningZh": "已经开走",
              "isCorrect": true
            }
          ]
        },
        {
          "id": "b1-03",
          "number": 3,
          "title": "听者追问中间的空白",
          "tag": "独立解决问题",
          "scenario": "林没赶上公交。他记得自己为什么折回家，车票和到站时拍的照片还能帮他想起两个钟点。",
          "speakingFocus": "לא הבאתי בחשבון（没算进去）",
          "listenQuestion": "听人讲一段 חוויה（经历）时，留意 כשהגעתי（我到的时候）之后讲的是亲眼看见的事，还是根据车票作的推测。听到 בסוף（最后），再补上下一步的安排。",
          "activeVocab": [
            {
              "hebrew": "לא הבאתי בחשבון",
              "unpointed": "לא הבאתי בחשבון",
              "meaningZh": "没算进去",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "בכל זאת",
              "unpointed": "בכל זאת",
              "meaningZh": "尽管如此",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "כבר יצא",
              "unpointed": "כבר יצא",
              "meaningZh": "已经开走",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "אמרת שהקדמת לצאת. איך בכל זאת פספסת?",
              "unpointed": "אמרת שהקדמת לצאת. איך בכל זאת פספסת?",
              "meaningZh": "你说出门早，怎么还是错过了？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "החזרה הביתה לקחה עשר דקות. את הזמן הזה לא הבאתי בחשבון.",
              "unpointed": "החזרה הביתה לקחה עשר דקות. את הזמן הזה לא הבאתי בחשבון.",
              "meaningZh": "回家花了十分钟。我没算上这段时间。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "בעשר הדקות האלה הגעת עד התחנה?",
              "unpointed": "בעשר הדקות האלה הגעת עד התחנה?",
              "meaningZh": "这十分钟算到你回到车站吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לא, רק עד אותה פינה. משם עוד הייתי צריך ללכת לתחנה.",
              "unpointed": "לא, רק עד אותה פינה. משם עוד הייתי צריך ללכת לתחנה.",
              "meaningZh": "没有，只算到我回到原来那个街角。从那儿还要走一段才到车站。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　两段耽搁不能全部算成同一原因",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "אמרת שאיחרת רק בגלל הארנק. מה עם התור בקופה?",
              "unpointed": "אמרת שאיחרת רק בגלל הארנק. מה עם התור בקופה?",
              "meaningZh": "你说迟到只因为钱包，那售票排队呢？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "נכון, שכחתי מזה. החזרה לקחה חמש דקות והתור עוד ארבע.",
              "unpointed": "נכון, שכחתי מזה. החזרה לקחה חמש דקות והתור עוד ארבע.",
              "meaningZh": "对，我漏说了。回去花五分钟，排队又花了四分钟。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "אז גם בתחנה התעכבת, לא רק בדרך?",
              "unpointed": "אז גם בתחנה התעכבת, לא רק בדרך?",
              "meaningZh": "这么说，除了路上耽搁的，到站后你也等了一会儿？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כן. כשהגעתי כבר היה תור בקופה, וחיכיתי עוד ארבע דקות.",
              "unpointed": "כן. כשהגעתי כבר היה תור בקופה, וחיכיתי עוד ארבע דקות.",
              "meaningZh": "对。我赶到时售票窗口已经排起队了，又等了四分钟。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　给等着的达尼捎句话",
          "thirdDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "אמרת שיצאת מוקדם ואיחרת. מה קרה באמצע?",
              "unpointed": "אמרת שיצאת מוקדם ואיחרת. מה קרה באמצע?",
              "meaningZh": "你说早出门却晚到，中间发生了什么？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "חזרתי הביתה כי הארנק נשאר שם.",
              "unpointed": "חזרתי הביתה כי הארנק נשאר שם.",
              "meaningZh": "我回家了，因为钱包落在了家里。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "כמה זמן איבדת בדרך חזרה?",
              "unpointed": "כמה זמן איבדת בדרך חזרה?",
              "meaningZh": "折返花了多久？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "אני לא יודע בדיוק. בתמונה מהתחנה כבר שמונה ושתים עשרה.",
              "unpointed": "אני לא יודע בדיוק. בתמונה מהתחנה כבר שמונה ושתים עשרה.",
              "meaningZh": "具体不清楚。车站照片上已经是八点十二了。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "דני מחכה לך. להגיד לו שפספסת את האוטובוס?",
              "unpointed": "דני מחכה לך. להגיד לו שפספסת את האוטובוס?",
              "meaningZh": "达尼还在等你。要我告诉他你没赶上公交吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כן, תודה. תגידי שחזרתי לקחת את הארנק. אשלח לו הודעה כשאדע מתי אגיע.",
              "unpointed": "כן, תודה. תגידי שחזרתי לקחת את הארנק. אשלח לו הודעה כשאדע מתי אגיע.",
              "meaningZh": "好，谢谢。告诉他我回去拿钱包了。等我知道几点到，再给他发消息。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "听者只知道「07:50 出门，08:12 到站」。说者再暗看一条记录：「回去拿手机，没看表」或「排队买票等了五分钟」。听者问清中间发生了什么，再替说者给达尼捎句话。",
          "transferTask": "搭档只追问时间线上缺少的那一环。说者用 כי 或 בגלל 回答，最后把同词根的 לצאת（出发）、יצאתי（我出发了）和 יציאה（出发，名词）放在一起辨认词形。",
          "transferReference": "林：כן, תודה. תגידי שחזרתי לקחת את הארנק. אשלח לו הודעה כשאדע מתי אגיע.\n好，谢谢。告诉他我回去拿钱包了。等我知道几点到，再给他发消息。",
          "grammarNote": "听人讲一段 חוויה（经历）时，留意 כשהגעתי（我到的时候）之后讲的是亲眼看见的事，还是根据车票作的推测。听到 בסוף（最后），再补上下一步的安排。",
          "challengePrompt": "哪一项是本课表达「没算进去」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "כשהגעתי",
              "meaningZh": "我到时",
              "isCorrect": false
            },
            {
              "hebrew": "לא הבאתי בחשבון",
              "meaningZh": "没算进去",
              "isCorrect": true
            },
            {
              "hebrew": "באוטובוס הבא",
              "meaningZh": "搭下一班车",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-04",
          "number": 4,
          "title": "将经过和补救连起来",
          "tag": "独立解决问题",
          "scenario": "林没赶上公交。他记得自己为什么折回家，车票和到站时拍的照片还能帮他想起两个钟点。",
          "speakingFocus": "באוטובוס הבא（搭下一班车）",
          "listenQuestion": "听人讲一段 חוויה（经历）时，留意 כשהגעתי（我到的时候）之后讲的是亲眼看见的事，还是根据车票作的推测。听到 בסוף（最后），再补上下一步的安排。",
          "activeVocab": [
            {
              "hebrew": "באוטובוס הבא",
              "unpointed": "באוטובוס הבא",
              "meaningZh": "搭下一班车",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "מועד יציאה",
              "unpointed": "מועד יציאה",
              "meaningZh": "发车时间",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "לא הבאתי בחשבון",
              "unpointed": "לא הבאתי בחשבון",
              "meaningZh": "没算进去",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "达尼",
              "hebrew": "מה לכתוב לרות שמחכה לנו?",
              "unpointed": "מה לכתוב לרות שמחכה לנו?",
              "meaningZh": "给等我们的鲁特写什么？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "שפספסנו את האוטובוס ושנגיע באוטובוס הבא. רגע, אבדוק מתי הוא יוצא.",
              "unpointed": "שפספסנו את האוטובוס ושנגיע באוטובוס הבא. רגע, אבדוק מתי הוא יוצא.",
              "meaningZh": "说我们没赶上，坐下一班来。等一下，我查查它几点开。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "ומה אם רות תציע לחכות לנו ברכב?",
              "unpointed": "ומה אם רות תציע לחכות לנו ברכב?",
              "meaningZh": "如果鲁特说开车等我们呢？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "נעדכן אותה שאנחנו עדיין בתחנה ונשאל מאיפה נוח לה לאסוף אותנו.",
              "unpointed": "נעדכן אותה שאנחנו עדיין בתחנה ונשאל מאיפה נוח לה לאסוף אותנו.",
              "meaningZh": "告诉她我们仍在车站，问她从哪里接方便。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　把照片改成八点零八分，原来的叙述还能成立吗",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "hebrew": "אז הגעת שתי דקות אחרי היציאה?",
              "unpointed": "אז הגעת שתי דקות אחרי היציאה?",
              "meaningZh": "所以你在发车两分钟后到？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לפי התמונה החדשה הגעתי דווקא לפני שמונה ועשרה.",
              "unpointed": "לפי התמונה החדשה הגעתי דווקא לפני שמונה ועשרה.",
              "meaningZh": "按新照片，我其实在八点十分之前到了。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "ואז איך פספסת?",
              "unpointed": "ואז איך פספסת?",
              "meaningZh": "那怎么错过了？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "אני עוד לא יודע. צריך לברר אם חיכיתי ברציף הנכון.",
              "unpointed": "אני עוד לא יודע. צריך לברר אם חיכיתי ברציף הנכון.",
              "meaningZh": "还不知道。得问问我是否在正确站台等车。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　请接待人留位到几点",
          "thirdDialogue": [
            {
              "speaker": "林",
              "hebrew": "הייתי אמור לצאת בתשע וחמש. בתשע ושבע הרציף כבר היה ריק.",
              "unpointed": "הייתי אמור לצאת בתשע וחמש. בתשע ושבע הרציף כבר היה ריק.",
              "meaningZh": "我原本应乘九点零五的车。九点零七站台已经空了。",
              "isLearner": false
            },
            {
              "speaker": "接待人",
              "hebrew": "ומה תעשה עכשיו כדי להגיע אלינו?",
              "unpointed": "ומה תעשה עכשיו כדי להגיע אלינו?",
              "meaningZh": "你现在打算怎么过来？",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "יש עוד נסיעה בתשע ועשרים וחמש. אפשר לשמור לי את המקום?",
              "unpointed": "יש עוד נסיעה בתשע ועשרים וחמש. אפשר לשמור לי את המקום?",
              "meaningZh": "九点二十五还有一班。能给我留位吗？",
              "isLearner": false
            },
            {
              "speaker": "接待人",
              "hebrew": "עד איזו שעה לשמור לך מקום? אתה כבר יודע מתי תגיע?",
              "unpointed": "עד איזו שעה לשמור לך מקום? אתה כבר יודע מתי תגיע?",
              "meaningZh": "给你留到几点？你知道大概什么时候能到吗？",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "את שעת ההגעה עוד לא בדקתי. אשאל את הנהג ואשלח עדכון.",
              "unpointed": "את שעת ההגעה עוד לא בדקתי. אשאל את הנהג ואשלח עדכון.",
              "meaningZh": "还没查到达时间。我问完司机再发消息告诉你。",
              "isLearner": false
            },
            {
              "speaker": "接待人",
              "hebrew": "בסדר, אני יכול לשמור לך מקום עד עשר. תכתוב לי כשתדע.",
              "unpointed": "בסדר, אני יכול לשמור לך מקום עד עשר. תכתוב לי כשתדע.",
              "meaningZh": "好，我能给你留到十点。等你知道到达时间，发消息告诉我。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "接待人只看「最晚留到 10:00」。乘客先说自己错过原班车，再暗选司机给的新到达时刻 09:50 或 10:05。接待人问清到达时刻，决定继续留位还是改约时间。",
          "transferTask": "车票上是 09:05，站台照片拍于 09:07，下一班车 09:25 发车。说说为什么折回家、到站时看见了什么、接下来怎么办。接待人只听你的消息，判断还需要追问什么才能替你留位。",
          "transferReference": "接待人：בסדר, אני יכול לשמור לך מקום עד עשר. תכתוב לי כשתדע.\n好，我能给你留到十点。等你知道到达时间，发消息告诉我。",
          "grammarNote": "听人讲一段 חוויה（经历）时，留意 כשהגעתי（我到的时候）之后讲的是亲眼看见的事，还是根据车票作的推测。听到 בסוף（最后），再补上下一步的安排。",
          "challengePrompt": "哪一项是本课表达「搭下一班车」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "באוטובוס הבא",
              "meaningZh": "搭下一班车",
              "isCorrect": true
            },
            {
              "hebrew": "כשהגעתי",
              "meaningZh": "我到时",
              "isCorrect": false
            },
            {
              "hebrew": "כבר יצא",
              "meaningZh": "已经开走",
              "isCorrect": false
            }
          ]
        }
      ]
    },
    {
      "id": "b1-u02",
      "number": 2,
      "title": "计划遇到变化",
      "summary": "鲁特要在十点前到博物馆。直达线停运，坐八路到市场后，可以步行，也可以再换车。",
      "coreWords": [
        {
          "hebrew": "ביטול",
          "unpointed": "ביטול",
          "meaningZh": "取消",
          "transliteration": ""
        },
        {
          "hebrew": "מעקף",
          "unpointed": "מעקף",
          "meaningZh": "绕行",
          "transliteration": ""
        },
        {
          "hebrew": "במקום",
          "unpointed": "במקום",
          "meaningZh": "代替",
          "transliteration": ""
        },
        {
          "hebrew": "להספיק",
          "unpointed": "להספיק",
          "meaningZh": "来得及",
          "transliteration": ""
        },
        {
          "hebrew": "בתנאי ש־",
          "unpointed": "בתנאי ש־",
          "meaningZh": "在……条件下",
          "transliteration": ""
        }
      ],
      "keyExpressions": [
        "听到 שינוי（变更）或 ביטול（取消）时，先听是哪个方向、哪个时段。遇到 אפשרות אחרת（别的走法），分清对方报的是发车还是到馆时间。"
      ],
      "unitTask": "从停运通知与口头说明中找到可行新路线",
      "materialA": {
        "title": "材料甲",
        "hebrew": "הודעה: קו 6 לא יפעל בין 08:00 ל־11:00. קו 8 יוצא מהתחנה המרכזית ב־09:00 ומגיע לשוק ב־09:25.",
        "unpointed": "הודעה: קו 6 לא יפעל בין 08:00 ל־11:00. קו 8 יוצא מהתחנה המרכזית ב־09:00 ומגיע לשוק ב־09:25."
      },
      "materialB": {
        "title": "材料乙",
        "hebrew": "נהג: מהשוק אפשר ללכת עשרים דקות או לחכות לקו 3 שמגיע למוזיאון ב־10:10.",
        "unpointed": "נהג: מהשוק אפשר ללכת עשרים דקות או לחכות לקו 3 שמגיע למוזיאון ב־10:10."
      },
      "lessons": [
        {
          "id": "b1-05",
          "number": 5,
          "title": "停运的是哪一段时间",
          "tag": "独立解决问题",
          "scenario": "鲁特要在十点前到博物馆。直达线停运，坐八路到市场后，可以步行，也可以再换车。",
          "speakingFocus": "לא יפעל（将停运）",
          "listenQuestion": "听到 שינוי（变更）或 ביטול（取消）时，先听是哪个方向、哪个时段。遇到 אפשרות אחרת（别的走法），分清对方报的是发车还是到馆时间。",
          "activeVocab": [
            {
              "hebrew": "לא יפעל",
              "unpointed": "לא יפעל",
              "meaningZh": "将停运",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "כיוון",
              "unpointed": "כיוון",
              "meaningZh": "方向",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "איפה מחליפים",
              "unpointed": "איפה מחליפים",
              "meaningZh": "在哪里换乘",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "כל הקווים בוטלו?",
              "unpointed": "כל הקווים בוטלו?",
              "meaningZh": "所有线路都停了吗？",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "רק קו שש, משמונה עד אחת עשרה. קו שמונה נוסע כרגיל.",
              "unpointed": "רק קו שש, משמונה עד אחת עשרה. קו שמונה נוסע כרגיל.",
              "meaningZh": "只有六路，八点停到十一点。八路照常运行。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "אם נחזור אחרי אחת עשרה, נוכל לסמוך על קו שש?",
              "unpointed": "אם נחזור אחרי אחת עשרה, נוכל לסמוך על קו שש?",
              "meaningZh": "十一点以后回来就能坐六路吗？",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "זו שעת הסיום המתוכננת. כדאי לבדוק עדכון לפני החזרה.",
              "unpointed": "זו שעת הסיום המתוכננת. כדאי לבדוק עדכון לפני החזרה.",
              "meaningZh": "那是预计结束时间，返程前最好查一下最新通知。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　通告只有一个方向停运",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "גם בחזרה מהמוזיאון נצטרך להחליף?",
              "unpointed": "גם בחזרה מהמוזיאון נצטרך להחליף?",
              "meaningZh": "从博物馆回来也要换车吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כתוב שרק הנסיעות לכיוון המוזיאון בוטלו.",
              "unpointed": "כתוב שרק הנסיעות לכיוון המוזיאון בוטלו.",
              "meaningZh": "通告上写着只有开往博物馆方向的班次停运。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "אז בחזור אחפש קו שש?",
              "unpointed": "אז בחזור אחפש קו שש?",
              "meaningZh": "那回程找六路吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כן, אבל תבדוק את שעת היציאה שלו. היא לא מצוינת בהודעה.",
              "unpointed": "כן, אבל תבדוק את שעת היציאה שלו. היא לא מצוינת בהודעה.",
              "meaningZh": "对，但要查它的发车时间，通告里没写。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　九点能坐回程的六路吗",
          "thirdDialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "כתוב שקו שש לא פועל בבוקר. גם מהשוק חזרה?",
              "unpointed": "כתוב שקו שש לא פועל בבוקר. גם מהשוק חזרה?",
              "meaningZh": "写着六路早上停运。从市场回程也停吗？",
              "isLearner": false
            },
            {
              "speaker": "站务员",
              "hebrew": "רק הנסיעות לכיוון השוק בוטלו.",
              "unpointed": "רק הנסיעות לכיוון השוק בוטלו.",
              "meaningZh": "只停开往市场方向的班次。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "אז בדרך חזרה אפשר לקחת שש גם בתשע?",
              "unpointed": "אז בדרך חזרה אפשר לקחת שש גם בתשע?",
              "meaningZh": "那回程九点能坐六路吗？",
              "isLearner": false
            },
            {
              "speaker": "站务员",
              "hebrew": "ההפסקה לא חלה בכיוון הזה. צריך עדיין לבדוק מתי יש נסיעה.",
              "unpointed": "ההפסקה לא חלה בכיוון הזה. צריך עדיין לבדוק מתי יש נסיעה.",
              "meaningZh": "这个方向不在停运范围，但还要查几点有车。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "ואם ארצה לצאת לשוק בתשע?",
              "unpointed": "ואם ארצה לצאת לשוק בתשע?",
              "meaningZh": "如果我九点要去市场呢？",
              "isLearner": false
            },
            {
              "speaker": "站务员",
              "hebrew": "בכיוון הזה תצטרכי חלופה, למשל קו שמונה.",
              "unpointed": "בכיוון הזה תצטרכי חלופה, למשל קו שמונה.",
              "meaningZh": "那个方向得换别的车，比如八路。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "值班员看通知「קו 6 לא יפעל לכיוון השוק בין 09:00 ל־10:30」。乘客暗选「09:30 去市场」或「09:30 从市场回来」，先说打算再问是否要换车。通知里没写具体班次，可以接着问哪里能查到。",
          "transferTask": "把通知里的方向改成 לכיוון התחנה（开往车站），保持停运时段不变。听者说明九点半去市场和去车站的人分别该查什么。",
          "transferReference": "站务员：בכיוון הזה תצטרכי חלופה, למשל קו שמונה.\n那个方向得换别的车，比如八路。",
          "grammarNote": "听到 שינוי（变更）或 ביטול（取消）时，先听是哪个方向、哪个时段。遇到 אפשרות אחרת（别的走法），分清对方报的是发车还是到馆时间。",
          "challengePrompt": "哪一项是本课表达「将停运」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "מגיע ל־",
              "meaningZh": "到达",
              "isCorrect": false
            },
            {
              "hebrew": "בתנאי שנוכל",
              "meaningZh": "条件是我们能",
              "isCorrect": false
            },
            {
              "hebrew": "לא יפעל",
              "meaningZh": "将停运",
              "isCorrect": true
            }
          ]
        },
        {
          "id": "b1-06",
          "number": 6,
          "title": "问出换车的实际到达时间",
          "tag": "独立解决问题",
          "scenario": "鲁特要在十点前到博物馆。直达线停运，坐八路到市场后，可以步行，也可以再换车。",
          "speakingFocus": "מגיע ל־（到达）",
          "listenQuestion": "听到 שינוי（变更）或 ביטול（取消）时，先听是哪个方向、哪个时段。遇到 אפשרות אחרת（别的走法），分清对方报的是发车还是到馆时间。",
          "activeVocab": [
            {
              "hebrew": "מגיע ל־",
              "unpointed": "מגיע ל־",
              "meaningZh": "到达",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "תלוי ב־",
              "unpointed": "תלוי ב־",
              "meaningZh": "取决于",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "לא יפעל",
              "unpointed": "לא יפעל",
              "meaningZh": "将停运",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "כמה זמן נחכה בשוק?",
              "unpointed": "כמה זמן נחכה בשוק?",
              "meaningZh": "在市场要等多久？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "זה תלוי בקו שלוש. הוא מגיע למוזיאון בעשר ועשרה.",
              "unpointed": "זה תלוי בקו שלוש. הוא מגיע למוזיאון בעשר ועשרה.",
              "meaningZh": "要看三路车。它十点十分到博物馆。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "ואתה יודע באיזו שעה הוא יוצא מהשוק?",
              "unpointed": "ואתה יודע באיזו שעה הוא יוצא מהשוק?",
              "meaningZh": "那你知道它几点从市场开吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "רק זמני ההגעה אצלי. בתחנה יש לוח יציאות.",
              "unpointed": "רק זמני ההגעה אצלי. בתחנה יש לוח יציאות.",
              "meaningZh": "我手里只有到达时间，站上有发车表。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　换乘间隔看似够，站台却不在一起",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "האוטובוס הבא יוצא ב־09:30. יש לנו חמש דקות, נכון?",
              "unpointed": "האוטובוס הבא יוצא ב־09:30. יש לנו חמש דקות, נכון?",
              "meaningZh": "下一趟 09:30 开，我们有五分钟换乘，对吗？",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "לפי הלוח כן, אבל התחנה של קו שלוש מעבר לכביש.",
              "unpointed": "לפי הלוח כן, אבל התחנה של קו שלוש מעבר לכביש.",
              "meaningZh": "照时刻表算是这样，不过三路的站牌在马路对面。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "אז נבדוק כמה זמן לוקח לחצות. יש מעבר קרוב?",
              "unpointed": "אז נבדוק כמה זמן לוקח לחצות. יש מעבר קרוב?",
              "meaningZh": "那得看看过马路要多久，附近有过街处吗？",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "יש ליד המאפייה. אם לא נספיק, נוכל ללכת ברגל למוזיאון.",
              "unpointed": "יש ליד המאפייה. אם לא נספיק, נוכל ללכת ברגל למוזיאון.",
              "meaningZh": "面包店旁有。咱们要是赶不上，还可以走到博物馆。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　下了八路车，要去哪里等三路",
          "thirdDialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "קו שמונה מגיע לשוק בתשע ועשרים וחמש. אז אני עולה מיד על שלוש?",
              "unpointed": "קו שמונה מגיע לשוק בתשע ועשרים וחמש. אז אני עולה מיד על שלוש?",
              "meaningZh": "八路九点二十五到市场，我就马上换三路吗？",
              "isLearner": false
            },
            {
              "speaker": "司机",
              "hebrew": "לא בהכרח. השעה עשר ועשר היא שעת ההגעה למוזיאון.",
              "unpointed": "לא בהכרח. השעה עשר ועשר היא שעת ההגעה למוזיאון.",
              "meaningZh": "不一定。十点十分是到达博物馆的时间。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "באיזו שעה קו שלוש יוצא מהשוק?",
              "unpointed": "באיזו שעה קו שלוש יוצא מהשוק?",
              "meaningZh": "三路几点从市场开？",
              "isLearner": false
            },
            {
              "speaker": "司机",
              "hebrew": "לפי הלוח הוא יוצא מהשוק בתשע וחמישים.",
              "unpointed": "לפי הלוח הוא יוצא מהשוק בתשע וחמישים.",
              "meaningZh": "按时刻表，它九点五十从市场发车。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "אז אחכה עשרים וחמש דקות. איפה עומדים?",
              "unpointed": "אז אחכה עשרים וחמש דקות. איפה עומדים?",
              "meaningZh": "那要等二十五分钟，去哪里等？",
              "isLearner": false
            },
            {
              "speaker": "司机",
              "hebrew": "בצד השני של השוק. כדאי לעבור לשם כשאת יורדת.",
              "unpointed": "בצד השני של השוק. כדאי לעבור לשם כשאת יורדת.",
              "meaningZh": "在市场另一边。你下车就可以过去。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "旅客只知道八路 09:25 到市场。司机暗选一班三路：「09:40 从市场开，10:00 到博物馆」或「09:50 开，10:10 到」。旅客问出要等多久、几点到馆，再替同行人记下三个钟点。",
          "transferTask": "区分车辆到达终点和从市场出发的时间。如果根据手头材料算不出要等多少分钟，就向司机补问具体班次。",
          "transferReference": "司机：בצד השני של השוק. כדאי לעבור לשם כשאת יורדת.\n在市场另一边。你下车就可以过去。",
          "grammarNote": "听到 שינוי（变更）或 ביטול（取消）时，先听是哪个方向、哪个时段。遇到 אפשרות אחרת（别的走法），分清对方报的是发车还是到馆时间。",
          "challengePrompt": "哪一项是本课表达「到达」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "לבדוק אם",
              "meaningZh": "查明是否",
              "isCorrect": false
            },
            {
              "hebrew": "מגיע ל־",
              "meaningZh": "到达",
              "isCorrect": true
            },
            {
              "hebrew": "בתנאי שנוכל",
              "meaningZh": "条件是我们能",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-07",
          "number": 7,
          "title": "把能走路这个条件说出来",
          "tag": "独立解决问题",
          "scenario": "鲁特要在十点前到博物馆。直达线停运，坐八路到市场后，可以步行，也可以再换车。",
          "speakingFocus": "בתנאי שנוכל（条件是我们能）",
          "listenQuestion": "听到 שינוי（变更）或 ביטול（取消）时，先听是哪个方向、哪个时段。遇到 אפשרות אחרת（别的走法），分清对方报的是发车还是到馆时间。",
          "activeVocab": [
            {
              "hebrew": "בתנאי שנוכל",
              "unpointed": "בתנאי שנוכל",
              "meaningZh": "条件是我们能",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "עשרים דקות",
              "unpointed": "עשרים דקות",
              "meaningZh": "二十分钟",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "מגיע ל־",
              "unpointed": "מגיע ל־",
              "meaningZh": "到达",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "אם נלך מהשוק, נספיק?",
              "unpointed": "אם נלך מהשוק, נספיק?",
              "meaningZh": "从市场走路来得及吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כן, נגיע בתשע ארבעים וחמש, בתנאי שנוכל ללכת עשרים דקות.",
              "unpointed": "כן, נגיע בתשע ארבעים וחמש, בתנאי שנוכל ללכת עשרים דקות.",
              "meaningZh": "来得及，九点四十五到，前提是能走二十分钟。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "דני הולך עם מזוודה. הוא יעמוד בקצב?",
              "unpointed": "דני הולך עם מזוודה. הוא יעמוד בקצב?",
              "meaningZh": "达尼还拖着行李箱，走这么快他跟得上吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "נשאל אותו. אם לא, נעדכן את המוזיאון ולא נבטיח הגעה לפני עשר.",
              "unpointed": "נשאל אותו. אם לא, נעדכן את המוזיאון ולא נבטיח הגעה לפני עשר.",
              "meaningZh": "问问他。不行就通知博物馆，不承诺十点前到。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　入口更换导致步行估时失效",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "אמרו שעשרים דקות מספיקות. למה לצאת מוקדם יותר?",
              "unpointed": "אמרו שעשרים דקות מספיקות. למה לצאת מוקדם יותר?",
              "meaningZh": "说二十分钟够了，为什么还要早走？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "זה היה עד השער המערבי. היום נכנסים רק ממזרח.",
              "unpointed": "זה היה עד השער המערבי. היום נכנסים רק ממזרח.",
              "meaningZh": "那是到西门的时间。今天只能从东面进。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "כמה זמן נוסף צריך?",
              "unpointed": "כמה זמן נוסף צריך?",
              "meaningZh": "还要多走多久？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "עוד עשר דקות. עם ההגעה לשוק ב־09:25 נהיה שם ב־09:55.",
              "unpointed": "עוד עשר דקות. עם ההגעה לשוק ב־09:25 נהיה שם ב־09:55.",
              "meaningZh": "再加十分钟。09:25 到市场，09:55 到那儿。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　拖着行李在哪个门见",
          "thirdDialogue": [
            {
              "speaker": "达尼",
              "hebrew": "עם המזוודה אני יכול ללכת בערך עשר דקות. כמה רחוק השער המזרחי מהשוק?",
              "unpointed": "עם המזוודה אני יכול ללכת בערך עשר דקות. כמה רחוק השער המזרחי מהשוק?",
              "meaningZh": "拖着箱子我大概只能走十分钟。市场离东门多远？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "חצי שעה ברגל. אם נרד בשוק בתשע ועשרים וחמש, נגיע בחמש לעשר.",
              "unpointed": "חצי שעה ברגל. אם נרד בשוק בתשע ועשרים וחמש, נגיע בחמש לעשר.",
              "meaningZh": "要走半小时。九点二十五在市场下车的话，九点五十五到。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "זה רחוק מדי בשבילי. מה עם קו שלוש?",
              "unpointed": "זה רחוק מדי בשבילי. מה עם קו שלוש?",
              "meaningZh": "我走不了那么远。坐三路呢？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "הוא מגיע למוזיאון בעשר ועשר. אשאל באיזה שער הוא עוצר.",
              "unpointed": "הוא מגיע למוזיאון בעשר ועשר. אשאל באיזה שער הוא עוצר.",
              "meaningZh": "十点十分到博物馆。我问问停哪个门。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "שאלתי את הנהג. הוא עוצר ליד השער המזרחי.",
              "unpointed": "שאלתי את הנהג. הוא עוצר ליד השער המזרחי.",
              "meaningZh": "我问过司机了，就停在东门旁。",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "אז ניסע איתו. דני, תוכל לכתוב לרות? היא מחכה לנו בשער המערבי.",
              "unpointed": "אז ניסע איתו. דני, תוכל לכתוב לרות? היא מחכה לנו בשער המערבי.",
              "meaningZh": "那就坐三路。达尼，你能给鲁特发条消息吗？她在西门等我们。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "בטח. ״רות, נגיע בקו שלוש בעשר ועשר. תוכלי לפגוש אותנו בשער המזרחי?״",
              "unpointed": "בטח. ״רות, נגיע בקו שלוש בעשר ועשר. תוכלי לפגוש אותנו בשער המזרחי?״",
              "meaningZh": "好。「鲁特，我们坐三路，十点十分到。你能来东门接我们吗？」",
              "isLearner": false
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "司机暗选「东门下车，步行两分钟」或「西门下车，步行八分钟」。达尼带着行李，最多能走十分钟。先问清到哪一门、还要走多久，再给等在东门的朋友发消息约碰面处。",
          "transferTask": "在两条线路旁写下到达钟点。搭档临时说不能久走，说明原方案哪一步行不通，并询问替代交通方式。",
          "transferReference": "林：אז ניסע איתו. דני, תוכל לכתוב לרות? היא מחכה לנו בשער המערבי.\n那就坐三路。达尼，你能给鲁特发条消息吗？她在西门等我们。",
          "grammarNote": "听到 שינוי（变更）或 ביטול（取消）时，先听是哪个方向、哪个时段。遇到 אפשרות אחרת（别的走法），分清对方报的是发车还是到馆时间。",
          "challengePrompt": "哪一项是本课表达「条件是我们能」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "בתנאי שנוכל",
              "meaningZh": "条件是我们能",
              "isCorrect": true
            },
            {
              "hebrew": "לבדוק אם",
              "meaningZh": "查明是否",
              "isCorrect": false
            },
            {
              "hebrew": "לא יפעל",
              "meaningZh": "将停运",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-08",
          "number": 8,
          "title": "给迟出门的人另留一条路",
          "tag": "独立解决问题",
          "scenario": "鲁特要在十点前到博物馆。直达线停运，坐八路到市场后，可以步行，也可以再换车。",
          "speakingFocus": "לבדוק אם（查明是否）",
          "listenQuestion": "听到 שינוי（变更）或 ביטול（取消）时，先听是哪个方向、哪个时段。遇到 אפשרות אחרת（别的走法），分清对方报的是发车还是到馆时间。",
          "activeVocab": [
            {
              "hebrew": "לבדוק אם",
              "unpointed": "לבדוק אם",
              "meaningZh": "查明是否",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "חזר לפעול",
              "unpointed": "חזר לפעול",
              "meaningZh": "恢复运行",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "בתנאי שנוכל",
              "unpointed": "בתנאי שנוכל",
              "meaningZh": "条件是我们能",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "hebrew": "מה תציעי למי שיוצא רק באחת עשרה?",
              "unpointed": "מה תציעי למי שיוצא רק באחת עשרה?",
              "meaningZh": "十一点才出门的人怎么走？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "קודם שיבדוק אם קו שש חזר לפעול. אם לא, שייקח את קו שמונה.",
              "unpointed": "קודם שיבדוק אם קו שש חזר לפעול. אם לא, שייקח את קו שמונה.",
              "meaningZh": "先查六路是否已恢复。还没恢复就乘八路。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "מה לכתוב אם עדיין לא פורסם עדכון?",
              "unpointed": "מה לכתוב אם עדיין לא פורסם עדכון?",
              "meaningZh": "如果还没有发布更新，该怎么写？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "״שש אמור לחזור באחת עשרה. אם הוא עוד לא נוסע, קח שמונה עד השוק״.",
              "unpointed": "״שש אמור לחזור באחת עשרה. אם הוא עוד לא נוסע, קח שמונה עד השוק״.",
              "meaningZh": "「六路预计十一点恢复。如果还没开，就坐八路到市场。」",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　今天提前恢复通车，首班六路十点才开",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "חזרו לנסוע בקו שש?",
              "unpointed": "חזרו לנסוע בקו שש?",
              "meaningZh": "六路恢复了吗？",
              "isLearner": false
            },
            {
              "speaker": "司机",
              "hebrew": "כן, אבל הוא יוצא רק בעשר. מתי אתם צריכים להגיע?",
              "unpointed": "כן, אבל הוא יוצא רק בעשר. מתי אתם צריכים להגיע?",
              "meaningZh": "恢复了，但十点才发车。你们几点前得赶到？",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "לפני עשר. אם כך נלך מהשוק.",
              "unpointed": "לפני עשר. אם כך נלך מהשוק.",
              "meaningZh": "十点前。那我们从市场走过去。",
              "isLearner": false
            },
            {
              "speaker": "司机",
              "hebrew": "רדו כאן; השביל למוזיאון מצד ימין.",
              "unpointed": "רדו כאן; השביל למוזיאון מצד ימין.",
              "meaningZh": "就在这儿下车，通往博物馆的小路在右边。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　给十一点才出门的朋友查班次",
          "thirdDialogue": [
            {
              "speaker": "达尼",
              "hebrew": "אני יוצא רק באחת עשרה. גם אני צריך לעבור בשוק?",
              "unpointed": "אני יוצא רק באחת עשרה. גם אני צריך לעבור בשוק?",
              "meaningZh": "我十一点才走，也要经市场换车吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לפי ההודעה קו שש אמור לחזור באחת עשרה. עוד לא בדקתי מתי האוטובוס הראשון יוצא.",
              "unpointed": "לפי ההודעה קו שש אמור לחזור באחת עשרה. עוד לא בדקתי מתי האוטובוס הראשון יוצא.",
              "meaningZh": "通知说六路预计十一点恢复。我还没查恢复后的头班车几点开。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "ואם אגיע לתחנה והוא עוד לא נוסע?",
              "unpointed": "ואם אגיע לתחנה והוא עוד לא נוסע?",
              "meaningZh": "我到站时如果还没恢复呢？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "תוכל לקחת את קו שמונה. לשלוח לך את השעות?",
              "unpointed": "תוכל לקחת את קו שמונה. לשלוח לך את השעות?",
              "meaningZh": "你可以坐八路。要我把班次发给你吗？",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "כן, אני רוצה לדעת אם אספיק להגיע למוזיאון עד שתים עשרה.",
              "unpointed": "כן, אני רוצה לדעת אם אספיק להגיע למוזיאון עד שתים עשרה.",
              "meaningZh": "好，我想知道能不能赶在十二点前到博物馆。",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "אבדוק מתי יש קו שמונה אחרי אחת עשרה וכמה זמן ייקח לך מהשוק.",
              "unpointed": "אבדוק מתי יש קו שמונה אחרי אחת עשרה וכמה זמן ייקח לך מהשוק.",
              "meaningZh": "我查查十一点以后几点有八路，再看看你从市场出发还要多久。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "一位旅客九点在总站上车，要在十点前到馆。另一位十一点才到总站，要在十二点前到馆。站务员另有一条消息「六路延至中午恢复。八路的晚一班 11:05 发车，11:30 到市场」。旅客分别说明自己的情况，站务员结合材料甲、乙，各回一条能照着走的留言。",
          "transferTask": "给九点出发者和十一点出发者分别录一条留言。彼此不能看图，只凭留言选路线，并指出哪项信息仍待确认。",
          "transferReference": "林：אבדוק מתי יש קו שמונה אחרי אחת עשרה וכמה זמן ייקח לך מהשוק.\n我查查十一点以后几点有八路，再看看你从市场出发还要多久。",
          "grammarNote": "听到 שינוי（变更）或 ביטול（取消）时，先听是哪个方向、哪个时段。遇到 אפשרות אחרת（别的走法），分清对方报的是发车还是到馆时间。",
          "challengePrompt": "哪一项是本课表达「查明是否」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "לא יפעל",
              "meaningZh": "将停运",
              "isCorrect": false
            },
            {
              "hebrew": "מגיע ל־",
              "meaningZh": "到达",
              "isCorrect": false
            },
            {
              "hebrew": "לבדוק אם",
              "meaningZh": "查明是否",
              "isCorrect": true
            }
          ]
        }
      ]
    },
    {
      "id": "b1-u03",
      "number": 3,
      "title": "说清问题并求助",
      "summary": "服务台收到一句「用不了」。林要把它写成别人能接手的问题说明。",
      "coreWords": [
        {
          "hebrew": "תקלה",
          "unpointed": "תקלה",
          "meaningZh": "故障",
          "transliteration": ""
        },
        {
          "hebrew": "חיבור",
          "unpointed": "חיבור",
          "meaningZh": "连接",
          "transliteration": ""
        },
        {
          "hebrew": "רמקול",
          "unpointed": "רמקול",
          "meaningZh": "扬声器",
          "transliteration": ""
        },
        {
          "hebrew": "ניסיתי",
          "unpointed": "ניסיתי",
          "meaningZh": "我试过",
          "transliteration": ""
        },
        {
          "hebrew": "עדיין",
          "unpointed": "עדיין",
          "meaningZh": "仍然",
          "transliteration": ""
        }
      ],
      "keyExpressions": [
        "听到 תקלה（故障），留意说话人试过哪些设备、换了哪一样才有声音。听到 תיקון（维修）和 דחוף（紧急），再记下哪节课会受影响。"
      ],
      "unitTask": "给工作人员写消息，再回应对方的澄清问题",
      "materialA": {
        "title": "材料甲",
        "hebrew": "מסך הכיתה עובד. אין קול בסרט. באוזניות יש קול.",
        "unpointed": "מסך הכיתה עובד. אין קול בסרט. באוזניות יש קול."
      },
      "materialB": {
        "title": "材料乙",
        "hebrew": "לין: ניסיתי סרט נוסף. גם בו שומעים רק באוזניות. מחר בשמונה יש שיעור.",
        "unpointed": "לין: ניסיתי סרט נוסף. גם בו שומעים רק באוזניות. מחר בשמונה יש שיעור."
      },
      "lessons": [
        {
          "id": "b1-09",
          "number": 9,
          "title": "让接线员听明白哪里用不了",
          "tag": "独立解决问题",
          "scenario": "服务台收到一句「用不了」。林要把它写成别人能接手的问题说明。",
          "speakingFocus": "אין קול（没声音）",
          "listenQuestion": "听到 תקלה（故障），留意说话人试过哪些设备、换了哪一样才有声音。听到 תיקון（维修）和 דחוף（紧急），再记下哪节课会受影响。",
          "activeVocab": [
            {
              "hebrew": "אין קול",
              "unpointed": "אין קול",
              "meaningZh": "没声音",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "תמונה",
              "unpointed": "תמונה",
              "meaningZh": "画面",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "יש בעיה",
              "unpointed": "יש בעיה",
              "meaningZh": "有个问题",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "接线员",
              "hebrew": "כשאתה אומר שזה לא עובד, אין תמונה?",
              "unpointed": "כשאתה אומר שזה לא עובד, אין תמונה?",
              "meaningZh": "你说用不了，是没有画面吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "רואים את הסרט, אבל לא שומעים כלום מהרמקולים.",
              "unpointed": "רואים את הסרט, אבל לא שומעים כלום מהרמקולים.",
              "meaningZh": "视频看得见，但扬声器一点声音也没有。",
              "isLearner": true
            },
            {
              "speaker": "接线员",
              "hebrew": "ובאוזניות שומעים?",
              "unpointed": "ובאוזניות שומעים?",
              "meaningZh": "戴耳机能听见吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כן. תוכלו לבדוק את החיבור לרמקולים?",
              "unpointed": "כן. תוכלו לבדוק את החיבור לרמקולים?",
              "meaningZh": "能听见。你们能看看扬声器的连接吗？",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　同事用的是另一台设备",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "אולי ננסה את המחשב שלי?",
              "unpointed": "אולי ננסה את המחשב שלי?",
              "meaningZh": "要不要用我的电脑试试？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "מה קורה כשאת מחברת אותו לאותו מסך?",
              "unpointed": "מה קורה כשאת מחברת אותו לאותו מסך?",
              "meaningZh": "把你的连到同一块屏幕会怎样？",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "אצלי דווקא יש קול ותמונה.",
              "unpointed": "אצלי דווקא יש קול ותמונה.",
              "meaningZh": "我这台声音和画面都有。",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "אז אגיד לתמיכה שאצלך הכול עובד, ואצלי יש רק תמונה.",
              "unpointed": "אז אגיד לתמיכה שאצלך הכול עובד, ואצלי יש רק תמונה.",
              "meaningZh": "那我告诉技术支持，你那台一切正常，我这台只有画面。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　菜单看得见，影片没画面",
          "thirdDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "שומעים את הסרט, אבל המסך שחור.",
              "unpointed": "שומעים את הסרט, אבל המסך שחור.",
              "meaningZh": "视频听得见声音，但屏幕是黑的。",
              "isLearner": false
            },
            {
              "speaker": "接线员",
              "hebrew": "גם כשאת פותחת את התפריט?",
              "unpointed": "גם כשאת פותחת את התפריט?",
              "meaningZh": "你打开菜单时也是黑的吗？",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "לא, את התפריט אני רואה. רק התמונה בסרט נעלמת.",
              "unpointed": "לא, את התפריט אני רואה. רק התמונה בסרט נעלמת.",
              "meaningZh": "不，菜单看得见，只是影片画面消失了。",
              "isLearner": false
            },
            {
              "speaker": "接线员",
              "hebrew": "ניסית לפתוח סרט אחר?",
              "unpointed": "ניסית לפתוח סרט אחר?",
              "meaningZh": "试过另一部影片吗？",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "כן, בשני רואים תמונה ושומעים קול.",
              "unpointed": "כן, בשני רואים תמונה ושומעים קול.",
              "meaningZh": "试了，另一部有声有画。",
              "isLearner": false
            },
            {
              "speaker": "接线员",
              "hebrew": "אז אכתוב שהבעיה מופיעה בסרט הראשון. תרצי שנבדוק אותו לפני השיעור?",
              "unpointed": "אז אכתוב שהבעיה מופיעה בסרט הראשון. תרצי שנבדוק אותו לפני השיעור?",
              "meaningZh": "我记为只在第一部出现，需要课前检查吗？",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "כן. אשלח את שמו ואשתמש בשני בינתיים.",
              "unpointed": "כן. אשלח את שמו ואשתמש בשני בינתיים.",
              "meaningZh": "需要。我发片名给你，先用第二部上课。",
              "isLearner": false
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "教师暗选「只有第一个视频没声音，第二个正常」或「两个视频扬声器都没声，戴耳机有声」。先只报最先发现的问题。接线员问清其他设备或视频的表现，记下下一步查什么。",
          "transferTask": "列出正常的两项与异常的一项。换成「יש קול, אין תמונה」（有声音没画面），只凭描述让接线员选对故障栏。",
          "transferReference": "接线员：אז אכתוב שהבעיה מופיעה בסרט הראשון. תרצי שנבדוק אותו לפני השיעור?\n我记为只在第一部出现，需要课前检查吗？",
          "grammarNote": "听到 תקלה（故障），留意说话人试过哪些设备、换了哪一样才有声音。听到 תיקון（维修）和 דחוף（紧急），再记下哪节课会受影响。",
          "challengePrompt": "哪一项是本课表达「没声音」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "זה דחוף כי",
              "meaningZh": "着急是因为",
              "isCorrect": false
            },
            {
              "hebrew": "אין קול",
              "meaningZh": "没声音",
              "isCorrect": true
            },
            {
              "hebrew": "ניסיתי שוב",
              "meaningZh": "又试了一次",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-10",
          "number": 10,
          "title": "不要重复做过的测试",
          "tag": "独立解决问题",
          "scenario": "服务台收到一句「用不了」。林要把它写成别人能接手的问题说明。",
          "speakingFocus": "ניסיתי שוב（又试了一次）",
          "listenQuestion": "听到 תקלה（故障），留意说话人试过哪些设备、换了哪一样才有声音。听到 תיקון（维修）和 דחוף（紧急），再记下哪节课会受影响。",
          "activeVocab": [
            {
              "hebrew": "ניסיתי שוב",
              "unpointed": "ניסיתי שוב",
              "meaningZh": "又试了一次",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "אוזניות",
              "unpointed": "אוזניות",
              "meaningZh": "耳机",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "אין קול",
              "unpointed": "אין קול",
              "meaningZh": "没声音",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "接线员",
              "hebrew": "ניסית סרט אחר?",
              "unpointed": "ניסית סרט אחר?",
              "meaningZh": "试过另一个视频吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כן, ניסיתי שוב עם סרט אחר. בשני הסרטים שומעים באוזניות, אבל לא ברמקולים.",
              "unpointed": "כן, ניסיתי שוב עם סרט אחר. בשני הסרטים שומעים באוזניות, אבל לא ברמקולים.",
              "meaningZh": "试了，我换个视频又试了一遍。两个视频用耳机都听得见，扬声器都没声。",
              "isLearner": true
            },
            {
              "speaker": "接线员",
              "hebrew": "מתי בפעם האחרונה שמעתם מהרמקולים?",
              "unpointed": "מתי בפעם האחרונה שמעתם מהרמקולים?",
              "meaningZh": "上次扬声器什么时候有声音？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "אתמול באותו חדר. אוסיף את זה לבקשה.",
              "unpointed": "אתמול באותו חדר. אוסיף את זה לבקשה.",
              "meaningZh": "昨天，就在这间教室里。我会补进申请。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　重复测试的条件其实不一样",
          "variantDialogue": [
            {
              "speaker": "接线员",
              "hebrew": "כתבת שכבר ניסית אוזניות. של מי הן היו?",
              "unpointed": "כתבת שכבר ניסית אוזניות. של מי הן היו?",
              "meaningZh": "你在报修单上写已经试过耳机，那是谁的耳机？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "שלי. באוזניות של הכיתה עדיין לא בדקתי.",
              "unpointed": "שלי. באוזניות של הכיתה עדיין לא בדקתי.",
              "meaningZh": "是我自己的。教室配的耳机还没试过。",
              "isLearner": true
            },
            {
              "speaker": "接线员",
              "hebrew": "אם כך, אפשר לנסות אותן ולרשום באילו היה קול?",
              "unpointed": "אם כך, אפשר לנסות אותן ולרשום באילו היה קול?",
              "meaningZh": "那能试一下，记清哪副有声音吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כן. אחבר את האוזניות של הכיתה לאותו מחשב ואגיד לך אם שומעים גם בהן.",
              "unpointed": "כן. אחבר את האוזניות של הכיתה לאותו מחשב ואגיד לך אם שומעים גם בהן.",
              "meaningZh": "行。我把教室的耳机插到同一台电脑上，试完告诉你这副听不听得见。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　隔壁教室也这样吗",
          "thirdDialogue": [
            {
              "speaker": "接线员",
              "hebrew": "כתוב שניסית שני סרטים. לשניהם אין קול בכלל?",
              "unpointed": "כתוב שניסית שני סרטים. לשניהם אין קול בכלל?",
              "meaningZh": "记录说试了两部片，都完全没声音吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "בשניהם יש קול באוזניות. בלי אוזניות הכיתה לא שומעת.",
              "unpointed": "בשניהם יש קול באוזניות. בלי אוזניות הכיתה לא שומעת.",
              "meaningZh": "两部戴耳机都有声音，不戴全班听不见。",
              "isLearner": true
            },
            {
              "speaker": "接线员",
              "hebrew": "אז לא נצטרך לבקש ממך סרט שלישי. בכיתה אחרת זה קורה?",
              "unpointed": "אז לא נצטרך לבקש ממך סרט שלישי. בכיתה אחרת זה קורה?",
              "meaningZh": "那不用试第三部了。别的教室也这样吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "עוד לא בדקתי. החדר לידנו פנוי עכשיו.",
              "unpointed": "עוד לא בדקתי. החדר לידנו פנוי עכשיו.",
              "meaningZh": "还没测，隔壁教室现在空着。",
              "isLearner": true
            },
            {
              "speaker": "接线员",
              "hebrew": "תוכל לבדוק שם ולחזור אליי עם התוצאה?",
              "unpointed": "תוכל לבדוק שם ולחזור אליי עם התוצאה?",
              "meaningZh": "能去测一下并告诉我结果吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כן, אקח לשם את אותו מחשב ואתקשר אליך משם.",
              "unpointed": "כן, אקח לשם את אותו מחשב ואתקשר אליך משם.",
              "meaningZh": "行，我把这台电脑带到隔壁，试完就从那边给你打电话。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "新接线员只看到「教室电脑试过两个视频，戴耳机都有声」。林另知道「教室扬声器没声，自己的笔记本还没接过」。接线员问清还没做哪项测试，再和林约定下一步。",
          "transferTask": "圈出 ניסיתי 与 עדיין。模拟交接情境，只给新接线员一句历史记录，看他能否提出一个未测试过的新问题。",
          "transferReference": "林：כן, אקח לשם את אותו מחשב ואתקשר אליך משם.\n行，我把这台电脑带到隔壁，试完就从那边给你打电话。",
          "grammarNote": "听到 תקלה（故障），留意说话人试过哪些设备、换了哪一样才有声音。听到 תיקון（维修）和 דחוף（紧急），再记下哪节课会受影响。",
          "challengePrompt": "哪一项是本课表达「又试了一次」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "ניסיתי שוב",
              "meaningZh": "又试了一次",
              "isCorrect": true
            },
            {
              "hebrew": "זה דחוף כי",
              "meaningZh": "着急是因为",
              "isCorrect": false
            },
            {
              "hebrew": "הדבר שמחברים",
              "meaningZh": "连上去的东西",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-11",
          "number": 11,
          "title": "怎样表达着急的原因",
          "tag": "独立解决问题",
          "scenario": "服务台收到一句「用不了」。林要把它写成别人能接手的问题说明。",
          "speakingFocus": "זה דחוף כי（着急是因为）",
          "listenQuestion": "听到 תקלה（故障），留意说话人试过哪些设备、换了哪一样才有声音。听到 תיקון（维修）和 דחוף（紧急），再记下哪节课会受影响。",
          "activeVocab": [
            {
              "hebrew": "זה דחוף כי",
              "unpointed": "זה דחוף כי",
              "meaningZh": "着急是因为",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "כיתה שלמה",
              "unpointed": "כיתה שלמה",
              "meaningZh": "整个班",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "ניסיתי שוב",
              "unpointed": "ניסיתי שוב",
              "meaningZh": "又试了一次",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "维修协调员",
              "hebrew": "זה דחוף להיום?",
              "unpointed": "זה דחוף להיום?",
              "meaningZh": "今天就急着处理吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "זה דחוף כי מחר בשמונה מתחיל שיעור, ואי אפשר לתת אוזניות לכיתה שלמה.",
              "unpointed": "זה דחוף כי מחר בשמונה מתחיל שיעור, ואי אפשר לתת אוזניות לכיתה שלמה.",
              "meaningZh": "挺急的。明早八点上课，没法给全班每人一副耳机。",
              "isLearner": true
            },
            {
              "speaker": "维修协调员",
              "hebrew": "הטכנאי יכול להגיע מחר בעשר. זה יעזור לכם?",
              "unpointed": "הטכנאי יכול להגיע מחר בעשר. זה יעזור לכם?",
              "meaningZh": "维修师傅明早十点能来，可以吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כן, אבל השיעור מתחיל בשמונה. יש רמקול שאפשר לשאול עד אז?",
              "unpointed": "כן, אבל השיעור מתחיל בשמונה. יש רמקול שאפשר לשאול עד אז?",
              "meaningZh": "可以，不过八点就要上课了。能先借个音箱用用吗？",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　截止时间放宽了但影响范围增加",
          "variantDialogue": [
            {
              "speaker": "维修协调员",
              "hebrew": "מחר אין שיעור, אז אפשר לסגור את הקריאה?",
              "unpointed": "מחר אין שיעור, אז אפשר לסגור את הקריאה?",
              "meaningZh": "明天没课，那能关闭申请吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לא. העברנו את השיעור לשבוע הבא, ובינתיים עוד שתי כיתות צריכות את החדר.",
              "unpointed": "לא. העברנו את השיעור לשבוע הבא, ובינתיים עוד שתי כיתות צריכות את החדר.",
              "meaningZh": "不能。我们的课改到下周了，其间还有另外两个班要用这间教室。",
              "isLearner": true
            },
            {
              "speaker": "维修协调员",
              "hebrew": "אז באיזו שעה צריך לחזור אליכם היום?",
              "unpointed": "אז באיזו שעה צריך לחזור אליכם היום?",
              "meaningZh": "那今天最晚几点前要给你们答复？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "עד ארבע, כדי שנדע אם גם הן צריכות לעבור חדר.",
              "unpointed": "עד ארבע, כדי שנדע אם גם הן צריכות לעבור חדר.",
              "meaningZh": "四点前，好知道那两个班是否也要换教室。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　八点的课先借哪间教室",
          "thirdDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "השיעור הוקדם למחר בשמונה. תוכלו להגיע לפניו?",
              "unpointed": "השיעור הוקדם למחר בשמונה. תוכלו להגיע לפניו?",
              "meaningZh": "课提前到明早八点了，能赶在上课前来修吗？",
              "isLearner": false
            },
            {
              "speaker": "维修协调员",
              "hebrew": "הטכנאי מגיע רק בתשע. מה חייב לעבוד בשמונה?",
              "unpointed": "הטכנאי מגיע רק בתשע. מה חייב לעבוד בשמונה?",
              "meaningZh": "师傅九点才到。八点上课必须用到哪项功能？",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "כל הכיתה צריכה לשמוע את הסרט. אוזניות עוזרות רק לאדם אחד.",
              "unpointed": "כל הכיתה צריכה לשמוע את הסרט. אוזניות עוזרות רק לאדם אחד.",
              "meaningZh": "全班要听影片声音，耳机只够一个人听。",
              "isLearner": false
            },
            {
              "speaker": "维修协调员",
              "hebrew": "יש חדר פנוי שהרמקולים בו עובדים. תרצי ללמד שם בשיעור הראשון?",
              "unpointed": "יש חדר פנוי שהרמקולים בו עובדים. תרצי ללמד שם בשיעור הראשון?",
              "meaningZh": "有间空教室，里面的扬声器能用。第一节课你愿意先去那儿上吗？",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "כן, אם נדע את מספר החדר עוד הערב.",
              "unpointed": "כן, אם נדע את מספר החדר עוד הערב.",
              "meaningZh": "可以，只要今晚能知道教室号就行。",
              "isLearner": false
            },
            {
              "speaker": "维修协调员",
              "hebrew": "אבדוק עם המזכירות ואשלח מספר כשהחדר יאושר.",
              "unpointed": "אבדוק עם המזכירות ואשלח מספר כשהחדר יאושר.",
              "meaningZh": "我找行政确认，获准后发教室号给你。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "老师的课改到下周一，但另一班周五上午九点要用这间教室。协调员只知道师傅周五十点能来。老师说明哪个班受影响，约一个答复时间，再决定找谁借教室。",
          "transferTask": "把「急」展开说明清楚：具体时间、受影响的人以及需要的回应。如果活动改到下周，就要相应修改截止期限。",
          "transferReference": "维修协调员：אבדוק עם המזכירות ואשלח מספר כשהחדר יאושר.\n我找行政确认，获准后发教室号给你。",
          "grammarNote": "听到 תקלה（故障），留意说话人试过哪些设备、换了哪一样才有声音。听到 תיקון（维修）和 דחוף（紧急），再记下哪节课会受影响。",
          "challengePrompt": "哪一项是本课表达「着急是因为」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "הדבר שמחברים",
              "meaningZh": "连上去的东西",
              "isCorrect": false
            },
            {
              "hebrew": "אין קול",
              "meaningZh": "没声音",
              "isCorrect": false
            },
            {
              "hebrew": "זה דחוף כי",
              "meaningZh": "着急是因为",
              "isCorrect": true
            }
          ]
        },
        {
          "id": "b1-12",
          "number": 12,
          "title": "如果想不起设备的名字",
          "tag": "独立解决问题",
          "scenario": "服务台收到一句「用不了」。林要把它写成别人能接手的问题说明。",
          "speakingFocus": "הדבר שמחברים（连上去的东西）",
          "listenQuestion": "听到 תקלה（故障），留意说话人试过哪些设备、换了哪一样才有声音。听到 תיקון（维修）和 דחוף（紧急），再记下哪节课会受影响。",
          "activeVocab": [
            {
              "hebrew": "הדבר שמחברים",
              "unpointed": "הדבר שמחברים",
              "meaningZh": "连上去的东西",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "מכשיר",
              "unpointed": "מכשיר",
              "meaningZh": "设备",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "זה דחוף כי",
              "unpointed": "זה דחוף כי",
              "meaningZh": "着急是因为",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "技术员",
              "hebrew": "איזה מכשיר חסר לכם לשיעור?",
              "unpointed": "איזה מכשיר חסר לכם לשיעור?",
              "meaningZh": "上课缺什么设备？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "זה הדבר שמחברים למחשב כדי שכולם בחדר ישמעו. תוכלו להביא אחד עד הבוקר?",
              "unpointed": "זה הדבר שמחברים למחשב כדי שכולם בחדר ישמעו. תוכלו להביא אחד עד הבוקר?",
              "meaningZh": "就是连电脑、能让全屋人听见的东西。明早前能带一个来吗？",
              "isLearner": true
            },
            {
              "speaker": "技术员",
              "hebrew": "אתה מתכוון לרמקול נייד?",
              "unpointed": "אתה מתכוון לרמקול נייד?",
              "meaningZh": "你指便携扬声器？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "בדיוק. אחבר אותו לפני השיעור ואודיע אם יש קול לכולם.",
              "unpointed": "בדיוק. אחבר אותו לפני השיעור ואודיע אם יש קול לכולם.",
              "meaningZh": "对。我会在上课前连接，告诉你是否所有人都听得到。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　工作人员今天来不了，需临时改安排",
          "variantDialogue": [
            {
              "speaker": "维修协调员",
              "hebrew": "אין מי שיגיע לפני השיעור. מה אפשר לעשות?",
              "unpointed": "אין מי שיגיע לפני השיעור. מה אפשר לעשות?",
              "meaningZh": "上课前没有师傅能赶过来，那该怎么办？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "אפשר להעביר את הכיתה לחדר אחר שיש בו קול?",
              "unpointed": "אפשר להעביר את הכיתה לחדר אחר שיש בו קול?",
              "meaningZh": "能先把这堂课换到音响正常的教室去上吗？",
              "isLearner": true
            },
            {
              "speaker": "维修协调员",
              "hebrew": "כן, חדר שלוש פנוי עד תשע.",
              "unpointed": "כן, חדר שלוש פנוי עד תשע.",
              "meaningZh": "可以，三号教室九点前空着。",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "מצוין. אודיע לתלמידים ואשאיר את בקשת התיקון פתוחה.",
              "unpointed": "מצוין. אודיע לתלמידים ואשאיר את בקשת התיקון פתוחה.",
              "meaningZh": "好。我通知学生，维修申请也继续保留。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　想不起「音箱」怎么说",
          "thirdDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "אני לא זוכרת איך קוראים לדבר שממנו שומעים בכל הכיתה.",
              "unpointed": "אני לא זוכרת איך קוראים לדבר שממנו שומעים בכל הכיתה.",
              "meaningZh": "我想不起那个让全班听见声音的东西叫什么。",
              "isLearner": false
            },
            {
              "speaker": "技术员",
              "hebrew": "את מתכוונת למה ששמים על האוזניים?",
              "unpointed": "את מתכוונת למה ששמים על האוזניים?",
              "meaningZh": "你是说戴耳朵上的？",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "לא, הוא ליד המסך וכולם שומעים ממנו יחד.",
              "unpointed": "לא, הוא ליד המסך וכולם שומעים ממנו יחד.",
              "meaningZh": "不是，它在屏幕旁，大家一起听。",
              "isLearner": false
            },
            {
              "speaker": "技术员",
              "hebrew": "אה, הרמקול. יש תמונה, אבל לא שומעים כלום מהרמקול?",
              "unpointed": "אה, הרמקול. יש תמונה, אבל לא שומעים כלום מהרמקול?",
              "meaningZh": "噢，音箱。有画面，可是音箱一点声音也没有？",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "בדיוק. באוזניות יש קול. מחר בשמונה יש שיעור.",
              "unpointed": "בדיוק. באוזניות יש קול. מחר בשמונה יש שיעור.",
              "meaningZh": "对。耳机有声。明早八点有课。",
              "isLearner": false
            },
            {
              "speaker": "技术员",
              "hebrew": "מה מספר החדר? אבוא לבדוק את החיבור לרמקול.",
              "unpointed": "מה מספר החדר? אבוא לבדוק את החיבור לרמקול.",
              "meaningZh": "几号教室？我过去看看音箱的连接。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "חדר חמש, בקומה השנייה.",
              "unpointed": "חדר חמש, בקומה השנייה.",
              "meaningZh": "五号教室，在二楼。",
              "isLearner": false
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "老师暗选「五号教室，屏幕旁放声音的音箱」或「三号教室，连电脑和屏幕的线」。用位置和用途说给技术员听，暂时别说物品名称和教室号。技术员猜出要带什么，再问该送到哪里。",
          "transferTask": "不能直接说 רמקול 时，试着用用途解释。随后写一份报修说明，写清症状、已试方法、期限与请求，搭档回一个澄清问题。",
          "transferReference": "技术员：מה מספר החדר? אבוא לבדוק את החיבור לרמקול.\n几号教室？我过去看看音箱的连接。",
          "grammarNote": "听到 תקלה（故障），留意说话人试过哪些设备、换了哪一样才有声音。听到 תיקון（维修）和 דחוף（紧急），再记下哪节课会受影响。",
          "challengePrompt": "哪一项是本课表达「连上去的东西」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "ניסיתי שוב",
              "meaningZh": "又试了一次",
              "isCorrect": false
            },
            {
              "hebrew": "הדבר שמחברים",
              "meaningZh": "连上去的东西",
              "isCorrect": true
            },
            {
              "hebrew": "אין קול",
              "meaningZh": "没声音",
              "isCorrect": false
            }
          ]
        }
      ]
    },
    {
      "id": "b1-u04",
      "number": 4,
      "title": "给出建议和理由",
      "summary": "两位同学要找适合带孩子出行的活动。",
      "coreWords": [
        {
          "hebrew": "יתרון",
          "unpointed": "יתרון",
          "meaningZh": "优点",
          "transliteration": ""
        },
        {
          "hebrew": "חיסרון",
          "unpointed": "חיסרון",
          "meaningZh": "缺点",
          "transliteration": ""
        },
        {
          "hebrew": "כדאי",
          "unpointed": "כדאי",
          "meaningZh": "值得",
          "transliteration": ""
        },
        {
          "hebrew": "להירשם",
          "unpointed": "להירשם",
          "meaningZh": "报名",
          "transliteration": ""
        },
        {
          "hebrew": "לעומת",
          "unpointed": "לעומת",
          "meaningZh": "相比",
          "transliteration": ""
        }
      ],
      "keyExpressions": [
        "同一个活动有人觉得便宜，有人担心太累。听到 הצעה（建议）时，把每项 יתרון（优点）或 חיסרון（缺点）记在提到它的人名下，再听他愿不愿意报名。"
      ],
      "unitTask": "向同伴推荐一个安排，说明理由并确认对方是否理解",
      "materialA": {
        "title": "材料甲",
        "hebrew": "סדנת ציור: שעה, 25 שקלים, בתוך הבניין. צריך להירשם מראש.",
        "unpointed": "סדנת ציור: שעה, 25 שקלים, בתוך הבניין. צריך להירשם מראש."
      },
      "materialB": {
        "title": "材料乙",
        "hebrew": "סיור בגינה: חינם, שעתיים, בלי מקומות ישיבה. רות מגיעה עם ילד שמתעייף מהר.",
        "unpointed": "סיור בגינה: חינם, שעתיים, בלי מקומות ישיבה. רות מגיעה עם ילד שמתעייף מהר."
      },
      "lessons": [
        {
          "id": "b1-13",
          "number": 13,
          "title": "先听对方看重什么",
          "tag": "独立解决问题",
          "scenario": "两位同学要找适合带孩子出行的活动。",
          "speakingFocus": "מה הכי חשוב（最看重什么）",
          "listenQuestion": "同一个活动有人觉得便宜，有人担心太累。听到 הצעה（建议）时，把每项 יתרון（优点）或 חיסרון（缺点）记在提到它的人名下，再听他愿不愿意报名。",
          "activeVocab": [
            {
              "hebrew": "מה הכי חשוב",
              "unpointed": "מה הכי חשוב",
              "meaningZh": "最看重什么",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "להתעייף",
              "unpointed": "להתעייף",
              "meaningZh": "累",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "מה נוח לך",
              "unpointed": "מה נוח לך",
              "meaningZh": "你怎样方便",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "达尼",
              "hebrew": "הכי חשוב לך שלא יעלה כסף?",
              "unpointed": "הכי חשוב לך שלא יעלה כסף?",
              "meaningZh": "你最在意免费吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "המחיר חשוב, אבל הילד לא יכול לעמוד שעתיים.",
              "unpointed": "המחיר חשוב, אבל הילד לא יכול לעמוד שעתיים.",
              "meaningZh": "价格重要，可孩子站不了两小时。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "אם יהיה כיסא באמצע הסיור, זה ישנה?",
              "unpointed": "אם יהיה כיסא באמצע הסיור, זה ישנה?",
              "meaningZh": "如果导览中途有椅子，这会改变选择吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "אולי. חשוב לי לדעת אם אפשר גם לעזוב מוקדם.",
              "unpointed": "אולי. חשוב לי לדעת אם אפשר גם לעזוב מוקדם.",
              "meaningZh": "可能。我还想知道能否提前离开。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　一家人有两种优先事项",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "הבן רוצה לצייר ואני מעדיפה לא להוציא כסף. מה נבדוק קודם?",
              "unpointed": "הבן רוצה לצייר ואני מעדיפה לא להוציא כסף. מה נבדוק קודם?",
              "meaningZh": "儿子想画画，我更想找不花钱的活动。先查什么？",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "עשרים וחמישה שקלים זה יותר ממה שאת יכולה לשלם, או שאת פשוט מעדיפה פעילות בחינם?",
              "unpointed": "עשרים וחמישה שקלים זה יותר ממה שאת יכולה לשלם, או שאת פשוט מעדיפה פעילות בחינם?",
              "meaningZh": "二十五谢克尔超出你的预算了吗？还是你只是更想找个免费的活动？",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "היום זה הגבול, ואנחנו שניים.",
              "unpointed": "היום זה הגבול, ואנחנו שניים.",
              "meaningZh": "今天预算上限就是二十五，我们两个人。",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "אז נברר אם מלווה משלם לפני שנציע את הסדנה.",
              "unpointed": "אז נברר אם מלווה משלם לפני שנציע את הסדנה.",
              "meaningZh": "那推荐工作坊前先问陪同者是否收费。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　十谢克尔能参加什么活动",
          "thirdDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "יש לי עשרה שקלים. יש משהו נחמד בחוץ?",
              "unpointed": "יש לי עשרה שקלים. יש משהו נחמד בחוץ?",
              "meaningZh": "我预算只有十谢克尔。有什么不错的户外活动吗？",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "יש סיור בגינה. מתאים לך ללכת שעתיים?",
              "unpointed": "יש סיור בגינה. מתאים לך ללכת שעתיים?",
              "meaningZh": "花园里有个导览。你能走两个小时吗？",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "שעתיים בלי לשבת? זה יותר מדי בשבילי.",
              "unpointed": "שעתיים בלי לשבת? זה יותר מדי בשבילי.",
              "meaningZh": "两个小时都不坐？我撑不住。",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "הסיור חינם אבל אין מקומות ישיבה. תרצי לשאול אם אפשר לצאת באמצע?",
              "unpointed": "הסיור חינם אבל אין מקומות ישיבה. תרצי לשאול אם אפשר לצאת באמצע?",
              "meaningZh": "导览免费，但沿途没有座位。要问能否中途离开吗？",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "כן. ואם אי אפשר, מה עוד יש?",
              "unpointed": "כן. ואם אי אפשר, מה עוד יש?",
              "meaningZh": "要问问，要是不行还有什么活动？",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "סדנת הציור עולה עשרים וחמישה. היא לא בתקציב הזה.",
              "unpointed": "סדנת הציור עולה עשרים וחמישה. היא לא בתקציב הזה.",
              "meaningZh": "画画工作坊二十五谢克尔，超出你的预算了。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "אז אשאל אם אפשר לצאת באמצע ולנוח ליד השער. אם לא, אבוא פעם אחרת.",
              "unpointed": "אז אשאל אם אפשר לצאת באמצע ולנוח ליד השער. אם לא, אבוא פעם אחרת.",
              "meaningZh": "那我问问能不能中途离开，到门口歇一会儿。不行的话，我改天再来。",
              "isLearner": false
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "朋友暗选「预算三十谢克尔，走半小时就得坐」或「预算十谢克尔，能走两小时，喜欢画画」。推荐人只有两张活动卡，问清预算和体力后再给建议，由朋友自己决定。",
          "transferTask": "把硬性限制与个人偏好分开列出。换成预算只有十谢克尔，请推荐者重新确认对方的优先考量。",
          "transferReference": "达尼：סדנת הציור עולה עשרים וחמישה. היא לא בתקציב הזה.\n画画工作坊二十五谢克尔，超出你的预算了。",
          "grammarNote": "同一个活动有人觉得便宜，有人担心太累。听到 הצעה（建议）时，把每项 יתרון（优点）或 חיסרון（缺点）记在提到它的人名下，再听他愿不愿意报名。",
          "challengePrompt": "哪一项是本课表达「最看重什么」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "מה הכי חשוב",
              "meaningZh": "最看重什么",
              "isCorrect": true
            },
            {
              "hebrew": "הסדנה שנערכת",
              "meaningZh": "举办的那个工作坊",
              "isCorrect": false
            },
            {
              "hebrew": "כדאי להתקשר",
              "meaningZh": "最好打电话",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-14",
          "number": 14,
          "title": "用关系从句锁定方案",
          "tag": "独立解决问题",
          "scenario": "两位同学要找适合带孩子出行的活动。",
          "speakingFocus": "הסדנה שנערכת（举办的那个工作坊）",
          "listenQuestion": "同一个活动有人觉得便宜，有人担心太累。听到 הצעה（建议）时，把每项 יתרון（优点）或 חיסרון（缺点）记在提到它的人名下，再听他愿不愿意报名。",
          "activeVocab": [
            {
              "hebrew": "הסדנה שנערכת",
              "unpointed": "הסדנה שנערכת",
              "meaningZh": "举办的那个工作坊",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "שנמשכת",
              "unpointed": "שנמשכת",
              "meaningZh": "持续的",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "מה הכי חשוב",
              "unpointed": "מה הכי חשוב",
              "meaningZh": "最看重什么",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "איזו סדנה התכוונת להציע?",
              "unpointed": "איזו סדנה התכוונת להציע?",
              "meaningZh": "你推荐的是哪个工作坊？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "זאת שנערכת בתוך הבניין ושנמשכת רק שעה.",
              "unpointed": "זאת שנערכת בתוך הבניין ושנמשכת רק שעה.",
              "meaningZh": "在室内、只持续一小时的那个。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "לסדנת הציור צריך להירשם מראש?",
              "unpointed": "לסדנת הציור צריך להירשם מראש?",
              "meaningZh": "画画工作坊要提前报名吗？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "כן. את רוצה שאשמור גם לך מקום?",
              "unpointed": "כן. את רוצה שאשמור גם לך מקום?",
              "meaningZh": "要。你想让我也给你留个位吗？",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　两个活动同样短，凭另一个特征辨认",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "שתיהן נמשכות שעה. לאיזו התכוונת?",
              "unpointed": "שתיהן נמשכות שעה. לאיזו התכוונת?",
              "meaningZh": "两场都是一小时，你指哪场？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "לזו שיש בה שולחנות לציור, לא לזו שיוצאת מהשער.",
              "unpointed": "לזו שיש בה שולחנות לציור, לא לזו שיוצאת מהשער.",
              "meaningZh": "有画画桌子的那场，不是从大门出发的那场。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "אז זו הפעילות שנרשמים אליה?",
              "unpointed": "אז זו הפעילות שנרשמים אליה?",
              "meaningZh": "所以是需要报名的活动？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "בדיוק. אבקש מהמדריכה לשמור מקום.",
              "unpointed": "בדיוק. אבקש מהמדריכה לשמור מקום.",
              "meaningZh": "对，我请辅导员留位。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　只有一小时，还能去花园吗",
          "thirdDialogue": [
            {
              "speaker": "接待员",
              "hebrew": "את מחפשת את הסדנה שנמשכת שעה?",
              "unpointed": "את מחפשת את הסדנה שנמשכת שעה?",
              "meaningZh": "你找一小时的工作坊？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "אני מחפשת את הפעילות שבגינה. כמה זמן היא נמשכת?",
              "unpointed": "אני מחפשת את הפעילות שבגינה. כמה זמן היא נמשכת?",
              "meaningZh": "我想参加花园里的活动，持续多久？",
              "isLearner": true
            },
            {
              "speaker": "接待员",
              "hebrew": "שעתיים. את צריכה לסיים בתוך שעה?",
              "unpointed": "שעתיים. את צריכה לסיים בתוך שעה?",
              "meaningZh": "两小时，你必须一小时内结束吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "כן. אפשר להצטרף רק לחלק הראשון?",
              "unpointed": "כן. אפשר להצטרף רק לחלק הראשון?",
              "meaningZh": "对，可以只参加前半部分吗？",
              "isLearner": true
            },
            {
              "speaker": "接待员",
              "hebrew": "אשאל את המדריכה אם הסיור עובר ליד השער אחרי שעה.",
              "unpointed": "אשאל את המדריכה אם הסיור עובר ליד השער אחרי שעה.",
              "meaningZh": "我问问向导，走一个小时的时候会不会经过大门。",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "תודה. חשוב לי להיות בחוץ, גם אם נצטרך לבחור יום אחר.",
              "unpointed": "תודה. חשוב לי להיות בחוץ, גם אם נצטרך לבחור יום אחר.",
              "meaningZh": "谢谢。我看重户外，哪怕要另选一天。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "室内画画和花园导览各有一小时、两小时两种场次。参加者暗选一场，先只说地点或时长。接待人追问另一个条件，用 ש־ 描述选中的那场，等对方确认。",
          "transferTask": "用 ש־ 把地点和时长接在活动名称后面。换成户外导览，伙伴凭描述选出对应活动。",
          "transferReference": "鲁特：תודה. חשוב לי להיות בחוץ, גם אם נצטרך לבחור יום אחר.\n谢谢。我看重户外，哪怕要另选一天。",
          "grammarNote": "同一个活动有人觉得便宜，有人担心太累。听到 הצעה（建议）时，把每项 יתרון（优点）或 חיסרון（缺点）记在提到它的人名下，再听他愿不愿意报名。",
          "challengePrompt": "哪一项是本课表达「举办的那个工作坊」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "כדאי להתקשר",
              "meaningZh": "最好打电话",
              "isCorrect": false
            },
            {
              "hebrew": "אם היא מלאה",
              "meaningZh": "如果满员",
              "isCorrect": false
            },
            {
              "hebrew": "הסדנה שנערכת",
              "meaningZh": "举办的那个工作坊",
              "isCorrect": true
            }
          ]
        },
        {
          "id": "b1-15",
          "number": 15,
          "title": "听到反例后调整建议",
          "tag": "独立解决问题",
          "scenario": "两位同学要找适合带孩子出行的活动。",
          "speakingFocus": "כדאי להתקשר（最好打电话）",
          "listenQuestion": "同一个活动有人觉得便宜，有人担心太累。听到 הצעה（建议）时，把每项 יתרון（优点）或 חיסרון（缺点）记在提到它的人名下，再听他愿不愿意报名。",
          "activeVocab": [
            {
              "hebrew": "כדאי להתקשר",
              "unpointed": "כדאי להתקשר",
              "meaningZh": "最好打电话",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "מקום פנוי",
              "unpointed": "מקום פנוי",
              "meaningZh": "空位",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "הסדנה שנערכת",
              "unpointed": "הסדנה שנערכת",
              "meaningZh": "举办的那个工作坊",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "达尼",
              "hebrew": "אבל אולי אין מקום בסדנה.",
              "unpointed": "אבל אולי אין מקום בסדנה.",
              "meaningZh": "但工作坊可能没位了。",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "נכון. כדאי להתקשר לפני שיוצאים, ולא רק לבדוק את המחיר.",
              "unpointed": "נכון. כדאי להתקשר לפני שיוצאים, ולא רק לבדוק את המחיר.",
              "meaningZh": "对。出门前值得打个电话，除了价格还得核实名额。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "אם אין מענה בטלפון, תצאו בכל זאת?",
              "unpointed": "אם אין מענה בטלפון, תצאו בכל זאת?",
              "meaningZh": "若没人接电话，你们还出门吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "רק אם גם הביקור הקצר בגינה יתאים לילד.",
              "unpointed": "רק אם גם הביקור הקצר בגינה יתאים לילד.",
              "meaningZh": "得看孩子适不适合在花园里走一小会儿。要是可以，就算工作坊没位我们也去。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　导览新设了固定休息点",
          "variantDialogue": [
            {
              "speaker": "达尼",
              "hebrew": "הוסיפו כיסאות לאורך הסיור. עכשיו תמליצי עליו?",
              "unpointed": "הוסיפו כיסאות לאורך הסיור. עכשיו תמליצי עליו?",
              "meaningZh": "导览沿途加了椅子。你现在会推荐吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "זה פותר חלק מהקושי. כמה זמן הולכים בין כיסא לכיסא?",
              "unpointed": "זה פותר חלק מהקושי. כמה זמן הולכים בין כיסא לכיסא?",
              "meaningZh": "解决了部分困难。椅子之间要走多久？",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "כעשר דקות, ואפשר לפרוש בכל שלב.",
              "unpointed": "כעשר דקות, ואפשר לפרוש בכל שלב.",
              "meaningZh": "约十分钟，随时可退出。",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "אז כן, הייתי הולכת איתו לגינה. אם יתעייף, תוכלו לשבת או לצאת מוקדם.",
              "unpointed": "אז כן, הייתי הולכת איתו לגינה. אם יתעייף, תוכלו לשבת או לצאת מוקדם.",
              "meaningZh": "那我觉得可以带他去花园。他要是累了，你们可以坐下，也可以早点走。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　有了长椅，留给孩子的时间够吗",
          "thirdDialogue": [
            {
              "speaker": "达尼",
              "hebrew": "עכשיו יש ספסלים בגינה. אז כל הבעיות נפתרו?",
              "unpointed": "עכשיו יש ספסלים בגינה. אז כל הבעיות נפתרו?",
              "meaningZh": "现在花园有长椅，问题都解决了？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "זה עוזר לילד לנוח. הסיור עדיין נמשך שעתיים?",
              "unpointed": "זה עוזר לילד לנוח. הסיור עדיין נמשך שעתיים?",
              "meaningZh": "这让孩子能休息。导览仍是两小时吗？",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "כן. כמה זמן יש לכם היום?",
              "unpointed": "כן. כמה זמן יש לכם היום?",
              "meaningZh": "是。你们今天有多久？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "שעה וחצי. אם נצא מוקדם, נצטרך ללכת רחוק עד השער?",
              "unpointed": "שעה וחצי. אם נצא מוקדם, נצטרך ללכת רחוק עד השער?",
              "meaningZh": "一个半小时。如果提前离开，还要走很远才到大门吗？",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "אבדוק איפה הסיור אחרי שעה. אם הוא ליד השער, אולי זה מתאים.",
              "unpointed": "אבדוק איפה הסיור אחרי שעה. אם הוא ליד השער, אולי זה מתאים.",
              "meaningZh": "我查查一小时后队伍到哪里。若在门旁也许可行。",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "אז אחכה לתשובה לפני שאוותר על סדנת הציור.",
              "unpointed": "אז אחכה לתשובה לפני שאוותר על סדנת הציור.",
              "meaningZh": "那我等回复后再决定要不要放弃画画工作坊。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "鲁特和孩子只有一小时。向导先告诉她「沿途新增了长椅」，等她追问再说「队伍在出发四十五分钟后会经过出口，可以提前离开」。鲁特决定这次要不要参加，并把理由告诉同行人。",
          "transferTask": "给推荐加上前提条件。新卡提示园中增设座位，需比较哪项顾虑已缓解，保留其余限制条件。",
          "transferReference": "鲁特：אז אחכה לתשובה לפני שאוותר על סדנת הציור.\n那我等回复后再决定要不要放弃画画工作坊。",
          "grammarNote": "同一个活动有人觉得便宜，有人担心太累。听到 הצעה（建议）时，把每项 יתרון（优点）或 חיסרון（缺点）记在提到它的人名下，再听他愿不愿意报名。",
          "challengePrompt": "哪一项是本课表达「最好打电话」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "מה הכי חשוב",
              "meaningZh": "最看重什么",
              "isCorrect": false
            },
            {
              "hebrew": "כדאי להתקשר",
              "meaningZh": "最好打电话",
              "isCorrect": true
            },
            {
              "hebrew": "אם היא מלאה",
              "meaningZh": "如果满员",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-16",
          "number": 16,
          "title": "把推荐交给真正要去的人",
          "tag": "独立解决问题",
          "scenario": "两位同学要找适合带孩子出行的活动。",
          "speakingFocus": "אם היא מלאה（如果满员）",
          "listenQuestion": "同一个活动有人觉得便宜，有人担心太累。听到 הצעה（建议）时，把每项 יתרון（优点）或 חיסרון（缺点）记在提到它的人名下，再听他愿不愿意报名。",
          "activeVocab": [
            {
              "hebrew": "אם היא מלאה",
              "unpointed": "אם היא מלאה",
              "meaningZh": "如果满员",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "לזמן קצר",
              "unpointed": "לזמן קצר",
              "meaningZh": "短时间",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "כדאי להתקשר",
              "unpointed": "כדאי להתקשר",
              "meaningZh": "最好打电话",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "达尼",
              "hebrew": "איזו פעילות בחרתם בסוף?",
              "unpointed": "איזו פעילות בחרתם בסוף?",
              "meaningZh": "那你们最后选了哪个活动？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "עוד לא נרשמנו. אם יש מקום, נבחר בסדנה. אם היא מלאה, נבקר בגינה לזמן קצר בלי הסיור.",
              "unpointed": "עוד לא נרשמנו. אם יש מקום, נבחר בסדנה. אם היא מלאה, נבקר בגינה לזמן קצר בלי הסיור.",
              "meaningZh": "还没报名。有位就选工作坊。满了就去花园逛一会儿，不跟导览。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "והילד רוצה ללכת לגינה אם הסדנה מלאה?",
              "unpointed": "והילד רוצה ללכת לגינה אם הסדנה מלאה?",
              "meaningZh": "要是工作坊满了，孩子愿意去花园吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "אני עוד לא יודעת. אשאל אותו לפני שנצא.",
              "unpointed": "אני עוד לא יודעת. אשאל אותו לפני שנצא.",
              "meaningZh": "我还不知道。出门前我问问他。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　只有一个名额，孩子和家长想一起去",
          "variantDialogue": [
            {
              "speaker": "接待员",
              "hebrew": "נשאר מקום אחד בסדנה. אולי רק הילד ישתתף?",
              "unpointed": "נשאר מקום אחד בסדנה. אולי רק הילד ישתתף?",
              "meaningZh": "工作坊剩一个位子。也许只让孩子参加？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "הוא רוצה שאהיה איתו. אפשר להיכנס כמלווה?",
              "unpointed": "הוא רוצה שאהיה איתו. אפשר להיכנס כמלווה?",
              "meaningZh": "他想让我陪着。可以作为陪同者进去吗？",
              "isLearner": true
            },
            {
              "speaker": "接待员",
              "hebrew": "רגע, אני בודקת ברשימה. כן, גם מלווה צריך כרטיס, ונשאר רק אחד.",
              "unpointed": "רגע, אני בודקת ברשימה. כן, גם מלווה צריך כרטיס, ונשאר רק אחד.",
              "meaningZh": "等一下，我查查名单。陪同的人也要票，现在只剩一张。",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "אז נוותר הפעם. נלך לבד בגינה כרבע שעה, כדי שנוכל לעצור כשהילד יתעייף.",
              "unpointed": "אז נוותר הפעם. נלך לבד בגינה כרבע שעה, כדי שנוכל לעצור כשהילד יתעייף.",
              "meaningZh": "那这次就算了。我们自己去花园逛一刻钟，孩子累了随时能停。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　把适合的活动发给晚到的朋友",
          "thirdDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "יש לי רק שעה. למה שלחת לי את הסיור של שעתיים?",
              "unpointed": "יש לי רק שעה. למה שלחת לי את הסיור של שעתיים?",
              "meaningZh": "我只有一小时，为何发我两小时的导览？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "שלחתי אותו גם לדני, שיש לו שלוש שעות. לך מתאימה יותר הסדנה.",
              "unpointed": "שלחתי אותו גם לדני, שיש לו שלוש שעות. לך מתאימה יותר הסדנה.",
              "meaningZh": "我也发给有三小时的达尼了，你更适合工作坊。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "אבל צריך להירשם. נשאר לי מקום?",
              "unpointed": "אבל צריך להירשם. נשאר לי מקום?",
              "meaningZh": "但要报名，还有名额吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "עוד לא קיבלתי אישור. אברר לפני שתצאי מהבית.",
              "unpointed": "עוד לא קיבלתי אישור. אברר לפני שתצאי מהבית.",
              "meaningZh": "还没确认。我在你出门前查。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "אם מלא, אל תרשום אותי לסיור הארוך.",
              "unpointed": "אם מלא, אל תרשום אותי לסיור הארוך.",
              "meaningZh": "若满员，别替我报长导览。",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "בסדר. אציע לך שעה אחרת ורק אז נחליט.",
              "unpointed": "בסדר. אציע לך שעה אחרת ורק אז נחליט.",
              "meaningZh": "好，我先给你找另一个时段，咱们商量后再决定。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "鲁特想画画，但只有一小时。达尼有三小时，愿意参加花园导览。推荐人另看接待处的回信「今天工作坊已满，周五还有位」，分别给两人留言。两位朋友各自决定要不要去、什么时候去。",
          "transferTask": "为一名有三小时和一名只有一小时的朋友分别提一条建议。请对方用自己的话复述推荐理由，并说明遇到满员时打算怎么办。",
          "transferReference": "林：בסדר. אציע לך שעה אחרת ורק אז נחליט.\n好，我先给你找另一个时段，咱们商量后再决定。",
          "grammarNote": "同一个活动有人觉得便宜，有人担心太累。听到 הצעה（建议）时，把每项 יתרון（优点）或 חיסרון（缺点）记在提到它的人名下，再听他愿不愿意报名。",
          "challengePrompt": "哪一项是本课表达「如果满员」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "אם היא מלאה",
              "meaningZh": "如果满员",
              "isCorrect": true
            },
            {
              "hebrew": "מה הכי חשוב",
              "meaningZh": "最看重什么",
              "isCorrect": false
            },
            {
              "hebrew": "הסדנה שנערכת",
              "meaningZh": "举办的那个工作坊",
              "isCorrect": false
            }
          ]
        }
      ]
    },
    {
      "id": "b1-u05",
      "number": 5,
      "title": "和医生讲清经过",
      "summary": "学员扮演来访者，目标是说清时间和安排。以下均为课堂角色资料。",
      "coreWords": [
        {
          "hebrew": "התחיל",
          "unpointed": "התחיל",
          "meaningZh": "开始",
          "transliteration": ""
        },
        {
          "hebrew": "נמשך",
          "unpointed": "נמשך",
          "meaningZh": "持续",
          "transliteration": ""
        },
        {
          "hebrew": "חזר",
          "unpointed": "חזר",
          "meaningZh": "又出现",
          "transliteration": ""
        },
        {
          "hebrew": "השתפר",
          "unpointed": "השתפר",
          "meaningZh": "好转",
          "transliteration": ""
        },
        {
          "hebrew": "מאז",
          "unpointed": "מאז",
          "meaningZh": "从那以来",
          "transliteration": ""
        }
      ],
      "keyExpressions": [
        "记录 תסמין（症状）时，把 להימשך（持续）和 להשתפר（好转）分开。听人说 הכאב חזר（疼痛又回来了），再听他记不记得中间有一段完全没疼。"
      ],
      "unitTask": "凭时间线讲述不适，把工作人员的后续安排转告家人",
      "materialA": {
        "title": "材料甲",
        "hebrew": "יומן: ראשון בערב כאב ראש. שני בבוקר פחות כאב. בשלישי הכאב חזר בזמן העבודה.",
        "unpointed": "יומן: ראשון בערב כאב ראש. שני בבוקר פחות כאב. בשלישי הכאב חזר בזמן העבודה."
      },
      "materialB": {
        "title": "材料乙",
        "hebrew": "הצוות מבקש להביא את היומן לפגישה ברביעי ב־15:00, חדר 4.",
        "unpointed": "הצוות מבקש להביא את היומן לפגישה ברביעי ב־15:00, חדר 4."
      },
      "lessons": [
        {
          "id": "b1-17",
          "number": 17,
          "title": "别把首次出现说成一直没停",
          "tag": "独立解决问题",
          "scenario": "学员扮演来访者，目标是说清时间和安排。以下均为课堂角色资料。",
          "speakingFocus": "זה התחיל（起于）",
          "listenQuestion": "记录 תסמין（症状）时，把 להימשך（持续）和 להשתפר（好转）分开。听人说 הכאב חזר（疼痛又回来了），再听他记不记得中间有一段完全没疼。",
          "activeVocab": [
            {
              "hebrew": "זה התחיל",
              "unpointed": "זה התחיל",
              "meaningZh": "起于",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "בלי הפסקה",
              "unpointed": "בלי הפסקה",
              "meaningZh": "不间断",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "כואב לי",
              "unpointed": "כואב לי",
              "meaningZh": "我疼",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "医生",
              "hebrew": "מאז יום ראשון זה כאב בלי הפסקה?",
              "unpointed": "מאז יום ראשון זה כאב בלי הפסקה?",
              "meaningZh": "从周日起一直疼没停？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "זה התחיל בראשון. בשני כאב פחות, ובשלישי הכאב חזר.",
              "unpointed": "זה התחיל בראשון. בשני כאב פחות, ובשלישי הכאב חזר.",
              "meaningZh": "周日开始。周一好些了，周二又疼了。",
              "isLearner": true
            },
            {
              "speaker": "医生",
              "hebrew": "ובשני היה חלק מהיום שלא כאב בכלל?",
              "unpointed": "ובשני היה חלק מהיום שלא כאב בכלל?",
              "meaningZh": "周一有一段完全不疼吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כן, בערב כבר לא כאב לי.",
              "unpointed": "כן, בערב כבר לא כאב לי.",
              "meaningZh": "有，到了晚上就不疼了。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　中间一整天没有症状",
          "variantDialogue": [
            {
              "speaker": "医生",
              "hebrew": "כשכתבת ״מאז ראשון״, גם שני כלול?",
              "unpointed": "כשכתבת ״מאז ראשון״, גם שני כלול?",
              "meaningZh": "你写「从周日起」，也包括周一吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לא. בראשון כאב, בשני לא, ובשלישי זה התחיל שוב.",
              "unpointed": "לא. בראשון כאב, בשני לא, ובשלישי זה התחיל שוב.",
              "meaningZh": "不，周日疼，周一不疼，周二又开始了。",
              "isLearner": true
            },
            {
              "speaker": "医生",
              "hebrew": "ומתי בשלישי זה התחיל שוב?",
              "unpointed": "ומתי בשלישי זה התחיל שוב?",
              "meaningZh": "那周二是什么时候又疼的？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כשהייתי בעבודה, אחרי ארוחת הצהריים.",
              "unpointed": "כשהייתי בעבודה, אחרי ארוחת הצהריים.",
              "meaningZh": "午饭后，那会儿我正在上班。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　周一有没有疼过",
          "thirdDialogue": [
            {
              "speaker": "诊所前台",
              "hebrew": "כתבת ״מיום ראשון עד יום שלישי״. כאב לך כל הזמן?",
              "unpointed": "כתבת ״מיום ראשון עד יום שלישי״. כאב לך כל הזמן?",
              "meaningZh": "你写了「周日到周二」。这期间一直疼吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לא. בראשון בערב כאב לי הראש, וביום שני לא כאב לי בכלל.",
              "unpointed": "לא. בראשון בערב כאב לי הראש, וביום שני לא כאב לי בכלל.",
              "meaningZh": "没有。周日晚头疼，周一完全没疼。",
              "isLearner": true
            },
            {
              "speaker": "诊所前台",
              "hebrew": "ובשלישי?",
              "unpointed": "ובשלישי?",
              "meaningZh": "周二呢？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "הכאב חזר באמצע יום העבודה.",
              "unpointed": "הכאב חזר באמצע יום העבודה.",
              "meaningZh": "工作到一半，又疼了起来。",
              "isLearner": true
            },
            {
              "speaker": "诊所前台",
              "hebrew": "הבנתי. אז ביום שני הרגשת כרגיל ורק בשלישי בצהריים הכאב חזר?",
              "unpointed": "הבנתי. אז ביום שני הרגשת כרגיל ורק בשלישי בצהריים הכאב חזר?",
              "meaningZh": "明白了。你周一感觉和平时一样，直到周二中午才又疼了？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "ביום שני כן. בשלישי זה היה בעבודה, אבל אני לא זוכר באיזו שעה.",
              "unpointed": "ביום שני כן. בשלישי זה היה בעבודה, אבל אני לא זוכר באיזו שעה.",
              "meaningZh": "周一是这样。周二是在上班时又疼的，具体几点我记不清了。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "来访者暗选一份日记：「周日晚开始，周一整天仍疼但轻些，周二加重」或「周日晚开始，周一整天没疼，周二又出现」。听者只知道周日和周二都疼过，问清周一的情形，再请本人核对。",
          "transferTask": "对照日记把症状分成三段，区分 נמשך（持续）与 חזר（再次出现）。改成中间完全不疼一天，再重新口述。",
          "transferReference": "林：ביום שני כן. בשלישי זה היה בעבודה, אבל אני לא זוכר באיזו שעה.\n周一是这样。周二是在上班时又疼的，具体几点我记不清了。",
          "grammarNote": "记录 תסמין（症状）时，把 להימשך（持续）和 להשתפר（好转）分开。听人说 הכאב חזר（疼痛又回来了），再听他记不记得中间有一段完全没疼。",
          "challengePrompt": "哪一项是本课表达「起于」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "זה הפריע ל־",
              "meaningZh": "影响了",
              "isCorrect": false
            },
            {
              "hebrew": "אמרת חדר או קומה",
              "meaningZh": "你说的是房间还是楼层",
              "isCorrect": false
            },
            {
              "hebrew": "זה התחיל",
              "meaningZh": "起于",
              "isCorrect": true
            }
          ]
        },
        {
          "id": "b1-18",
          "number": 18,
          "title": "哪一天影响了工作",
          "tag": "独立解决问题",
          "scenario": "学员扮演来访者，目标是说清时间和安排。以下均为课堂角色资料。",
          "speakingFocus": "זה הפריע ל־（影响了）",
          "listenQuestion": "记录 תסמין（症状）时，把 להימשך（持续）和 להשתפר（好转）分开。听人说 הכאב חזר（疼痛又回来了），再听他记不记得中间有一段完全没疼。",
          "activeVocab": [
            {
              "hebrew": "זה הפריע ל־",
              "unpointed": "זה הפריע ל־",
              "meaningZh": "影响了",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "משמרת",
              "unpointed": "משמרת",
              "meaningZh": "班次",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "זה התחיל",
              "unpointed": "זה התחיל",
              "meaningZh": "起于",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "医生",
              "hebrew": "מתי זה הפריע לך לעבוד?",
              "unpointed": "מתי זה הפריע לך לעבוד?",
              "meaningZh": "什么时候影响了工作？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "בשלישי, באמצע המשמרת. הייתי צריך לעצור ולשבת.",
              "unpointed": "בשלישי, באמצע המשמרת. הייתי צריך לעצור ולשבת.",
              "meaningZh": "周二值班中途。我得停下来坐一会儿。",
              "isLearner": true
            },
            {
              "speaker": "医生",
              "hebrew": "עצרת בגלל הכאב או מפני שהמשמרת הסתיימה?",
              "unpointed": "עצרת בגלל הכאב או מפני שהמשמרת הסתיימה?",
              "meaningZh": "是因为疼才停，还是已经下班？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "בגלל הכאב. נשארה לי עוד שעה לעבוד.",
              "unpointed": "בגלל הכאב. נשארה לי עוד שעה לעבוד.",
              "meaningZh": "是因为疼。那时本来还有一小时。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　学员记得影响，但记不得确切钟点",
          "variantDialogue": [
            {
              "speaker": "医生",
              "hebrew": "כתבת שהפסקת לקרוא בשעה תשע. אתה בטוח בשעה?",
              "unpointed": "כתבת שהפסקת לקרוא בשעה תשע. אתה בטוח בשעה?",
              "meaningZh": "你写九点停止阅读，时间准确吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לא בדיוק. אני זוכר שהפסקתי באמצע העמוד לפני ארוחת הערב.",
              "unpointed": "לא בדיוק. אני זוכר שהפסקתי באמצע העמוד לפני ארוחת הערב.",
              "meaningZh": "不完全确定。记得晚饭前读到那一页一半时就停了。",
              "isLearner": true
            },
            {
              "speaker": "医生",
              "hebrew": "לרשום שזה היה לפני ארוחת הערב?",
              "unpointed": "לרשום שזה היה לפני ארוחת הערב?",
              "meaningZh": "那记作晚饭前，可以吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כן. את השעה אני לא זוכר, אבל אני זוכר שהנחתי את הספר באמצע העמוד.",
              "unpointed": "כן. את השעה אני לא זוכר, אבל אני זוכר שהנחתי את הספר באמצע העמוד.",
              "meaningZh": "可以。几点我不记得了，只记得书读到那一页一半就放下了。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　读名单时发生了什么",
          "thirdDialogue": [
            {
              "speaker": "达尼",
              "hebrew": "ביום ראשון הפסקת לעבוד בגלל הכאב?",
              "unpointed": "ביום ראשון הפסקת לעבוד בגלל הכאב?",
              "meaningZh": "周日你因为疼停了工作？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "בראשון זה התחיל בערב בבית. בעבודה זה הפריע לי רק בשלישי.",
              "unpointed": "בראשון זה התחיל בערב בבית. בעבודה זה הפריע לי רק בשלישי.",
              "meaningZh": "周日在家晚上才开始。影响工作是周二。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "איזו משימה לא יכולת לסיים?",
              "unpointed": "איזו משימה לא יכולת לסיים?",
              "meaningZh": "哪项任务没做完？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "הייתי צריכה לקרוא רשימה, אבל עצרתי באמצע.",
              "unpointed": "הייתי צריכה לקרוא רשימה, אבל עצרתי באמצע.",
              "meaningZh": "要读一份名单，读到一半停了。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "הלכת בסוף הביתה? צריך שמישהו ימשיך לקרוא את הרשימה?",
              "unpointed": "הלכת בסוף הביתה? צריך שמישהו ימשיך לקרוא את הרשימה?",
              "meaningZh": "你后来回家了吗？名单还要找人接着看吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "לא הלכתי הביתה. ישבתי לנוח קצת, ואחר כך סיימתי לקרוא אותה בעצמי.",
              "unpointed": "לא הלכתי הביתה. ישבתי לנוח קצת, ואחר כך סיימתי לקרוא אותה בעצמי.",
              "meaningZh": "没回家。我坐下歇了一会儿，后来自己把名单看完了。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "来访者看「周二晚饭前读书时停下来休息，没看表，晚饭后读完了」。搭档只知道是周二，问清当时在做什么、后来有没有继续。把当事人记得的事说给第三人听。",
          "transferTask": "先说当时在做什么，再说怎么受到影响。把工作换成读书或搭车，听者复述受影响的时间和具体经过。",
          "transferReference": "鲁特：לא הלכתי הביתה. ישבתי לנוח קצת, ואחר כך סיימתי לקרוא אותה בעצמי.\n没回家。我坐下歇了一会儿，后来自己把名单看完了。",
          "grammarNote": "记录 תסמין（症状）时，把 להימשך（持续）和 להשתפר（好转）分开。听人说 הכאב חזר（疼痛又回来了），再听他记不记得中间有一段完全没疼。",
          "challengePrompt": "哪一项是本课表达「影响了」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "להביא את היומן",
              "meaningZh": "带上日记",
              "isCorrect": false
            },
            {
              "hebrew": "זה הפריע ל־",
              "meaningZh": "影响了",
              "isCorrect": true
            },
            {
              "hebrew": "אמרת חדר או קומה",
              "meaningZh": "你说的是房间还是楼层",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-19",
          "number": 19,
          "title": "没听清房间先复问",
          "tag": "独立解决问题",
          "scenario": "学员扮演来访者，目标是说清时间和安排。以下均为课堂角色资料。",
          "speakingFocus": "אמרת חדר או קומה（你说的是房间还是楼层）",
          "listenQuestion": "记录 תסמין（症状）时，把 להימשך（持续）和 להשתפר（好转）分开。听人说 הכאב חזר（疼痛又回来了），再听他记不记得中间有一段完全没疼。",
          "activeVocab": [
            {
              "hebrew": "אמרת חדר או קומה",
              "unpointed": "אמרת חדר או קומה",
              "meaningZh": "你说的是房间还是楼层",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "פגישה",
              "unpointed": "פגישה",
              "meaningZh": "会面",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "זה הפריע ל־",
              "unpointed": "זה הפריע ל־",
              "meaningZh": "影响了",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "hebrew": "אמרת חדר ארבע או קומה ארבע?",
              "unpointed": "אמרת חדר ארבע או קומה ארבע?",
              "meaningZh": "你说四号房还是四楼？",
              "isLearner": false
            },
            {
              "speaker": "诊所前台",
              "hebrew": "חדר ארבע. השעה שלוש, ותביא את היומן.",
              "unpointed": "חדר ארבע. השעה שלוש, ותביא את היומן.",
              "meaningZh": "是四号房。下午三点，记得带上症状日记。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "ליום רביעי הקרוב, נכון?",
              "unpointed": "ליום רביעי הקרוב, נכון?",
              "meaningZh": "是这周三，对吗？",
              "isLearner": false
            },
            {
              "speaker": "诊所前台",
              "hebrew": "כן. אכתוב לך את היום ואת החדר על דף.",
              "unpointed": "כן. אכתוב לך את היום ואת החדר על דף.",
              "meaningZh": "对，我把星期和房间写在纸上。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　房间改了，时间仍旧",
          "variantDialogue": [
            {
              "speaker": "林",
              "hebrew": "קיבלתי הודעה ״חדר 2 במקום 4״. גם השעה הוקדמה?",
              "unpointed": "קיבלתי הודעה ״חדר 2 במקום 4״. גם השעה הוקדמה?",
              "meaningZh": "我收到消息，说改去二号房。时间也提前了吗？",
              "isLearner": false
            },
            {
              "speaker": "诊所前台",
              "hebrew": "לא, השעה עדיין שלוש.",
              "unpointed": "לא, השעה עדיין שלוש.",
              "meaningZh": "没有，还是三点。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "אז אמחק רק את מספר החדר, ואביא את היומן כרגיל?",
              "unpointed": "אז אמחק רק את מספר החדר, ואביא את היומן כרגיל?",
              "meaningZh": "那我就只把房号改掉，照旧带上症状日记？",
              "isLearner": false
            },
            {
              "speaker": "诊所前台",
              "hebrew": "כן, תביא אותו גם הפעם.",
              "unpointed": "כן, תביא אותו גם הפעם.",
              "meaningZh": "对，这次也要带。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　短信里的房号和前台说的不一样",
          "thirdDialogue": [
            {
              "speaker": "林",
              "hebrew": "שמעתי ״ארבע״. זו השעה או החדר?",
              "unpointed": "שמעתי ״ארבע״. זו השעה או החדר?",
              "meaningZh": "听到「四」，是时间还是房号？",
              "isLearner": false
            },
            {
              "speaker": "诊所前台",
              "hebrew": "החדר. הפגישה ברביעי בשלוש, בחדר ארבע.",
              "unpointed": "החדר. הפגישה ברביעי בשלוש, בחדר ארבע.",
              "meaningZh": "指的是房号。预约在周三下午三点，四号房。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "מוזר, בהודעה שקיבלתי הבוקר כתוב חדר שתיים. לאן להגיע?",
              "unpointed": "מוזר, בהודעה שקיבלתי הבוקר כתוב חדר שתיים. לאן להגיע?",
              "meaningZh": "奇怪，我今天早上收到的消息写的是二号房。我该去哪儿？",
              "isLearner": false
            },
            {
              "speaker": "诊所前台",
              "hebrew": "רגע, אני בודקת. נכון, העבירו את הפגישה לחדר שתיים. השעה נשארה שלוש.",
              "unpointed": "רגע, אני בודקת. נכון, העבירו את הפגישה לחדר שתיים. השעה נשארה שלוש.",
              "meaningZh": "等一下，我查查。对，预约已经换到二号房了，时间还是三点。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "来访者手上是「周三 15:00，四号房」。前台暗选一张改约条：「改到六号房，时间照旧」或「改到 15:30，房间照旧」。前台给来访者捎口信，对方问清后把新安排记在日历上。",
          "transferTask": "在纸上画出房号和时间两个格子。让同伴改动其中一项，你只针对改动的那一项发问并更新记录。",
          "transferReference": "诊所前台：רגע, אני בודקת. נכון, העבירו את הפגישה לחדר שתיים. השעה נשארה שלוש.\n等一下，我查查。对，预约已经换到二号房了，时间还是三点。",
          "grammarNote": "记录 תסמין（症状）时，把 להימשך（持续）和 להשתפר（好转）分开。听人说 הכאב חזר（疼痛又回来了），再听他记不记得中间有一段完全没疼。",
          "challengePrompt": "哪一项是本课表达「你说的是房间还是楼层」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "אמרת חדר או קומה",
              "meaningZh": "你说的是房间还是楼层",
              "isCorrect": true
            },
            {
              "hebrew": "להביא את היומן",
              "meaningZh": "带上日记",
              "isCorrect": false
            },
            {
              "hebrew": "זה התחיל",
              "meaningZh": "起于",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-20",
          "number": 20,
          "title": "转告家人后续安排",
          "tag": "独立解决问题",
          "scenario": "学员扮演来访者，目标是说清时间和安排。以下均为课堂角色资料。",
          "speakingFocus": "להביא את היומן（带上日记）",
          "listenQuestion": "记录 תסמין（症状）时，把 להימשך（持续）和 להשתפר（好转）分开。听人说 הכאב חזר（疼痛又回来了），再听他记不记得中间有一段完全没疼。",
          "activeVocab": [
            {
              "hebrew": "להביא את היומן",
              "unpointed": "להביא את היומן",
              "meaningZh": "带上日记",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "מעקב",
              "unpointed": "מעקב",
              "meaningZh": "跟进",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "אמרת חדר או קומה",
              "unpointed": "אמרת חדר או קומה",
              "meaningZh": "你说的是房间还是楼层",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "מה אמרו להביא מחר?",
              "unpointed": "מה אמרו להביא מחר?",
              "meaningZh": "他们让明天带什么？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "את היומן שבו רשמתי מתי הכאב חזר. הפגישה בשלוש בחדר ארבע.",
              "unpointed": "את היומן שבו רשמתי מתי הכאב חזר. הפגישה בשלוש בחדר ארבע.",
              "meaningZh": "记着疼痛什么时候又发作的那本症状日记。三点在四号房见。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "אתה רוצה שאזכיר לך לפני שתצא?",
              "unpointed": "אתה רוצה שאזכיר לך לפני שתצא?",
              "meaningZh": "要我在你出门前提醒你吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כן, תזכירי לי לקחת את היומן לפני שאצא.",
              "unpointed": "כן, תזכירי לי לקחת את היומן לפני שאצא.",
              "meaningZh": "好，那在我出门前提醒我带上症状日记。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　工作人员以为这几天疼得一样厉害",
          "variantDialogue": [
            {
              "speaker": "医生",
              "hebrew": "רשמתי שבכל יום הכאב היה באותה עוצמה.",
              "unpointed": "רשמתי שבכל יום הכאב היה באותה עוצמה.",
              "meaningZh": "我记的是每天疼痛强度相同。",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לא בדיוק. בשני הוא נחלש, ובשלישי חזר בזמן העבודה.",
              "unpointed": "לא בדיוק. בשני הוא נחלש, ובשלישי חזר בזמן העבודה.",
              "meaningZh": "不完全对。周一减轻，周二工作时又疼了。",
              "isLearner": true
            },
            {
              "speaker": "医生",
              "hebrew": "ומה תרצה שאכתוב על העבודה?",
              "unpointed": "ומה תרצה שאכתוב על העבודה?",
              "meaningZh": "那工作这栏记什么？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "שעצרתי באמצע המשמרת. את הזמנים המדויקים אביא ביומן.",
              "unpointed": "שעצרתי באמצע המשמרת. את הזמנים המדויקים אביא ביומן.",
              "meaningZh": "记我值班中途停下。具体时间我会带日记来。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　请家人按新时间来接",
          "thirdDialogue": [
            {
              "speaker": "家人",
              "hebrew": "אתה צריך שאסיע אותך ביום רביעי?",
              "unpointed": "אתה צריך שאסיע אותך ביום רביעי?",
              "meaningZh": "你星期三需要我开车送你吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "הפגישה הועברה לחמישי. אני צריך להיות שם בתשע.",
              "unpointed": "הפגישה הועברה לחמישי. אני צריך להיות שם בתשע.",
              "meaningZh": "预约改到周四了，我得在早上九点赶到那儿。",
              "isLearner": true
            },
            {
              "speaker": "家人",
              "hebrew": "אותו חדר ואותם דברים בתיק?",
              "unpointed": "אותו חדר ואותם דברים בתיק?",
              "meaningZh": "还是原房间、带原来的东西？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "חדר שתיים, ולהביא את דף הרישום.",
              "unpointed": "חדר שתיים, ולהביא את דף הרישום.",
              "meaningZh": "二号房，要带记录表。",
              "isLearner": true
            },
            {
              "speaker": "家人",
              "hebrew": "בסדר, אקח אותך בחמישי. כבר מילאת את הדף?",
              "unpointed": "בסדר, אקח אותך בחמישי. כבר מילאת את הדף?",
              "meaningZh": "好，那我周四送你。记录表填好了吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "עוד לא. אכתוב שהכאב התחיל בראשון בערב וחזר בשלישי בעבודה, ואשים את הדף בתיק.",
              "unpointed": "עוד לא. אכתוב שהכאב התחיל בראשון בערב וחזר בשלישי בעבודה, ואשים את הדף בתיק.",
              "meaningZh": "还没。我会写上周日晚开始疼、周二上班时又疼了，填好就把表放进包里。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "家人还留着「周四九点，二号房」的旧安排。来访者另收到「改为周五十点，三号房，请带症状日记」。家人问清何时来接、带什么。来访者再告诉家人，日记里记录的是哪几天的事。",
          "transferTask": "反过来由家人接电话，记下改约后的星期、时间、房号和要带的东西，再留言通知来访者。来访者复述核对安排，对一下两个人的日历。",
          "transferReference": "林：עוד לא. אכתוב שהכאב התחיל בראשון בערב וחזר בשלישי בעבודה, ואשים את הדף בתיק.\n还没。我会写上周日晚开始疼、周二上班时又疼了，填好就把表放进包里。",
          "grammarNote": "记录 תסמין（症状）时，把 להימשך（持续）和 להשתפר（好转）分开。听人说 הכאב חזר（疼痛又回来了），再听他记不记得中间有一段完全没疼。",
          "challengePrompt": "哪一项是本课表达「带上日记」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "זה התחיל",
              "meaningZh": "起于",
              "isCorrect": false
            },
            {
              "hebrew": "זה הפריע ל־",
              "meaningZh": "影响了",
              "isCorrect": false
            },
            {
              "hebrew": "להביא את היומן",
              "meaningZh": "带上日记",
              "isCorrect": true
            }
          ]
        }
      ]
    },
    {
      "id": "b1-u06",
      "number": 6,
      "title": "租房和合住",
      "summary": "林和鲁特准备合租。林每月最多能出 2,000 谢克尔，鲁特上早班要搭公交。两份报价都按一人计算。",
      "coreWords": [
        {
          "hebrew": "שכר דירה",
          "unpointed": "שכר דירה",
          "meaningZh": "房租",
          "transliteration": ""
        },
        {
          "hebrew": "פיקדון",
          "unpointed": "פיקדון",
          "meaningZh": "押金",
          "transliteration": ""
        },
        {
          "hebrew": "חשבונות",
          "unpointed": "חשבונות",
          "meaningZh": "杂费",
          "transliteration": ""
        },
        {
          "hebrew": "כולל",
          "unpointed": "כולל",
          "meaningZh": "包含",
          "transliteration": ""
        },
        {
          "hebrew": "תורנות",
          "unpointed": "תורנות",
          "meaningZh": "轮值",
          "transliteration": ""
        }
      ],
      "keyExpressions": [
        "听到 כולל חשבונות，先查月租里包含哪些费用。听到 פיקדון，再问入住那天一共要付多少。两笔数要能分别告诉室友。"
      ],
      "unitTask": "比较两则房源，向室友解释选择并商定一项分工",
      "materialA": {
        "title": "材料甲",
        "hebrew": "דירה א: שכר דירה 1,800 ש״ח לאדם. חשבונות בנפרד, כ־300 ש״ח לאדם בחודש. קרובה לתחנה.",
        "unpointed": "דירה א: שכר דירה 1,800 ש״ח לאדם. חשבונות בנפרד, כ־300 ש״ח לאדם בחודש. קרובה לתחנה."
      },
      "materialB": {
        "title": "材料乙",
        "hebrew": "דירה ב: 1,950 ש״ח לאדם בחודש, כולל חשבונות. עשר דקות הליכה לתחנה. פיקדון בגובה חודש שכירות.",
        "unpointed": "דירה ב: 1,950 ש״ח לאדם בחודש, כולל חשבונות. עשר דקות הליכה לתחנה. פיקדון בגובה חודש שכירות."
      },
      "lessons": [
        {
          "id": "b1-21",
          "number": 21,
          "title": "房租里含哪些杂费",
          "tag": "独立解决问题",
          "scenario": "林和鲁特准备合租。林每月最多能出 2,000 谢克尔，鲁特上早班要搭公交。两份报价都按一人计算。",
          "speakingFocus": "מה כלול（包含什么）",
          "listenQuestion": "听到 כולל חשבונות，先查月租里包含哪些费用。听到 פיקדון，再问入住那天一共要付多少。两笔数要能分别告诉室友。",
          "activeVocab": [
            {
              "hebrew": "מה כלול",
              "unpointed": "מה כלול",
              "meaningZh": "包含什么",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "חשבונות",
              "unpointed": "חשבונות",
              "meaningZh": "杂费",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "כמה עולה",
              "unpointed": "כמה עולה",
              "meaningZh": "多少钱",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "hebrew": "בדירה א החשבונות כלולים בשכר הדירה?",
              "unpointed": "בדירה א החשבונות כלולים בשכר הדירה?",
              "meaningZh": "甲房的租金含杂费吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "לא, משלמים אותם בנפרד. ביחד זה בערך אלפיים ומאה לאדם.",
              "unpointed": "לא, משלמים אותם בנפרד. ביחד זה בערך אלפיים ומאה לאדם.",
              "meaningZh": "不含，要另付。加起来每人大约两千一。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "זה תמיד עוד שלוש מאות בחודש?",
              "unpointed": "זה תמיד עוד שלוש מאות בחודש?",
              "meaningZh": "每个月都是另加三百吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "זה רק אומדן. נבקש מבעל הדירה לראות את החשבונות של החודש שעבר.",
              "unpointed": "זה רק אומדן. נבקש מבעל הדירה לראות את החשבונות של החודש שעבר.",
              "meaningZh": "只是估算。我们请房东把上个月的账单给我们看看。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　广告只包水",
          "variantDialogue": [
            {
              "speaker": "林",
              "hebrew": "במודעה החדשה כתוב ״כולל מים״. גם חשמל בפנים?",
              "unpointed": "במודעה החדשה כתוב ״כולל מים״. גם חשמל בפנים?",
              "meaningZh": "新广告写「含水费」，电也包？",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "חשמל בנפרד. בחודש שעבר שילמנו מאה ועשרים לאדם.",
              "unpointed": "חשמל בנפרד. בחודש שעבר שילמנו מאה ועשרים לאדם.",
              "meaningZh": "电费另算，上个月我们每人交了一百二十谢克尔。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "אז אוסיף אותו לשכר הדירה כשאשווה.",
              "unpointed": "אז אוסיף אותו לשכר הדירה כשאשווה.",
              "meaningZh": "那我比较时把它加进房租。",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "ותזכור שזה היה חודש אחד. בקיץ הסכום עשוי להשתנות.",
              "unpointed": "ותזכור שזה היה חודש אחד. בקיץ הסכום עשוי להשתנות.",
              "meaningZh": "记得只代表一个月，夏天数额可能变。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　只包水费，夏天的电费呢",
          "thirdDialogue": [
            {
              "speaker": "林",
              "hebrew": "כתוב ״כולל מים״. האם המחיר כולל גם חשמל?",
              "unpointed": "כתוב ״כולל מים״. האם המחיר כולל גם חשמל?",
              "meaningZh": "广告上写着「含水费」，房租里也包电费吗？",
              "isLearner": false
            },
            {
              "speaker": "房东",
              "hebrew": "לא. בחודש שעבר החשמל היה מאה ועשרים לאדם.",
              "unpointed": "לא. בחודש שעבר החשמל היה מאה ועשרים לאדם.",
              "meaningZh": "不含。上月每人电费一百二。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "זה סכום קבוע בכל חודש?",
              "unpointed": "זה סכום קבוע בכל חודש?",
              "meaningZh": "每月固定？",
              "isLearner": false
            },
            {
              "speaker": "房东",
              "hebrew": "לא, בקיץ הוא לפעמים גבוה יותר.",
              "unpointed": "לא, בקיץ הוא לפעמים גבוה יותר.",
              "meaningZh": "不，夏季有时更高。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "התקציב שלי הוא אלפיים. אוכל לראות גם חשבון קיץ לפני שאחליט?",
              "unpointed": "התקציב שלי הוא אלפיים. אוכל לראות גם חשבון קיץ לפני שאחליט?",
              "meaningZh": "我预算两千。能先看一张夏季账单再决定吗？",
              "isLearner": false
            },
            {
              "speaker": "房东",
              "hebrew": "בטח. יש לי עדיין את החשבון של אוגוסט. אשלח לך אותו בערב.",
              "unpointed": "בטח. יש לי עדיין את החשבון של אוגוסט. אשלח לך אותו בערב.",
              "meaningZh": "可以，我还留着八月的电费单，晚上发给你。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "租客只看广告「1,800 ש״ח לאדם, כולל מים בלבד」，预算是 2,000。房东手上有一张上月每人 120 谢克尔的电费单，夏天那张得晚上才能找到。租客问过后，给室友留言，说清按上月算共多少钱、签约前还想看什么。",
          "transferTask": "圈出 כולל（包含）与 בנפרד（分开计算）。换成一则「כולל מים בלבד」（仅含水费）的租房启事，学员要追问其余开销后再估算每月总支出。",
          "transferReference": "房东：בטח. יש לי עדיין את החשבון של אוגוסט. אשלח לך אותו בערב.\n可以，我还留着八月的电费单，晚上发给你。",
          "grammarNote": "听到 כולל חשבונות，先查月租里包含哪些费用。听到 פיקדון，再问入住那天一共要付多少。两笔数要能分别告诉室友。",
          "challengePrompt": "哪一项是本课表达「包含什么」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "פעם בשבוע",
              "meaningZh": "每周一次",
              "isCorrect": false
            },
            {
              "hebrew": "מה כלול",
              "meaningZh": "包含什么",
              "isCorrect": true
            },
            {
              "hebrew": "תשלום חד־פעמי",
              "meaningZh": "一次性付款",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-22",
          "number": 22,
          "title": "押金和月支出要分开",
          "tag": "独立解决问题",
          "scenario": "林和鲁特准备合租。林每月最多能出 2,000 谢克尔，鲁特上早班要搭公交。两份报价都按一人计算。",
          "speakingFocus": "תשלום חד־פעמי（一次性付款）",
          "listenQuestion": "听到 כולל חשבונות，先查月租里包含哪些费用。听到 פיקדון，再问入住那天一共要付多少。两笔数要能分别告诉室友。",
          "activeVocab": [
            {
              "hebrew": "תשלום חד־פעמי",
              "unpointed": "תשלום חד־פעמי",
              "meaningZh": "一次性付款",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "פיקדון",
              "unpointed": "פיקדון",
              "meaningZh": "押金",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "מה כלול",
              "unpointed": "מה כלול",
              "meaningZh": "包含什么",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "hebrew": "בדירה ב משלמים בכל חודש עוד פיקדון?",
              "unpointed": "בדירה ב משלמים בכל חודש עוד פיקדון?",
              "meaningZh": "乙房每个月还要另外再交一笔押金吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "לא, הפיקדון חד־פעמי. בכל חודש משלמים אלף תשע מאות וחמישים.",
              "unpointed": "לא, הפיקדון חד־פעמי. בכל חודש משלמים אלף תשע מאות וחמישים.",
              "meaningZh": "不，押金一次性。每月付一千九百五十。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "אז כמה להביא ביום הכניסה?",
              "unpointed": "אז כמה להביא ביום הכניסה?",
              "meaningZh": "那入住那天准备多少？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "אם הפיקדון שווה לחודש שלם, צריך שלושת אלפים ותשע מאות עם החודש הראשון.",
              "unpointed": "אם הפיקדון שווה לחודש שלם, צריך שלושת אלפים ותשע מאות עם החודש הראשון.",
              "meaningZh": "若押金为整月租金，加首月要三千九百。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　押金变低，月租却抬高",
          "variantDialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "בדירה אחרת מבקשים רק חצי חודש פיקדון. זה בהכרח זול יותר?",
              "unpointed": "בדירה אחרת מבקשים רק חצי חודש פיקדון. זה בהכרח זול יותר?",
              "meaningZh": "另一套只押半个月，一定便宜吗？",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "מה שכר הדירה שם?",
              "unpointed": "מה שכר הדירה שם?",
              "meaningZh": "月租多少？",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "אלפיים ומאה בכל חודש.",
              "unpointed": "אלפיים ומאה בכל חודש.",
              "meaningZh": "每月二千一。",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "אז בכניסה נשלם 3,150 שקלים, פחות מבדירה ב. אבל כל חודש נצטרך לשלם 2,100. זה יותר ממה שלין יכול לשלם.",
              "unpointed": "אז בכניסה נשלם 3,150 שקלים, פחות מבדירה ב. אבל כל חודש נצטרך לשלם 2,100. זה יותר ממה שלין יכול לשלם.",
              "meaningZh": "那入住先付 3,150 谢克尔，比乙房少。可每月要付 2,100，超过林的预算了。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　入住那天究竟要准备多少钱",
          "thirdDialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "אמרת שהדירה עולה שלושת אלפים ותשע מאות בכל חודש?",
              "unpointed": "אמרת שהדירה עולה שלושת אלפים ותשע מאות בכל חודש?",
              "meaningZh": "你是说这套房子每个月要三千九百谢克尔吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "זה הסכום הראשון: שכר דירה של אלף תשע מאות וחמישים ועוד פיקדון באותו סכום.",
              "unpointed": "זה הסכום הראשון: שכר דירה של אלף תשע מאות וחמישים ועוד פיקדון באותו סכום.",
              "meaningZh": "是第一笔。租金一千九百五十，再加同额押金。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "ובחודש השני שוב פיקדון?",
              "unpointed": "ובחודש השני שוב פיקדון?",
              "meaningZh": "次月还交押金？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לא, את הפיקדון נותנים רק כשנכנסים. בחודש השני נשלם רק שכר דירה.",
              "unpointed": "לא, את הפיקדון נותנים רק כשנכנסים. בחודש השני נשלם רק שכר דירה.",
              "meaningZh": "不用，押金只在入住时交。第二个月只付房租。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "אז התקציב החודשי מספיק, אבל מה לגבי יום הכניסה?",
              "unpointed": "אז התקציב החודשי מספיק, אבל מה לגבי יום הכניסה?",
              "meaningZh": "那每月的预算倒是够了，可入住当天要交多少钱呢？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "אני אבדוק אם נשאר לי מספיק כסף לפיקדון. תוכל לשאול את בעל הדירה מתי מקבלים אותו בחזרה?",
              "unpointed": "אני אבדוק אם נשאר לי מספיק כסף לפיקדון. תוכל לשאול את בעל הדירה מתי מקבלים אותו בחזרה?",
              "meaningZh": "我算算手头的钱够不够付押金。你能问问房东什么时候退吗？",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "轮换房东与租客，分别把月付和一次性费用写在两张纸上，复述核对入住时须准备多少钱。",
          "transferTask": "再换一套房。租客知道月租 1,800 谢克尔，入住当天手里有 3,000。房东知道这次只收半个月房租作押金。算完再决定能不能入住，最后对账：首笔 2,700，此后每月 1,800。",
          "transferReference": "林：אני אבדוק אם נשאר לי מספיק כסף לפיקדון. תוכל לשאול את בעל הדירה מתי מקבלים אותו בחזרה?\n我算算手头的钱够不够付押金。你能问问房东什么时候退吗？",
          "grammarNote": "听到 כולל חשבונות，先查月租里包含哪些费用。听到 פיקדון，再问入住那天一共要付多少。两笔数要能分别告诉室友。",
          "challengePrompt": "哪一项是本课表达「一次性付款」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "תשלום חד־פעמי",
              "meaningZh": "一次性付款",
              "isCorrect": true
            },
            {
              "hebrew": "פעם בשבוע",
              "meaningZh": "每周一次",
              "isCorrect": false
            },
            {
              "hebrew": "בתוך התקציב",
              "meaningZh": "在预算内",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-23",
          "number": 23,
          "title": "商量谁在什么时候打扫",
          "tag": "独立解决问题",
          "scenario": "林和鲁特准备合租。林每月最多能出 2,000 谢克尔，鲁特上早班要搭公交。两份报价都按一人计算。",
          "speakingFocus": "פעם בשבוע（每周一次）",
          "listenQuestion": "听到 כולל חשבונות，先查月租里包含哪些费用。听到 פיקדון，再问入住那天一共要付多少。两笔数要能分别告诉室友。",
          "activeVocab": [
            {
              "hebrew": "פעם בשבוע",
              "unpointed": "פעם בשבוע",
              "meaningZh": "每周一次",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "תורנות",
              "unpointed": "תורנות",
              "meaningZh": "轮值",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "תשלום חד־פעמי",
              "unpointed": "תשלום חד־פעמי",
              "meaningZh": "一次性付款",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "hebrew": "אם אעבוד בבוקר, תוכלי לנקות בערב?",
              "unpointed": "אם אעבוד בבוקר, תוכלי לנקות בערב?",
              "meaningZh": "我上早班的话，你能晚上打扫吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "כן, אבל לא בכל ערב. בוא נעשה תורנות פעם בשבוע.",
              "unpointed": "כן, אבל לא בכל ערב. בוא נעשה תורנות פעם בשבוע.",
              "meaningZh": "可以，但不能每晚。咱们一周轮一次如何？",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "מי יחליף אותי אם אהיה במשמרת בתורי?",
              "unpointed": "מי יחליף אותי אם אהיה במשמרת בתורי?",
              "meaningZh": "要是轮到我打扫那天我刚好值班，谁能替我一下？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "תודיע מראש ונחליף שבועות, במקום להשאיר את המטבח מלוכלך.",
              "unpointed": "תודיע מראש ונחליף שבועות, במקום להשאיר את המטבח מלוכלך.",
              "meaningZh": "提前说，我们换周，免得厨房一直脏着。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　值班每周轮转，固定星期不合适",
          "variantDialogue": [
            {
              "speaker": "林",
              "hebrew": "כל יום רביעי יהיה תורך?",
              "unpointed": "כל יום רביעי יהיה תורך?",
              "meaningZh": "每周三都轮你？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "המשמרות שלי משתנות. אפשר לקבוע בכל ראשון מי פנוי?",
              "unpointed": "המשמרות שלי משתנות. אפשר לקבוע בכל ראשון מי פנוי?",
              "meaningZh": "我班次不固定。能每周日看谁有空吗？",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "כן. העיקר שכל אחד מאיתנו ינקה פעם בשבוע.",
              "unpointed": "כן. העיקר שכל אחד מאיתנו ינקה פעם בשבוע.",
              "meaningZh": "行，只要我们每人每周都打扫一次。",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "ארשום את התור על המקרר כדי שנוכל לבדוק.",
              "unpointed": "ארשום את התור על המקרר כדי שנוכל לבדוק.",
              "meaningZh": "我把轮值写冰箱上，方便核对。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　鲁特的名字怎么出现了两次",
          "thirdDialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "אמרנו שכל אחד מנקה פעם בשבוע. למה שמי מופיע פעמיים?",
              "unpointed": "אמרנו שכל אחד מנקה פעם בשבוע. למה שמי מופיע פעמיים?",
              "meaningZh": "说好每人每周打扫一次，为何我名字出现两次？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "חשבתי שאת פנויה גם בשלישי וגם בשישי.",
              "unpointed": "חשבתי שאת פנויה גם בשלישי וגם בשישי.",
              "meaningZh": "我还以为你周二和周五两天都有空呢。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "אני פנויה בשניהם, אבל אבחר בשישי. מתי אתה יכול?",
              "unpointed": "אני פנויה בשניהם, אבל אבחר בשישי. מתי אתה יכול?",
              "meaningZh": "都有空，但我选周五。你何时行？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "בשלישי בערב. מי ינקה אם אחד מאיתנו נוסע?",
              "unpointed": "בשלישי בערב. מי ינקה אם אחד מאיתנו נוסע?",
              "meaningZh": "我周二晚上可以。要是赶上谁出远门，那周谁来打扫？",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "נשלח הודעה ונבדוק אם השני יכול להחליף.",
              "unpointed": "נשלח הודעה ונבדוק אם השני יכול להחליף.",
              "meaningZh": "到时候发条消息，先问对方能不能换。",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "אז השבוע אני בשלישי ואת בשישי. אכתוב את זה על המקרר.",
              "unpointed": "אז השבוע אני בשלישי ואת בשישי. אכתוב את זה על המקרר.",
              "meaningZh": "那本周我周二，你周五。我写在冰箱上。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "各藏一个冲突日。填一周轮值表，由另一人核实每人实际轮几次。",
          "transferTask": "下周二晚和周五晚各要一人打扫。林周二值晚班，鲁特周五不在家。各人只看自己的日程，问清对方什么时候能做，把名字写到对应的日子。",
          "transferReference": "林：אז השבוע אני בשלישי ואת בשישי. אכתוב את זה על המקרר.\n那本周我周二，你周五。我写在冰箱上。",
          "grammarNote": "听到 כולל חשבונות，先查月租里包含哪些费用。听到 פיקדון，再问入住那天一共要付多少。两笔数要能分别告诉室友。",
          "challengePrompt": "哪一项是本课表达「每周一次」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "בתוך התקציב",
              "meaningZh": "在预算内",
              "isCorrect": false
            },
            {
              "hebrew": "מה כלול",
              "meaningZh": "包含什么",
              "isCorrect": false
            },
            {
              "hebrew": "פעם בשבוע",
              "meaningZh": "每周一次",
              "isCorrect": true
            }
          ]
        },
        {
          "id": "b1-24",
          "number": 24,
          "title": "把租房选择写给室友",
          "tag": "独立解决问题",
          "scenario": "林和鲁特准备合租。林每月最多能出 2,000 谢克尔，鲁特上早班要搭公交。两份报价都按一人计算。",
          "speakingFocus": "בתוך התקציב（在预算内）",
          "listenQuestion": "听到 כולל חשבונות，先查月租里包含哪些费用。听到 פיקדון，再问入住那天一共要付多少。两笔数要能分别告诉室友。",
          "activeVocab": [
            {
              "hebrew": "בתוך התקציב",
              "unpointed": "בתוך התקציב",
              "meaningZh": "在预算内",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "האוטובוס הראשון",
              "unpointed": "האוטובוס הראשון",
              "meaningZh": "首班公交",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "פעם בשבוע",
              "unpointed": "פעם בשבוע",
              "meaningZh": "每周一次",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "למה לבחור בדירה הרחוקה יותר?",
              "unpointed": "למה לבחור בדירה הרחוקה יותר?",
              "meaningZh": "为什么选远一点的房子？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כי גם עם החשבונות היא בתקציב. נבדוק אם האוטובוס הראשון יוצא בזמן למשמרת שלך.",
              "unpointed": "כי גם עם החשבונות היא בתקציב. נבדוק אם האוטובוס הראשון יוצא בזמן למשמרת שלך.",
              "meaningZh": "含杂费也在预算内。我们得查首班车能否赶上你的班。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "ואם הקו הראשון מאוחר מדי?",
              "unpointed": "ואם הקו הראשון מאוחר מדי?",
              "meaningZh": "若首班车太晚？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "נחפש חלופה לפני שנחתום ונחשב שוב את עלות הנסיעה.",
              "unpointed": "נחפש חלופה לפני שנחתום ונחשב שוב את עלות הנסיעה.",
              "meaningZh": "签约前找替代走法，重新算交通费。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　甲房的杂费估算变了，押金还没问清",
          "variantDialogue": [
            {
              "speaker": "林",
              "hebrew": "בעל הדירה מעריך שהחשבונות בדירה א יעלו לנו רק מאה לאדם.",
              "unpointed": "בעל הדירה מעריך שהחשבונות בדירה א יעלו לנו רק מאה לאדם.",
              "meaningZh": "房东估计，甲房的杂费每人只要一百。",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "אז היא עולה פחות מדירה ב בכל חודש וקרובה לתחנה.",
              "unpointed": "אז היא עולה פחות מדירה ב בכל חודש וקרובה לתחנה.",
              "meaningZh": "那每月比乙房便宜，也靠近车站。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "את מוכנה לבחור בה מיד?",
              "unpointed": "את מוכנה לבחור בה מיד?",
              "meaningZh": "你愿意马上选吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "אחרי שנברר מה הפיקדון. על זה לא קיבלנו תשובה.",
              "unpointed": "אחרי שנברר מה הפיקדון. על זה לא קיבלנו תשובה.",
              "meaningZh": "先问押金。这项还没有答复。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　甲房降了价，签约前还想问什么",
          "thirdDialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "אם החשבונות בדירה א ירדו למאה, עדיין תבחר בדירה ב?",
              "unpointed": "אם החשבונות בדירה א ירדו למאה, עדיין תבחר בדירה ב?",
              "meaningZh": "若甲房杂费降到一百，你还选乙吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "עכשיו א עולה בערך אלף ותשע מאות לאדם, והיא קרובה יותר לתחנה.",
              "unpointed": "עכשיו א עולה בערך אלף ותשע מאות לאדם, והיא קרובה יותר לתחנה.",
              "meaningZh": "甲房现在约一千九，比乙更近车站。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "ככה היא בתקציב, והתחנה ממש קרובה. המחיר של החשבונות קבוע?",
              "unpointed": "ככה היא בתקציב, והתחנה ממש קרובה. המחיר של החשבונות קבוע?",
              "meaningZh": "这么算在预算内，车站也近。杂费是固定的吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "זה אומדן. לפני שנחליט נבקש חשבון אחרון.",
              "unpointed": "זה אומדן. לפני שנחליט נבקש חשבון אחרון.",
              "meaningZh": "是估算。决定前要近期账单。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "ומה ידוע על הפיקדון באותה דירה?",
              "unpointed": "ומה ידוע על הפיקדון באותה דירה?",
              "meaningZh": "那套的押金呢？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "עוד לא שאלתי. אכתוב לבעל הדירה הערב ונחליט אחרי שיענה.",
              "unpointed": "עוד לא שאלתי. אכתוב לבעל הדירה הערב ונחליט אחרי שיענה.",
              "meaningZh": "我还没问。今晚我给房东发消息，等他答了我们再定。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "改动一项报价，给室友留四句话，说清每月总额、交通便利度、入住费用，以及你为什么改选或坚持原选择。",
          "transferTask": "再来一条新消息。房东说甲房的杂费是每人每月固定 150，入住要另交 900 押金。林最多能拿出 3,000 付首笔租金、当月杂费和押金。鲁特只看你发的留言，在两套房中选一套，并说出两套房每月的花费和她上早班要考虑的事。",
          "transferReference": "林：עוד לא שאלתי. אכתוב לבעל הדירה הערב ונחליט אחרי שיענה.\n我还没问。今晚我给房东发消息，等他答了我们再定。",
          "grammarNote": "听到 כולל חשבונות，先查月租里包含哪些费用。听到 פיקדון，再问入住那天一共要付多少。两笔数要能分别告诉室友。",
          "challengePrompt": "哪一项是本课表达「在预算内」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "תשלום חד־פעמי",
              "meaningZh": "一次性付款",
              "isCorrect": false
            },
            {
              "hebrew": "בתוך התקציב",
              "meaningZh": "在预算内",
              "isCorrect": true
            },
            {
              "hebrew": "מה כלול",
              "meaningZh": "包含什么",
              "isCorrect": false
            }
          ]
        }
      ]
    },
    {
      "id": "b1-u07",
      "number": 7,
      "title": "学习经历和求职",
      "summary": "诺娅准备应聘图书馆班次。她有志愿经历，还没做过排班。",
      "coreWords": [
        {
          "hebrew": "קורות חיים",
          "unpointed": "קורות חיים",
          "meaningZh": "简历",
          "transliteration": ""
        },
        {
          "hebrew": "ניסיון",
          "unpointed": "ניסיון",
          "meaningZh": "经验",
          "transliteration": ""
        },
        {
          "hebrew": "להתנדב",
          "unpointed": "להתנדב",
          "meaningZh": "做志愿者",
          "transliteration": ""
        },
        {
          "hebrew": "אחריות",
          "unpointed": "אחריות",
          "meaningZh": "职责",
          "transliteration": ""
        },
        {
          "hebrew": "הכשרה",
          "unpointed": "הכשרה",
          "meaningZh": "培训",
          "transliteration": ""
        }
      ],
      "keyExpressions": [
        "启事写 רצוי 时，看看什么经验会加分；写 חובה 时，问清少了这项还能不能申请。留意周三的下课时间和实际能到岗的时间。"
      ],
      "unitTask": "写一段报名介绍，根据面谈追问补一个真实例子",
      "materialA": {
        "title": "材料甲",
        "hebrew": "מודעה: דרוש עובד לערבי שני ורביעי. ניסיון עם קהל רצוי. הדרכה תינתן במקום.",
        "unpointed": "מודעה: דרוש עובד לערבי שני ורביעי. ניסיון עם קהל רצוי. הדרכה תינתן במקום."
      },
      "materialB": {
        "title": "材料乙",
        "hebrew": "נועה: שנת התנדבות בספרייה. עזרתי למבקרים למצוא ספרים. ברביעי אני לומדת עד שש.",
        "unpointed": "נועה: שנת התנדבות בספרייה. עזרתי למבקרים למצוא ספרים. ברביעי אני לומדת עד שש."
      },
      "lessons": [
        {
          "id": "b1-25",
          "number": 25,
          "title": "从启事读出必要和优先",
          "tag": "独立解决问题",
          "scenario": "诺娅准备应聘图书馆班次。她有志愿经历，还没做过排班。",
          "speakingFocus": "רצוי（有……为佳）",
          "listenQuestion": "启事写 רצוי 时，看看什么经验会加分；写 חובה 时，问清少了这项还能不能申请。留意周三的下课时间和实际能到岗的时间。",
          "activeVocab": [
            {
              "hebrew": "רצוי",
              "unpointed": "רצוי",
              "meaningZh": "有……为佳",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "מודעה",
              "unpointed": "מודעה",
              "meaningZh": "启事",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "אני יכולה להגיע",
              "unpointed": "אני יכולה להגיע",
              "meaningZh": "我到得了",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "חייבים ניסיון עם קהל?",
              "unpointed": "חייבים ניסיון עם קהל?",
              "meaningZh": "一定得有接待经验吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "כתוב ״רצוי״. מה שחייבים הוא לעבוד בשני הערבים.",
              "unpointed": "כתוב ״רצוי״. מה שחייבים הוא לעבוד בשני הערבים.",
              "meaningZh": "写的是「优先」。必须做到的是这两晚能工作。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "אבל ברביעי אני לומדת עד שש. אולי אני בכלל לא יכולה לעבוד שם?",
              "unpointed": "אבל ברביעי אני לומדת עד שש. אולי אני בכלל לא יכולה לעבוד שם?",
              "meaningZh": "可我周三上课到六点。会不会根本赶不上？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "עוד לא כתבו באיזו שעה מתחילים. כדאי לשאול.",
              "unpointed": "עוד לא כתבו באיזו שעה מתחילים. כדאי לשאול.",
              "meaningZh": "上面还没写几点上班。问问吧。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　新启事将经验改成必须",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "במודעה השנייה כתוב ״ניסיון בהשאלה חובה״. ההתנדבות שלי מספיקה?",
              "unpointed": "במודעה השנייה כתוב ״ניסיון בהשאלה חובה״. ההתנדבות שלי מספיקה?",
              "meaningZh": "第二则启事写「须有借阅经验」，志愿服务够吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "תלוי מה עשית. רשמת השאלות בעצמך?",
              "unpointed": "תלוי מה עשית. רשמת השאלות בעצמך?",
              "meaningZh": "看你做过什么。亲自登记过借阅吗？",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "רק ליוויתי קוראים למדפים.",
              "unpointed": "רק ליוויתי קוראים למדפים.",
              "meaningZh": "我只是带读者找书架。",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "אז תשאלי אם ליווי נחשב, ותארי בדיוק במה התנסית.",
              "unpointed": "אז תשאלי אם ליווי נחשב, ותארי בדיוק במה התנסית.",
              "meaningZh": "那就问引导是否算，并准确描述你的经历。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　图书馆的晚班最早几点到",
          "thirdDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "התנדבתי בספרייה, אבל זו תהיה העבודה הראשונה שלי בשכר. אפשר להגיש מועמדות?",
              "unpointed": "התנדבתי בספרייה, אבל זו תהיה העבודה הראשונה שלי בשכר. אפשר להגיש מועמדות?",
              "meaningZh": "我在图书馆做过志愿者，但还没做过有薪工作。可以申请吗？",
              "isLearner": false
            },
            {
              "speaker": "招聘人",
              "hebrew": "כן, גם ניסיון בהתנדבות נחשב. חשוב לנו שתוכלי לעבוד גם בשני בערב וגם ברביעי בערב.",
              "unpointed": "כן, גם ניסיון בהתנדבות נחשב. חשוב לנו שתוכלי לעבוד גם בשני בערב וגם ברביעי בערב.",
              "meaningZh": "可以，志愿服务的经验也算。我们需要你周一和周三晚上都能来。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "עזרתי שם למבקרים למצוא ספרים. הבעיה היא שברביעי אני לומדת עד שש.",
              "unpointed": "עזרתי שם למבקרים למצוא ספרים. הבעיה היא שברביעי אני לומדת עד שש.",
              "meaningZh": "我在那儿帮读者找书。不过我周三要上课到六点。",
              "isLearner": false
            },
            {
              "speaker": "招聘人",
              "hebrew": "מתי תוכלי להגיע אחרי השיעור?",
              "unpointed": "מתי תוכלי להגיע אחרי השיעור?",
              "meaningZh": "那下课后你几点能到？",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "רק בשש וחצי. באיזו שעה המשמרת מתחילה?",
              "unpointed": "רק בשש וחצי. באיזו שעה המשמרת מתחילה?",
              "meaningZh": "最早六点半。班次几点开始？",
              "isLearner": false
            },
            {
              "speaker": "招聘人",
              "hebrew": "אבדוק אם התחלה בשש וחצי אפשרית ואחזור אלייך.",
              "unpointed": "אבדוק אם התחלה בשש וחצי אפשרית ואחזור אלייך.",
              "meaningZh": "我查查看能否六点半开始，再回复你。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "换一份启事「ניסיון בעבודה עם קהל חובה. שעות העבודה גמישות」。应聘者只知道自己在图书馆做过一年志愿者，周三最早 18:30 到。招聘人知道志愿经历也算，周三可以从 18:00 或 19:00 开始。这次能不能排班？等两人问过再填。",
          "transferTask": "用不同颜色标出 חובה（必须）与 רצוי（优先）。对调两个条件后，让应聘者重新组织自我介绍的顺序。",
          "transferReference": "招聘人：אבדוק אם התחלה בשש וחצי אפשרית ואחזור אלייך.\n我查查看能否六点半开始，再回复你。",
          "grammarNote": "启事写 רצוי 时，看看什么经验会加分；写 חובה 时，问清少了这项还能不能申请。留意周三的下课时间和实际能到岗的时间。",
          "challengePrompt": "哪一项是本课表达「有……为佳」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "רצוי",
              "meaningZh": "有……为佳",
              "isCorrect": true
            },
            {
              "hebrew": "יש לי ניסיון",
              "meaningZh": "有……经验",
              "isCorrect": false
            },
            {
              "hebrew": "אוכל להתחיל",
              "meaningZh": "我能开始",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-26",
          "number": 26,
          "title": "用一件事说明经验",
          "tag": "独立解决问题",
          "scenario": "诺娅准备应聘图书馆班次。她有志愿经历，还没做过排班。",
          "speakingFocus": "יש לי ניסיון（有……经验）",
          "listenQuestion": "启事写 רצוי 时，看看什么经验会加分；写 חובה 时，问清少了这项还能不能申请。留意周三的下课时间和实际能到岗的时间。",
          "activeVocab": [
            {
              "hebrew": "יש לי ניסיון",
              "unpointed": "יש לי ניסיון",
              "meaningZh": "有……经验",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "בפועל",
              "unpointed": "בפועל",
              "meaningZh": "实际上",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "רצוי",
              "unpointed": "רצוי",
              "meaningZh": "有……为佳",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "面试官",
              "hebrew": "כשאת אומרת שעבדת עם קהל, מה עשית בפועל?",
              "unpointed": "כשאת אומרת שעבדת עם קהל, מה עשית בפועל?",
              "meaningZh": "你说接待过读者，实际做过什么？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "למשל, כשקורא לא זכר שם של ספר, שאלתי על הסיפור וחיפשנו יחד.",
              "unpointed": "למשל, כשקורא לא זכר שם של ספר, שאלתי על הסיפור וחיפשנו יחד.",
              "meaningZh": "比如读者忘记书名，我就问情节，一起找。",
              "isLearner": true
            },
            {
              "speaker": "面试官",
              "hebrew": "ומה קרה בסוף עם אותו קורא?",
              "unpointed": "ומה קרה בסוף עם אותו קורא?",
              "meaningZh": "最后那位读者怎么样？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "מצאנו שני ספרים דומים והוא זיהה את הציור שעל הכריכה.",
              "unpointed": "מצאנו שני ספרים דומים והוא זיהה את הציור שעל הכריכה.",
              "meaningZh": "我们找到两本相似的，他认出了封面图。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　用课堂经验申请活动接待",
          "variantDialogue": [
            {
              "speaker": "林",
              "hebrew": "מעולם לא עבדתי באירוע. מה אוכל לספר?",
              "unpointed": "מעולם לא עבדתי באירוע. מה אוכל לספר?",
              "meaningZh": "我从没在活动现场工作过，能讲什么？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "היית אחראי על תלמידים חדשים. מה עשית ביום הראשון?",
              "unpointed": "היית אחראי על תלמידים חדשים. מה עשית ביום הראשון?",
              "meaningZh": "你负责过新生接待。第一天做了什么？",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "בדקתי שמות והובלתי כל אחד לכיתה.",
              "unpointed": "בדקתי שמות והובלתי כל אחד לכיתה.",
              "meaningZh": "核对名单，带每个人去教室。",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "זה כבר מראה איך אתה מקבל אנשים. ספר על מישהו שהיה צריך עזרה נוספת.",
              "unpointed": "זה כבר מראה איך אתה מקבל אנשים. ספר על מישהו שהיה צריך עזרה נוספת.",
              "meaningZh": "这已经能说明你怎样接待人了。再讲一个需要额外帮助的人。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　申请表是你填的，还是新生自己填的",
          "thirdDialogue": [
            {
              "speaker": "面试官",
              "hebrew": "אמרת שעזרת לסטודנטים חדשים. מה עשית בעצמך?",
              "unpointed": "אמרת שעזרת לסטודנטים חדשים. מה עשית בעצמך?",
              "meaningZh": "你说帮过新生，你自己做了什么？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "סטודנט אחד לא מצא את טופס ההרשמה. הראיתי לו איפה ללחוץ.",
              "unpointed": "סטודנט אחד לא מצא את טופס ההרשמה. הראיתי לו איפה ללחוץ.",
              "meaningZh": "有个学生找不到报名表，我指给他看该点哪儿。",
              "isLearner": true
            },
            {
              "speaker": "面试官",
              "hebrew": "מילאת את הטופס במקומו?",
              "unpointed": "מילאת את הטופס במקומו?",
              "meaningZh": "是你代填的吗？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "לא. הוא מילא, ואני הסברתי שדה אחד שלא הבין.",
              "unpointed": "לא. הוא מילא, ואני הסברתי שדה אחד שלא הבין.",
              "meaningZh": "不是。他自己填，我解释了他没看懂的那一栏。",
              "isLearner": true
            },
            {
              "speaker": "面试官",
              "hebrew": "איך ידעת שהעזרה הספיקה?",
              "unpointed": "איך ידעת שהעזרה הספיקה?",
              "meaningZh": "怎么知道帮到他了？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "הוא קיבל אישור והראה לי אותו. בפעם הבאה ראיתי שהוא כבר מסתדר בלי עזרה.",
              "unpointed": "הוא קיבל אישור והראה לי אותו. בפעם הבאה ראיתי שהוא כבר מסתדר בלי עזרה.",
              "meaningZh": "他把收到的确认消息给我看了。下次我看他已经能自己办好了。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "应聘者的经历是「我帮读者找到了书，最后是馆员办的借阅」。面试官想知道她会不会独立办借阅。问清她亲手做过哪一步，再决定入职后要教她什么。",
          "transferTask": "换成协助新同学报名。用过去时讲自己的一个动作和结果；由面试官追问表格是谁填的，再用一句话记下应聘者会做什么。",
          "transferReference": "诺娅：הוא קיבל אישור והראה לי אותו. בפעם הבאה ראיתי שהוא כבר מסתדר בלי עזרה.\n他把收到的确认消息给我看了。下次我看他已经能自己办好了。",
          "grammarNote": "启事写 רצוי 时，看看什么经验会加分；写 חובה 时，问清少了这项还能不能申请。留意周三的下课时间和实际能到岗的时间。",
          "challengePrompt": "哪一项是本课表达「有……经验」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "אוכל להתחיל",
              "meaningZh": "我能开始",
              "isCorrect": false
            },
            {
              "hebrew": "אצטרך הדרכה",
              "meaningZh": "我需要培训",
              "isCorrect": false
            },
            {
              "hebrew": "יש לי ניסיון",
              "meaningZh": "有……经验",
              "isCorrect": true
            }
          ]
        },
        {
          "id": "b1-27",
          "number": 27,
          "title": "说明时间限制并求证",
          "tag": "独立解决问题",
          "scenario": "诺娅准备应聘图书馆班次。她有志愿经历，还没做过排班。",
          "speakingFocus": "אוכל להתחיל（我能开始）",
          "listenQuestion": "启事写 רצוי 时，看看什么经验会加分；写 חובה 时，问清少了这项还能不能申请。留意周三的下课时间和实际能到岗的时间。",
          "activeVocab": [
            {
              "hebrew": "אוכל להתחיל",
              "unpointed": "אוכל להתחיל",
              "meaningZh": "我能开始",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "משמרת ערב",
              "unpointed": "משמרת ערב",
              "meaningZh": "晚班",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "יש לי ניסיון",
              "unpointed": "יש לי ניסיון",
              "meaningZh": "有……经验",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "招聘人",
              "hebrew": "ברביעי תוכלי להתחיל בחמש?",
              "unpointed": "ברביעי תוכלי להתחיל בחמש?",
              "meaningZh": "周三能五点开始吗？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "אני מסיימת ללמוד בשש. אם אפשר להתחיל בשש וחצי, אוכל להגיע.",
              "unpointed": "אני מסיימת ללמוד בשש. אם אפשר להתחיל בשש וחצי, אוכל להגיע.",
              "meaningZh": "我六点下课。如果六点半能开始，我可以到。",
              "isLearner": true
            },
            {
              "speaker": "招聘人",
              "hebrew": "וביום שני יש מגבלה דומה?",
              "unpointed": "וביום שני יש מגבלה דומה?",
              "meaningZh": "周一也有类似的限制吗？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "לא. בשני אוכל להתחיל בחמש כמו שביקשתם.",
              "unpointed": "לא. בשני אוכל להתחיל בחמש כמו שביקשתם.",
              "meaningZh": "没有，周一我能按你们要求五点开始。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　交通时间改变最早承诺",
          "variantDialogue": [
            {
              "speaker": "排班员",
              "hebrew": "כתבת שתוכלי להתחיל בשש ברגע שהשיעור מסתיים.",
              "unpointed": "כתבת שתוכלי להתחיל בשש ברגע שהשיעור מסתיים.",
              "meaningZh": "你在表上写六点一下课就能立刻上班。",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "בעצם אצטרך גם להגיע מהקמפוס. כמה רחוקה הספרייה?",
              "unpointed": "בעצם אצטרך גם להגיע מהקמפוס. כמה רחוקה הספרייה?",
              "meaningZh": "其实我还要从校园过来。图书馆多远？",
              "isLearner": true
            },
            {
              "speaker": "排班员",
              "hebrew": "כרבע שעה באוטובוס, בלי ההמתנה.",
              "unpointed": "כרבע שעה באוטובוס, בלי ההמתנה.",
              "meaningZh": "公车约一刻钟，不算等车。",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "אבדוק מתי האוטובוס יוצא ואחזור אליך. אולי אספיק לשש וחצי.",
              "unpointed": "אבדוק מתי האוטובוס יוצא ואחזור אליך. אולי אספיק לשש וחצי.",
              "meaningZh": "我查一下公交几点发，再回你。六点半也许赶得上。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　这周三能早到，下周三也行吗",
          "thirdDialogue": [
            {
              "speaker": "排班员",
              "hebrew": "הקורס נגמר מוקדם יותר השבוע. אז את יכולה להתחיל בחמש בכל יום רביעי?",
              "unpointed": "הקורס נגמר מוקדם יותר השבוע. אז את יכולה להתחיל בחמש בכל יום רביעי?",
              "meaningZh": "这周课提前结束。以后每周三都能五点上班吗？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "רק השבוע השיעור נגמר בחמש. גם אז אני צריכה זמן להגיע.",
              "unpointed": "רק השבוע השיעור נגמר בחמש. גם אז אני צריכה זמן להגיע.",
              "meaningZh": "只有这周五点下课，而且我还需要赶路的时间。",
              "isLearner": true
            },
            {
              "speaker": "排班员",
              "hebrew": "כמה זמן הדרך?",
              "unpointed": "כמה זמן הדרך?",
              "meaningZh": "路上要多久？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "חצי שעה. השבוע אוכל להתחיל בחמש וחצי.",
              "unpointed": "חצי שעה. השבוע אוכל להתחיל בחמש וחצי.",
              "meaningZh": "半小时。这周最早五点半到岗。",
              "isLearner": true
            },
            {
              "speaker": "排班员",
              "hebrew": "ומה נרשום לרביעי הבא?",
              "unpointed": "ומה נרשום לרביעי הבא?",
              "meaningZh": "下周三怎么记？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "שהשיעור שוב מסתיים בשש, ואגיע רק בשש וחצי.",
              "unpointed": "שהשיעור שוב מסתיים בשש, ואגיע רק בשש וחצי.",
              "meaningZh": "下周恢复六点下课，六点半才能到。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "应聘者的卡写着本周三 17:15 下课，下周三 18:00 下课；排班员的卡写着校区到馆步行 20 分钟。两人各问一次，把两个周三最早能到岗的时间写进班表。",
          "transferTask": "画出可上班的时段。条件改成课程提前结束，应聘者要明确说出自己能承诺的最早到岗时间。",
          "transferReference": "诺娅：שהשיעור שוב מסתיים בשש, ואגיע רק בשש וחצי.\n下周恢复六点下课，六点半才能到。",
          "grammarNote": "启事写 רצוי 时，看看什么经验会加分；写 חובה 时，问清少了这项还能不能申请。留意周三的下课时间和实际能到岗的时间。",
          "challengePrompt": "哪一项是本课表达「我能开始」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "רצוי",
              "meaningZh": "有……为佳",
              "isCorrect": false
            },
            {
              "hebrew": "אוכל להתחיל",
              "meaningZh": "我能开始",
              "isCorrect": true
            },
            {
              "hebrew": "אצטרך הדרכה",
              "meaningZh": "我需要培训",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-28",
          "number": 28,
          "title": "面试后发一封简短回复",
          "tag": "独立解决问题",
          "scenario": "诺娅准备应聘图书馆班次。她有志愿经历，还没做过排班。",
          "speakingFocus": "אצטרך הדרכה（我需要培训）",
          "listenQuestion": "启事写 רצוי 时，看看什么经验会加分；写 חובה 时，问清少了这项还能不能申请。留意周三的下课时间和实际能到岗的时间。",
          "activeVocab": [
            {
              "hebrew": "אצטרך הדרכה",
              "unpointed": "אצטרך הדרכה",
              "meaningZh": "我需要培训",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "מערכת",
              "unpointed": "מערכת",
              "meaningZh": "系统",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "אוכל להתחיל",
              "unpointed": "אוכל להתחיל",
              "meaningZh": "我能开始",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "鲁特",
              "hebrew": "מה לכתוב על הכשרה שלא עברת?",
              "unpointed": "מה לכתוב על הכשרה שלא עברת?",
              "meaningZh": "没受过的培训怎么写？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "שאצטרך הדרכה במערכת. עדיף גם לציין מה כבר עשיתי בספרייה.",
              "unpointed": "שאצטרך הדרכה במערכת. עדיף גם לציין מה כבר עשיתי בספרייה.",
              "meaningZh": "写我需要学习这套系统。也应说清在图书馆已经做过什么。",
              "isLearner": true
            },
            {
              "speaker": "鲁特",
              "hebrew": "תוכלי לצרף דוגמה בלי להאריך את המכתב?",
              "unpointed": "תוכלי לצרף דוגמה בלי להאריך את המכתב?",
              "meaningZh": "能加个例子又不让信太长吗？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "אכתוב משפט אחד על הקורא שעזרתי לו למצוא ספר.",
              "unpointed": "אכתוב משפט אחד על הקורא שעזרתי לו למצוא ספר.",
              "meaningZh": "我会用一句话讲那位我帮着找书的读者。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　面试官想知道谁办的借阅手续",
          "variantDialogue": [
            {
              "speaker": "面试官",
              "hebrew": "כבר השתמשת בעצמך במערכת ההשאלות?",
              "unpointed": "כבר השתמשת בעצמך במערכת ההשאלות?",
              "meaningZh": "你自己操作过借阅系统吗？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "עוד לא. עזרתי לקוראים, אבל ספרנית רשמה את ההשאלות.",
              "unpointed": "עוד לא. עזרתי לקוראים, אבל ספרנית רשמה את ההשאלות.",
              "meaningZh": "还没有。我帮过读者，但登记是馆员做的。",
              "isLearner": true
            },
            {
              "speaker": "面试官",
              "hebrew": "ואם תקבלי הדרכה ביום הראשון?",
              "unpointed": "ואם תקבלי הדרכה ביום הראשון?",
              "meaningZh": "如果第一天给你培训？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "אוכל ללמוד. אשמח לדעת מי יענה על שאלות במשמרת הבאה.",
              "unpointed": "אוכל ללמוד. אשמח לדעת מי יענה על שאלות במשמרת הבאה.",
              "meaningZh": "我可以学，也想知道下一班有问题问谁。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　周二五点来学怎么登记",
          "thirdDialogue": [
            {
              "speaker": "活动组织者",
              "hebrew": "כתבת שאת יכולה לקבל אורחים בשלישי. עשית את זה בעבר?",
              "unpointed": "כתבת שאת יכולה לקבל אורחים בשלישי. עשית את זה בעבר?",
              "meaningZh": "你写周二能接待来宾。以前做过吗？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "בספרייה עזרתי למבקרים למצוא את הספר שרצו. באירוע עוד לא עבדתי.",
              "unpointed": "בספרייה עזרתי למבקרים למצוא את הספר שרצו. באירוע עוד לא עבדתי.",
              "meaningZh": "在图书馆帮访客找过书，还没在活动现场工作过。",
              "isLearner": true
            },
            {
              "speaker": "活动组织者",
              "hebrew": "ומה תרצי ללמוד לפני שהאורחים באים?",
              "unpointed": "ומה תרצי ללמוד לפני שהאורחים באים?",
              "meaningZh": "来宾入场前你想学什么？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "איך מסמנים מי הגיע ומה עושים אם מישהו לא מופיע ברשימה.",
              "unpointed": "איך מסמנים מי הגיע ומה עושים אם מישהו לא מופיע ברשימה.",
              "meaningZh": "我想学怎么登记到场的人，还有遇到名单上没有的人该怎么办。",
              "isLearner": true
            },
            {
              "speaker": "活动组织者",
              "hebrew": "נוכל להראות לך את זה בחמש. תספיקי?",
              "unpointed": "נוכל להראות לך את זה בחמש. תספיקי?",
              "meaningZh": "五点能给你演示，赶得上吗？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "כן, אגיע בחמש. אשלח לך מייל כדי שיהיו לך גם השם שלי וגם שעת ההגעה.",
              "unpointed": "כן, אגיע בחמש. אשלח לך מייל כדי שיהיו לך גם השם שלי וגם שעת ההגעה.",
              "meaningZh": "能，我五点到。我给你发封邮件，把我的名字和到场时间都写上。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "面谈结束后，应聘者给组织者写一封短邮件，确认周二几点来、能帮什么忙、想先学什么。收信人只看邮件排班，若拿不准她能否独立登记，就回信追问。",
          "transferTask": "组织者回信说示范提前到 16:30，来宾 17:30 到。应聘者最早 17:00 到，提议另找一位同事示范，顺带举例说明自己已经会做什么。组织者根据回信决定安排谁带她。",
          "transferReference": "诺娅：כן, אגיע בחמש. אשלח לך מייל כדי שיהיו לך גם השם שלי וגם שעת ההגעה.\n能，我五点到。我给你发封邮件，把我的名字和到场时间都写上。",
          "grammarNote": "启事写 רצוי 时，看看什么经验会加分；写 חובה 时，问清少了这项还能不能申请。留意周三的下课时间和实际能到岗的时间。",
          "challengePrompt": "哪一项是本课表达「我需要培训」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "אצטרך הדרכה",
              "meaningZh": "我需要培训",
              "isCorrect": true
            },
            {
              "hebrew": "רצוי",
              "meaningZh": "有……为佳",
              "isCorrect": false
            },
            {
              "hebrew": "יש לי ניסיון",
              "meaningZh": "有……经验",
              "isCorrect": false
            }
          ]
        }
      ]
    },
    {
      "id": "b1-u08",
      "number": 8,
      "title": "朋友之间的误会",
      "summary": "林和朋友没碰上。朋友出发前发过一条消息，林到门口之后才看到。",
      "coreWords": [
        {
          "hebrew": "אי־הבנה",
          "unpointed": "אי־הבנה",
          "meaningZh": "误会",
          "transliteration": ""
        },
        {
          "hebrew": "התכוונתי",
          "unpointed": "התכוונתי",
          "meaningZh": "我原意是",
          "transliteration": ""
        },
        {
          "hebrew": "שמתי לב",
          "unpointed": "שמתי לב",
          "meaningZh": "我留意到",
          "transliteration": ""
        },
        {
          "hebrew": "לעדכן",
          "unpointed": "לעדכן",
          "meaningZh": "告知变动",
          "transliteration": ""
        },
        {
          "hebrew": "לפצות",
          "unpointed": "לפצות",
          "meaningZh": "弥补",
          "transliteration": ""
        }
      ],
      "keyExpressions": [
        "שלחתי 说的是发出，ראיתי 说的是看到。两人说的时间可能都对。先把时间对上，再问对方当时在哪个门。"
      ],
      "unitTask": "用语音消息解释一次爽约，再回应朋友的感受",
      "materialA": {
        "title": "材料甲",
        "hebrew": "שיחה ישנה: ״ניפגש ליד השער בחמש״. הודעה שנשלחה ב־16:50: ״אני ליד הכניסה האחורית״.",
        "unpointed": "שיחה ישנה: ״ניפגש ליד השער בחמש״. הודעה שנשלחה ב־16:50: ״אני ליד הכניסה האחורית״."
      },
      "materialB": {
        "title": "材料乙",
        "hebrew": "לין: הטלפון היה בתיק. ראיתי את ההודעה רק בחמש ועשרים.",
        "unpointed": "לין: הטלפון היה בתיק. ראיתי את ההודעה רק בחמש ועשרים."
      },
      "lessons": [
        {
          "id": "b1-29",
          "number": 29,
          "title": "按看到的时间重排聊天",
          "tag": "独立解决问题",
          "scenario": "林和朋友没碰上。朋友出发前发过一条消息，林到门口之后才看到。",
          "speakingFocus": "ראיתי רק ב־（到……才看到）",
          "listenQuestion": "שלחתי 说的是发出，ראיתי 说的是看到。两人说的时间可能都对。先把时间对上，再问对方当时在哪个门。",
          "activeVocab": [
            {
              "hebrew": "ראיתי רק ב־",
              "unpointed": "ראיתי רק ב־",
              "meaningZh": "到……才看到",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "כניסה אחורית",
              "unpointed": "כניסה אחורית",
              "meaningZh": "后门",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "ניפגש ליד…",
              "unpointed": "ניפגש ליד…",
              "meaningZh": "在……边见",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "达尼",
              "hebrew": "שלחתי לפני חמש. למה לא באת?",
              "unpointed": "שלחתי לפני חמש. למה לא באת?",
              "meaningZh": "我五点前发的，你怎么没来？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "הטלפון היה בתיק. ראיתי את ההודעה רק בחמש ועשרים.",
              "unpointed": "הטלפון היה בתיק. ראיתי את ההודעה רק בחמש ועשרים.",
              "meaningZh": "手机当时在包里。我五点二十才看见消息。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "אז כשעזבתי בחמש ועשר עוד לא ידעת איפה אני?",
              "unpointed": "אז כשעזבתי בחמש ועשר עוד לא ידעת איפה אני?",
              "meaningZh": "所以我五点十分离开时你还不知道我在哪？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "נכון, עוד חיכיתי לך ליד השער.",
              "unpointed": "נכון, עוד חיכיתי לך ליד השער.",
              "meaningZh": "对，我那时候还在大门边等你。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　消息看见了，两个人等的却是不同的大门",
          "variantDialogue": [
            {
              "speaker": "林",
              "hebrew": "הפעם קראתי בזמן, אבל חיכיתי בשער של הפארק.",
              "unpointed": "הפעם קראתי בזמן, אבל חיכיתי בשער של הפארק.",
              "meaningZh": "这次我及时看了，可我等在公园门口。",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "אני התכוונתי לשער בית הספר. בשניהם יש שלט כחול.",
              "unpointed": "אני התכוונתי לשער בית הספר. בשניהם יש שלט כחול.",
              "meaningZh": "我指的是学校大门，两个大门旁边都有蓝色的牌子。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "אז השעה לא הייתה הבעיה?",
              "unpointed": "אז השעה לא הייתה הבעיה?",
              "meaningZh": "那不是时间的问题？",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "נכון. בפעם הבאה נכתוב גם את שם המקום.",
              "unpointed": "נכון. בפעם הבאה נכתוב גם את שם המקום.",
              "meaningZh": "对，下次也写上地点名称。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　消息看见了，怎么还在正门等",
          "thirdDialogue": [
            {
              "speaker": "达尼",
              "hebrew": "ראית את ההודעה חמש דקות לפני חמש, נכון? אז למה נשארת בשער הראשי?",
              "unpointed": "ראית את ההודעה חמש דקות לפני חמש, נכון? אז למה נשארת בשער הראשי?",
              "meaningZh": "你四点五十五就看见消息了，对吧？那怎么还在正门等？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "קראתי ״אני ליד הכניסה האחורית״. הבנתי שזה המקום שלך עכשיו, לא שביקשת שאבוא לשם.",
              "unpointed": "קראתי ״אני ליד הכניסה האחורית״. הבנתי שזה המקום שלך עכשיו, לא שביקשת שאבוא לשם.",
              "meaningZh": "我读到的是「我在后门旁」。我以为你只是报一下位置，不是叫我过去。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "חשבתי שההודעה עצמה מספיקה.",
              "unpointed": "חשבתי שההודעה עצמה מספיקה.",
              "meaningZh": "我以为发条消息就够了。",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לא כתבת ״בוא לכאן״. מתי הבנת שאני עדיין בשער הראשי?",
              "unpointed": "לא כתבת ״בוא לכאן״. מתי הבנת שאני עדיין בשער הראשי?",
              "meaningZh": "你没写「过来找我」。你什么时候才知道我还在正门？",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "בחמש ועשר, כשהתקשרת. הייתי צריך לכתוב איפה נחכה זה לזה.",
              "unpointed": "בחמש ועשר, כשהתקשרת. הייתי צריך לכתוב איפה נחכה זה לזה.",
              "meaningZh": "五点十分，你打电话过来的时候。我该写清楚咱们在哪儿等。",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "נכון. בפעם הבאה נכתוב במפורש איפה להיפגש.",
              "unpointed": "נכון. בפעם הבאה נכתוב במפורש איפה להיפגש.",
              "meaningZh": "对，下次咱们直接写明在哪个门口碰面。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "朋友的卡写着 16:50 发消息、17:10 离开后门；林的卡写着 17:00 到正门、17:20 才看见消息。各人只看自己的卡，打电话弄清为什么没碰上，再约在哪儿见。",
          "transferTask": "列出发送、已读、赴约三个时间点。把已读时间改成 16:55，再找出另一种合理的解释。",
          "transferReference": "林：נכון. בפעם הבאה נכתוב במפורש איפה להיפגש.\n对，下次咱们直接写明在哪个门口碰面。",
          "grammarNote": "שלחתי 说的是发出，ראיתי 说的是看到。两人说的时间可能都对。先把时间对上，再问对方当时在哪个门。",
          "challengePrompt": "哪一项是本课表达「到……才看到」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "חיכיתי ולא ראיתי",
              "meaningZh": "我等着却没见到",
              "isCorrect": false
            },
            {
              "hebrew": "התכוונתי ל־",
              "meaningZh": "我原本想表达",
              "isCorrect": false
            },
            {
              "hebrew": "ראיתי רק ב־",
              "meaningZh": "到……才看到",
              "isCorrect": true
            }
          ]
        },
        {
          "id": "b1-30",
          "number": 30,
          "title": "将指责换成观察",
          "tag": "独立解决问题",
          "scenario": "林和朋友没碰上。朋友出发前发过一条消息，林到门口之后才看到。",
          "speakingFocus": "חיכיתי ולא ראיתי（我等着却没见到）",
          "listenQuestion": "שלחתי 说的是发出，ראיתי 说的是看到。两人说的时间可能都对。先把时间对上，再问对方当时在哪个门。",
          "activeVocab": [
            {
              "hebrew": "חיכיתי ולא ראיתי",
              "unpointed": "חיכיתי ולא ראיתי",
              "meaningZh": "我等着却没见到",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "להתעלם",
              "unpointed": "להתעלם",
              "meaningZh": "不理会",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "ראיתי רק ב־",
              "unpointed": "ראיתי רק ב־",
              "meaningZh": "到……才看到",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "达尼",
              "hebrew": "אתה אומר שהתעלמתי ממך?",
              "unpointed": "אתה אומר שהתעלמתי ממך?",
              "meaningZh": "你是在说我故意没理你吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לא ידעתי מה קרה. חיכיתי ליד השער ולא ראיתי אותך.",
              "unpointed": "לא ידעתי מה קרה. חיכיתי ליד השער ולא ראיתי אותך.",
              "meaningZh": "我当时不知道怎么了。我在门边等，没看见你。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "זה נשמע לי כמו כעס. אתה כועס עכשיו?",
              "unpointed": "זה נשמע לי כמו כעס. אתה כועס עכשיו?",
              "meaningZh": "听来你很生气，现在还气吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "הייתי מאוכזב כשחיכיתי. עכשיו אני רוצה להבין מה קרה.",
              "unpointed": "הייתי מאוכזב כשחיכיתי. עכשיו אני רוצה להבין מה קרה.",
              "meaningZh": "我等着时很失望，现在是想弄清经过。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　收到一个很短的「好」",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "ענית רק ״בסדר״. חשבתי שאתה כועס.",
              "unpointed": "ענית רק ״בסדר״. חשבתי שאתה כועס.",
              "meaningZh": "你只回了个「好」。我以为你生气了。",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כתבתי בדרך לאוטובוס ולא היה לי זמן לפרט.",
              "unpointed": "כתבתי בדרך לאוטובוס ולא היה לי זמן לפרט.",
              "meaningZh": "我当时在赶公交，没时间多说。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "חיכיתי שם לבד. קיוויתי שתשאל איפה אני.",
              "unpointed": "חיכיתי שם לבד. קיוויתי שתשאל איפה אני.",
              "meaningZh": "我一个人在那儿等，本盼着你会问我在哪儿呢。",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "סליחה, לא ידעתי שחיכית לי. בפעם הבאה אתקשר כשארד מהאוטובוס.",
              "unpointed": "סליחה, לא ידעתי שחיכית לי. בפעם הבאה אתקשר כשארד מהאוטובוס.",
              "meaningZh": "对不起，我不知道你还在等我。下次我一下车就打给你。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　等了二十分钟才接通电话",
          "thirdDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "חיכיתי עשרים דקות ולא ראיתי אותך. איפה היית?",
              "unpointed": "חיכיתי עשרים דקות ולא ראיתי אותך. איפה היית?",
              "meaningZh": "我等了二十分钟，没看到你。你在哪？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "בשער השני. לא ידעתי שאת מחכה כאן.",
              "unpointed": "בשער השני. לא ידעתי שאת מחכה כאן.",
              "meaningZh": "另一个门。我不知道你等在这里。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "כשלא ענית, חשבתי שלא אכפת לך.",
              "unpointed": "כשלא ענית, חשבתי שלא אכפת לך.",
              "meaningZh": "你没回，我以为你不在意。",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "סליחה, הטלפון היה בתיק ולא שמעתי אותו. את עדיין ליד השער הראשי?",
              "unpointed": "סליחה, הטלפון היה בתיק ולא שמעתי אותו. את עדיין ליד השער הראשי?",
              "meaningZh": "对不起，手机在包里，我没听见响。你还在正门吗？",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "כן. אתה יכול לבוא לכאן?",
              "unpointed": "כן. אתה יכול לבוא לכאן?",
              "meaningZh": "在。你能过来找我吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כן, אני בדרך אלייך.",
              "unpointed": "כן, אני בדרך אלייך.",
              "meaningZh": "能，我这就过去。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "每人先说自己看到的事，再用一个真问题代替指责。搭档复述自己听到的感受。",
          "transferTask": "把「לא אכפת לך」（你不在乎）改写成对方能核实的客观事实。交换角色，复述双方各自亲眼观察到的情况。",
          "transferReference": "林：כן, אני בדרך אלייך.\n能，我这就过去。",
          "grammarNote": "שלחתי 说的是发出，ראיתי 说的是看到。两人说的时间可能都对。先把时间对上，再问对方当时在哪个门。",
          "challengePrompt": "哪一项是本课表达「我等着却没见到」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "עד שמקבלים אישור",
              "meaningZh": "收到确认前",
              "isCorrect": false
            },
            {
              "hebrew": "חיכיתי ולא ראיתי",
              "meaningZh": "我等着却没见到",
              "isCorrect": true
            },
            {
              "hebrew": "התכוונתי ל־",
              "meaningZh": "我原本想表达",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-31",
          "number": 31,
          "title": "解释自己原本想表达什么",
          "tag": "独立解决问题",
          "scenario": "林和朋友没碰上。朋友出发前发过一条消息，林到门口之后才看到。",
          "speakingFocus": "התכוונתי ל־（我原本想表达）",
          "listenQuestion": "שלחתי 说的是发出，ראיתי 说的是看到。两人说的时间可能都对。先把时间对上，再问对方当时在哪个门。",
          "activeVocab": [
            {
              "hebrew": "התכוונתי ל־",
              "unpointed": "התכוונתי ל־",
              "meaningZh": "我原本想表达",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "לפגוע",
              "unpointed": "לפגוע",
              "meaningZh": "伤害",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "חיכיתי ולא ראיתי",
              "unpointed": "חיכיתי ולא ראיתי",
              "meaningZh": "我等着却没见到",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "חשבתי שאתה מבקש שאעבור לשער השני.",
              "unpointed": "חשבתי שאתה מבקש שאעבור לשער השני.",
              "meaningZh": "我以为你要我去另一扇门。",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "התכוונתי לספר איפה אני עומד. לא אמרתי לך לאן ללכת.",
              "unpointed": "התכוונתי לספר איפה אני עומד. לא אמרתי לך לאן ללכת.",
              "meaningZh": "我本来是说我站在哪儿，没有说要你去哪儿。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "אה, אז אתה בא אליי? אני עדיין בשער הראשי.",
              "unpointed": "אה, אז אתה בא אליי? אני עדיין בשער הראשי.",
              "meaningZh": "哦，那是你来找我？我还在正门。",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כן, תישארי שם. אני בא אלייך.",
              "unpointed": "כן, תישארי שם. אני בא אלייך.",
              "meaningZh": "对，你在那儿等。我来找你。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　同一句位置描述确实是在求助",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "כתבת ״אני ליד השער ולא מכיר את הדרך״. זה היה רק עדכון?",
              "unpointed": "כתבת ״אני ליד השער ולא מכיר את הדרך״. זה היה רק עדכון?",
              "meaningZh": "你写「我在门边，不认识路」，只是告知位置吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "הפעם ביקשתי עזרה, אבל לא אמרתי מה אני צריך.",
              "unpointed": "הפעם ביקשתי עזרה, אבל לא אמרתי מה אני צריך.",
              "meaningZh": "这次我是求助，但没说需要什么。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "אז מה לעשות עכשיו?",
              "unpointed": "אז מה לעשות עכשיו?",
              "meaningZh": "那我现在怎样帮忙？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "תוכלי לשלוח לי תמונה של הכניסה? אחר כך אגיע לבד.",
              "unpointed": "תוכלי לשלוח לי תמונה של הכניסה? אחר כך אגיע לבד.",
              "meaningZh": "能发入口的照片吗？之后我能自己过去。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　我带着包，你能到正门来吗",
          "thirdDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "כתבת ״אני ליד הכניסה האחורית״. להישאר כאן או לבוא אליך?",
              "unpointed": "כתבת ״אני ליד הכניסה האחורית״. להישאר כאן או לבוא אליך?",
              "meaningZh": "你写「我在后门旁」，我要留在这里还是去找你？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "רציתי שתבואי אליי. עכשיו אני רואה שלא ביקשתי את זה.",
              "unpointed": "רציתי שתבואי אליי. עכשיו אני רואה שלא ביקשתי את זה.",
              "meaningZh": "本想请你过来，现在才发现我话里根本没说让你过来。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "אני ליד השער הראשי עם התיקים. תוכל לבוא דווקא לכאן?",
              "unpointed": "אני ליד השער הראשי עם התיקים. תוכל לבוא דווקא לכאן?",
              "meaningZh": "我带着包在正门，你能过来吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "בטח. חכי שם, אגיע לשער הראשי בעוד חמש דקות.",
              "unpointed": "בטח. חכי שם, אגיע לשער הראשי בעוד חמש דקות.",
              "meaningZh": "可以。你在那儿等，我五分钟后到正门。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "אז אני נשארת במקום ואתה הולך?",
              "unpointed": "אז אני נשארת במקום ואתה הולך?",
              "meaningZh": "那我留下，你走过来？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "נכון. אודיע כשאגיע.",
              "unpointed": "נכון. אודיע כשאגיע.",
              "meaningZh": "对，到了告诉你。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "两人各自标一个起点。只凭最后的消息移动一个人，核对是否相遇。",
          "transferTask": "比较单纯陈述位置与明确提出请求的区别。把同一条位置消息改写成一句清晰的约见请求，由搭档确认会合地点。",
          "transferReference": "林：נכון. אודיע כשאגיע.\n对，到了告诉你。",
          "grammarNote": "שלחתי 说的是发出，ראיתי 说的是看到。两人说的时间可能都对。先把时间对上，再问对方当时在哪个门。",
          "challengePrompt": "哪一项是本课表达「我原本想表达」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "התכוונתי ל־",
              "meaningZh": "我原本想表达",
              "isCorrect": true
            },
            {
              "hebrew": "עד שמקבלים אישור",
              "meaningZh": "收到确认前",
              "isCorrect": false
            },
            {
              "hebrew": "ראיתי רק ב־",
              "meaningZh": "到……才看到",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-32",
          "number": 32,
          "title": "商量下一次怎么补救",
          "tag": "独立解决问题",
          "scenario": "林和朋友没碰上。朋友出发前发过一条消息，林到门口之后才看到。",
          "speakingFocus": "עד שמקבלים אישור（收到确认前）",
          "listenQuestion": "שלחתי 说的是发出，ראיתי 说的是看到。两人说的时间可能都对。先把时间对上，再问对方当时在哪个门。",
          "activeVocab": [
            {
              "hebrew": "עד שמקבלים אישור",
              "unpointed": "עד שמקבלים אישור",
              "meaningZh": "收到确认前",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "לפצות",
              "unpointed": "לפצות",
              "meaningZh": "弥补",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "התכוונתי ל־",
              "unpointed": "התכוונתי ל־",
              "meaningZh": "我原本想表达",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "hebrew": "בפעם הבאה, אם משנים מקום, איך נדע ששנינו ראינו את ההודעה?",
              "unpointed": "בפעם הבאה, אם משנים מקום, איך נדע ששנינו ראינו את ההודעה?",
              "meaningZh": "下次如果换地方，咱们怎么知道两个人都看到消息了？",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "נבקש תשובה קצרה. עד שמקבלים אישור, מחכים במקום המקורי.",
              "unpointed": "נבקש תשובה קצרה. עד שמקבלים אישור, מחכים במקום המקורי.",
              "meaningZh": "请对方简单回一句。在收到确认前，在原处等。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "ואם הטלפון כבוי ואין אישור?",
              "unpointed": "ואם הטלפון כבוי ואין אישור?",
              "meaningZh": "要是手机关机收不到确认？",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "אז נחכה עשר דקות בשער שקבענו בהתחלה. מתאים לך?",
              "unpointed": "אז נחכה עשר דקות בשער שקבענו בהתחלה. מתאים לך?",
              "meaningZh": "那就在原先约的门口等十分钟。行吗？",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　误会说清了，独自等的人还是有些难受",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "אני מבינה את הבלבול, אבל נפגעתי שחיכיתי לבד.",
              "unpointed": "אני מבינה את הבלבול, אבל נפגעתי שחיכיתי לבד.",
              "meaningZh": "我理解误会怎么来的，但独自等着让我很难受。",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "אני מצטער שלא בדקתי אם ראית את ההודעה. לא התכוונתי לפגוע.",
              "unpointed": "אני מצטער שלא בדקתי אם ראית את ההודעה. לא התכוונתי לפגוע.",
              "meaningZh": "我很抱歉，当时没问你有没有看见消息。我没想伤害你。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "אז אפשר לנסות שוב מחר?",
              "unpointed": "אז אפשר לנסות שוב מחר?",
              "meaningZh": "那明天可以再试一次吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "כן. אשלח מקום ושעה ואחכה שתאשרי.",
              "unpointed": "כן. אשלח מקום ושעה ואחכה שתאשרי.",
              "meaningZh": "好。我发时间地点，等你确认。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "ואם לא עניתי לך לפני שאתה יוצא?",
              "unpointed": "ואם לא עניתי לך לפני שאתה יוצא?",
              "meaningZh": "要是你出门前我还没回复呢？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "אתקשר אלייך. עד שנדבר, לא אשנה את מקום המפגש.",
              "unpointed": "אתקשר אלייך. עד שנדבר, לא אשנה את מקום המפגש.",
              "meaningZh": "我就打给你。咱俩通上话以前，我先不改见面地点。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　把见面日期记错以后",
          "thirdDialogue": [
            {
              "speaker": "林",
              "hebrew": "סליחה שחיכית. שמרתי ביומן שלישי במקום שני.",
              "unpointed": "סליחה שחיכית. שמרתי ביומן שלישי במקום שני.",
              "meaningZh": "抱歉让你等。我把周一记成周二。",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "חשבתי שפשוט שכחת אותי. איך זה קרה?",
              "unpointed": "חשבתי שפשוט שכחת אותי. איך זה קרה?",
              "meaningZh": "我以为你把我忘了。怎么回事？",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "הסתכלתי על ההודעה הישנה ולא על התיקון. אפשר לקבוע מחדש?",
              "unpointed": "הסתכלתי על ההודעה הישנה ולא על התיקון. אפשר לקבוע מחדש?",
              "meaningZh": "我看的是旧消息，不是更正。可以重新约吗？",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "כן, אבל הפעם אני רוצה ששנינו נאשר את היום.",
              "unpointed": "כן, אבל הפעם אני רוצה ששנינו נאשר את היום.",
              "meaningZh": "可以，但希望这回两人都确认日期。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "מתאים לך רביעי בשש ליד השער הראשי?",
              "unpointed": "מתאים לך רביעי בשש ליד השער הראשי?",
              "meaningZh": "周三六点正门合适吗？",
              "isLearner": false
            },
            {
              "speaker": "达尼",
              "hebrew": "מתאים. אכתוב ״רביעי בשש״ ואחכה שתענה שקיבלת.",
              "unpointed": "מתאים. אכתוב ״רביעי בשש״ ואחכה שתענה שקיבלת.",
              "meaningZh": "合适。我写「周三六点」，等你回已收到。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "各拿一条日期不同的旧消息。先回应对方的感受再补约，双方只凭新消息填日历。",
          "transferTask": "一人把邀约错记成周二，周三六点有空；另一人周三最早六点半能到。先为失约道歉，听听对方怎么说，再重新约时间。各自在日历上写好，两人比对星期、钟点和门口。",
          "transferReference": "达尼：מתאים. אכתוב ״רביעי בשש״ ואחכה שתענה שקיבלת.\n合适。我写「周三六点」，等你回已收到。",
          "grammarNote": "שלחתי 说的是发出，ראיתי 说的是看到。两人说的时间可能都对。先把时间对上，再问对方当时在哪个门。",
          "challengePrompt": "哪一项是本课表达「收到确认前」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "ראיתי רק ב־",
              "meaningZh": "到……才看到",
              "isCorrect": false
            },
            {
              "hebrew": "חיכיתי ולא ראיתי",
              "meaningZh": "我等着却没见到",
              "isCorrect": false
            },
            {
              "hebrew": "עד שמקבלים אישור",
              "meaningZh": "收到确认前",
              "isCorrect": true
            }
          ]
        }
      ]
    },
    {
      "id": "b1-u09",
      "number": 9,
      "title": "聊电影和书",
      "summary": "两人想一起看虚构短片《最后一封信》。预告没有交代结尾。单元末，读过同名原著的鲁特要为班级书架写一张推荐卡。",
      "coreWords": [
        {
          "hebrew": "עלילה",
          "unpointed": "עלילה",
          "meaningZh": "情节",
          "transliteration": ""
        },
        {
          "hebrew": "דמות",
          "unpointed": "דמות",
          "meaningZh": "人物",
          "transliteration": ""
        },
        {
          "hebrew": "קצב",
          "unpointed": "קצב",
          "meaningZh": "节奏",
          "transliteration": ""
        },
        {
          "hebrew": "במיוחד",
          "unpointed": "במיוחד",
          "meaningZh": "尤其",
          "transliteration": ""
        },
        {
          "hebrew": "סיום",
          "unpointed": "סיום",
          "meaningZh": "结局",
          "transliteration": ""
        }
      ],
      "keyExpressions": [
        "司机在车上找到了什么？她接下来想找谁？先用一句话讲给没看过的人听。再听鲁特说 רוב הסרט שקט，想想这样的节奏达尼会不会喜欢。"
      ],
      "unitTask": "向兴趣不同的同伴推荐一部作品，回应他提出的疑问",
      "materialA": {
        "title": "材料甲",
        "hebrew": "בתקציר: נהגת מוצאת מכתב באוטובוס ומנסה להחזיר אותו לפני סוף היום.",
        "unpointed": "בתקציר: נהגת מוצאת מכתב באוטובוס ומנסה להחזיר אותו לפני סוף היום."
      },
      "materialB": {
        "title": "材料乙",
        "hebrew": "דני אוהב סיפורים מהירים. רות: ״רוב הסרט שקט, אבל כל מפגש משנה את מה שחושבים על המכתב״.",
        "unpointed": "דני אוהב סיפורים מהירים. רות: ״רוב הסרט שקט, אבל כל מפגש משנה את מה שחושבים על המכתב״."
      },
      "lessons": [
        {
          "id": "b1-33",
          "number": 33,
          "title": "只讲开头，让对方知道看什么",
          "tag": "独立解决问题",
          "scenario": "两人想一起看虚构短片《最后一封信》。预告没有交代结尾。单元末，读过同名原著的鲁特要为班级书架写一张推荐卡。",
          "speakingFocus": "בלי לספר את הסוף（不透露结尾）",
          "listenQuestion": "司机在车上找到了什么？她接下来想找谁？先用一句话讲给没看过的人听。再听鲁特说 רוב הסרט שקט，想想这样的节奏达尼会不会喜欢。",
          "activeVocab": [
            {
              "hebrew": "בלי לספר את הסוף",
              "unpointed": "בלי לספר את הסוף",
              "meaningZh": "不透露结尾",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "תקציר",
              "unpointed": "תקציר",
              "meaningZh": "梗概",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "אני אוהב לקרוא",
              "unpointed": "אני אוהב לקרוא",
              "meaningZh": "我喜欢读书",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "hebrew": "על מה הסרט? רק אל תגלה לי את הסוף.",
              "unpointed": "על מה הסרט? רק אל תגלה לי את הסוף.",
              "meaningZh": "这片子讲什么？先别告诉我结局。",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "נהגת מוצאת מכתב, וכל היום היא מחפשת למי הוא שייך.",
              "unpointed": "נהגת מוצאת מכתב, וכל היום היא מחפשת למי הוא שייך.",
              "meaningZh": "一位司机捡到一封信，花一整天找失主。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "ואת שם בעל המכתב כבר יודעים בתחילת הסרט?",
              "unpointed": "ואת שם בעל המכתב כבר יודעים בתחילת הסרט?",
              "meaningZh": "开场就知道信是谁的吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "לא, גם הנהגת לא יודעת של מי המכתב.",
              "unpointed": "לא, גם הנהגת לא יודעת של מי המכתב.",
              "meaningZh": "不知道，连司机也不知道这封信是谁的。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　改成介绍一本书，先弄清线索属于谁",
          "variantDialogue": [
            {
              "speaker": "林",
              "hebrew": "בספר גם נהגת מחפשת מכתב?",
              "unpointed": "בספר גם נהגת מחפשת מכתב?",
              "meaningZh": "书里也是司机找信？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "לא, מוכר ספרים מוצא תמונה בין הדפים.",
              "unpointed": "לא, מוכר ספרים מוצא תמונה בין הדפים.",
              "meaningZh": "不是，书店店员在书页间发现照片。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "הוא מנסה למצוא את מי שמופיע בתמונה?",
              "unpointed": "הוא מנסה למצוא את מי שמופיע בתמונה?",
              "meaningZh": "他找照片上的人吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "בהתחלה הוא מחפש את מי שהשאיר אותה בספר. על ההמשך כבר לא אספר לך.",
              "unpointed": "בהתחלה הוא מחפש את מי שהשאיר אותה בספר. על ההמשך כבר לא אספר לך.",
              "meaningZh": "一开始他要找把照片落在书里的人。后面我就不剧透了。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　关店前，照片要还给谁",
          "thirdDialogue": [
            {
              "speaker": "林",
              "hebrew": "בתקציר החדש הנהגת עדיין מוצאת מכתב?",
              "unpointed": "בתקציר החדש הנהגת עדיין מוצאת מכתב?",
              "meaningZh": "新简介里还是女司机找到信吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "לא, הפעם עובדת בחנות ספרים מוצאת תמונה בתוך ספר.",
              "unpointed": "לא, הפעם עובדת בחנות ספרים מוצאת תמונה בתוך ספר.",
              "meaningZh": "不，这次书店员工在书里找到照片。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "ומה היא רוצה לעשות איתה?",
              "unpointed": "ומה היא רוצה לעשות איתה?",
              "meaningZh": "她想拿它做什么？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "להחזיר אותה לאדם שמופיע בתמונה לפני שהחנות תיסגר.",
              "unpointed": "להחזיר אותה לאדם שמופיע בתמונה לפני שהחנות תיסגר.",
              "meaningZh": "要在关店前还给照片里的人。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "את כבר יודעת מי זה?",
              "unpointed": "את כבר יודעת מי זה?",
              "meaningZh": "你知道那是谁？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "כן, אבל אם אגיד לך מי זה, אהרוס לך את ההפתעה.",
              "unpointed": "כן, אבל אם אגיד לך מי זה, אהרוס לך את ההפתעה.",
              "meaningZh": "知道，可我要是说了，你读到那儿就没惊喜了。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "讲述者看开头「בחור מוצא מפתח בבית הקפה ומנסה להחזיר אותו לפני הסגירה」。听者只知道有件东西丢了。听完说说谁捡到什么，再问一个关于开头的问题。",
          "transferTask": "把情节压缩成两句话，去掉个人观感。故事改为书店发现照片，听众听完后还原人物、物件和目标。",
          "transferReference": "鲁特：כן, אבל אם אגיד לך מי זה, אהרוס לך את ההפתעה.\n知道，可我要是说了，你读到那儿就没惊喜了。",
          "grammarNote": "司机在车上找到了什么？她接下来想找谁？先用一句话讲给没看过的人听。再听鲁特说 רוב הסרט שקט，想想这样的节奏达尼会不会喜欢。",
          "challengePrompt": "哪一项是本课表达「不透露结尾」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "יתאים למי ש־",
              "meaningZh": "适合……的人",
              "isCorrect": false
            },
            {
              "hebrew": "בלי לספר את הסוף",
              "meaningZh": "不透露结尾",
              "isCorrect": true
            },
            {
              "hebrew": "מה שאהבתי במיוחד",
              "meaningZh": "我特别喜欢的是",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-34",
          "number": 34,
          "title": "用一处细节支撑感受",
          "tag": "独立解决问题",
          "scenario": "两人想一起看虚构短片《最后一封信》。预告没有交代结尾。单元末，读过同名原著的鲁特要为班级书架写一张推荐卡。",
          "speakingFocus": "מה שאהבתי במיוחד（我特别喜欢的是）",
          "listenQuestion": "司机在车上找到了什么？她接下来想找谁？先用一句话讲给没看过的人听。再听鲁特说 רוב הסרט שקט，想想这样的节奏达尼会不会喜欢。",
          "activeVocab": [
            {
              "hebrew": "מה שאהבתי במיוחד",
              "unpointed": "מה שאהבתי במיוחד",
              "meaningZh": "我特别喜欢的是",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "סצנה",
              "unpointed": "סצנה",
              "meaningZh": "场景",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "בלי לספר את הסוף",
              "unpointed": "בלי לספר את הסוף",
              "meaningZh": "不透露结尾",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "hebrew": "מה אהבת דווקא בסצנה השקטה?",
              "unpointed": "מה אהבת דווקא בסצנה השקטה?",
              "meaningZh": "那场安静的戏，你特别喜欢哪一点？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "הנהגת כמעט לא מדברת, אבל כשהיא מקפלת את המכתב רואים שהיא דואגת.",
              "unpointed": "הנהגת כמעט לא מדברת, אבל כשהיא מקפלת את המכתב רואים שהיא דואגת.",
              "meaningZh": "司机几乎不说话，但她折信时能看出她很担心。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "איך אפשר לראות דאגה בתנועה אחת?",
              "unpointed": "איך אפשר לראות דאגה בתנועה אחת?",
              "meaningZh": "怎么从一个动作看出担心？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "ראיתי שהיא מיישרת כל קפל לפני שהיא מחזירה את המכתב למעטפה.",
              "unpointed": "ראיתי שהיא מיישרת כל קפל לפני שהיא מחזירה את המכתב למעטפה.",
              "meaningZh": "我看到她把每个折痕理平，才把信放回信封。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　另一个观众读出了不同情绪",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "את חושבת שהיא דאגה? לי זה נראה יותר כמו הרגל.",
              "unpointed": "את חושבת שהיא דאגה? לי זה נראה יותר כמו הרגל.",
              "meaningZh": "你觉得她在担心吗？我看更像是个习惯。",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "מה ראית שגרם לך לחשוב כך?",
              "unpointed": "מה ראית שגרם לך לחשוב כך?",
              "meaningZh": "你从什么细节看出来？",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "היא קיפלה כך גם את הכרטיס שלה בתחילת הסרט.",
              "unpointed": "היא קיפלה כך גם את הכרטיס שלה בתחילת הסרט.",
              "meaningZh": "开头她折自己的票也是这样。",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "לא שמתי לב שגם את הכרטיס היא קיפלה ככה. אולי זה באמת הרגל שלה.",
              "unpointed": "לא שמתי לב שגם את הכרטיס היא קיפלה ככה. אולי זה באמת הרגל שלה.",
              "meaningZh": "我没注意到她折票也是这个手法。也许真是她的习惯。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　她为什么回头捡起信封",
          "thirdDialogue": [
            {
              "speaker": "林",
              "hebrew": "למה הסצנה עם המכתב נגעה בך?",
              "unpointed": "למה הסצנה עם המכתב נגעה בך?",
              "meaningZh": "信的那一幕为什么打动你？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "הנהגת כבר עמדה לרדת, אבל חזרה להרים את המעטפה.",
              "unpointed": "הנהגת כבר עמדה לרדת, אבל חזרה להרים את המעטפה.",
              "meaningZh": "女司机都要下车了，又转身捡起信封。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "אולי היא פשוט לא רצתה להשאיר לכלוך באוטובוס?",
              "unpointed": "אולי היא פשוט לא רצתה להשאיר לכלוך באוטובוס?",
              "meaningZh": "也许她只是不想车上留下垃圾？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "אפשר. אני ראיתי שהיא קראה את השם לפני שהכניסה אותה לתיק.",
              "unpointed": "אפשר. אני ראיתי שהיא קראה את השם לפני שהכניסה אותה לתיק.",
              "meaningZh": "有可能。我看到她先看名字才放进包里。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "היא קראה את השם? את זה פספסתי.",
              "unpointed": "היא קראה את השם? את זה פספסתי.",
              "meaningZh": "她还看了名字？这点我没留意。",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "כן. בגלל זה חשבתי שחשוב לה להחזיר את המכתב.",
              "unpointed": "כן. בגלל זה חשבתי שחשוב לה להחזיר את המכתב.",
              "meaningZh": "看了，所以我才觉得她是真想把信还回去。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "演一个无声动作，两位同伴各说所见和自己的解释，再问对方一个细节。",
          "transferTask": "把「很感人」展开说明成具体可见的动作和你的解读。请同伴给出一种不同的解读，分辨哪部分是客观看到的动作，哪部分是个人解读。",
          "transferReference": "鲁特：כן. בגלל זה חשבתי שחשוב לה להחזיר את המכתב.\n看了，所以我才觉得她是真想把信还回去。",
          "grammarNote": "司机在车上找到了什么？她接下来想找谁？先用一句话讲给没看过的人听。再听鲁特说 רוב הסרט שקט，想想这样的节奏达尼会不会喜欢。",
          "challengePrompt": "哪一项是本课表达「我特别喜欢的是」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "מה שאהבתי במיוחד",
              "meaningZh": "我特别喜欢的是",
              "isCorrect": true
            },
            {
              "hebrew": "יתאים למי ש־",
              "meaningZh": "适合……的人",
              "isCorrect": false
            },
            {
              "hebrew": "הייתי ממליץ",
              "meaningZh": "我愿意推荐",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-35",
          "number": 35,
          "title": "兴趣不同还能推荐吗",
          "tag": "独立解决问题",
          "scenario": "两人想一起看虚构短片《最后一封信》。预告没有交代结尾。单元末，读过同名原著的鲁特要为班级书架写一张推荐卡。",
          "speakingFocus": "יתאים למי ש־（适合……的人）",
          "listenQuestion": "司机在车上找到了什么？她接下来想找谁？先用一句话讲给没看过的人听。再听鲁特说 רוב הסרט שקט，想想这样的节奏达尼会不会喜欢。",
          "activeVocab": [
            {
              "hebrew": "יתאים למי ש־",
              "unpointed": "יתאים למי ש־",
              "meaningZh": "适合……的人",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "חידה",
              "unpointed": "חידה",
              "meaningZh": "谜题",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "מה שאהבתי במיוחד",
              "unpointed": "מה שאהבתי במיוחד",
              "meaningZh": "我特别喜欢的是",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "hebrew": "אני משתעמם כשלא קורה הרבה. זה יתאים לי?",
              "unpointed": "אני משתעמם כשלא קורה הרבה. זה יתאים לי?",
              "meaningZh": "没多少事发生时我就无聊。适合我吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "אולי פחות. החיפוש מתקדם לאט, אבל אם אתה אוהב חידות, יש מה לגלות.",
              "unpointed": "אולי פחות. החיפוש מתקדם לאט, אבל אם אתה אוהב חידות, יש מה לגלות.",
              "meaningZh": "可能不太合适。寻找过程慢，但如果喜欢谜题，里面倒是有很多耐人寻味的线索。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "בלי לספר את הסוף, החידה נפתרת מהר?",
              "unpointed": "בלי לספר את הסוף, החידה נפתרת מהר?",
              "meaningZh": "不剧透的话，谜题很快解开吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "לאט. אם חשוב לך קצב מהיר, אולי תעדיף סרט אחר הערב.",
              "unpointed": "לאט. אם חשוב לך קצב מהיר, אולי תעדיף סרט אחר הערב.",
              "meaningZh": "不快。如果你看重快节奏，今晚也许选别的片。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　伙伴担心听漏希伯来语",
          "variantDialogue": [
            {
              "speaker": "林",
              "hebrew": "אני עדיין מפספס מילים בקולנוע. אוכל להבין את הסרט?",
              "unpointed": "אני עדיין מפספס מילים בקולנוע. אוכל להבין את הסרט?",
              "meaningZh": "我看电影仍会漏词，能看懂这部吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "יש קטעים שקטים, והפעולות של הנהגת עוזרות לעקוב.",
              "unpointed": "יש קטעים שקטים, והפעולות של הנהגת עוזרות לעקוב.",
              "meaningZh": "有安静片段，观察司机的行为能跟上。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "אבל מה אם אפספס למי שייך המכתב?",
              "unpointed": "אבל מה אם אפספס למי שייך המכתב?",
              "meaningZh": "可要是没听出信是谁的？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "נראה יחד. בהפסקה נוכל לדבר על מה שכבר ראינו בלי לגלות את הסוף.",
              "unpointed": "נראה יחד. בהפסקה נוכל לדבר על מה שכבר ראינו בלי לגלות את הסוף.",
              "meaningZh": "一起看。休息时只聊已看到的，不剧透。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　怕听漏对白，这一场有字幕吗",
          "thirdDialogue": [
            {
              "speaker": "达尼",
              "hebrew": "אני מפחדת לפספס מילים בעברית. כדאי לי לראות את הסרט?",
              "unpointed": "אני מפחדת לפספס מילים בעברית. כדאי לי לראות את הסרט?",
              "meaningZh": "我担心漏听希伯来语对白，值得看吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "יש בו קטעים שקטים שאפשר להבין לפי הפעולות. מה הכי מפריע לך?",
              "unpointed": "יש בו קטעים שקטים שאפשר להבין לפי הפעולות. מה הכי מפריע לך?",
              "meaningZh": "有些安静片段看动作就懂。你最担心什么？",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "שיחה מהירה בין כמה אנשים. יש כתוביות?",
              "unpointed": "שיחה מהירה בין כמה אנשים. יש כתוביות?",
              "meaningZh": "几个人飞快说话。有字幕吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "עוד לא בדקתי באילו הקרנות יש כתוביות. אברר לפני שנקנה כרטיסים.",
              "unpointed": "עוד לא בדקתי באילו הקרנות יש כתוביות. אברר לפני שנקנה כרטיסים.",
              "meaningZh": "我还没查哪几场有字幕。买票前我问一下。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "ואם אין, יש בכל זאת סיבה ללכת?",
              "unpointed": "ואם אין, יש בכל זאת סיבה ללכת?",
              "meaningZh": "没有也值得去吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "אם את אוהבת לעקוב אחרי חפצים ומבטים, כן. אם חשוב לך להבין כל משפט, נחכה להקרנה אחרת.",
              "unpointed": "אם את אוהבת לעקוב אחרי חפצים ומבטים, כן. אם חשוב לך להבין כל משפט, נחכה להקרנה אחרת.",
              "meaningZh": "若喜欢追踪物品和眼神，值得。若想每句话都懂，那等另一场。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "听众先不透露最看重的事。推荐人问清后才给意见，交换角色时，把对象换成喜欢快节奏的观众。",
          "transferTask": "售票页写「18:00 בלי כתוביות / 20:00 עם כתוביות」。一位朋友喜欢看细节，但听快对白需要字幕；另一位最看重快节奏。问过两人的偏好，再分别推荐场次或提议换片。",
          "transferReference": "鲁特：אם את אוהבת לעקוב אחרי חפצים ומבטים, כן. אם חשוב לך להבין כל משפט, נחכה להקרנה אחרת.\n若喜欢追踪物品和眼神，值得。若想每句话都懂，那等另一场。",
          "grammarNote": "司机在车上找到了什么？她接下来想找谁？先用一句话讲给没看过的人听。再听鲁特说 רוב הסרט שקט，想想这样的节奏达尼会不会喜欢。",
          "challengePrompt": "哪一项是本课表达「适合……的人」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "הייתי ממליץ",
              "meaningZh": "我愿意推荐",
              "isCorrect": false
            },
            {
              "hebrew": "בלי לספר את הסוף",
              "meaningZh": "不透露结尾",
              "isCorrect": false
            },
            {
              "hebrew": "יתאים למי ש־",
              "meaningZh": "适合……的人",
              "isCorrect": true
            }
          ]
        },
        {
          "id": "b1-36",
          "number": 36,
          "title": "给班级书架写一张推荐卡",
          "tag": "独立解决问题",
          "scenario": "两人想一起看虚构短片《最后一封信》。预告没有交代结尾。单元末，读过同名原著的鲁特要为班级书架写一张推荐卡。",
          "speakingFocus": "הייתי ממליץ（我愿意推荐）",
          "listenQuestion": "司机在车上找到了什么？她接下来想找谁？先用一句话讲给没看过的人听。再听鲁特说 רוב הסרט שקט，想想这样的节奏达尼会不会喜欢。",
          "activeVocab": [
            {
              "hebrew": "הייתי ממליץ",
              "unpointed": "הייתי ממליץ",
              "meaningZh": "我愿意推荐",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "קצב",
              "unpointed": "קצב",
              "meaningZh": "节奏",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "יתאים למי ש־",
              "unpointed": "יתאים למי ש־",
              "meaningZh": "适合……的人",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "hebrew": "לא ראיתי את הסרט. אבין את הספר גם ככה?",
              "unpointed": "לא ראיתי את הסרט. אבין את הספר גם ככה?",
              "meaningZh": "我没看过那部电影。书我也能看懂吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "בטח. כבר בעמוד הראשון הנהגת מוצאת את המכתב. משם מתחיל החיפוש.",
              "unpointed": "בטח. כבר בעמוד הראשון הנהגת מוצאת את המכתב. משם מתחיל החיפוש.",
              "meaningZh": "当然。第一页司机就捡到了那封信，故事从她找失主开始。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "אהבתי את ההתחלה. גם בהמשך הכול קורה באוטובוס?",
              "unpointed": "אהבתי את ההתחלה. גם בהמשך הכול קורה באוטובוס?",
              "meaningZh": "我喜欢这个开头。后面的故事也都发生在公交车上吗？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "לא הכול. אבל דווקא השיחות שלה עם הנוסעים הכי עניינו אותי.",
              "unpointed": "לא הכול. אבל דווקא השיחות שלה עם הנוסעים הכי עניינו אותי.",
              "meaningZh": "不全是。不过我最喜欢的就是她跟乘客聊天的那几段。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　还一封信的故事，为什么像个谜",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "למה קראת לזה חידה? הרי נהגת רק מחזירה מכתב.",
              "unpointed": "למה קראת לזה חידה? הרי נהגת רק מחזירה מכתב.",
              "meaningZh": "你为何称其为谜题？司机只是在还信。",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "בהתחלה גם אני חשבתי כך. אחר כך כל נוסע פירש את הכתובת אחרת.",
              "unpointed": "בהתחלה גם אני חשבתי כך. אחר כך כל נוסע פירש את הכתובת אחרת.",
              "meaningZh": "起初我也这样想。后来每个乘客对地址的理解都不同。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "אז את ממליצה בגלל העלילה או בגלל הדמויות?",
              "unpointed": "אז את ממליצה בגלל העלילה או בגלל הדמויות?",
              "meaningZh": "你是因为情节还是人物而推荐？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "בעיקר בגלל הדמויות. אם את מחפשת סיפור מלא מרדפים, הייתי מציעה לך ספר אחר.",
              "unpointed": "בעיקר בגלל הדמויות. אם את מחפשת סיפור מלא מרדפים, הייתי מציעה לך ספר אחר.",
              "meaningZh": "主要是因为人物。如果你爱看有很多追逐场面的故事，我会推荐另一本。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　这本书真的适合所有人吗",
          "thirdDialogue": [
            {
              "speaker": "达尼",
              "hebrew": "כתבת ״מתאים לכולם״. גם למי שאוהב עלילה מהירה?",
              "unpointed": "כתבת ״מתאים לכולם״. גם למי שאוהב עלילה מהירה?",
              "meaningZh": "你写「人人适合」。喜欢快节奏的人也适合？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "בעצם לא. ההתחלה איטית והפרטים הקטנים חשובים.",
              "unpointed": "בעצם לא. ההתחלה איטית והפרטים הקטנים חשובים.",
              "meaningZh": "其实不一定。开头较慢，小细节很重要。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "איזה פרט למשל, בלי לגלות את הסוף?",
              "unpointed": "איזה פרט למשל, בלי לגלות את הסוף?",
              "meaningZh": "比如什么，别剧透？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "הדמות חוזרת לבדוק שם על מעטפה שכמעט השאירה מאחור.",
              "unpointed": "הדמות חוזרת לבדוק שם על מעטפה שכמעט השאירה מאחור.",
              "meaningZh": "人物回头核对一个差点落下的信封上的名字。",
              "isLearner": true
            },
            {
              "speaker": "达尼",
              "hebrew": "אז למי היית ממליצה?",
              "unpointed": "אז למי היית ממליצה?",
              "meaningZh": "那你会推荐给谁？",
              "isLearner": false
            },
            {
              "speaker": "鲁特",
              "hebrew": "למי שנהנה לשים לב לדברים כאלה. אחליף את ״לכולם״ במשפט הזה.",
              "unpointed": "למי שנהנה לשים לב לדברים כאלה. אחליף את ״לכולם״ במשפט הזה.",
              "meaningZh": "给爱留意这些细节的人。我用这句替换「人人适合」。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "各写四句推荐，交给兴趣不同的人。按对方的一次追问改好留言中的一句，再念给对方确认。",
          "transferTask": "用四句话为班级书架写张推荐卡，涵盖故事内容、打动你的细节、适合哪类读者，以及需要注意的局限（如节奏较慢）。搭档针对未写明的地方追问一句，你再据此修改推荐卡中的一句话。",
          "transferReference": "鲁特：למי שנהנה לשים לב לדברים כאלה. אחליף את ״לכולם״ במשפט הזה.\n给爱留意这些细节的人。我用这句替换「人人适合」。",
          "grammarNote": "司机在车上找到了什么？她接下来想找谁？先用一句话讲给没看过的人听。再听鲁特说 רוב הסרט שקט，想想这样的节奏达尼会不会喜欢。",
          "challengePrompt": "哪一项是本课表达「我愿意推荐」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "מה שאהבתי במיוחד",
              "meaningZh": "我特别喜欢的是",
              "isCorrect": false
            },
            {
              "hebrew": "הייתי ממליץ",
              "meaningZh": "我愿意推荐",
              "isCorrect": true
            },
            {
              "hebrew": "בלי לספר את הסוף",
              "meaningZh": "不透露结尾",
              "isCorrect": false
            }
          ]
        }
      ]
    },
    {
      "id": "b1-u10",
      "number": 10,
      "title": "参加社区活动",
      "summary": "志愿者负责社区交换日。新人知道集合地点，却不清楚搬运是否必须。",
      "coreWords": [
        {
          "hebrew": "קהילה",
          "unpointed": "קהילה",
          "meaningZh": "社区",
          "transliteration": ""
        },
        {
          "hebrew": "התנדבות",
          "unpointed": "התנדבות",
          "meaningZh": "志愿服务",
          "transliteration": ""
        },
        {
          "hebrew": "ציוד",
          "unpointed": "ציוד",
          "meaningZh": "设备",
          "transliteration": ""
        },
        {
          "hebrew": "להרים",
          "unpointed": "להרים",
          "meaningZh": "抬起",
          "transliteration": ""
        },
        {
          "hebrew": "הרשמה",
          "unpointed": "הרשמה",
          "meaningZh": "报名",
          "transliteration": ""
        }
      ],
      "keyExpressions": [
        "谁需要提前来搬桌子？谁能在八点半来帮忙签到？听到 אם יורד גשם 时，问清变的是集合时间还是地点。"
      ],
      "unitTask": "报名、向新参加者转达安排，并说明自己能帮什么忙",
      "materialA": {
        "title": "材料甲",
        "hebrew": "מודעה: מפגש ב־08:30 בכניסה למתנ״ס. להביא מים. שתי משימות: סידור שולחנות ורישום משתתפים.",
        "unpointed": "מודעה: מפגש ב־08:30 בכניסה למתנ״ס. להביא מים. שתי משימות: סידור שולחנות ורישום משתתפים."
      },
      "materialB": {
        "title": "材料乙",
        "hebrew": "אחראית: מי שלא יכול להרים ציוד יכול לעזור ברישום. אם יורד גשם, נפגשים באולם.",
        "unpointed": "אחראית: מי שלא יכול להרים ציוד יכול לעזור ברישום. אם יורד גשם, נפגשים באולם."
      },
      "lessons": [
        {
          "id": "b1-37",
          "number": 37,
          "title": "报名时说出能做什么",
          "tag": "独立解决问题",
          "scenario": "志愿者负责社区交换日。新人知道集合地点，却不清楚搬运是否必须。",
          "speakingFocus": "במה אפשר לעזור（能如何帮忙）",
          "listenQuestion": "谁需要提前来搬桌子？谁能在八点半来帮忙签到？听到 אם יורד גשם 时，问清变的是集合时间还是地点。",
          "activeVocab": [
            {
              "hebrew": "במה אפשר לעזור",
              "unpointed": "במה אפשר לעזור",
              "meaningZh": "能如何帮忙",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "משתתף",
              "unpointed": "משתתף",
              "meaningZh": "参加者",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "איפה נפגשים",
              "unpointed": "איפה נפגשים",
              "meaningZh": "在哪集合",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "hebrew": "במה אפשר לעזור בלי להרים שולחנות?",
              "unpointed": "במה אפשר לעזור בלי להרים שולחנות?",
              "meaningZh": "不用抬桌子能做些什么？",
              "isLearner": false
            },
            {
              "speaker": "活动协调员",
              "hebrew": "ברישום. תוכל לשאול כל משתתף לשמו ולסמן שהוא הגיע.",
              "unpointed": "ברישום. תוכל לשאול כל משתתף לשמו ולסמן שהוא הגיע.",
              "meaningZh": "签到。可以问每个人的名字，勾选已到。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "צריך ניסיון קודם ברישום?",
              "unpointed": "צריך ניסיון קודם ברישום?",
              "meaningZh": "签到需要先有经验吗？",
              "isLearner": false
            },
            {
              "speaker": "活动协调员",
              "hebrew": "לא. נראה לך את הרשימה ונעשה יחד את הרישום הראשון.",
              "unpointed": "לא. נראה לך את הרשימה ונעשה יחד את הרישום הראשון.",
              "meaningZh": "不用。给你看名单，第一位我们一起登记。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　两项工作都有人，来了新需求",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "כבר יש מספיק אנשים בשולחנות וברישום. עדיין צריכים אותי?",
              "unpointed": "כבר יש מספיק אנשים בשולחנות וברישום. עדיין צריכים אותי?",
              "meaningZh": "桌子和签到都够人，还需要我吗？",
              "isLearner": false
            },
            {
              "speaker": "活动协调员",
              "hebrew": "כן. יש מבקרים שלא יודעים איפה האולם.",
              "unpointed": "כן. יש מבקרים שלא יודעים איפה האולם.",
              "meaningZh": "要。有访客不知道大厅在哪。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "אוכל לעמוד בשער ולכוון אותם. צריך להביא משהו?",
              "unpointed": "אוכל לעמוד בשער ולכוון אותם. צריך להביא משהו?",
              "meaningZh": "我可以站在门边指路。带什么？",
              "isLearner": false
            },
            {
              "speaker": "活动协调员",
              "hebrew": "רק מים. תקבלי מאיתנו מפה קטנה.",
              "unpointed": "רק מים. תקבלי מאיתנו מפה קטנה.",
              "meaningZh": "只带水，我们给你小地图。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　七点四十五赶不到，还能帮什么忙",
          "thirdDialogue": [
            {
              "speaker": "林",
              "hebrew": "אני יכול לסדר שולחנות. בדלפק אף פעם לא עבדתי.",
              "unpointed": "אני יכול לסדר שולחנות. בדלפק אף פעם לא עבדתי.",
              "meaningZh": "我能摆桌子，从没在登记台做过。",
              "isLearner": false
            },
            {
              "speaker": "活动协调员",
              "hebrew": "טוב, לסידור צריך להגיע לפני תחילת המפגש. מתי תגיע?",
              "unpointed": "טוב, לסידור צריך להגיע לפני תחילת המפגש. מתי תגיע?",
              "meaningZh": "好的，摆桌要提前到。你几点来？",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "בשמונה וחצי, לפי ההודעה. צריך לבוא קודם?",
              "unpointed": "בשמונה וחצי, לפי ההודעה. צריך לבוא קודם?",
              "meaningZh": "按通知写的是八点半到，需要提前来吗？",
              "isLearner": false
            },
            {
              "speaker": "活动协调员",
              "hebrew": "אם תוכל להגיע ברבע לשמונה, נעביר יחד את השולחנות.",
              "unpointed": "אם תוכל להגיע ברבע לשמונה, נעביר יחד את השולחנות.",
              "meaningZh": "若能七点四十五到，我们一起搬桌子。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "ברבע לשמונה אין לי אוטובוס. מה אפשר לעשות בשמונה וחצי?",
              "unpointed": "ברבע לשמונה אין לי אוטובוס. מה אפשר לעשות בשמונה וחצי?",
              "meaningZh": "七点四十五我没有公交。八点半还能干什么？",
              "isLearner": false
            },
            {
              "speaker": "活动协调员",
              "hebrew": "צריך עוד מישהו שיסדר כיסאות באולם. ארשום אותך לזה.",
              "unpointed": "צריך עוד מישהו שיסדר כיסאות באולם. ארשום אותך לזה.",
              "meaningZh": "大厅里还缺个人摆椅子，我给你报这项。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "组织者手里的表是「07:45 搬桌子、08:30 摆椅子或签到」。报名者最早 08:30 到，可以搬东西，想先学怎么签到。两人商量后，组织者把姓名、到场时间和工作写在一起。",
          "transferTask": "从公告里找出两项分工。把角色换成擅长搬运但不会登记的新人，说出自己最适合哪一项工作及原因。",
          "transferReference": "活动协调员：צריך עוד מישהו שיסדר כיסאות באולם. ארשום אותך לזה.\n大厅里还缺个人摆椅子，我给你报这项。",
          "grammarNote": "谁需要提前来搬桌子？谁能在八点半来帮忙签到？听到 אם יורד גשם 时，问清变的是集合时间还是地点。",
          "challengePrompt": "哪一项是本课表达「能如何帮忙」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "במה אפשר לעזור",
              "meaningZh": "能如何帮忙",
              "isCorrect": true
            },
            {
              "hebrew": "מרכז בשכונה",
              "meaningZh": "社区活动中心",
              "isCorrect": false
            },
            {
              "hebrew": "באותה שעה",
              "meaningZh": "同一时刻",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-38",
          "number": 38,
          "title": "有不懂的词怎么继续",
          "tag": "独立解决问题",
          "scenario": "志愿者负责社区交换日。新人知道集合地点，却不清楚搬运是否必须。",
          "speakingFocus": "מרכז בשכונה（社区活动中心）",
          "listenQuestion": "谁需要提前来搬桌子？谁能在八点半来帮忙签到？听到 אם יורד גשם 时，问清变的是集合时间还是地点。",
          "activeVocab": [
            {
              "hebrew": "מרכז בשכונה",
              "unpointed": "מרכז בשכונה",
              "meaningZh": "社区活动中心",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "חוגים",
              "unpointed": "חוגים",
              "meaningZh": "兴趣班",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "במה אפשר לעזור",
              "unpointed": "במה אפשר לעזור",
              "meaningZh": "能如何帮忙",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "hebrew": "מה זה מתנ״ס?",
              "unpointed": "מה זה מתנ״ס?",
              "meaningZh": "通知里的「מתנ״ס」是什么意思？",
              "isLearner": false
            },
            {
              "speaker": "老志愿者",
              "hebrew": "זה המרכז בשכונה שבו יש חוגים ופעילויות. נפגשים בכניסה שלו.",
              "unpointed": "זה המרכז בשכונה שבו יש חוגים ופעילויות. נפגשים בכניסה שלו.",
              "meaningZh": "就是社区里举办兴趣班和活动的地方。在入口集合。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "זה הבניין שליד הפארק או שליד השוק?",
              "unpointed": "זה הבניין שליד הפארק או שליד השוק?",
              "meaningZh": "是公园旁的楼，还是市场旁的楼？",
              "isLearner": false
            },
            {
              "speaker": "老志愿者",
              "hebrew": "ליד הפארק, עם הלוח שמודיע על חוגים לילדים.",
              "unpointed": "ליד הפארק, עם הלוח שמודיע על חוגים לילדים.",
              "meaningZh": "公园旁，有一块公布儿童兴趣班的牌子。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　用功能解释一件叫不出名字的器材",
          "variantDialogue": [
            {
              "speaker": "老志愿者",
              "hebrew": "מה חסר בשולחן של הרישום?",
              "unpointed": "מה חסר בשולחן של הרישום?",
              "meaningZh": "签到桌缺什么？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "הדבר ששמים על החולצה כדי שיראו את השם.",
              "unpointed": "הדבר ששמים על החולצה כדי שיראו את השם.",
              "meaningZh": "别在衣服上让人看到名字的东西。",
              "isLearner": true
            },
            {
              "speaker": "老志愿者",
              "hebrew": "את מתכוונת לתג שם?",
              "unpointed": "את מתכוונת לתג שם?",
              "meaningZh": "你指名牌？",
              "isLearner": false
            },
            {
              "speaker": "诺娅",
              "hebrew": "כן, לזה התכוונתי. צריך עשרה בשביל החדשים.",
              "unpointed": "כן, לזה התכוונתי. צריך עשרה בשביל החדשים.",
              "meaningZh": "对，就是它。新来的人需要十个。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　听不懂通知里的 מתנ״ס",
          "thirdDialogue": [
            {
              "speaker": "林",
              "hebrew": "כתוב ״בכניסה למתנ״ס״. מה זה מתנ״ס?",
              "unpointed": "כתוב ״בכניסה למתנ״ס״. מה זה מתנ״ס?",
              "meaningZh": "通知写着「在 מתנ״ס 的入口」。מתנ״ס 是什么地方？",
              "isLearner": false
            },
            {
              "speaker": "老志愿者",
              "hebrew": "זה המקום בשכונה שבו יש חוגים ומפגשים. אתה רואה את הבניין ליד הפארק?",
              "unpointed": "זה המקום בשכונה שבו יש חוגים ומפגשים. אתה רואה את הבניין ליד הפארק?",
              "meaningZh": "就是社区里上兴趣班、办聚会的地方。能看见公园旁那栋楼吗？",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "את זה עם הכניסה הגדולה?",
              "unpointed": "את זה עם הכניסה הגדולה?",
              "meaningZh": "是大门很大的那栋吗？",
              "isLearner": false
            },
            {
              "speaker": "老志愿者",
              "hebrew": "כן. בשמונה וחצי מחכים בחוץ ליד הכניסה.",
              "unpointed": "כן. בשמונה וחצי מחכים בחוץ ליד הכניסה.",
              "meaningZh": "对，八点半在入口外等。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "ואם ירד גשם, לחכות באותו מקום?",
              "unpointed": "ואם ירד גשם, לחכות באותו מקום?",
              "meaningZh": "下雨也在原地等？",
              "isLearner": false
            },
            {
              "speaker": "老志愿者",
              "hebrew": "אז ניכנס לאולם שבאותו בניין. אבוא להראות לך את הדלת.",
              "unpointed": "אז ניכנס לאולם שבאותו בניין. אבוא להראות לך את הדלת.",
              "meaningZh": "下雨进同栋楼的大厅，我来给你指门。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "各自在纸上画两栋楼，一栋在学校旁，另一栋在市场旁。向导知道今天在市场旁那栋有儿童兴趣班的楼集合。新人听不懂 מתנ״ס，请向导换句话解释，再在自己的图上圈出入口。",
          "transferTask": "这次新人想不起 תג שם（名牌）怎么说。请他告诉搭档这东西戴在哪儿、有什么用。搭档从「תג שם / עט / מפה」里选一件递给他。",
          "transferReference": "老志愿者：אז ניכנס לאולם שבאותו בניין. אבוא להראות לך את הדלת.\n下雨进同栋楼的大厅，我来给你指门。",
          "grammarNote": "谁需要提前来搬桌子？谁能在八点半来帮忙签到？听到 אם יורד גשם 时，问清变的是集合时间还是地点。",
          "challengePrompt": "哪一项是本课表达「社区活动中心」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "באותה שעה",
              "meaningZh": "同一时刻",
              "isCorrect": false
            },
            {
              "hebrew": "אעביר את ההודעה",
              "meaningZh": "我会转达",
              "isCorrect": false
            },
            {
              "hebrew": "מרכז בשכונה",
              "meaningZh": "社区活动中心",
              "isCorrect": true
            }
          ]
        },
        {
          "id": "b1-39",
          "number": 39,
          "title": "下雨只改变哪一项",
          "tag": "独立解决问题",
          "scenario": "志愿者负责社区交换日。新人知道集合地点，却不清楚搬运是否必须。",
          "speakingFocus": "באותה שעה（同一时刻）",
          "listenQuestion": "谁需要提前来搬桌子？谁能在八点半来帮忙签到？听到 אם יורד גשם 时，问清变的是集合时间还是地点。",
          "activeVocab": [
            {
              "hebrew": "באותה שעה",
              "unpointed": "באותה שעה",
              "meaningZh": "同一时刻",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "אולם",
              "unpointed": "אולם",
              "meaningZh": "大厅",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "מרכז בשכונה",
              "unpointed": "מרכז בשכונה",
              "meaningZh": "社区活动中心",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "林",
              "hebrew": "אם ירד גשם, גם השעה משתנה?",
              "unpointed": "אם ירד גשם, גם השעה משתנה?",
              "meaningZh": "下雨时，时间也变吗？",
              "isLearner": false
            },
            {
              "speaker": "活动组织人",
              "hebrew": "לא. נפגשים באותה שעה, אבל בתוך האולם.",
              "unpointed": "לא. נפגשים באותה שעה, אבל בתוך האולם.",
              "meaningZh": "不变。还是那个时间，但是到室内大厅。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "ומי יעדכן את מי שכבר בדרך?",
              "unpointed": "ומי יעדכן את מי שכבר בדרך?",
              "meaningZh": "那谁通知已经在路上的人？",
              "isLearner": false
            },
            {
              "speaker": "活动组织人",
              "hebrew": "אני אשלח הודעה לקבוצה ואחכה לתשובה מהחדשים.",
              "unpointed": "אני אשלח הודעה לקבוצה ואחכה לתשובה מהחדשים.",
              "meaningZh": "我会发群消息，等新来的成员确认。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　晴天也改场地，原因是施工",
          "variantDialogue": [
            {
              "speaker": "活动组织人",
              "hebrew": "אין גשם, אז לחכות בכניסה הרגילה?",
              "unpointed": "אין גשם, אז לחכות בכניסה הרגילה?",
              "meaningZh": "没下雨，要在平常入口等吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "היום לא. המעבר שם סגור בגלל עבודות.",
              "unpointed": "היום לא. המעבר שם סגור בגלל עבודות.",
              "meaningZh": "今天不用，那里施工封闭。",
              "isLearner": true
            },
            {
              "speaker": "活动组织人",
              "hebrew": "האם גם השעה משתנה?",
              "unpointed": "האם גם השעה משתנה?",
              "meaningZh": "时间也改吗？",
              "isLearner": false
            },
            {
              "speaker": "林",
              "hebrew": "לא. תגיע באותה שעה לכניסה שליד המגרש.",
              "unpointed": "לא. תגיע באותה שעה לכניסה שליד המגרש.",
              "meaningZh": "不改，按原时间到球场旁的入口。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　推迟半小时，还在老地方见吗",
          "thirdDialogue": [
            {
              "speaker": "林",
              "hebrew": "כתבו שהמפגש נדחה בחצי שעה. גם המקום השתנה?",
              "unpointed": "כתבו שהמפגש נדחה בחצי שעה. גם המקום השתנה?",
              "meaningZh": "消息说集合推迟半小时。地点也改了吗？",
              "isLearner": false
            },
            {
              "speaker": "活动组织人",
              "hebrew": "רק השעה השתנתה. היום אין גשם, נפגשים בכניסה.",
              "unpointed": "רק השעה השתנתה. היום אין גשם, נפגשים בכניסה.",
              "meaningZh": "只改时间。今天没雨，在入口见。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "אז בתשע במקום בשמונה וחצי. עדיין להביא מים?",
              "unpointed": "אז בתשע במקום בשמונה וחצי. עדיין להביא מים?",
              "meaningZh": "那是九点，不是八点半。还带水？",
              "isLearner": false
            },
            {
              "speaker": "活动组织人",
              "hebrew": "כן. גם התפקיד שלך ברישום נשאר אותו דבר.",
              "unpointed": "כן. גם התפקיד שלך ברישום נשאר אותו דבר.",
              "meaningZh": "要带。你负责签到登记这项任务也没变。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "אשלח לדני. הוא קיבל רק הודעה ישנה על גשם.",
              "unpointed": "אשלח לדני. הוא קיבל רק הודעה ישנה על גשם.",
              "meaningZh": "我发给达尼，他只收到之前说有雨的消息。",
              "isLearner": false
            },
            {
              "speaker": "活动组织人",
              "hebrew": "תכתוב לו את המקום במפורש, כדי שלא יחכה באולם.",
              "unpointed": "תכתוב לו את המקום במפורש, כדי שלא יחכה באולם.",
              "meaningZh": "明确写地点，免得他在大厅等。",
              "isLearner": true
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "更换一张通知，只改日历中受影响的一格。读者另选一项旧条件追问是否仍有效。",
          "transferTask": "志愿者手里是原通知「08:30 入口，带水」，组织者只读新消息「יורד גשם. נפגשים באולם בשמונה וחצי」。请志愿者给正在路上的人发一条完整通知，让对方知道几点、去哪里、带什么。",
          "transferReference": "活动组织人：תכתוב לו את המקום במפורש, כדי שלא יחכה באולם.\n明确写地点，免得他在大厅等。",
          "grammarNote": "谁需要提前来搬桌子？谁能在八点半来帮忙签到？听到 אם יורד גשם 时，问清变的是集合时间还是地点。",
          "challengePrompt": "哪一项是本课表达「同一时刻」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "במה אפשר לעזור",
              "meaningZh": "能如何帮忙",
              "isCorrect": false
            },
            {
              "hebrew": "באותה שעה",
              "meaningZh": "同一时刻",
              "isCorrect": true
            },
            {
              "hebrew": "אעביר את ההודעה",
              "meaningZh": "我会转达",
              "isCorrect": false
            }
          ]
        },
        {
          "id": "b1-40",
          "number": 40,
          "title": "给后来报名的人交接",
          "tag": "独立解决问题",
          "scenario": "志愿者负责社区交换日。新人知道集合地点，却不清楚搬运是否必须。",
          "speakingFocus": "אעביר את ההודעה（我会转达）",
          "listenQuestion": "谁需要提前来搬桌子？谁能在八点半来帮忙签到？听到 אם יורד גשם 时，问清变的是集合时间还是地点。",
          "activeVocab": [
            {
              "hebrew": "אעביר את ההודעה",
              "unpointed": "אעביר את ההודעה",
              "meaningZh": "我会转达",
              "transliteration": ""
            }
          ],
          "receptiveVocab": [
            {
              "hebrew": "מתנדבת",
              "unpointed": "מתנדבת",
              "meaningZh": "女志愿者",
              "transliteration": ""
            }
          ],
          "recycledVocab": [
            {
              "hebrew": "באותה שעה",
              "unpointed": "באותה שעה",
              "meaningZh": "同一时刻",
              "transliteration": ""
            }
          ],
          "dialogue": [
            {
              "speaker": "活动组织人",
              "hebrew": "מה להגיד למתנדבת החדשה?",
              "unpointed": "מה להגיד למתנדבת החדשה?",
              "meaningZh": "怎么告诉新来的女志愿者？",
              "isLearner": false
            },
            {
              "speaker": "老志愿者",
              "hebrew": "שתבוא בשמונה וחצי עם מים. היא תעזור לי ברישום, ואם ירד גשם נחכה באולם.",
              "unpointed": "שתבוא בשמונה וחצי עם מים. היא תעזור לי ברישום, ואם ירד גשם נחכה באולם.",
              "meaningZh": "让她八点半带水来。她帮我签到，下雨我们就在大厅等。",
              "isLearner": true
            },
            {
              "speaker": "活动组织人",
              "hebrew": "היא מעולם לא הייתה במרכז. מה יעזור לה בדרך?",
              "unpointed": "היא מעולם לא הייתה במרכז. מה יעזור לה בדרך?",
              "meaningZh": "她从没去过中心，什么信息有帮助？",
              "isLearner": false
            },
            {
              "speaker": "老志愿者",
              "hebrew": "תגיד לה שהכניסה ליד הפארק ותן לה את המספר שלי, למקרה שלא תמצא אותנו.",
              "unpointed": "תגיד לה שהכניסה ליד הפארק ותן לה את המספר שלי, למקרה שלא תמצא אותנו.",
              "meaningZh": "告诉她入口在公园旁，再把我的号码给她。她找不到我们时可以打给我。",
              "isLearner": true
            }
          ],
          "dialogueTitle": "对话一",
          "variantDialogueTitle": "对话二　什么时候才去大厅等",
          "variantDialogue": [
            {
              "speaker": "诺娅",
              "hebrew": "הבנתי שגם ביום יפה נפגשים באולם.",
              "unpointed": "הבנתי שגם ביום יפה נפגשים באולם.",
              "meaningZh": "我听说天气好也在大厅集合。",
              "isLearner": false
            },
            {
              "speaker": "带班人",
              "hebrew": "רק אם יורד גשם. אחרת מחכים בכניסה עם המים.",
              "unpointed": "רק אם יורד גשם. אחרת מחכים בכניסה עם המים.",
              "meaningZh": "只有下雨才去。否则带上水在入口等。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "ומי יראה לי איך רושמים משתתפים?",
              "unpointed": "ומי יראה לי איך רושמים משתתפים?",
              "meaningZh": "谁教我怎么签到？",
              "isLearner": false
            },
            {
              "speaker": "带班人",
              "hebrew": "אני. אם תגיעי כמה דקות לפני המפגש, נעבור יחד על הרשימה.",
              "unpointed": "אני. אם תגיעי כמה דקות לפני המפגש, נעבור יחד על הרשימה.",
              "meaningZh": "我。如果早点到，我们一起过一遍名单。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "מה אעשה אם אגיע ראשונה ואין אף אחד ליד השער?",
              "unpointed": "מה אעשה אם אגיע ראשונה ואין אף אחד ליד השער?",
              "meaningZh": "如果我最先到而门边没人，做什么？",
              "isLearner": false
            },
            {
              "speaker": "带班人",
              "hebrew": "אם יורד גשם, תיכנסי לאולם. נחכה לך שם.",
              "unpointed": "אם יורד גשם, תיכנסי לאולם. נחכה לך שם.",
              "meaningZh": "要是正在下雨，你就进大厅。我们会在那儿等你。",
              "isLearner": true
            },
            {
              "speaker": "诺娅",
              "hebrew": "ואם יבש ועדיין אין שם איש?",
              "unpointed": "ואם יבש ועדיין אין שם איש?",
              "meaningZh": "没下雨但仍没人？",
              "isLearner": false
            },
            {
              "speaker": "带班人",
              "hebrew": "תתקשרי אליי. אולי את בשער השני, ואוכל לכוון אותך לפי המגרש.",
              "unpointed": "תתקשרי אליי. אולי את בשער השני, ואוכל לכוון אותך לפי המגרש.",
              "meaningZh": "给我打电话。你也许在另一个门，我可以用球场作地标指路。",
              "isLearner": true
            }
          ],
          "thirdDialogueTitle": "第三场　给十一点接班的达尼留句口信",
          "thirdDialogue": [
            {
              "speaker": "林",
              "hebrew": "באתי להחלפת הספרים בעשר. איפה חותמים?",
              "unpointed": "באתי להחלפת הספרים בעשר. איפה חותמים?",
              "meaningZh": "我来参加十点的换书会。在哪签到？",
              "isLearner": false
            },
            {
              "speaker": "带班人",
              "hebrew": "ליד הכניסה לאולם. הבאת עט כמו שכתוב בהודעה?",
              "unpointed": "ליד הכניסה לאולם. הבאת עט כמו שכתוב בהודעה?",
              "meaningZh": "大厅入口旁。照消息带笔了吗？",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "כן. אני יכול לעזור ברישום אבל לא לסחוב ארגזים.",
              "unpointed": "כן. אני יכול לעזור ברישום אבל לא לסחוב ארגזים.",
              "meaningZh": "带了。我能帮忙登记，但搬不了箱子。",
              "isLearner": false
            },
            {
              "speaker": "带班人",
              "hebrew": "מצוין. תרשום את שמות המגיעים. אם שם חסר, תפנה אליי.",
              "unpointed": "מצוין. תרשום את שמות המגיעים. אם שם חסר, תפנה אליי.",
              "meaningZh": "很好，记来客姓名。若名单缺人，找我。",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "אני יכול להישאר עד אחת עשרה. מי מחליף אותי אחר כך?",
              "unpointed": "אני יכול להישאר עד אחת עשרה. מי מחליף אותי אחר כך?",
              "meaningZh": "我可以待到十一点。之后谁来接班？",
              "isLearner": false
            },
            {
              "speaker": "带班人",
              "hebrew": "דני. הוא עוד לא היה כאן. תוכל לשלוח לו הודעה ולהסביר איפה הדלפק?",
              "unpointed": "דני. הוא עוד לא היה כאן. תוכל לשלוח לו הודעה ולהסביר איפה הדלפק?",
              "meaningZh": "达尼。他没来过这儿。你能给他发条消息，说说签到台在哪儿吗？",
              "isLearner": true
            },
            {
              "speaker": "林",
              "hebrew": "בטח. אכתוב לו שאחכה לו בכניסה לאולם עם הרשימה.",
              "unpointed": "בטח. אכתוב לו שאחכה לו בכניסה לאולם עם הרשימה.",
              "meaningZh": "没问题。我告诉他，我拿着名单在大厅入口等他。",
              "isLearner": false
            }
          ],
          "dialoguePractice": [
            {
              "cards": []
            },
            {
              "cards": []
            },
            {
              "cards": [],
              "cue": {
                "afterLineCount": 1,
                "prompt": "先读角色和开头。把对方不知道的事告诉他，商量下一步，再揭开示范。"
              }
            }
          ],
          "closedBookDrill": "达尼只知道换书会十点开始，自己去接班。上一班的志愿者知道两人十一点在大厅入口碰面，要交名单和笔，找不到名字时请带班人帮忙。给达尼留条语音，让他安排什么时候出门；他还缺什么信息，就直接问。",
          "transferTask": "自己先报名，商定一项分工，再向新来的志愿者口头交接。场景换成十点的图书交换会、自备签字笔，接收信息的人复述自己能做什么以及到哪里签到。",
          "transferReference": "带班人：דני. הוא עוד לא היה כאן. תוכל לשלוח לו הודעה ולהסביר איפה הדלפק?\n达尼。他没来过这儿。你能给他发条消息，说说签到台在哪儿吗？",
          "grammarNote": "谁需要提前来搬桌子？谁能在八点半来帮忙签到？听到 אם יורד גשם 时，问清变的是集合时间还是地点。",
          "challengePrompt": "哪一项是本课表达「我会转达」的希伯来语？",
          "challengeOptions": [
            {
              "hebrew": "אעביר את ההודעה",
              "meaningZh": "我会转达",
              "isCorrect": true
            },
            {
              "hebrew": "במה אפשר לעזור",
              "meaningZh": "能如何帮忙",
              "isCorrect": false
            },
            {
              "hebrew": "מרכז בשכונה",
              "meaningZh": "社区活动中心",
              "isCorrect": false
            }
          ]
        }
      ]
    }
  ],
  "capstoneCards": [],
  "surprises": [],
  "capstonePractice": [
    {
      "title": "给等你的人留条消息",
      "text": "先用自己的话说说第 04 课的车票和照片，再读林给鲁特的留言。「רות, הגענו לתחנה ב־09:07. לפי הכרטיס, האוטובוס היה אמור לצאת ב־09:05. עכשיו אנחנו מחכים לאוטובוס של 09:25. עוד לא בדקנו מתי נגיע. אם את לא יכולה לחכות לנו, איפה אפשר להשאיר לך את המפתח?」鲁特能从留言里知道林几点到站、下一班几点开。她能知道林几点到她那里吗？如果她 09:40 就得离开，替她回一句。",
      "concealed": false
    },
    {
      "title": "旅客卡",
      "text": "你和同伴要在 10:15 前到旅馆交钥匙。票面「הסעה ישירה, 09:00, תחנה מרכזית」。到站才看见「ההסעה בוטלה. נא לפנות לדלפק」。先说清原计划和变化，再问路线。",
      "concealed": true
    },
    {
      "title": "工作人员私卡",
      "text": "先说「קו 5 יוצא בתשע ורבע ומגיע לגשר בתשע וארבעים」。等旅客问起从桥上怎么去旅馆，告诉他「מהגשר הולכים עשר דקות. אם תחכו לקו 2, תגיעו למלון בעשר ועשרים」。公告只说直达班车取消了，你也不知道原因。",
      "concealed": true
    },
    {
      "title": "同行者的卡",
      "text": "你没去问讯处。先听旅客说怎么走，再告诉他你的箱子轮子坏了，没法拖着走十分钟。请他给旅馆打电话，看能不能晚一点交钥匙。",
      "concealed": true
    },
    {
      "title": "旅馆前台的卡",
      "text": "旅客来电时先问「מתי תגיעו?」。听完预计到达时间，再告诉他「אפשר לחכות לכם עד עשר וחצי」。两人练习时，由搭档先后扮演问讯处工作人员、同行者和旅馆前台。",
      "concealed": true
    },
    {
      "title": "写给同行者",
      "text": "等旅馆答复后，写一条能照着走的留言。同行者只看留言，指出搭几路、在哪儿换车、预计几点到。",
      "concealed": false
    },
    {
      "title": "做完再核对",
      "text": "五路车 09:40 到桥边，步行约 09:50 到旅馆。箱子没法拖，两人应在桥边换二路车，预计 10:20 到。旅馆已经答应等到 10:30。",
      "concealed": true
    },
    {
      "title": "隔天复测",
      "text": "原约「יום שני בחמש ליד הספרייה」。朋友 16:50 发来「רק הכניסה האחורית פתוחה」，他在后门等。你的手机没电，17:10 在正门借到充电器，开机才看到这条消息。给朋友打电话解释。你不认识 אחורית，他要设法用熟词指路；两人说定谁留在原地、谁走过去。",
      "concealed": true
    }
  ]
};
