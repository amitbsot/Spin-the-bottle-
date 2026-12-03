const truthChillList=[
  "מי האדם האחרון שחשבת עליו לפני שנרדמת?",
  "מה הדבר הכי מביך שמישהו יכול לגלות עליך?",
  "האם אי פעם נדלקת על מישהו שנמצא כרגע בחדר?",
  "מה הרושם הראשוני שלך על כל אחד מהמשתתפים?",
  "מה הסוד הכי קטן שאתה מסתיר מהחברים שלך?",
  "מתי בפעם האחרונה עשית משהו רק כדי להרשים מישהו?",
  "האם אי פעם העמדת פנים שאתה לא מעוניין במישהו למרות שהיית לגמרי בעניין?",
  "מה הדבר הכי נועז שעשית בעקבות משיכה למישהו?",
  "מי כאן לדעתך הכי פלרטטן?",
  "איזו מחמאה אתה הכי רוצה לקבל אבל כמעט אף פעם לא מקבל?",
  "האם אי פעם התחרטת שלא התחלת עם מישהו?",
  "מה הדבר הכי מוזר שמושך אותך באנשים?",
  "האם יש מישהו מהעבר שהיית שמח לקבל ממנו הודעה הלילה?",
  "מה הדבר הכי ספונטני שעשית עם מישהו שהכרת?",
  "מי כאן הכי שונה ממה שחשבת עליו בהתחלה?",
  "האם אי פעם פלירטטת עם מישהו רק בשביל הכיף?",
  "מה הדבר הכי מביך שקרה לך בדייט?",
  "מה הסיטואציה הכי לא צפויה שבה הרגשת משיכה למישהו?",
  "האם אי פעם ניהלת שיחה עם מישהו רק כי רצית שהוא יחשוב עליך אחר כך?",
  "מה הדבר שהכי קשה לך להודות בו בפני חברים?",
  "מי כאן לדעתך הכי מסתורי?",
  "האם אי פעם קינאת בקשר של חבר או חברה?",
  "מה הדבר הכי נועז שאמרת למישהו פנים אל פנים?",
  "איזה סיפור מהעבר שלך החברים כאן עדיין לא שמעו?",
  "האם יש מישהו שהיית רוצה להכיר יותר לעומק אבל לא העזת?",
  "מה הדבר הכי לא צפוי שעשית מתוך קנאה?",
  "מי כאן לדעתך הכי טוב בלגרום לאנשים להתאהב בו?",
  "האם אי פעם שלחת הודעה ואז הצטערת עליה מיד?",
  "מה הדבר הכי אינטימי שאתה מוכן לחלוק עם אדם שאתה סומך עליו?",
  "מה יותר מושך אותך: ביטחון עצמי, הומור או מסתורין?",
  "האם אי פעם היה לך קראש על חבר או חברה?",
  "מה הדבר הכי מפתיע שאנשים לא יודעים על חיי האהבה שלך?",
  "מי כאן לדעתך הכי נועז כשמדובר בהיכרויות?",
  "האם אי פעם חזרת למישהו שידעת שלא טוב לך?",
  "מה הדבר הכי מסוכן שעשית בשביל ריגוש?",
  "איזה גבול אישי שלך השתנה עם השנים?",
  "האם אי פעם הרגשת מתח רומנטי עם מישהו שלא היה פנוי?",
  "מה הדבר הראשון שאתה שם לב אליו אצל אדם שמושך אותך?",
  "מי כאן לדעתך הכי טוב בשמירת סודות?",
  "האם אי פעם הסתרת ממישהו שאתה מעוניין בו?",
  "מה הפנטזיה הרומנטית הכי לא שגרתית שלך?",
  "מה הדבר הכי נועז שהיית רוצה לנסות אבל עדיין לא העזת?",
  "האם יש מישהו בחיים שלך שאתה חושב שהיה יכול להיות סיפור מעניין אם התזמון היה אחר?",
  "מי כאן לדעתך הכי מפתיע כשהוא משתחרר?",
  "מה הדבר הכי אינטימי שאפשר לעשות בלי לגעת בכלל?",
  "האם אי פעם התאהבת במישהו שלא התאים לך בכלל?",
  "מה השאלה שאתה הכי מקווה שאף אחד לא ישאל אותך הערב?",
  "אם היית צריך לבחור מישהו כאן לשיחה אישית עד הבוקר, במי היית בוחר?",
  "מה הדבר הכי נועז שהיית מעז לספר על עצמך הערב?",
  "איזה סוד קטן שלך עשוי להפתיע את כולם כאן?"
];
const truthHotList=[
  "מה הדבר הכי נועז שעשית מתוך משיכה למישהו?",
  "האם אי פעם הסתרת ממישהו משהו שהיה משנה את הדרך שבה הוא רואה אותך?",
  "מה הפנטזיה הכי נועזת שעדיין לא העזת להגשים?",
  "האם אי פעם נמשכת למישהו שלא היית אמור להימשך אליו?",
  "מה הדבר הכי מביך שקרה לך ברגע אינטימי?",
  "האם אי פעם פלירטטת עם מישהו רק כדי לבדוק אם הוא מעוניין?",
  "מה הדבר הראשון שמדליק אצלך משיכה לאדם אחר?",
  "האם אי פעם קינאת ולא הודית בזה?",
  "מה הדבר הכי ספונטני שעשית עם אדם שמצא חן בעיניך?",
  "האם אי פעם התחרטת על נשיקה?",
  "מה הסוד הכי גדול ששמרת מבן או בת זוג?",
  "האם אי פעם פיתחת רגשות כלפי חבר קרוב?",
  "מה הדבר הכי נועז שעשית במקום ציבורי?",
  "האם אי פעם בדקת למישהו את הטלפון בלי רשות?",
  "מה הדבר הכי לא שגרתי שמושך אותך באדם?",
  "האם אי פעם ניהלת קשר שלא רצית שאחרים יידעו עליו?",
  "מה הרגע הכי מפתה שחווית?",
  "האם אי פעם שלחת הודעה נועזת ואז התחרטת?",
  "מה הגבול האינטימי שהכי קשה לך לדבר עליו?",
  "האם יש פנטזיה שאתה חושש לחשוף בפני אדם קרוב?",
  "מה הדבר הכי פרוע שעשית בעקבות אתגר?",
  "האם אי פעם הרגשת משיכה לאדם שפגשת לראשונה?",
  "מה המחמאה הכי אינטימית שקיבלת?",
  "האם אי פעם העמדת פנים שנהנית ממשהו כדי לא לפגוע?",
  "מה הדבר הכי מפתיע שגילית על עצמך מבחינה מינית?",
  "האם אי פעם רצית לנשק מישהו ולא העזת?",
  "מה הדבר הכי נועז שהיית רוצה לנסות בזוגיות?",
  "האם אי פעם התגעגעת למישהו שלא היה נכון לך?",
  "מה הדבר הכי מביך שמישהו תפס אותך עושה?",
  "האם אי פעם הסתרת קראש ממישהו קרוב?",
  "מה בעיניך יותר אינטימי מסקס?",
  "האם אי פעם נמשכת למישהו רק בגלל הקול או הריח שלו?",
  "מה הדבר הכי מפתיע שיכול לגרום לך להתאהב?",
  "האם אי פעם חצית גבול בזוגיות והתחרטת?",
  "מה המקום הכי לא שגרתי שבו היית רוצה להתנשק?",
  "האם אי פעם דמיינת את עצמך עם מישהו שאינך אמור להיות איתו?",
  "מה הדבר הכי נועז שאמרת למישהו פנים אל פנים?",
  "האם יש משהו בחיי האינטימיות שלך שהיית רוצה לשנות?",
  "מה הפחד הכי גדול שלך בתוך מערכת יחסים?",
  "האם אי פעם השתמשת בקנאה כדי לבדוק אם מישהו מעוניין בך?",
  "מה הדבר הכי סקסי שאדם יכול לעשות בלי לגעת בך?",
  "האם אי פעם חווית מתח מיני עם אדם שלא ציפית לכך?",
  "מה הדבר הכי נועז שהיית מוכן לנסות אם לא היה חשש משיפוטיות?",
  "האם אי פעם שמרת תמונה של מישהו כי נמשכת אליו?",
  "מה הדבר הכי אינטימי שעשית עם אדם שלא היית בזוגיות איתו?",
  "האם אי פעם רצית לחזור למישהו רק בגלל המשיכה הפיזית?",
  "מה הדבר שהכי קשה לך לבקש במיטה?",
  "האם אי פעם שיקרת לגבי מספר בני הזוג שהיו לך?",
  "מה הפנטזיה שהכי מסקרן אותך לגלות אם תאהב?",
  "מה הדבר האחד על חיי האהבה או המין שלך שהכי יפתיע אנשים שמכירים אותך?",
  "מה הדבר הראשון שמושך אותך מינית באדם שאתה לא מכיר?",
  "האם אי פעם דמיינת את עצמך בסיטואציה אינטימית עם חבר או חברה?",
  "מה בעיניך ההבדל בין משיכה מינית לכימיה מינית?",
  "האם קרה שהתנשקת עם מישהו שלא תכננת להתנשק איתו?",
  "מה הדבר הכי נועז שעשית מתוך משיכה רגעית?",
  "האם יש משהו במראה שלי שמושך אותך במיוחד?",
  "מה בעיניך הופך נשיקה לבלתי נשכחת?",
  "האם את או אתה מעדיפים לקחת יוזמה או שמישהו אחר יפתיע אתכם?",
  "מה הפנטזיה המינית שהכי היית רוצה להגשים?",
  "האם אי פעם הרגשת מתח מיני עם מישהו שהיה אמור להיות רק ידיד?",
  "מה הדבר הכי מפתה שמישהו יכול ללחוש לך?",
  "האם היית יוצא לדייט עם מישהו שהכרת כחבר בלבד?",
  "מה המקום הכי לא צפוי שבו התנשקת?",
  "האם את או אתה אוהבים משחקי פיתוי ממושכים או מעדיפים ישירות?",
  "מה הדבר הכי נועז שאי פעם שלחת בהודעה למישהו?",
  "האם יש לך פנטזיה שקשורה למקום או לסיטואציה לא שגרתיים?",
  "מה יותר מגרה אותך: מבט ממושך, מגע מקרי או משפט עם משמעות כפולה?",
  "מה בעיניך נחשב לפלרטוט שאי אפשר לטעות בו?",
  "האם היית מסוגל להפריד לחלוטין בין חברות למיניות?",
  "מה הדבר הכי מושך באדם שמקרין ביטחון עצמי?",
  "האם יש לך העדפה ברורה לגבי יוזמה במיטה?",
  "מה הדבר שהכי מביך אותך כשמדברים על מיניות?",
  "האם אי פעם השתמשת במשחק מבטים כדי לבדוק אם יש משיכה הדדית?",
  "מה דעתך על חברים עם הטבות ללא מחויבות רומנטית?",
  "האם היית מוכן להתנסות בצעצועי מין עם פרטנר?",
  "מה מסקרן אותך יותר: משחקי שליטה, משחקי תפקידים או חוויות חושיות?",
  "האם יש לך גבול מיני שבעבר חשבת שלעולם לא תחצה?",
  "מה הדבר הכי ספונטני שעשית בעקבות משיכה למישהו?",
  "האם את או אתה מעדיפים נשיקה איטית ומתמשכת או נשיקה נלהבת?",
  "מה גורם לך להבין שמישהו רוצה אותך מבחינה מינית?",
  "האם אי פעם היה לך חלום אירוטי על מישהו שאתה מכיר?",
  "מה דעתך על שיתוף פנטזיות מיניות כבר בתחילת היכרות?",
  "האם היית מתנסה במשחק של שליטה וכניעה?",
  "איזו פנטזיה מינית נראית לך מסקרנת אבל עדיין קצת מרתיעה?",
  "מה יותר חשוב לך במפגש אינטימי: כימיה, ביטחון, ספונטניות או ניסיון?",
  "האם אי פעם נמשכת למישהו למרות שידעת שזה רעיון לא מוצלח?",
  "מה הדבר הכי פרובוקטיבי שמישהו יכול לעשות בלי לגעת בך?",
  "האם היית מוכן לצאת עם אדם שיש לכם משיכה מינית חזקה אבל אין לכם הרבה במשותף?",
  "מה דעתך על נשיקה בין שני חברים כדי לבדוק אם קיימת כימיה?",
  "האם יש משהו בתחום המיני שתמיד רצית לשאול אבל התביישת?",
  "מה הגבול בין פלרטוט תמים לבין הזמנה מפורשת להתקרבות?",
  "האם היית מעדיף לגלות שמישהו מפנטז עליך או לשמוע את זה ישירות ממנו?",
  "מה הדבר הכי נועז שהיית מוכן להציע למישהו שיש ביניכם מתח מיני?",
  "האם היית משתף פרטנר בפנטזיה שכוללת אדם נוסף?",
  "מה דעתך על צפייה משותפת בתוכן אירוטי?",
  "האם היית מוכן לנסות חוויה אינטימית חדשה רק מתוך סקרנות?",
  "מה יותר מסקרן אותך: לגלות מה הצד השני אוהב או לחשוף מה אתה אוהב?",
  "אם לא היו חשש ממבוכה או משיפוטיות, איזו שאלה מינית היית שואל אותי?",
  "האם לדעתך יש בינינו מספיק כימיה כדי שהשיחה הזאת תהיה מעניינת יותר?",
  "האם אי פעם הרגשת מתח מיני כלפי חבר או חברה?",
  "מה בעיניך ההבדל בין משיכה פיזית לכימיה מינית?",
  "האם יש משהו במראה שלך שאתה יודע שמושך אנשים?",
  "מה הנשיקה הכי בלתי נשכחת שחווית?",
  "האם אי פעם פיתחת פנטזיה מינית על אדם שלא היית אמור להימשך אליו?",
  "מה מדליק אותך יותר: מבט, מגע, מילים או יוזמה?",
  "האם אתה מעדיף לקחת יוזמה מינית או שמישהו אחר יפתיע אותך?",
  "מהו הדבר הכי סקסי שאדם יכול ללחוש לך?",
  "האם יש לך פנטזיה מינית שמעולם לא סיפרת לאף אחד?",
  "מה הגבול המיני שהכי מסקרן אותך לבדוק?",
  "האם אי פעם נמשכת למישהו רק בגלל הדרך שבה הוא דיבר אליך?",
  "מה דעתך על ידידות שיש בה מתח מיני?",
  "האם לדעתך שני חברים יכולים לקיים קשר אינטימי בלי לפגוע בחברות?",
  "מה יותר מסקרן אותך: לגלות פנטזיה של מישהו או לחשוף את שלך?",
  "האם אי פעם שלחת הודעה בעלת רמיזה מינית והתחרטת?",
  "מה הדבר הכי מפתה שמישהו יכול לעשות בלי לגעת בך?",
  "האם אתה נמשך יותר לביטחון עצמי או לביישנות?",
  "האם אי פעם דמיינת איך תהיה נשיקה עם מישהו שנמצא כרגע בחדר?",
  "מה דעתך על נשיקה בין שני חברים?"
];
const dareChillList=[
  "הביטו זה לזו בעיניים במשך 30 שניות בלי לצחוק.",
  "לחצו ידיים והחזיקו את המבט במשך דקה שלמה.",
  "תנו לצד השני מחמאה אחת שאינה קשורה למראה החיצוני.",
  "לחישו באוזן של הצד השני משהו שיגרום לו להסמיק.",
  "בחרו לצד השני כינוי פלרטטני והשתמשו בו עד סוף המשחק.",
  "שבו קרוב זה לזו ככל האפשר במשך דקה.",
  "עשו אחד לשני מבט פלרטטני כאילו אתם בבר ומנסים להתחיל.",
  "תנו לצד השני שלוש מחמאות על המראה שלו.",
  "הציגו במשך חצי דקה איך הייתם מתחילים עם הצד השני.",
  "החזיקו קשר עין בזמן שאתם אומרים לצד השני מה הדבר הכי מושך בו.",
  "לחצו יד על יד למשך דקה בלי להתנתק.",
  "העניקו לצד השני חיבוק ממושך של 20 שניות.",
  "לחצו על הצד השני לבחור לכם שיר שמתאים לאווירה רומנטית.",
  "רקדו יחד במשך דקה לצלילי שיר שהצד השני בוחר.",
  "הציגו נשיקה קולנועית בלי להתנשק באמת.",
  "תנו לצד השני לבחור לכם משפט פתיחה והשתמשו בו כאילו אתם בדייט.",
  "ספרו לצד השני בלחישה מה הדבר הראשון ששמתם לב אליו כשהכרתם.",
  "שבו זה מול זו במרחק קצר והחזיקו קשר עין במשך דקה.",
  "תנו לצד השני לבחור לכם תנוחה פלרטטנית לצילום משותף.",
  "הצטלמו יחד כאילו אתם זוג בדייט ראשון.",
  "תנו לצד השני לבחור שאלה אחת שאתם חייבים לענות עליה בכנות.",
  "הציגו במשך דקה איך הייתם מנסים לפתות את הצד השני בדייט.",
  "העניקו לצד השני נשיקה על גב היד.",
  "לחצו על הצד השני לבחור מקום בגוף שבו הוא מסכים לקבל נשיקה.",
  "אמרו לצד השני מה לדעתכם הופך אותו למושך במיוחד.",
  "החליפו מבטים פלרטטניים במשך דקה בלי לדבר.",
  "הזמינו את הצד השני לדייט מאולתר כאילו זו הפעם הראשונה שאתם נפגשים.",
  "תנו לצד השני לבחור לכם פריט לבוש או אביזר שתלבשו למשך המשחק.",
  "רקדו ריקוד צמוד במשך דקה, אם שניכם מעוניינים.",
  "לחישו לצד השני משפט עם משמעות כפולה.",
  "תנו לצד השני לבחור לכם שיר שאתם צריכים לשיר לו מקרוב.",
  "הציגו איך הייתם מגיבים אם הצד השני היה מנסה לנשק אתכם.",
  "תנו לצד השני מחמאה אחת שאולי התביישתם לומר לו בעבר.",
  "החזיקו ידיים במשך שתי דקות בזמן שאתם מנהלים שיחה רגילה.",
  "ספרו לצד השני מה לדעתכם הדבר הכי סקסי באישיות שלו.",
  "העניקו לצד השני עיסוי כתפיים של דקה.",
  "תנו לצד השני לבחור אם לקבל נשיקה על הלחי או על גב היד.",
  "הציגו סצנת פיתוי מסרט רומנטי.",
  "שבו קרוב זה לזו ולחשו אחד לשני מחמאה אישית.",
  "העניקו לצד השני נשיקה על המצח.",
  "תנו לצד השני לבחור לכם משפט פלרטוט ואתם חייבים לומר אותו ברצינות.",
  "הזמינו את הצד השני לריקוד סלואו בלי מוזיקה.",
  "ספרו לצד השני מה לדעתכם יכול ליצור ביניכם כימיה.",
  "תנו לצד השני לבחור לכם אתגר פלרטטני נוסף.",
  "החזיקו ידיים והביטו זה לזו בעיניים במשך שתי דקות.",
  "הציגו איך הייתם מתנהגים אילו הייתם יוצאים לדייט סודי.",
  "תנו לצד השני לבחור לכם שאלה אינטימית שעליה תענו בכנות.",
  "אמרו לצד השני מה לדעתכם היה קורה אילו הייתם נפגשים בבר ולא מכירים מראש.",
  "העניקו לצד השני נשיקה ארוכה על הלחי.",
  "תנו לצד השני לבחור אם אתם מתחבקים או רוקדים יחד במשך דקה.",
  "הציגו איך הייתם מנסים ליצור מתח מיני בלי לגעת.",
  "בחרו יחד שיר ורקדו אותו בצמידות.",
  "אמרו לצד השני משפט שהייתם אומרים לו ברגע אינטימי.",
  "תנו לצד השני לבחור היכן לשבת לידכם למשך שלוש המשימות הבאות.",
  "העניקו לצד השני מחמאה על משהו שלא כולם מבחינים בו.",
  "הציגו נשיקה רומנטית באוויר, במרחק סנטימטרים זה מזה.",
  "תנו לצד השני לבחור לכם אתגר שכולל קשר עין ומגע ידיים.",
  "ספרו לצד השני מה לדעתכם הופך נשיקה למוצלחת במיוחד.",
  "הציעו לצד השני לצאת איתכם לדייט דמיוני ותארו אותו בצורה משכנעת.",
  "החזיקו יד אחת של הצד השני במשך כל המשימה הבאה.",
  "תנו לצד השני לבחור אם לקבל חיבוק ממושך או עיסוי כתפיים.",
  "לחישו לצד השני מה לדעתכם הדבר הכי מפתה בו.",
  "רקדו יחד ריקוד חושני במשך דקה.",
  "תנו לצד השני לבחור לכם כינוי אינטימי.",
  "אמרו לצד השני מה הדבר הכי נועז שהייתם מוכנים לעשות בדייט.",
  "הציגו סצנה שבה אתם נפגשים מחדש אחרי שנים של מתח לא ממומש.",
  "תנו לצד השני לבחור שיר שאתם צריכים לרקוד לצליליו בצמידות.",
  "הציעו לצד השני נשיקה על הלחי, והמתינו לתשובתו.",
  "ספרו לצד השני איזו תכונה שלו יכולה לגרום לכם להתאהב.",
  "העניקו לצד השני עיסוי ידיים במשך שתי דקות.",
  "תנו לצד השני לבחור אם אתם מתקרבים לחיבוק או נשארים במרחק מביך במשך דקה.",
  "אמרו לצד השני מה הייתם רוצים לגלות עליו שאף פעם לא שאלתם.",
  "הציגו במשך דקה איך הייתם מפלרטטים עם הצד השני בלי לומר מילה.",
  "תנו לצד השני לבחור לכם אתגר שדורש אומץ.",
  "החזיקו מבט קרוב במשך דקה, בלי לצחוק ובלי להסיט את העיניים.",
  "תנו לצד השני לבחור אם לקבל נשיקה על היד או חיבוק ארוך.",
  "ספרו לצד השני מה לדעתכם יכול להפוך חברות למשהו מעבר.",
  "הציעו לצד השני לשחזר סצנת נשיקה מסרט, בלי לבצע אותה בפועל.",
  "תנו לצד השני לבחור לכם משפט אחד שאתם צריכים לומר לו בלחש.",
  "רקדו יחד כשהידיים שלכם מונחות זו על זו, בהסכמה.",
  "אמרו לצד השני מה לדעתכם הכי מפתיע אותו מבחינה רומנטית.",
  "תנו לצד השני לבחור לכם מחמאה נועזת שאתם צריכים לומר.",
  "הציגו איך הייתם מגיבים אילו הצד השני היה מודה שהוא נמשך אליכם.",
  "העניקו לצד השני חיבוק מאחור, אם הוא מעוניין.",
  "תנו לצד השני לבחור אם להתקרב לנשיקה על הלחי או להישאר במתח.",
  "ספרו לצד השני מהו הדבר הכי אינטימי שאתם מוכנים לחלוק עם חבר קרוב.",
  "הציעו לצד השני משחק מבטים שבו המפסיד צריך לתת מחמאה נועזת.",
  "תנו לצד השני לבחור לכם משימה שתוציא אתכם מאזור הנוחות.",
  "הציגו איך הייתם מתנהגים אילו הייתם לבד בדייט רומנטי.",
  "אמרו לצד השני מה הדבר שהכי מסקרן אתכם לגביו מבחינה אינטימית.",
  "החזיקו ידיים, התקרבו ואמרו זה לזו משפט רומנטי בלי לצחוק.",
  "תנו לצד השני לבחור אם לסיים את המשימה בחיבוק, נשיקה על הלחי או לחיצת יד.",
  "שתפו את הצד השני בפנטזיית דייט שהייתם רוצים לחוות.",
  "הציעו לצד השני להחליף נשיקה על הלחי, אם שניכם מעוניינים.",
  "המציאו יחד אתגר פלרטטני חדש והתחייבו לבצע אותו."
];
const dareHotList=[
  "תארו אחד לשני איך נראה בעיניכם ערב רומנטי שהופך ללוהט.",
  "תנו נשיקה ארוכה של לפחות 10 שניות.",
  "לחצו ידיים והחזיקו מבט במשך 30 שניות בלי לצחוק.",
  "לחישות באוזן: אמרו לבן או בת הזוג משהו שתמיד רציתם לומר.",
  "תנו שלוש מחמאות בעלות אופי מיני.",
  "תארו את הנשיקה הכי טובה שחוויתם.",
  "בחרו אזור בגוף שאתם הכי אוהבים אצל בן או בת הזוג והסבירו למה.",
  "תנו נשיקה במקום לא שגרתי, בהסכמה.",
  "רקדו ריקוד צמוד במשך דקה בלי לדבר.",
  "ספרו על פנטזיה אחת שמעולם לא שיתפתם.",
  "תנו לבן או בת הזוג לבחור היכן לקבל נשיקה.",
  "תארו בקול מפתה איך הייתם מזמינים את בן או בת הזוג לדייט סודי.",
  "החזיקו מבט במשך דקה תוך כדי שאתם מחייכים חיוך מפתה.",
  "לחצו את בן או בת הזוג אליכם לחיבוק ארוך.",
  "תנו נשיקה איטית כאילו זו הנשיקה הראשונה שלכם.",
  "ספרו מה הדבר הכי מושך בבן או בת הזוג מבחינה פיזית.",
  "תנו עיסוי כתפיים במשך דקה.",
  "בחרו שיר סקסי ורקדו לצליליו.",
  "לחצו את המצח שלכם למצח של בן או בת הזוג ולחשו משהו רומנטי.",
  "תארו במילים איך הייתם מפתיעים את בן או בת הזוג בלילה רומנטי.",
  "תנו נשיקה על הצוואר, אם שניכם מעוניינים.",
  "ספרו מה הדבר הכי נועז שהייתם רוצים לנסות יחד.",
  "תנו לבן או בת הזוג לבחור לכם כינוי מפתה לערב.",
  "שבו קרוב מאוד זה לזה במשך דקה בלי לגעת.",
  "אמרו לבן או בת הזוג מה הכי מושך אתכם בדרך שבה הוא או היא מתנשקים.",
  "תנו נשיקה של 20 שניות בלי להשתמש בידיים.",
  "תארו סיטואציה שבה הייתם רוצים שבן או בת הזוג יפתיעו אתכם.",
  "לחישה: ספרו מה הדבר שהכי מעורר אצלכם חשק.",
  "העניקו לבן או בת הזוג עיסוי ידיים איטי.",
  "בחרו פריט לבוש של בן או בת הזוג והסבירו למה הוא מושך אתכם.",
  "המציאו משפט פתיחה מפתה ונסו לגרום לבן או בת הזוג להסמיק.",
  "תנו שלוש נשיקות בשלושה מקומות שונים לבחירת בן או בת הזוג.",
  "ספרו מהו הרגע שבו הרגשתם הכי הרבה משיכה לבן או בת הזוג.",
  "רקדו יחד צמודים במשך שתי דקות.",
  "תנו לבן או בת הזוג לבחור לכם משימת פלרטוט קצרה.",
  "תארו במילים את הדייט הכי נועז שהייתם רוצים לצאת אליו.",
  "אמרו לבן או בת הזוג מה הייתם רוצים שיקרה יותר בחיי האינטימיות שלכם.",
  "תנו נשיקה איטית על כף היד.",
  "שבו זה מול זה, התקרבו לאט ועצרו רגע לפני נשיקה.",
  "ספרו על משהו שתמיד רציתם לנסות אבל התביישתם לבקש.",
  "תנו לבן או בת הזוג לבחור שיר שאתם חייבים לרקוד אליו יחד.",
  "לחישה באוזן: תארו רעיון לדייט סודי ומפתה.",
  "תנו נשיקה בכל פעם שבן או בת הזוג אומרים מילה רומנטית לבחירתכם.",
  "החזיקו ידיים והחליפו מחמאה נועזת בתורכם.",
  "תנו לבן או בת הזוג לבחור היכן לקבל עיסוי במשך דקה.",
  "שחזרו את הנשיקה הראשונה שלכם.",
  "תארו שלושה דברים שהייתם רוצים לחוות יחד ועדיין לא ניסיתם.",
  "אמרו לבן או בת הזוג משפט אחד שיגרום לו או לה להסמיק.",
  "תנו נשיקה כאילו לא התראיתם חודש שלם.",
  "בחרו משימה אחת מהרשימה שהייתם רוצים לבצע שוב, והפכו אותה לנועזת יותר בהסכמה."
];
const penaltyList=["בצעו ריקוד ניצחון מאולתר במשך 30 שניות.","תנו לשחקן אחר לבחור לכם כינוי עד סוף הסיבוב הבא.","ספרו סיפור מביך על עצמכם בלי להשמיט פרטים.","עשו חיקוי של אחד המשתתפים עד שמישהו מזהה את הדמות."];
const COLORS=["#f05b83","#4e8cf5","#a06cf5","#20b8a9","#f3a642","#e16bc4","#8bbd52","#e06a4e","#6ec6d9","#bb8bff"];
const state={players:[],current:0,fixedCursor:0,turnNumber:1,mode:"turn",lastRoulette:null,rouletteStreak:0,rouletteCycleSeen:[],roulettePickCounts:[],rouletteTempBlocked:null,rouletteBlocked:[],currentCard:null,duel:null,duelEligible:[],duelPending:false,selectedStartLevel:"chill",penalty:null,busy:false,rouletteRotation:0,rouletteChosen:false};
const $=id=>document.getElementById(id);let playerCount=4,selectedMode="turn",touchX=0,touchY=0;
const unique=a=>[...new Set(a.map(x=>String(x).trim()).filter(Boolean))];
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function makePlayer(name,i,level){return{id:i,name:name,color:COLORS[i%COLORS.length],level:level,truthStreak:0,chillDareStreak:0,skips:0,completedDares:0,duelProgress:0,completed:{truth:{chill:[],hot:[]},dare:{chill:[],hot:[]}},skipped:{truth:{chill:[],hot:[]},dare:{chill:[],hot:[]}},shownCount:0};}
function renderPlayersEditor(){$("playerCount").textContent=playerCount;$("playersEditor").innerHTML=Array.from({length:playerCount},(_,i)=>'<label class="player-input"><i style="background:'+COLORS[i%COLORS.length]+'"></i><input maxlength="18" data-player-name="'+i+'" value="'+esc(state.players[i]?.name||("שחקן "+(i+1)))+'" aria-label="שם שחקן '+(i+1)+'"></label>').join("");}
function chooseOption(sel,key,val){document.querySelectorAll(sel).forEach(el=>el.classList.toggle("selected",el.dataset[key]===val));}
$("countMinus").onclick=()=>{playerCount=Math.max(2,playerCount-1);renderPlayersEditor();};$("countPlus").onclick=()=>{playerCount=Math.min(10,playerCount+1);renderPlayersEditor();};
document.querySelectorAll("[data-start-level]").forEach(b=>b.onclick=()=>{state.selectedStartLevel=b.dataset.startLevel;chooseOption(".level-option","startLevel",state.selectedStartLevel);});
document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{selectedMode=b.dataset.mode;chooseOption(".mode-option","mode",selectedMode);});renderPlayersEditor();
$("termsAccepted").addEventListener("change",()=>{$("startBtn").disabled=!$("termsAccepted").checked;});$("termsLink").onclick=()=>{$("modalTitle").textContent="תקנון המשחק – Spin & Dare";$("modalBody").innerHTML="<p><b>המשחק מיועד לבני 18 ומעלה בלבד.</b></p><ol><li>כל המשתתפים חייבים להיות בני 18 ומעלה.</li><li>ההשתתפות במשחק ובכל שאלה או משימה היא מרצון חופשי.</li><li>כל מגע פיזי, מחווה אינטימית או פעילות משותפת מחייבים הסכמה מפורשת של כל המעורבים.</li><li>כל משתתף רשאי לדלג על שאלה או משימה, לסרב או להפסיק להשתתף בכל רגע, ללא צורך להסביר.</li><li>אין להפעיל לחץ, איומים, שכנוע חוזר או כפייה כדי לגרום למשתתף לבצע משימה.</li><li>אין לצלם, להקליט, לשתף או להפיץ מידע אישי, תמונות או סרטונים ללא הסכמה מפורשת של המצולמים או המוקלטים.</li><li>כל משתתף אחראי לבחירותיו ולהתנהגותו.</li></ol><p><b>אישור התקנון וההשתתפות במשחק אינם מהווים הסכמה אוטומטית למגע או לפעילות אינטימית מסוימת. הסכמה נדרשת בכל שלב וניתנת לביטול בכל רגע.</b></p>";$("modal").classList.remove("hidden");lockBodyScroll();};$("startBtn").onclick=()=>{if(!$("termsAccepted").checked)return;const names=[...document.querySelectorAll("[data-player-name]")].map((e,i)=>e.value.trim()||("שחקן "+(i+1)));state.players=names.map((n,i)=>makePlayer(n,i,state.selectedStartLevel));lastReferencedPlayerId=null;referencedPlayerStreak=0;state.current=0;state.fixedCursor=0;state.turnNumber=1;state.mode=selectedMode;state.lastRoulette=null;state.rouletteStreak=0;state.rouletteCycleSeen=[];state.roulettePickCounts=state.players.map(()=>0);state.rouletteTempBlocked=null;state.rouletteBlocked=[];state.currentCard=null;state.duel=null;state.duelEligible=[];state.duelPending=false;state.rouletteRotation=0;state.rouletteChosen=false;$("setupScreen").classList.add("hidden");$("gameScreen").classList.remove("hidden");renderGame();showTurnAnnouncement(state.players[0].name);};
$("backBtn").onclick=()=>{$("gameScreen").classList.add("hidden");$("setupScreen").classList.remove("hidden");};
function active(){return state.players[state.current];}
function panel(id){["choiceArea","cardArea","forcedDare","penaltyArea","duelArea"].forEach(x=>$(x).classList.toggle("hidden",x!==id));}
function editPlayer(i){const p=state.players[i];if(!p)return;const v=prompt("שם חדש לשחקן:",p.name);if(v===null)return;const n=v.trim().slice(0,18);if(!n)return;p.name=n;renderGame();if(state.duel)renderDuel();}
$("editPlayerBtn").onclick=()=>editPlayer(state.current);
function placeCard(){const card=$("cardArea"),roulette=$("rouletteArea");if(state.mode==="roulette"){if(card.parentElement!==roulette)roulette.appendChild(card);}else if(card.parentElement!==$("gameScreen")){$("gameScreen").insertBefore(card,roulette);}}
function placeChoice(){const choice=$("choiceArea"),roulette=$("rouletteArea");if(state.mode==="roulette"){if(choice.parentElement!==roulette)roulette.appendChild(choice);}else if(choice.parentElement!==$("gameScreen")){$("gameScreen").insertBefore(choice,$("forcedDare"));}}
function showTurnAnnouncement(name){const box=$("turnAnnouncement");if(!box)return;$("turnAnnouncementName").textContent=name;box.classList.remove("hidden");box.classList.remove("turn-announcement-show");void box.offsetWidth;box.classList.add("turn-announcement-show");clearTimeout(showTurnAnnouncement.timer);showTurnAnnouncement.timer=setTimeout(()=>{box.classList.remove("turn-announcement-show");setTimeout(()=>box.classList.add("hidden"),650);},3000);}
function renderGame(){if(!state.players.length)return;placeCard();placeChoice();const p=active();$("gameScreen").classList.toggle("roulette-mode",state.mode==="roulette");$("activePlayerName").textContent=p.name;$("activeDot").style.background=p.color;$("activePlayer").style.setProperty("--player-color",p.color);$("levelToggle").className="level-toggle "+p.level;$("levelToggle").innerHTML='<span class="toggle-track"><span>'+(p.level==="hot"?"🔥":"🧊")+'</span><span>'+(p.level==="hot"?"אש":"קרח")+'</span><i class="toggle-knob"></i></span>';$("modeSwitch").textContent=state.mode==="turn"?"תורות · מעבר לרולטה":"רולטה · מעבר לתורות";$("turnCount").textContent="תור "+state.turnNumber;$("playerStrip").innerHTML=state.players.map((pl,i)=>'<span class="player-chip '+(i===state.current?"active":"")+'" style="--chip:'+pl.color+'"><span>'+esc(pl.name)+'</span><button type="button" class="edit-chip" data-edit-player="'+i+'" aria-label="עריכת שחקן">✎</button></span>').join("");$("playerStrip").querySelectorAll("[data-edit-player]").forEach(b=>b.onclick=()=>editPlayer(Number(b.dataset.editPlayer)));$("truthBtn").disabled=p.truthStreak>=4;$("truthBtn").style.opacity=p.truthStreak>=4?".35":"1";$("rouletteArea").classList.toggle("hidden",state.mode!=="roulette");$("spinBtn").classList.toggle("hidden",state.mode!=="roulette"||state.rouletteChosen);$("choiceArea").classList.toggle("hidden",state.mode==="roulette"&&!state.rouletteChosen);if(state.mode==="roulette")renderWheel();}
function getRouletteWheelPlayers(){return state.players.length===3||state.players.length===4?state.players.concat(state.players):state.players;}function renderWheel(){const w=$("rouletteWheel"),segments=getRouletteWheelPlayers();if(!w||!segments.length)return;const step=360/segments.length;w.style.background="conic-gradient("+segments.map((p,i)=>p.color+" "+(i*step)+"deg "+((i+1)*step)+"deg").join(",")+")";w.querySelectorAll(".wheel-sector-label").forEach(e=>e.remove());segments.forEach((p,i)=>{const el=document.createElement("span");el.className="wheel-sector-label";el.textContent=p.name;const a=i*step+step/2;el.style.transform="rotate("+a+"deg) translate(0,-"+(Math.min(130,Math.max(90,w.clientWidth*.37)))+"px) rotate(90deg)";w.appendChild(el);});}
$("levelToggle").onclick=()=>{const p=active();p.level=p.level==="hot"?"chill":"hot";if(p.level==="chill")p.chillDareStreak=0;state.currentCard=null;$("questionText").textContent="";$("cardArea").classList.remove("card-visible");panel("choiceArea");if(state.cardStarted)$("cardArea").classList.remove("hidden");renderGame();};
function switchMode(){if(state.busy||state.duel||state.penalty)return;state.mode=state.mode==="turn"?"roulette":"turn";state.currentCard=null;$("questionText").textContent="";$("cardArea").classList.remove("card-visible");$("cardArea").classList.add("hidden");state.rouletteChosen=false;if(state.mode==="turn")state.current=state.fixedCursor;panel("choiceArea");if(state.cardStarted)$("cardArea").classList.remove("hidden");renderGame();}
$("modeSwitch").onclick=switchMode;
$("spinBtn").onclick=()=>{if(state.busy||state.mode!=="roulette")return;state.busy=true;$("spinBtn").disabled=true;const wheelPlayers=getRouletteWheelPlayers(),step=360/wheelPlayers.length;const opts=wheelPlayers.map((p,i)=>({segment:i,player:state.players.indexOf(p)})).filter(x=>!state.rouletteBlocked.includes(x.player)&&state.rouletteTempBlocked!==x.player);const selected=opts[Math.floor(Math.random()*opts.length)],pickSegment=selected.segment,pick=selected.player,center=pickSegment*step+step/2,cur=((state.rouletteRotation%360)+360)%360,delta=(center-cur+360)%360,final=state.rouletteRotation+1440+delta;const pointer=$("roulettePointer");pointer.style.transition="transform 4.8s cubic-bezier(.10,.72,.12,1)";pointer.style.transform="rotate("+final+"deg)";state.rouletteRotation=final;setTimeout(()=>{state.busy=false;$("spinBtn").disabled=false;state.rouletteStreak=pick===state.lastRoulette?state.rouletteStreak+1:1;state.lastRoulette=pick;if(state.rouletteTempBlocked!==null&&state.rouletteTempBlocked!==pick)state.rouletteTempBlocked=null;state.roulettePickCounts[pick]++;if(state.rouletteStreak>=2)state.rouletteTempBlocked=pick;if(state.roulettePickCounts[pick]>=3&&!state.rouletteBlocked.includes(pick))state.rouletteBlocked.push(pick);if(!state.rouletteCycleSeen.includes(pick))state.rouletteCycleSeen.push(pick);if(state.rouletteCycleSeen.length===state.players.length){state.rouletteCycleSeen=[];state.roulettePickCounts=state.players.map(()=>0);state.rouletteTempBlocked=null;state.rouletteBlocked=[];state.lastRoulette=null;state.rouletteStreak=0;}state.current=pick;state.fixedCursor=pick;state.rouletteChosen=true;showTurnAnnouncement(state.players[pick].name);renderGame();if(state.players[pick].truthStreak>=4)panel("forcedDare");},4900);};
function getDeck(p,type){
  const levels=p.level==="hot"?["hot","chill"]:["chill"];
  const source=l=>type==="truth"?(l==="hot"?truthHotList:truthChillList):(l==="hot"?dareHotList:dareChillList);
  const collect=()=>levels.flatMap(l=>unique(source(l)).filter(q=>!p.completed[type][l].includes(q)&&!p.skipped[type][l].includes(q)).map(q=>({q,level:l})));
  let pool=collect();
  if(!pool.length){levels.forEach(l=>p.completed[type][l]=[]);pool=collect();}
  if(!pool.length){levels.forEach(l=>p.skipped[type][l]=[]);pool=collect();}
  if(p.level==="hot"&&pool.length){
    const hot=pool.filter(x=>x.level==="hot"),chill=pool.filter(x=>x.level==="chill");
    if(hot.length&&chill.length&&Math.random()<.25)return chill;
    if(hot.length)return hot;
  }
  return pool;
}
let lastReferencedPlayerId=null,referencedPlayerStreak=0;
function formatQuestionForPlayer(question,player){if(state.players.length<=2)return question;let others=state.players.filter(p=>p.id!==player.id);if(!others.length)return question;if(referencedPlayerStreak>=2&&lastReferencedPlayerId!==null){const alternatives=others.filter(p=>p.id!==lastReferencedPlayerId);if(alternatives.length)others=alternatives;}const target=others[Math.floor(Math.random()*others.length)];referencedPlayerStreak=target.id===lastReferencedPlayerId?referencedPlayerStreak+1:1;lastReferencedPlayerId=target.id;return question.replace(/של הצד השני/g,"של ״"+target.name+"״").replace(/לצד השני/g,"ל״"+target.name+"״").replace(/הצד השני/g,"״"+target.name+"״");}
function drawQuestion(type){if(state.busy||state.currentCard)return;const p=active();if(type==="truth"&&p.truthStreak>=4){panel("forcedDare");return;}const pool=getDeck(p,type);if(!pool.length)return;const x=pool[Math.floor(Math.random()*pool.length)];state.currentCard={type:type,question:x.q,level:x.level};p.shownCount++;$("cardType").textContent=type==="truth"?"אמת":"חובה";$("cardLevel").textContent=x.level==="hot"?"🔥 אש":"🧊 קרח";$("questionText").textContent=formatQuestionForPlayer(x.q,p);$("questionCount").textContent="קלף "+p.shownCount;state.cardStarted=true;panel("cardArea");$("cardArea").classList.remove("hidden");$("cardArea").classList.add("card-visible");}
$("truthBtn").onclick=()=>drawQuestion("truth");$("dareBtn").onclick=()=>drawQuestion("dare");$("forceDareBtn").onclick=()=>drawQuestion("dare");
function clearCard(){state.currentCard=null;$("questionText").textContent="";$("cardArea").classList.remove("card-visible");$("cardArea").classList.add("hidden");}
function nextAction(){if(state.mode==="turn"){state.fixedCursor=(state.fixedCursor+1)%state.players.length;state.current=state.fixedCursor;showTurnAnnouncement(active().name);}state.turnNumber++;state.rouletteChosen=false;panel("choiceArea");if(state.cardStarted)$("cardArea").classList.remove("hidden");renderGame();if(state.mode==="turn"&&active().truthStreak>=4)panel("forcedDare");}
function finishCard(done){if(state.busy||!state.currentCard)return;const p=active(),c=state.currentCard,arr=p.completed[c.type][c.level],sk=p.skipped[c.type][c.level];if(done){if(!arr.includes(c.question))arr.push(c.question);const i=sk.indexOf(c.question);if(i>=0)sk.splice(i,1);if(c.type==="truth")p.truthStreak++;else{p.truthStreak=0;if(c.level==="chill")p.chillDareStreak++;else p.chillDareStreak=0;p.completedDares++;p.duelProgress++;checkDuel(p);}}else{if(!sk.includes(c.question))sk.push(c.question);p.skips++;if(c.type==="dare")p.chillDareStreak=0;}clearCard();if(!done&&p.skips>=3){showPenalty();return;}if(done&&c.type==="dare"&&c.level==="chill"&&p.chillDareStreak>=10){p.chillDareStreak=0;showHotOffer();return;}if(state.duelPending){startDuel();return;}nextAction();}
$("completeBtn").onclick=()=>finishCard(true);
$("skipBtn").onclick=()=>{
  if(state.busy||!state.currentCard)return;
  const p=active(),old=state.currentCard;
  const skipped=p.skipped[old.type][old.level];
  if(!skipped.includes(old.question))skipped.push(old.question);
  p.skips++;
  if(old.type==="dare")p.chillDareStreak=0;
  if(p.skips>=3){state.currentCard=null;$("cardArea").classList.remove("card-visible");showPenalty();return;}
  const pool=getDeck(p,old.type).filter(item=>item.q!==old.question);
  if(!pool.length){
    $("questionText").textContent="אין כרגע מטלה אחרת במאגר הזה.";
    state.currentCard=null;
    $("cardArea").classList.remove("card-visible");$("cardArea").classList.add("hidden");
    return;
  }
  const next=pool[Math.floor(Math.random()*pool.length)];
  state.currentCard={type:old.type,question:next.q,level:next.level};
  p.shownCount++;
  $("cardType").textContent=old.type==="truth"?"אמת":"חובה";
  $("cardLevel").textContent=next.level==="hot"?"🔥 אש":"🧊 קרח";
  $("questionText").textContent=formatQuestionForPlayer(next.q,p);
  $("questionCount").textContent="קלף "+p.shownCount;
  $("cardArea").classList.add("card-visible");
};
function showHotOffer(){$("modalTitle").textContent="🔥 מוכנים להגביר את האש?";$("modalBody").innerHTML="השלמת 10 חובות במצב קרח. אפשר להישאר בקרח או לעבור לאש.";const a=document.createElement("div");a.className="offer-actions card-actions";a.innerHTML='<button class="secondary-btn" id="stayChill">נשארים בקרח</button><button class="primary-btn" id="acceptHot">עוברים לאש 🔥</button>';$("modalBody").appendChild(a);$("modal").classList.remove("hidden");lockBodyScroll();$("acceptHot").onclick=()=>{active().level="hot";closeModal();nextAction();};$("stayChill").onclick=()=>{closeModal();nextAction();};}
function showPenalty(){const q=penaltyList[Math.floor(Math.random()*penaltyList.length)];state.penalty={question:q};$("penaltyText").textContent=q;$("cardArea").classList.remove("hidden");$("cardArea").classList.add("penalty-host");$("penaltyArea").classList.remove("hidden");$("penaltyArea").classList.add("overlay-penalty");}
function closePenalty(){state.penalty=null;active().skips=0;$("penaltyArea").classList.add("hidden");$("penaltyArea").classList.remove("overlay-penalty");$("cardArea").classList.remove("penalty-host");if(state.duelPending)startDuel();else nextAction();}
$("penaltyDoneBtn").onclick=closePenalty;$("penaltySkipBtn").onclick=closePenalty;
function checkDuel(p){if(p.duelProgress>=4&&!state.duelEligible.includes(p.id)){state.duelEligible.push(p.id);if(state.duelEligible.length>=2)state.duelPending=true;}}
function renderDuel(){if(!state.duel)return;$("duelNames").innerHTML=state.duel.ids.map(i=>'<span class="duel-name">'+esc(state.players[i].name)+'</span>').join("");$("duelWinnerButtons").innerHTML=state.duel.ids.map(i=>'<button class="primary-btn" data-winner="'+i+'">'+esc(state.players[i].name)+' ניצח/ה</button>').join("");$("duelWinnerButtons").querySelectorAll("[data-winner]").forEach(b=>b.onclick=()=>declareWinner(Number(b.dataset.winner)));}
function startDuel(){state.duelPending=false;const ids=state.duelEligible.filter(i=>state.players[i]).slice(0,2);if(ids.length<2){nextAction();return;}state.duelEligible=state.duelEligible.filter(i=>!ids.includes(i));ids.forEach(i=>state.players[i].duelProgress=0);const pool=unique(dareHotList),task=pool[Math.floor(Math.random()*pool.length)];state.duel={ids:ids,task:task};$("duelTask").textContent=task;renderDuel();panel("duelArea");}
function declareWinner(id){if(!state.duel||state.duel.winner!==undefined)return;state.duel.winner=id;$("championName").textContent=state.players[id].name;$("duelArea").classList.add("hidden");$("championOverlay").classList.remove("hidden");}
$("finishDuelBtn").onclick=()=>{$("championOverlay").classList.add("hidden");state.duel=null;if(state.mode==="turn"){state.fixedCursor=(state.fixedCursor+1)%state.players.length;state.current=state.fixedCursor;showTurnAnnouncement(active().name);}state.turnNumber++;state.rouletteChosen=false;panel("choiceArea");renderGame();};
let modalScrollY=0;function lockBodyScroll(){modalScrollY=window.scrollY;document.body.classList.add("modal-open");document.body.style.top="-"+modalScrollY+"px";}function unlockBodyScroll(){document.body.classList.remove("modal-open");document.body.style.top="";window.scrollTo(0,modalScrollY);}function closeModal(){$("modal").classList.add("hidden");unlockBodyScroll();}$("closeModal").onclick=closeModal;
$("instructionsBtn").onclick=()=>{$("modalTitle").textContent="איך משחקים?";$("modalBody").innerHTML="<ul><li>בוחרים אמת או חובה. הכרטיס נשאר במקומו; בוצע או דילוג מסירים רק את הטקסט.</li><li>כל שחקן יכול לעבור בין קרח 🧊 לאש 🔥 בכל שלב.</li><li>אחרי 10 חובות שהושלמו בקרח תופיע הצעה לעבור לאש.</li><li>קלפים שהושלמו לא חוזרים לאותו שחקן עד איפוס המאגר; קלפים שדולגו נשארים זמינים.</li><li>אחרי שלושה דילוגים מופיע אתגר קנס כשכבה על הכרטיס. ביצוע או סירוב מאפסים את מונה הדילוגים.</li><li>כששני שחקנים מגיעים לארבע חובות מוצלחות, נפתח דו־קרב ביניהם. המנצח קובע את החובה של המפסיד.</li><li>אפשר להחליף בין תורות לרולטה בכפתור העליון.</li></ul>";$("modal").classList.remove("hidden");lockBodyScroll();};
renderPlayersEditor();

// Horizontal swipe is available in the visibly marked guide only.
function animateModeStage(){
  const targets=state.mode==="roulette"?[$("rouletteArea"),$("choiceArea")]:[$("choiceArea")];
  targets.forEach(el=>{
    if(!el||el.classList.contains("hidden"))return;
    el.classList.remove("mode-stage-enter");
    void el.offsetWidth;
    el.classList.add("mode-stage-enter");
    setTimeout(()=>el.classList.remove("mode-stage-enter"),550);
  });
}
const swipeGuide=$("modeSwipeGuide");
swipeGuide.addEventListener("touchstart",e=>{if(e.touches.length!==1)return;touchX=e.touches[0].clientX;touchY=e.touches[0].clientY;},{passive:true});
swipeGuide.addEventListener("touchend",e=>{
  if(e.changedTouches.length!==1||state.busy||state.duel||state.penalty)return;
  const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;
  if(Math.abs(dx)<35||Math.abs(dx)<Math.abs(dy)*1.2)return;
  switchMode();
  animateModeStage();
},{passive:true});
