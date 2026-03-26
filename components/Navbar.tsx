const menu = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Jadwal", href: "#jadwal" },
  { label: "Registrasi", href: "#registrasi" },
  { label: "Berita", href: "#berita" },
  { label: "Tiket", href: "#tiket" }
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="section-shell flex h-18 items-center justify-between gap-6 py-4">
        <a href="#beranda" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-900 text-sm font-bold text-white">
            165
          </div>
          <div>
            <p className="text-sm font-semibold text-brand-900">HKBP 165 Tahun</p>
            <p className="text-xs text-slate-500">Prototype Event Website</p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {menu.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-slate-600 transition hover:text-brand-800">
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#registrasi"
          className="rounded-full bg-brand-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-900"
        >
          Registrasi
        </a>
      </div>
    </header>
  );
}
