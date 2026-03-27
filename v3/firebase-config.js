// ================================================================
// HKBP 165 – Firebase Configuration
// ----------------------------------------------------------------
// 1. Go to https://console.firebase.google.com
// 2. Create a new project (or open existing)
// 3. Add a Web App → copy the config below
// 4. Enable Firestore Database (test mode first, then secure later)
// 5. Enable Authentication → Email/Password (for admin login)
// 6. Create an admin user via Firebase Console → Authentication → Users
// ================================================================

const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT_ID.firebaseapp.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId:             "YOUR_APP_ID"
};

firebase.initializeApp(firebaseConfig);
window.db   = firebase.firestore();
window.auth = firebase.auth();

// ── SHARED DATA ────────────────────────────────────────────────
window.DISTRICTS = [
  "Distrik I Silindung",
  "Distrik II Humbang",
  "Distrik III Tapanuli Selatan",
  "Distrik IV Toba",
  "Distrik V Sumatera Timur",
  "Distrik VI Aceh & Singkil",
  "Distrik VII Medan & Deli",
  "Distrik VIII Simalungun Panei",
  "Distrik IX Dairi & Simsim",
  "Distrik X Humbahas",
  "Distrik XI Tanah Karo",
  "Distrik XII Tebing Tinggi Siantar",
  "Distrik XIII Deboskab",
  "Distrik XIV Jakarta",
  "Distrik XV Jawa, Bali & NTT",
  "Distrik XVI Kalimantan",
  "Distrik XVII Sumatera Bagian Selatan",
  "Distrik XVIII Sulawesi & Papua",
  "Distrik XIX Luar Negeri"
];

window.DEFAULT_QUOTA = 500;

// ── FIRESTORE SECURITY RULES (paste into Firebase Console) ─────
/*
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Anyone can read news
    match /news/{id} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    // Anyone can submit a registration, only admins can read all
    match /registrations/{id} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
    // Only admins can manage settings/quotas
    match /settings/{id} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
*/
