# HKBP Prototype Starter — Vercel Ready

Starter project Next.js + Tailwind + Supabase untuk website prototype event mirip referensi HKBP, lengkap dengan form registrasi yang siap dideploy ke Vercel.

## Fitur
- landing page modern
- countdown otomatis ke 206 hari dari hari ini
- section jadwal, berita, tiket, dan registrasi
- form registrasi ke Supabase lewat Next.js API route
- siap deploy ke Vercel

## Jalankan lokal
```bash
npm install
npm run dev
```
Buka `http://localhost:3000`.

## Setup Supabase
1. Buat project baru di Supabase.
2. Buka SQL Editor.
3. Jalankan file `supabase/schema.sql`.
4. Copy URL project, anon key, dan service role key.
5. Duplikat file `.env.example` menjadi `.env.local` lalu isi nilainya.

```bash
cp .env.example .env.local
```

## Environment variables
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_REGISTRATION_CONTACT` (opsional)

> `SUPABASE_SERVICE_ROLE_KEY` hanya untuk server. Jangan taruh di frontend.

## Deploy ke Vercel
1. Push project ke GitHub.
2. Import repo ke Vercel.
3. Tambahkan semua environment variable di Project Settings → Environment Variables.
4. Deploy.

Setelah deploy, form registrasi akan mengirim data ke endpoint `/api/register`.

## File penting
- `components/Registration.tsx` → UI form registrasi
- `app/api/register/route.ts` → backend endpoint Next.js
- `lib/supabaseAdmin.ts` → Supabase server client
- `supabase/schema.sql` → schema tabel registrasi
- `data/site.ts` → konten landing page

## Langkah lanjutan yang bagus
- tambah Google reCAPTCHA atau Cloudflare Turnstile untuk anti-spam
- tambah dashboard admin
- tambah email konfirmasi otomatis
- tambah QR code check-in
