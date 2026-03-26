import { news } from "@/data/site";

export default function News() {
  return (
    <section id="berita" className="py-20">
      <div className="section-shell">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-700">Blog & Berita</p>
        <h2 className="section-title mt-3">Berita Terbaru</h2>
        <p className="section-copy">
          Bagian ini bisa dihubungkan ke CMS agar panitia mudah menambah artikel, pengumuman, dan perkembangan terbaru.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {news.map((item) => (
            <article key={item.title} className="card p-6">
              <p className="text-sm font-semibold text-brand-700">{item.category}</p>
              <h3 className="mt-3 text-2xl font-bold text-brand-900">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.excerpt}</p>
              <p className="mt-6 text-sm text-slate-500">{item.date}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
