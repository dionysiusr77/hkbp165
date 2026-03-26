import { stats, timeline } from "@/data/site";

export default function About() {
  return (
    <section id="tentang" className="py-20">
      <div className="section-shell">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-700">Tentang HKBP</p>
        <h2 className="section-title mt-3">165 Tahun Iman dan Pelayanan</h2>
        <p className="section-copy">
          Huria Kristen Batak Protestan adalah gereja Protestan terbesar di Indonesia, didirikan pada tahun 1861 di tanah
          Batak. Di usia ke-165, perayaan ini dikemas dalam rangkaian kegiatan, konser di berbagai kota, dan kanal informasi
          digital yang lebih modern.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="card p-6">
              <p className="text-3xl font-black text-brand-900">{stat.value}</p>
              <p className="mt-2 text-sm text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {timeline.map((item) => (
            <div key={item.year} className="card p-6">
              <p className="text-sm font-semibold tracking-[0.25em] text-gold-700">{item.year}</p>
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
