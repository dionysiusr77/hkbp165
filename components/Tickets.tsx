import { Ticket } from "lucide-react";

export default function Tickets() {
  return (
    <section id="tiket" className="bg-brand-900 py-20 text-white">
      <div className="section-shell">
        <div className="card border-white/10 bg-white/5 p-8 lg:p-12">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-100">Road to 165</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Pesan Tiket Konser</h2>
            <p className="mt-4 text-base leading-8 text-white/75">
              Pilih kategori tiket konser dari berbagai kota. Saat ini status dibuat seperti referensi: tiket belum dibuka,
              tapi blok ini sudah siap diganti menjadi daftar kategori dan tombol checkout.
            </p>
          </div>

          <div className="mt-8 rounded-3xl border border-dashed border-white/20 bg-black/10 p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
              <Ticket className="h-8 w-8 text-gold-100" />
            </div>
            <h3 className="mt-5 text-2xl font-bold">Tiket Belum Tersedia</h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/70">
              Penjualan tiket akan segera dibuka. Pantau terus halaman ini atau hubungkan tombol di bawah ke sistem tiket
              internal, WhatsApp admin, atau platform pihak ketiga.
            </p>
            <a
              href="https://tiketapasaja.com/home"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-full bg-gold-500 px-6 py-3 font-semibold text-brand-900 transition hover:bg-gold-300"
            >
              Pantau Informasi
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
