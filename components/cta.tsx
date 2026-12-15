'use client';
import { useRef, useState, type FormEvent } from "react";
import { eventTypes, trackConfirmedLead } from "@/components/lead-analytics";

export default function Cta() {
  const inFlight = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    inFlight.current = true;
    setStatus("sending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const result = await response.json();
      if (!response.ok || result?.ok !== true) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
      // A tracking failure must never turn a successful inquiry into a failed submission.
      try {
        trackConfirmedLead(data.get("event-type"));
      } catch {
        // Analytics is best-effort.
      }
    } catch {
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <section id="contact" className="scroll-mt-28 bg-white py-12 px-4 sm:px-6">
      <div className="mx-auto max-w-xl rounded-3xl border border-gray-800 shadow-[0_8px_40px_rgba(0,0,0,0.12)] bg-[#111111] bg-[radial-gradient(ellipse_at_top,_#222,_#000_80%)] p-6 sm:p-10 relative overflow-hidden">
        {/* Subtle Inner Glow */}
        <div className="absolute inset-0 rounded-3xl border border-white/5 ring-1 ring-inset ring-white/10 pointer-events-none" aria-hidden="true" />

        <h2 dir="rtl" className="text-2xl md:text-3xl font-extrabold text-white text-center mb-2 relative z-10">
          מחפש פתרון יוקרתי לאירוע?
        </h2>
        <p dir="rtl" className="text-base text-gray-300 text-center mb-8 relative z-10 font-medium">
          השאר פרטים ונדאג לחזור אליך בהקדם עם הצעה משתלמת:
        </p>

        {/* Contact Form */}
        <form
          dir="rtl"
          action="https://formspree.io/f/mnjepzrq"
          method="POST"
          onSubmit={handleSubmit}
          aria-busy={status === "sending"}
          className="w-full flex flex-col gap-4 relative z-10"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* שם מלא */}
            <div className="flex flex-col space-y-1.5">
              <label htmlFor="full-name" className="text-right text-white font-semibold text-[15px]">שם מלא</label>
              <input
                id="full-name"
                type="text"
                name="full-name" // חובה name
                placeholder="הכנס שם מלא"
                className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-right text-white font-medium placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-all duration-300"
                required
              />
            </div>

            {/* מספר טלפון */}
            <div className="flex flex-col space-y-1.5">
              <label htmlFor="phone" className="text-right text-white font-semibold text-[15px]">מספר נייד</label>
              <input
                id="phone"
                type="text"
                name="phone" // חובה name
                inputMode="numeric"
                pattern="[0-9]*"
                dir="rtl"
                placeholder="05X-XXXXXXX"
                className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-right text-white font-medium placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-all duration-300"
                maxLength={10}
                required
                onInput={(e) => {
                  const input = e.target as HTMLInputElement;
                  input.value = input.value.replace(/[^0-9]/g, '');
                }}
              />
            </div>
          </div>

          <div className="flex flex-col space-y-1.5">
            <label htmlFor="event-type" className="text-right text-white font-semibold text-[15px]">סוג האירוע (לא חובה)</label>
            <select id="event-type" name="event-type" defaultValue="" className="w-full rounded-xl bg-[#292929] border border-white/20 px-4 py-2.5 text-white focus:ring-2 focus:ring-gray-300">
              <option value="">בחרו סוג אירוע</option>
              {eventTypes.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>

          {/* הודעה (רשות) */}
          <div className="flex flex-col space-y-1.5">
            <label htmlFor="message" className="text-right text-white font-semibold text-[15px]">הודעה</label>
            <textarea
              id="message"
              name="message" // חובה name
              placeholder="תאריך, מיקום האירוע, מספר אורחים ופרטים נוספים (לא חובה)"
              rows={3}
              className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-right text-white font-medium placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-all duration-300 resize-none"
            ></textarea>
          </div>

          {/* כפתור שליחה */}
          <button
            type="submit"
            disabled={status === "sending"}
            className="disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer w-full bg-white text-gray-900 font-bold py-3 rounded-xl shadow-lg hover:bg-gray-200 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-lg tracking-wide mt-2"
          >
            {status === "sending" ? "שולח..." : "קבלת הצעת מחיר"}
          </button>
          <div role="status" aria-live="polite" className="text-center text-sm text-white">
            {status === "success" && "תודה! הפנייה התקבלה בהצלחה. נחזור אליכם בהקדם."}
            {status === "error" && "לא התקבל אישור לשליחת הפנייה. נסו שוב או פנו אלינו בטלפון או בוואטסאפ."}
          </div>
        </form>

        {/* Contact Info */}
        <div className="text-center mt-6 pt-5 border-t border-white/10 relative z-10">
          <p className="text-gray-400 text-sm mb-2">או דברו איתנו ישירות:</p>
          <div className="flex flex-row justify-center items-center gap-6 sm:gap-12 mt-4">
            {/* Right: Liav */}
            <a href="tel:+972526920346" aria-label="התקשרו לליאב 052-6920346" className="flex flex-col items-center group">
              <span className="text-gray-400 text-[15px] sm:text-base mb-1 font-semibold group-hover:text-gray-300 transition-colors">ליאב</span>
              <span className="text-white font-bold text-base sm:text-lg group-hover:text-gray-300 transition-colors tracking-wide">📱 052-6920346</span>
              <span className="text-gray-300 text-sm mt-1.5 font-medium bg-white/10 px-3 py-1 rounded-full group-hover:bg-white/20 transition-colors">לחצו להתקשר</span>
            </a>
            {/* Left: Oshri */}
            <a href="tel:+972526525185" aria-label="התקשרו לאושרי 052-6525185" className="flex flex-col items-center group">
              <span className="text-gray-400 text-[15px] sm:text-base mb-1 font-semibold group-hover:text-gray-300 transition-colors">אושרי</span>
              <span className="text-white font-bold text-base sm:text-lg group-hover:text-gray-300 transition-colors tracking-wide">📱 052-6525185</span>
              <span className="text-gray-300 text-sm mt-1.5 font-medium bg-white/10 px-3 py-1 rounded-full group-hover:bg-white/20 transition-colors">לחצו להתקשר</span>
            </a>
          </div>
          <a
            href="https://wa.me/972526920346"
            aria-label="שלחו לנו הודעה בווטסאפ"
            className="inline-block mt-5 px-6 py-2.5 text-[15px] bg-[#25D366] rounded-full text-white font-semibold hover:bg-[#20bd5a] transition transform hover:scale-105 shadow-md"
          >
            שלחו הודעת וואטסאפ
          </a>
        </div>
      </div>
    </section>
  );
}
