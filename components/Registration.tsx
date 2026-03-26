"use client";

import { FileText, LoaderCircle, ShieldCheck, Users } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  churchName: string;
  attendeeCategory: string;
  ticketType: string;
  notes: string;
};

const initialState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  city: "",
  churchName: "",
  attendeeCategory: "Jemaat",
  ticketType: "Regular",
  notes: ""
};

export default function Registration() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<{ type: "idle" | "success" | "error"; message: string }>({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const contactEmail = useMemo(() => process.env.NEXT_PUBLIC_REGISTRATION_CONTACT || "panitia@domainanda.com", []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const result = (await response.json()) as { ok: boolean; message: string };
      if (!response.ok || !result.ok) {
        setStatus({ type: "error", message: result.message || "Registrasi gagal diproses." });
        return;
      }
      setStatus({ type: "success", message: result.message });
      setForm(initialState);
    } catch {
      setStatus({ type: "error", message: "Tidak bisa menghubungi server. Coba lagi sebentar lagi." });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="registrasi" className="py-20">
      <div className="section-shell">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-700">Pendaftaran Peserta</p>
        <h2 className="section-title mt-3">Registrasi Online Siap Deploy ke Vercel</h2>
        <p className="section-copy">Form ini sudah siap dihubungkan ke Supabase lewat API route Next.js. Cocok untuk deployment di Vercel tanpa perlu backend server terpisah.</p>
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="card p-8">
            <h3 className="text-2xl font-bold text-brand-900">Form Registrasi</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">Setelah submit berhasil, data akan masuk ke tabel <code className="rounded bg-slate-100 px-1 py-0.5">registrations</code> di Supabase.</p>
            <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
              <label className="sm:col-span-2"><span className="mb-2 block text-sm font-semibold text-slate-700">Nama lengkap *</span><input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-700" placeholder="Masukkan nama lengkap" /></label>
              <label><span className="mb-2 block text-sm font-semibold text-slate-700">Email *</span><input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-700" placeholder="nama@email.com" /></label>
              <label><span className="mb-2 block text-sm font-semibold text-slate-700">No. HP *</span><input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-700" placeholder="08xxxxxxxxxx" /></label>
              <label><span className="mb-2 block text-sm font-semibold text-slate-700">Kota *</span><input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-700" placeholder="Contoh: Jakarta" /></label>
              <label><span className="mb-2 block text-sm font-semibold text-slate-700">Resort / Gereja</span><input value={form.churchName} onChange={(e) => setForm({ ...form, churchName: e.target.value })} className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-700" placeholder="HKBP ..." /></label>
              <label><span className="mb-2 block text-sm font-semibold text-slate-700">Kategori peserta *</span><select required value={form.attendeeCategory} onChange={(e) => setForm({ ...form, attendeeCategory: e.target.value })} className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-700"><option>Jemaat</option><option>Panitia</option><option>Tamu Umum</option><option>Pendeta / Pelayan</option></select></label>
              <label><span className="mb-2 block text-sm font-semibold text-slate-700">Jenis tiket *</span><select required value={form.ticketType} onChange={(e) => setForm({ ...form, ticketType: e.target.value })} className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-700"><option>Regular</option><option>VIP</option><option>Undangan</option></select></label>
              <label className="sm:col-span-2"><span className="mb-2 block text-sm font-semibold text-slate-700">Catatan tambahan</span><textarea rows={4} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-700" placeholder="Misalnya kebutuhan akses, rombongan, atau pertanyaan khusus." /></label>
              <div className="sm:col-span-2 flex flex-wrap items-center gap-4 pt-2">
                <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 rounded-full bg-brand-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-900 disabled:cursor-not-allowed disabled:opacity-70">{isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}{isSubmitting ? "Mengirim..." : "Kirim Registrasi"}</button>
                <a href="#tiket" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">Lihat Opsi Tiket</a>
              </div>
            </form>
            {status.type !== "idle" ? <div className={`mt-6 rounded-2xl border px-4 py-3 text-sm leading-6 ${status.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-rose-200 bg-rose-50 text-rose-800"}`}>{status.message}</div> : null}
          </div>
          <div className="grid gap-6">
            <div className="card p-8">
              <h3 className="text-2xl font-bold text-brand-900">Yang dikumpulkan</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                <div className="rounded-2xl bg-brand-50 p-5"><Users className="h-6 w-6 text-brand-700" /><p className="mt-4 font-semibold text-brand-900">Identitas</p><p className="mt-2 text-sm leading-6 text-slate-600">Nama, nomor HP, email, gereja, kota, dan kategori peserta.</p></div>
                <div className="rounded-2xl bg-brand-50 p-5"><FileText className="h-6 w-6 text-brand-700" /><p className="mt-4 font-semibold text-brand-900">Pilihan Acara</p><p className="mt-2 text-sm leading-6 text-slate-600">Jenis tiket, sesi, permintaan khusus, dan catatan panitia.</p></div>
                <div className="rounded-2xl bg-brand-50 p-5"><ShieldCheck className="h-6 w-6 text-brand-700" /><p className="mt-4 font-semibold text-brand-900">Workflow</p><p className="mt-2 text-sm leading-6 text-slate-600">Status pending, verifikasi admin, ekspor data, dan check-in nanti.</p></div>
              </div>
            </div>
            <div className="card bg-slate-50 p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-700">Alur produksi</p>
              <ol className="mt-6 space-y-4 text-sm leading-7 text-slate-600">
                <li><span className="font-semibold text-brand-900">1.</span> Frontend deploy di Vercel.</li>
                <li><span className="font-semibold text-brand-900">2.</span> Route <code className="rounded bg-white px-1 py-0.5">/api/register</code> menerima submit form.</li>
                <li><span className="font-semibold text-brand-900">3.</span> Vercel Function menulis ke Supabase.</li>
                <li><span className="font-semibold text-brand-900">4.</span> Panitia review data di Supabase Table Editor atau dashboard admin berikutnya.</li>
              </ol>
              <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-5">
                <p className="text-sm font-semibold text-brand-900">Kontak panitia</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">Untuk pertanyaan registrasi, arahkan ke <a className="font-semibold text-brand-800 underline" href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
