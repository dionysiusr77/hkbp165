import { CalendarDays, MapPin } from "lucide-react";
import { schedules } from "@/data/site";

export default function Schedule() {
  return (
    <section id="jadwal" className="bg-slate-50 py-20">
      <div className="section-shell">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-700">Konser Road to 165</p>
        <h2 className="section-title mt-3">Jadwal Tur di 65 Kota</h2>
        <p className="section-copy">
          Daftar kota dapat ditampilkan sebagai kartu seperti pada referensi. Nanti data ini bisa dipindah dari file lokal
          ke CMS, Supabase, atau API panitia.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {schedules.map((item) => (
            <article key={`${item.no}-${item.city}`} className="card p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold tracking-[0.3em] text-brand-700">{item.no}</span>
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-800">Upcoming</span>
              </div>
              <h3 className="mt-4 text-2xl font-bold text-brand-900">{item.city}</h3>
              <div className="mt-4 space-y-3 text-sm text-slate-600">
                <p className="flex items-start gap-3">
                  <CalendarDays className="mt-0.5 h-4 w-4 text-brand-700" />
                  <span>{item.date}</span>
                </p>
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-brand-700" />
                  <span>
                    {item.province}
                    <br />
                    {item.venue}
                  </span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
