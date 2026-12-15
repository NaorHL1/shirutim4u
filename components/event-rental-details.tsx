import Link from "next/link";

export default function EventRentalDetails() {
  return (
    <section id="event-rental-details" aria-labelledby="event-rental-title" className="scroll-mt-28 mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-16 text-right" dir="rtl">
      <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-10 shadow-sm">
        <p className="text-sm font-semibold text-gray-600 mb-2">קרונות שירותים מפוארים לחתונות ולהפקות שטח</p>
        <h2 id="event-rental-title" className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
          השכרת שירותים ניידים לאירועים: מה כלול וכמה זה עולה?
        </h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          מתכננים חתונה בטבע, אירוע חברה או חגיגה בשטח? הקרונות המפוארים שלנו כוללים תאים מרווחים, כיורים עם מים זורמים, מראות ותאורה. התמונות והסרטון בגלריה שלמעלה מציגים את השירותים שלנו.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { title: "כמה תאים צריך?", text: "יחידה מפוארת כוללת שני תאים. לאירועים גדולים יותר ניתן להתאים מערך של מספר תאים לפי כמות האורחים, משך האירוע ואופי השימוש." },
            { title: "מה נדרש בשטח?", text: "הקרונות עצמאיים ואינם דורשים חיבור חיצוני למים, ביוב או חשמל. יש לוודא דרך גישה לרכב ההובלה ומשטח מתאים וישר יחסית להצבה." },
            { title: "מה כלול בשירות?", text: "הובלה, הצבה והתקנה, הכנת התאים, איש שירות צמוד לניקיון ולמילוי ציוד במהלך האירוע ופינוי בסיום. את פרטי השירות מתאמים בהצעת המחיר." },
            { title: "מה משפיע על המחיר?", text: "כמות התאים, מספר האורחים, משך ההשכרה, מיקום האירוע ותנאי הגישה לשטח. המחיר נקבע לפי פרטי האירוע והיקף השירות הנדרש." },
          ].map(({ title, text }) => (
            <div key={title} className="rounded-2xl bg-gray-50 border border-gray-100 p-5">
              <h3 className="font-bold text-lg text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-700 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
          <Link href="/#contact" className="inline-flex justify-center rounded-full bg-gray-900 px-7 py-3 font-bold text-white hover:bg-gray-700 transition focus-visible:outline-2 focus-visible:outline-offset-4">
            קבלת הצעת מחיר
          </Link>
          <p className="text-sm text-gray-600">ספרו לנו על סוג האירוע, התאריך, המיקום וכמות האורחים כדי שנוכל להתאים לכם הצעה.</p>
        </div>
      </div>
    </section>
  );
}
