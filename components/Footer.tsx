export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="section-shell flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-lg font-bold text-brand-900">HKBP 165 Tahun</p>
          <p className="mt-2 max-w-xl text-sm leading-7 text-slate-600">
            Merayakan 165 tahun perjalanan iman melalui serangkaian kegiatan, berita, dan tur konser dalam website yang
            ringan, responsif, dan siap dikembangkan.
          </p>
        </div>
        <div className="text-sm text-slate-500">© 2026 Huria Kristen Batak Protestan. Hak Cipta Dilindungi.</div>
      </div>
    </footer>
  );
}
