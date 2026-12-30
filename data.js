// The text of the site. To add a project, copy one line inside the right section and change it.
// login: true shows a note that the site needs an account.
const PROJECTS = [
  {
    title: { en: 'Investments', he: 'השקעות' },
    items: [
      { name: 'DividenDream', url: 'https://dividendream.com',
        en: 'The home of my dividend investing course, with articles and a portfolio.',
        he: 'אתר הבית של קורס הדיבידנדים שלי, עם מאמרים ותיק השקעות.' },
      { name: 'Deep Analysis', url: '/deep-analysis/',
        en: 'Fundamental stock research: financial statements, growth trends and an estimate of what a stock is worth.',
        he: 'מחקר פונדמנטלי של מניות: דוחות כספיים, מגמות צמיחה והערכת השווי של המניה.' },
      { name: 'MomentuMatrix', url: '/momentumatrix/',
        en: 'An algorithmic trading bot connected to Interactive Brokers, with its results compared to the market.',
        he: 'רובוט מסחר אלגוריתמי שמחובר ל-Interactive Brokers, עם השוואת התוצאות לשוק.' },
      { name: 'Proofit', url: '/proofit/', login: true,
        en: 'Swing trading research: a daily market scan, a stock screener, watchlists and trade plans.',
        he: 'מחקר למסחר סווינג: סריקת שוק יומית, סינון מניות, רשימות מעקב ותוכניות מסחר.' },
      { name: 'Analystick', url: '/analystick/', login: true,
        en: 'Type a stock symbol and get a full analysis, with a lesson behind every section.',
        he: 'מקלידים סימול של מניה ומקבלים ניתוח מלא, עם שיעור שמסביר כל חלק.' },
      { name: 'Nalpha', url: '/nalpha/', login: true,
        en: 'A desk for options trading, next to an automated system that trades with virtual money.',
        he: 'סביבת עבודה למסחר באופציות, לצד מערכת אוטומטית שסוחרת בכסף וירטואלי.' },
      { name: 'Virtualyst', url: '/virtualyst/', login: true,
        en: 'A virtual portfolio for each trading strategy, with long stocks, short stocks and options.',
        he: 'תיק וירטואלי לכל אסטרטגיית מסחר, עם מניות בלונג, מניות בשורט ואופציות.' },
      { name: 'QQQ Daily', url: '/qqq/',
        en: 'An automatic journal with a short technical summary of QQQ after every trading day, with daily, weekly and monthly charts.',
        he: 'יומן אוטומטי עם סיכום טכני קצר של QQQ אחרי כל יום מסחר, עם גרף יומי, שבועי וחודשי.' },
    ],
  },
  {
    title: { en: 'Education', he: 'לימודים' },
    items: [
      { name: 'AI Operations', url: '/ai_operations/',
        en: 'Calculators for investment operations: reconciliations, returns, asset classification, bonds and taxes. Every answer comes with an explanation.',
        he: 'מחשבוני תפעול השקעות: התאמות, תשואות, סיווג נכסים, אג"ח ומיסים, עם הסבר לכל תשובה.' },
      { name: 'Math Ninja', url: '/mathninja/',
        en: 'An interactive app for practicing the multiplication table.',
        he: 'אפליקציה אינטראקטיבית לתרגול לוח הכפל.' },
      { name: 'Learn C', url: '/learn_c/',
        en: 'Exercises in the C language, chapter by chapter, with answers.',
        he: 'תרגילים בשפת C לפי פרקים, עם תשובות.' },
    ],
  },
  {
    title: { en: 'Fitness', he: 'כושר' },
    items: [
      { name: 'WeighTrack', url: '/weightrack/',
        en: 'A simple personal weight tracker.',
        he: 'מעקב פשוט אחר המשקל האישי.' },
    ],
  },
  {
    title: { en: 'Tools', he: 'כלים' },
    items: [
      { name: 'Calculators', url: '/investment-calculators/',
        en: 'Quick portfolio calculations: value, yield, and how money is split between channels.',
        he: 'חישובים מהירים לתיק השקעות: שווי, תשואה וחלוקת הכסף בין אפיקים.' },
      { name: 'Report Export', url: '/report-export/',
        en: 'Exports Power BI reports for many months at once and saves them to a folder.',
        he: 'ייצוא דוחות מ-Power BI לכמה חודשים בבת אחת ושמירתם לתיקייה.' },
      { name: 'Bulk Portfolio', url: '/portfolio-updater/', login: true,
        en: 'Creates many investment portfolios at once from a table, with a Chrome extension that fills in the forms.',
        he: 'יצירת תיקי השקעות רבים בבת אחת מתוך טבלה, בעזרת תוסף כרום שממלא את הטפסים.' },
    ],
  },
  {
    title: { en: 'Personal', he: 'אישי' },
    items: [
      { name: 'Online CV', url: '/online-cv/',
        en: 'My CV and cover letter as a website, in Hebrew and English.',
        he: 'קורות החיים והמכתב המקדים שלי כאתר, בעברית ובאנגלית.' },
    ],
  },
];

const COURSES = [
  {
    items: [
      { name: 'Dividend Stocks Investing: Generate Monthly Passive Income',
        url: 'https://www.udemy.com/course/passive_income/?referralCode=DCB61C494E0730210CDB',
        en: 'A Udemy course in English on building a portfolio of dividend stocks: choosing stocks, managing the portfolio and spreading the risk.',
        he: 'קורס ב-Udemy, באנגלית, על בניית תיק של מניות דיבידנד: בחירת מניות, ניהול התיק ופיזור הסיכון.' },
      { name: 'Stock Fundamental Analysis: Avoid Bad Stocks Before You Buy',
        url: 'https://www.udemy.com/course/stock-fundamental-analysis-avoid-bad-stocks/?referralCode=9D4B4F5F676EC1FC2E6D',
        en: 'A Udemy course in English on finding warning signs in financial statements before buying a stock: 8 simple checks, with real cases like Enron and Cisco.',
        he: 'קורס ב-Udemy, באנגלית, על זיהוי סימני אזהרה בדוחות הכספיים לפני שקונים מניה: 8 בדיקות פשוטות, עם מקרים אמיתיים כמו Enron ו-Cisco.' },
    ],
  },
];
