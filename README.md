# עץ משפחת אופיר

אתר סטטי עם עץ משפחה אינטראקטיבי. אין שלב בנייה ואין תלויות: פותחים את `index.html` בדפדפן, או מפרסמים ב-GitHub Pages.

## פרסום ב-GitHub Pages

1. **Settings** ואז **Pages**.
2. תחת **Source** לבחור **Deploy from a branch**.
3. לבחור `main` ו-`/ (root)`, ואז **Save**.

האתר יעלה בכתובת <https://avihai88.github.io/ofir_tree/>.

## עדכון העץ

כל הנתונים בקובץ `data.js`. כל אדם הוא רשומה אחת:

```js
yosef: {
  name: "יוסף חיים", surname: "גרוסמן", sex: "m", line: "grossman",
  status: "family", spouse: "esther",
  father: "מזהה-האב", mother: "מזהה-האם",
  born: "1900", died: "1980", place: "עיר",
  facts: [["1920", "מה קרה"]],
  sources: [["שם המקור", "https://..."]]
}
```

חובה למלא `name`, `surname`, `sex`, `line`, `status`, `facts` ו-`sources`. השאר לפי מה שידוע. המיקום בעץ מחושב לבד מתוך `father`, `mother` ו-`spouse`.

| שדה | ערכים |
|---|---|
| `status` | `documented` מופיע במסמך, `family` לפי המשפחה, `likely` סביר ולא מוכח |
| `linkStatus` | אותם ערכים, לקשר בין האדם להוריו. `likely` מצויר כענף מקווקו |
| `line` | צבע הענף: `hoffert`, `waldbaum`, `gruber`, `grossman` |

קישור ישיר לאדם: להוסיף לכתובת את המזהה שלו, למשל `#erika`.

## פרטיות

ה-repo והאתר ציבוריים. לא מכניסים פרטים של אנשים חיים, גם לא בהערות או בהיסטוריה של הקומיטים.
