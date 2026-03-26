import Countdown from "@/components/Countdown";

export default function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden bg-brand-900 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.25),_transparent_35%)]" />
      <div className="section-shell relative grid gap-12 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:py-28">
        <div>
          <p className="inline-flex rounded-full border border-gold-300/30 bg-white/10 px-4 py-2 text-sm text-gold-100">
            Berita, Jadwal Konser 65 Kota, Registrasi & Tiket
          </p>
          <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">HUT ke-165 HKBP</h1>
          <p className="mt-4 text-xl font-medium text-gold-100">Huria Kristen Batak Protestan</p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
            Website prototype untuk merayakan 165 tahun perjalanan iman HKBP melalui jadwal konser, berita terkini,
            registrasi peserta, dan informasi tiket dengan tampilan modern dan responsif.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#registrasi" className="rounded-full bg-gold-500 px-6 py-3 font-semibold text-brand-900 transition hover:bg-gold-300">
              Registrasi Sekarang
            </a>
            <a href="#jadwal" className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
              Lihat Jadwal
            </a>
          </div>
        </div>

        <div className="card border-white/10 bg-white/5 p-6 text-white">
          <p className="text-sm uppercase tracking-[0.3em] text-gold-100">Road to 165</p>
          <h2 className="mt-3 text-2xl font-bold">Hitung Mundur Acara Puncak</h2>
          <p className="mt-3 text-white/75">Mengikuti referensi, countdown ini otomatis mengarah ke 206 hari dari hari ini.</p>
          <div className="mt-6">
            <Countdown daysFromNow={206} />
          </div>
        </div>
      </div>
    </section>
  );
}
