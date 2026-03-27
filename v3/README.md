# 🙏 HUT ke-165 HKBP — Website Setup Guide

## File Structure

```
hkbp-165/
├── index.html          → Halaman utama (publik)
├── daftar.html         → Formulir pendaftaran (publik)
├── dashboard.html      → Dashboard panitia (admin only)
├── firebase-config.js  → ⚠️ Konfigurasi Firebase (WAJIB diisi)
├── vercel.json         → Konfigurasi Vercel
└── README.md           → File ini
```

---

## Step 1 — Setup Firebase

### 1.1 Buat Project Firebase
1. Buka https://console.firebase.google.com
2. Klik **"Add project"** → beri nama (misal: `hkbp-165`)
3. Ikuti wizard (Google Analytics opsional)

### 1.2 Aktifkan Firestore
1. Di sidebar kiri → **Firestore Database**
2. Klik **"Create database"**
3. Pilih **"Start in test mode"** (untuk development)
4. Pilih region terdekat (misal: `asia-southeast2`)

### 1.3 Aktifkan Authentication
1. Di sidebar → **Authentication** → **Get started**
2. Tab **"Sign-in method"** → aktifkan **Email/Password**

### 1.4 Buat Akun Admin
1. Di Authentication → tab **Users** → **"Add user"**
2. Masukkan email dan password admin Anda
3. Simpan baik-baik, ini digunakan untuk login di `/dashboard.html`

### 1.5 Ambil Firebase Config
1. Di Project Settings (ikon ⚙️) → **General**
2. Scroll ke bawah → **"Your apps"** → klik ikon **`</>`** (Web)
3. Daftarkan app → copy nilai `firebaseConfig`

### 1.6 Isi `firebase-config.js`
Buka file `firebase-config.js` dan ganti:
```javascript
const firebaseConfig = {
  apiKey:            "GANTI_INI",
  authDomain:        "GANTI_INI",
  projectId:         "GANTI_INI",
  storageBucket:     "GANTI_INI",
  messagingSenderId: "GANTI_INI",
  appId:             "GANTI_INI"
};
```

---

## Step 2 — Atur Firestore Security Rules

Di Firebase Console → **Firestore** → tab **Rules**, paste:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /news/{id} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /registrations/{id} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
    match /settings/{id} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

Klik **Publish**.

---

## Step 3 — Deploy ke Vercel

### Cara 1: Via GitHub (Rekomendasi)
1. Upload semua file ke GitHub repository baru
2. Buka https://vercel.com → **"Add New Project"**
3. Import repository GitHub Anda
4. Vercel otomatis deteksi sebagai static site
5. Klik **Deploy**

### Cara 2: Via Vercel CLI
```bash
npm install -g vercel
cd folder-hkbp-165
vercel
```

---

## Cara Pakai Dashboard

### Login
- Buka `/dashboard` di website Anda
- Masukkan email & password admin yang sudah dibuat di Firebase

### Tab Kuota Distrik
- Lihat jumlah pendaftar vs kuota per distrik
- Progress bar warna: 🟢 Normal / 🟡 Hampir penuh / 🔴 Penuh
- Klik **Edit** untuk mengubah kuota suatu distrik
- Export ke CSV untuk laporan

### Tab Peserta
- Lihat semua pendaftar real-time
- Cari berdasarkan nama, NIK, distrik, atau gereja
- Filter berdasarkan distrik
- Export ke CSV

### Tab Kelola Berita
- Tambah berita baru (judul, kategori, isi, opsional URL gambar)
- Edit atau hapus berita yang sudah ada
- Berita langsung tampil di halaman utama

---

## Catatan Tambahan

- **Kuota default:** 500 orang per distrik (bisa diubah di dashboard)
- **Formulir pendaftaran** akan cek kuota real-time sebelum submit
- **Berita** di halaman utama diambil langsung dari Firestore (real-time)
- Untuk menambah kota konser, edit langsung di bagian `#jadwal` di `index.html`

---

Tuhan memberkati 🙏
