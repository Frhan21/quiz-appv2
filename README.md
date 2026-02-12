# Quiz App

Aplikasi kuis berbasis web dengan autentikasi Clerk, pilihan kategori, timer per sesi, serta ringkasan hasil yang jelas. Soal diambil dari Open Trivia DB dan sesi kuis disimpan otomatis di localStorage agar pengalaman tetap mulus.

## Fitur Utama

- Autentikasi pengguna (sign in/sign up) via Clerk.
- Pilihan kategori kuis yang menarik dan mudah dipahami.
- Timer per sesi serta indikator progress pertanyaan.
- Ringkasan hasil dengan skor benar/salah dan persentase.
- Auto-save sesi kuis ke localStorage.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- React Router
- Clerk Authentication
- Lucide Icons
- Open Trivia DB API

## Cara Menjalankan

### Prasyarat

- Node.js (disarankan LTS terbaru)
- npm

### Instalasi

```bash
npm install
```

### Konfigurasi Environment

Salin file `.env.example` menjadi `.env`, lalu isi nilai berikut:

```env
VITE_CLERK_PUBLIC=your_clerk_publishable_key
API_BASE_URI=https://opentdb.com/api.php
```

Catatan: `API_BASE_URI` belum dipakai oleh kode saat ini. Endpoint Open Trivia DB aktif ada di `src/constant/config.ts`.

### Menjalankan Development Server

```bash
npm run dev
```

### Build Production

```bash
npm run build
```

### Preview Build

```bash
npm run preview
```

## Struktur Folder

```
src/
  components/   # UI reusable (Header, List Category)
  pages/        # Halaman utama (Home, Quiz, Results)
  hooks/        # Logika kuis (useQuiz)
  constant/     # Konfigurasi dan list kategori
  lib/          # Tipe data dan utilitas
```

## Alur Aplikasi

1. Pengguna login atau daftar melalui Clerk.
2. Halaman Home menampilkan daftar kategori.
3. Pengguna memilih kategori dan memulai kuis.
4. Sistem menampilkan pertanyaan, timer, dan pilihan jawaban.
5. Hasil ditampilkan di halaman Results.

## Konfigurasi Kuis

Konfigurasi utama ada di `src/constant/config.ts`:

- `TIMER_SECONDS`: durasi timer per sesi.
- `QUESTION_AMOUNT`: jumlah soal per sesi.
- `OPEN_TB_URL`: endpoint Open Trivia DB.

## Lisensi

Belum ditentukan. Silakan tambahkan lisensi jika ingin project ini dipakai secara publik.
