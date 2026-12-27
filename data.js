/*
  כל נתוני העץ נמצאים כאן. כדי להוסיף אדם: העתיקו רשומה, תנו לה מזהה חדש,
  וקשרו אותה דרך father / mother / spouse. העץ מסתדר לבד.

  status:      documented = יש מסמך | family = לפי עדות המשפחה | likely = סביר, לא מוכח
  linkStatus:  מידת הוודאות של הקשר להורים (ברירת מחדל: documented)
  line:        צבע הענף: hoffert / waldbaum / gruber / grossman

  ה-repo ציבורי: לא להכניס פרטים של אנשים חיים.
*/
window.TREE = {
  roots: { father: "ofir-f", mother: "ofir-m" },
  people: {
    "ofir-f": {
      name: "האב", surname: "אופיר", sex: "m", line: "hoffert", status: "family", hidden: true,
      father: "chaim", mother: "erika", linkStatus: "family",
      note: "שם המשפחה הופרט עוברת לאופיר רק בדור הזה. השם הפרטי לא מתפרסם כאן, כי האתר ציבורי.",
      facts: [], sources: []
    },
    "ofir-m": {
      name: "האם", surname: "אופיר", sex: "f", line: "grossman", status: "family", hidden: true,
      father: "yosef", mother: "esther", linkStatus: "family",
      note: "השם הפרטי לא מתפרסם כאן, כי האתר ציבורי.",
      facts: [], sources: []
    },

    /* גרוסמן */
    yosef: {
      name: "יוסף חיים", surname: "גרוסמן", sex: "m", line: "grossman", status: "family", spouse: "esther",
      place: "כנראה נולד בישראל",
      note: "על הענף הזה עוד לא נמצאו מסמכים. שם העיר או שמות ההורים יאפשרו להתחיל לחפש.",
      facts: [], sources: []
    },
    esther: {
      name: "אסתר לנה", surname: "גרוסמן", sex: "f", line: "grossman", status: "family", spouse: "yosef",
      place: "כנראה נולדה בישראל",
      note: "שם הנעורים עדיין לא ידוע.",
      facts: [], sources: []
    },

    /* הופרט */
    chaim: {
      name: "חיים", surname: "הופרט", latin: "Chaim Hoffert", sex: "m", line: "hoffert", status: "documented",
      father: "eliezer", mother: "beila", spouse: "erika", died: "1973", place: "קולבושוב, רמת גן",
      facts: [
        ["1957", "גר ברמת גן והגיש ליד ושם דפי עד על בני משפחתו"],
        ["1973", "נפטר ונקבר בחולון, לפי המשפחה"]
      ],
      sources: [["דף העד על אביו, יד ושם", "https://collections.yadvashem.org/en/names/13745001"]]
    },
    "pinchas-h": {
      name: "פנחס", surname: "הופרט", sex: "m", line: "hoffert", status: "documented",
      father: "eliezer", mother: "beila", place: "מושב חרות",
      facts: [["", "גר במושב חרות וחתם גם הוא על דפי עד ביד ושם"]],
      sources: [["דף העד על אביו, יד ושם", "https://collections.yadvashem.org/en/names/13745001"]]
    },
    shimon: { name: "שמעון", surname: "הופרט", sex: "m", line: "hoffert", status: "documented", perished: true, father: "eliezer", mother: "beila", born: "1902", died: "1942", place: "קולבושוב", facts: [["1902", "נולד בקולבושוב"], ["", "סוחר, נשוי"], ["1942", "נרצח בשואה"]], sources: [["דף עד, יד ושם", "https://collections.yadvashem.org/en/names/13513790"]] },
    gitel: { name: "גיטל", surname: "הופרט", sex: "f", line: "hoffert", status: "documented", perished: true, father: "eliezer", mother: "beila", born: "1918", died: "1943", place: "קולבושוב", facts: [["1918", "נולדה בקולבושוב"], ["", "תלמידה, רווקה"], ["1943", "נרצחה בשואה"]], sources: [["דף עד, יד ושם", "https://collections.yadvashem.org/en/names/14976469"]] },
    "sara-h": { name: "שרה", surname: "הופרט", sex: "f", line: "hoffert", status: "documented", perished: true, father: "eliezer", mother: "beila", born: "1921", died: "1943", place: "קולבושוב", facts: [["1921", "נולדה בקולבושוב"], ["", "תלמידה, רווקה"], ["1943", "נרצחה בשואה"]], sources: [["דף עד, יד ושם", "https://collections.yadvashem.org/en/names/14965050"]] },
    "tzvi-jr": { name: "צבי", surname: "הופרט", sex: "m", line: "hoffert", status: "documented", perished: true, father: "eliezer", mother: "beila", note: "נושא את שמו של סבו, צבי הופרט.", place: "קולבושוב", facts: [["", "נרצח בשואה. בדף העד רשום גיל 17"]], sources: [["דף עד, יד ושם", "https://collections.yadvashem.org/en/names/14950452"]] },
    dvora: { name: "דבורה", surname: "הופרט", sex: "f", line: "hoffert", status: "documented", perished: true, father: "eliezer", mother: "beila", place: "קולבושוב", facts: [["", "נרצחה בשואה. בדף העד רשום גיל 15"]], sources: [["דף עד, יד ושם", "https://collections.yadvashem.org/en/names/14862781"]] },
    eliezer: {
      name: "אליעזר", surname: "הופרט", latin: "Eliezer Hoffert", sex: "m", line: "hoffert", status: "documented", perished: true,
      father: "tzvi", mother: "feiga", spouse: "beila", born: "1884 בערך", place: "קולבושוב",
      facts: [["1884 בערך", "נולד בקולבושוב, גליציה"], ["", "נספה בשואה"]],
      sources: [["דף עד, יד ושם", "https://collections.yadvashem.org/en/names/13745001"]]
    },
    beila: {
      name: "ביילה", surname: "הופרט", maiden: "אינזל", latin: "Beila Insel", sex: "f", line: "hoffert", status: "documented", perished: true,
      father: "avraham", mother: "lea", spouse: "eliezer", place: "קולבושוב",
      facts: [["", "נספתה בשואה"]],
      sources: [["דף עד, יד ושם", "https://collections.yadvashem.org/en/names/13515420"]]
    },
    tzvi: { name: "צבי", surname: "הופרט", sex: "m", line: "hoffert", status: "documented", spouse: "feiga", facts: [["", "מוזכר בדף העד על בנו אליעזר"]], sources: [["דף העד על אליעזר, יד ושם", "https://collections.yadvashem.org/en/names/13745001"]] },
    feiga: { name: "פיגה", surname: "הופרט", sex: "f", line: "hoffert", status: "documented", spouse: "tzvi", facts: [["", "מוזכרת בדף העד על בנה אליעזר"]], sources: [["דף העד על אליעזר, יד ושם", "https://collections.yadvashem.org/en/names/13745001"]] },
    avraham: { name: "אברהם", surname: "אינזל", sex: "m", line: "hoffert", status: "documented", spouse: "lea", facts: [["", "מוזכר בדף העד על בתו ביילה"]], sources: [["דף העד על ביילה, יד ושם", "https://collections.yadvashem.org/en/names/13515420"]] },
    lea: { name: "לאה", surname: "אינזל", sex: "f", line: "hoffert", status: "documented", spouse: "avraham", facts: [["", "מוזכרת בדף העד על בתה ביילה"]], sources: [["דף העד על ביילה, יד ושם", "https://collections.yadvashem.org/en/names/13515420"]] },

    /* ולדבאום */
    erika: {
      name: "אריקה", surname: "הופרט", maiden: "ולדבאום", latin: "Erika Waldbaum", sex: "f", line: "waldbaum", status: "documented",
      father: "pinkas", mother: "hermine", spouse: "chaim", born: "1927", died: "2004", place: "וינה, ישראל",
      note: "בת יחידה.",
      facts: [
        ["1927", "נולדה בווינה"],
        ["", "ברחה עם הוריה דרך איטליה ושווייץ, והגיעה לישראל אחרי המלחמה"],
        ["2004", "נפטרה ונקברה בחולון, לפי המשפחה"]
      ],
      sources: [["רשומות יהודי וינה, MyHeritage", "https://www.myheritage.com/research/collection/austria-vienna-jewish-vital-records-1835-1938/colid-10952?formId=master&formMode=1&action=query&qname=Name+fn.Erika+ln.Waldbaum"]]
    },
    pinkas: {
      name: "פנחס", surname: "ולדבאום", latin: "Pinkas Waldbaum", sex: "m", line: "waldbaum", status: "documented",
      father: "zalel", mother: "dina", linkStatus: "likely", spouse: "hermine", born: "1896", place: "וינה, טורינו, שווייץ",
      note: "עוד לא נמצא מסמך עם שמות הוריו. הקשר לבצלאל ולדינה נשען על עדות המשפחה, שלפיה סאלו, בנו של היינריך, היה בן דוד של אריקה.",
      facts: [
        ["18.10.1896", "תאריך הלידה בתיק השווייצרי, שכנראה שייך לו"],
        ["1925", "נישא להרמינה גרובר בווינה"],
        ["1929", "סוחר ברחוב Vereinsgasse 13 בווינה. בית המשפט מינה אותו לייצג את היינריך ולדבאום"],
        ["1939", "גר בטורינו, לפי בקשת ההגירה של גיסו"],
        ["1940–1946", "תיק על שמו בשווייץ"]
      ],
      sources: [
        ["התיק בארכיון הפדרלי השווייצרי", "https://www.recherche.bar.admin.ch/recherche/#/en/archive/unit/5365172"],
        ["בקשת ההגירה של מתיאס גרובר, 1939", "https://www.myheritage.com/research/record-11000-156503-R21/pinkas-waldbaum-in-austria-vienna-jewish-emigrant-applications"],
        ["תוצאות החיפוש, כולל העיתון מ-1929", "https://www.myheritage.com/research?formId=master&formMode=1&action=query&qname=Name+fn.Pinkas+ln.Waldbaum"]
      ]
    },
    heinrich: {
      name: "היינריך", surname: "ולדבאום", latin: "Heinrich Henoch Waldbaum", sex: "m", line: "waldbaum", status: "documented",
      father: "zalel", mother: "dina", spouse: "malcia", born: "1893", place: "חולויוב, וינה, מילאנו",
      facts: [
        ["18.6.1893", "נולד בחולויוב, גליציה"],
        ["1940", "נכלא במחנה Civitella del Tronto באיטליה"],
        ["1941", "הועבר ל-Penna Sant'Andrea"],
        ["1946", "במילאנו, בעבר בעל חנות לבגדי גברים, ממתין לוויזה לארה״ב"]
      ],
      sources: [
        ["הכרטיס בארכיון ארולסן, עם שמות ההורים", "https://collections.arolsen-archives.org/en/document/80535187"],
        ["מאגר העצורים הזרים באיטליה", "https://www.annapizzuti.it/database/ricerca.php?a=view&recid=9071"]
      ]
    },
    malcia: {
      name: "מלציה", surname: "ולדבאום", latin: "Malcia Waldbaum", sex: "f", line: "waldbaum", status: "documented", spouse: "heinrich", born: "1902",
      facts: [["1946", "במילאנו עם בעלה ובנה"]],
      sources: [["הטופס בארכיון ארולסן", "https://collections.arolsen-archives.org/en/document/80535190"]]
    },
    salo: {
      name: "סאלו", surname: "ולדבאום", latin: "Salo Waldbaum", sex: "m", line: "waldbaum", status: "documented",
      father: "heinrich", mother: "malcia", born: "1924", place: "וינה, איטליה, ארה״ב",
      note: "בן דוד של אריקה, לפי המשפחה.",
      facts: [
        ["25.9.1924", "תאריך הלידה בתיק השווייצרי. לידתו רשומה בווינה"],
        ["1931–1937", "בית ספר יסודי באוסטריה, ואחריו גימנסיה באיטליה"],
        ["1943–1945", "תיק על שמו בשווייץ"],
        ["1946", "במילאנו, מבקש להגר לארה״ב"],
        ["", "נפטר בארה״ב, לפי המשפחה"]
      ],
      sources: [
        ["הטופס בארכיון ארולסן", "https://collections.arolsen-archives.org/en/document/80535204"],
        ["התיק בארכיון הפדרלי השווייצרי", "https://www.recherche.bar.admin.ch/recherche/#/en/archive/unit/5174056"]
      ]
    },
    zalel: {
      name: "בצלאל", surname: "ולדבאום", latin: "Zalel Waldbaum", sex: "m", line: "waldbaum", status: "documented", spouse: "dina", place: "חולויוב",
      note: "מתועד כאביו של היינריך. שהוא גם אביו של פנחס זו מסקנה סבירה, שעוד לא נמצא לה מסמך.",
      facts: [["", "במסמך הוא נקרא Zalel, צורת קיצור של בצלאל"]],
      sources: [["הכרטיס של היינריך, ארכיון ארולסן", "https://collections.arolsen-archives.org/en/document/80535187"]]
    },
    dina: {
      name: "דינה", surname: "ולדבאום", maiden: "חרק", latin: "Dina Charac", sex: "f", line: "waldbaum", status: "documented", spouse: "zalel", place: "חולויוב",
      note: "מתועדת כאמו של היינריך. במסמך שם הנעורים כתוב Charac.",
      facts: [],
      sources: [["הכרטיס של היינריך, ארכיון ארולסן", "https://collections.arolsen-archives.org/en/document/80535187"]]
    },

    /* גרובר */
    hermine: {
      name: "הרמינה", surname: "ולדבאום", maiden: "גרובר", latin: "Hermine (Mina) Gruber", sex: "f", line: "gruber", status: "documented",
      father: "schmelke", mother: "chaje", spouse: "pinkas", born: "1901", place: "וינה, טורינו",
      facts: [
        ["21.12.1901", "נולדה בווינה"],
        ["1925", "נישאה לפנחס ולדבאום בווינה"],
        ["1938", "גרה בטורינו, לפי בקשת ההגירה של הוריה"]
      ],
      sources: [
        ["הפרופיל ב-FamilySearch", "https://www.familysearch.org/en/tree/person/details/GKVZ-L99"],
        ["בקשת ההגירה של הוריה, 1938", "https://www.myheritage.com/research/record-11000-2027-R1/mina-waldbaum-in-austria-vienna-jewish-emigrant-applications"]
      ]
    },
    mates: {
      name: "מתיאס", surname: "גרובר", latin: "Mates (Mathias) Gruber", sex: "m", line: "gruber", status: "documented", perished: true,
      father: "schmelke", mother: "chaje", spouse: "martha", born: "1897", died: "1942",
      facts: [
        ["8.12.1897", "נולד ב-Strzemilcze, גליציה"],
        ["13.4.1924", "נישא למרתה בווינה"],
        ["1939", "ביקש להגר מווינה ורשם את פנחס ולדבאום כגיסו"],
        ["אחרי 4.6.1942", "מת במחנה המעבר ז׳ילינה, לפי FamilySearch. כנראה נספה בשואה"]
      ],
      sources: [
        ["הפרופיל ב-FamilySearch", "https://www.familysearch.org/en/tree/person/details/GKD3-RY1"],
        ["בקשת ההגירה, 1939", "https://www.myheritage.com/research/record-11000-156503-R21/pinkas-waldbaum-in-austria-vienna-jewish-emigrant-applications"]
      ]
    },
    martha: {
      name: "מרתה", surname: "גרובר", maiden: "גרבר", latin: "Martha Gerber", sex: "f", line: "gruber", status: "documented", perished: true, spouse: "mates", born: "1902", died: "1942",
      facts: [["13.9.1902", "נולדה בווינה"], ["1942", "כנראה נספתה בשואה"]],
      sources: [["הפרופיל של בעלה ב-FamilySearch", "https://www.familysearch.org/en/tree/person/details/GKD3-RY1"]]
    },
    berta: { name: "ברטה", surname: "גרובר", sex: "f", line: "gruber", status: "documented", father: "schmelke", mother: "chaje", born: "1899", facts: [], sources: [["הפרופיל של אביה ב-FamilySearch", "https://www.familysearch.org/en/tree/person/details/GKV8-FJH"]] },
    julius: { name: "יוליוס", surname: "גרובר", sex: "m", line: "gruber", status: "documented", father: "schmelke", mother: "chaje", born: "1903", died: "1974", facts: [], sources: [["הפרופיל של אביו ב-FamilySearch", "https://www.familysearch.org/en/tree/person/details/GKV8-FJH"]] },
    moriz: { name: "מוריץ", surname: "גרובר", sex: "m", line: "gruber", status: "documented", father: "schmelke", mother: "chaje", born: "1909", facts: [], sources: [["הפרופיל של אביו ב-FamilySearch", "https://www.familysearch.org/en/tree/person/details/GKV8-FJH"]] },
    schmelke: {
      name: "שמלקה", surname: "גרובר", latin: "Schmelke Gruber", sex: "m", line: "gruber", status: "documented",
      father: "nachman", mother: "ester-g", linkStatus: "likely", spouse: "chaje", born: "1871", place: "גליציה, וינה",
      facts: [
        ["28.2.1871", "נולד בגליציה. שם המקום תועתק כ-Wilkow"],
        ["1899", "נישא לחיה בווינה"],
        ["21.7.1938", "ביקש להגר מווינה"]
      ],
      sources: [
        ["הפרופיל ב-FamilySearch", "https://www.familysearch.org/en/tree/person/details/GKV8-FJH"],
        ["בקשת ההגירה, 1938", "https://www.myheritage.com/research/record-11000-2027-R1/mina-waldbaum-in-austria-vienna-jewish-emigrant-applications"]
      ]
    },
    chaje: {
      name: "חיה הינדל שרה", surname: "גרובר", maiden: "קרמיניצר", latin: "Chaje Hyndel Sara Kreminitzer", sex: "f", line: "gruber", status: "documented",
      mother: "malke", linkStatus: "likely", spouse: "schmelke", born: "1872", place: "גליציה, וינה",
      facts: [["3.11.1872", "נולדה ב-Stremilce, גליציה"], ["1899", "נישאה לשמלקה בווינה"]],
      sources: [["הפרופיל ב-FamilySearch", "https://www.familysearch.org/en/tree/person/details/GKVZ-BK3"]]
    },
    nachman: { name: "נחמן ישראל", surname: "גרובר", sex: "m", line: "gruber", status: "likely", spouse: "ester-g", note: "מופיע בעץ שבנו גולשים ב-FamilySearch. הרשומה המקורית עוד לא נבדקה.", facts: [], sources: [["הפרופיל של בנו ב-FamilySearch", "https://www.familysearch.org/en/tree/person/details/GKV8-FJH"]] },
    "ester-g": { name: "אסתר", surname: "גרובר", sex: "f", line: "gruber", status: "likely", spouse: "nachman", note: "מופיעה בעץ שבנו גולשים ב-FamilySearch. הרשומה המקורית עוד לא נבדקה.", facts: [], sources: [["הפרופיל של בנה ב-FamilySearch", "https://www.familysearch.org/en/tree/person/details/GKV8-FJH"]] },
    malke: { name: "מלכה שרה", surname: "קרמיניצר", sex: "f", line: "gruber", status: "likely", note: "מופיעה בעץ שבנו גולשים ב-FamilySearch, בלי שם בעלה. הרשומה המקורית עוד לא נבדקה.", facts: [], sources: [["הפרופיל של בתה ב-FamilySearch", "https://www.familysearch.org/en/tree/person/details/GKVZ-BK3"]] }
  }
};
