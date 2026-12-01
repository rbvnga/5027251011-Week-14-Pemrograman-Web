# Mood Jar — Toples Kenangan Lagu

Aplikasi web untuk menyimpan lagu berdasarkan **suasana hati dan momen** saat mendengarnya, bukan berdasarkan genre. Setiap lagu tampil sebagai kartu kaset dengan warna sesuai mood-nya.

Proyek ini adalah lanjutan **proyek Week 10** (Express + Prisma + Neon). Backend, skema Prisma, dan database Neon dipakai kembali. Yang baru di Week 14 adalah **antarmuka React** dengan **Tailwind CSS** di folder `frontend/`.

**Nama:** [nama lengkap]
**NRP:** 5027251011
**Mata kuliah:** Pemrograman Web

## Alur Data

```
React (Fetch API) → Express → Prisma → Neon (PostgreSQL)
```

## Fitur

- Menampilkan daftar lagu dari API (GET)
- Menambah lagu lewat form (POST)
- Mengubah lagu lewat tombol Edit (PUT)
- Menghapus lagu lewat tombol Hapus (DELETE)
- Mencari lagu berdasarkan judul dan memfilter berdasarkan mood
- Daftar diperbarui setelah setiap operasi berhasil, dan data tetap tersimpan di Neon setelah halaman dimuat ulang
- Pesan sukses dan pesan error saat permintaan gagal
- Tampilan responsif untuk ponsel dan desktop dengan Tailwind CSS

## Teknologi

| Bagian | Teknologi |
|---|---|
| Front-end | React, TypeScript, Vite, Tailwind CSS |
| Komunikasi | Fetch API |
| Back-end | Node.js, Express 5, TypeScript |
| ORM | Prisma 7 |
| Database | PostgreSQL di Neon |

## Struktur Proyek

```
├── frontend/                 # React + Vite + Tailwind (baru di Week 14)
│   ├── src/
│   │   ├── App.tsx           # state utama dan pemanggilan API
│   │   ├── api.ts            # semua pemanggilan Fetch API
│   │   ├── types.ts          # tipe data Lagu dan Mood
│   │   └── components/
│   │       ├── LaguForm.tsx  # form tambah dan ubah
│   │       └── LaguCard.tsx  # kartu lagu
│   ├── .env.example
│   └── package.json
├── src/                      # Back-end Express (dari Week 10)
│   ├── index.ts
│   ├── routes/
│   ├── controllers/
│   ├── middlewares/
│   └── lib/prisma.ts
├── prisma/                   # schema, migrasi, seed
├── data/                     # data awal (mood.json, lagu.json)
├── screenshots/              # tangkapan layar
├── .env.example
└── package.json
```

## Prasyarat

- Node.js 20.19 atau lebih baru (cek dengan `node -v`)
- Akun dan database di [Neon](https://neon.tech)

## Cara Menjalankan

Aplikasi terdiri dari dua bagian yang dijalankan bersamaan di dua terminal: **backend** (port 3000) dan **frontend** (port 5173).

### 1. Kloning repositori

```bash
git clone [URL repositori]
cd [nama folder repositori]
```

### 2. Backend (terminal pertama, dari root proyek)

Pasang dependensi:

```bash
npm install
```

Buat file `.env` dengan menyalin `.env.example`, lalu isi connection string dari dashboard Neon (tombol **Connect**):

```bash
cp .env.example .env
```

Isi `.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST-pooler/DBNAME?sslmode=require"
DATABASE_URL_UNPOOLED="postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require"
PORT=3000
FRONTEND_URL="http://localhost:5173"
```

Siapkan database (cukup sekali):

```bash
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
```

Jalankan server:

```bash
npm run dev
```

API berjalan di `http://localhost:3000`. Untuk memastikan, buka `http://localhost:3000/api/lagu` di browser; harus tampil data JSON.

### 3. Frontend (terminal kedua)

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Isi `frontend/.env`:

```env
VITE_API_URL="http://localhost:3000/api"
```

Buka **http://localhost:5173**. Backend harus sudah berjalan lebih dulu.

## Endpoint yang Dipakai Frontend

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/mood` | Daftar mood untuk dropdown dan filter |
| GET | `/api/lagu` | Semua lagu beserta mood-nya |
| POST | `/api/lagu` | Tambah lagu |
| PUT | `/api/lagu/:id` | Ubah lagu |
| DELETE | `/api/lagu/:id` | Hapus lagu |

Aturan validasi (diperiksa di React dan diperiksa ulang di server):

| Field | Aturan |
|---|---|
| `judul` | wajib, maksimal 80 karakter |
| `artis` | wajib, maksimal 60 karakter |
| `moodId` | wajib, harus mood yang ada |
| `cerita` | opsional, maksimal 200 karakter |
| `link` | opsional, harus diawali `http://` atau `https://` |

## Variabel Lingkungan

| File | Variabel | Keterangan |
|---|---|---|
| `.env` | `DATABASE_URL` | Koneksi pooled Neon, dipakai aplikasi |
| `.env` | `DATABASE_URL_UNPOOLED` | Koneksi langsung Neon, dipakai `prisma migrate` |
| `.env` | `PORT` | Port backend (default 3000) |
| `.env` | `FRONTEND_URL` | Alamat frontend yang diizinkan CORS |
| `frontend/.env` | `VITE_API_URL` | Alamat API yang dipanggil React |

File `.env` berisi kredensial dan **tidak diunggah ke GitHub**. Contoh isinya ada di `.env.example` dan `frontend/.env.example`.

## Pengujian

Skenario yang dijalankan untuk memastikan data tersimpan di Neon:

1. Menambah satu lagu contoh dari form React, lalu memuat ulang halaman: lagu masih ada.
2. Mengubah nilainya lewat tombol Edit, lalu memuat ulang halaman: perubahan masih ada.
3. Menghapus lagu itu, lalu memuat ulang halaman: lagu tetap hilang.
4. Mematikan backend lalu memuat ulang halaman: muncul pesan error, bukan layar kosong.

## Tangkapan Layar

**Halaman utama (daftar lagu dari API)**

![Halaman utama](screenshots/halaman-utama.png)

**Form ubah data**

![Form ubah lagu](screenshots/form-edit.png)

**Data tetap ada setelah halaman dimuat ulang**

![Setelah refresh](screenshots/sesudah-refresh.png)

**Pesan error saat backend mati**

![Pesan error](screenshots/pesan-error.png)

**Tampilan ponsel**

![Tampilan ponsel](screenshots/tampilan-ponsel.png)

## Catatan

- Data awal (10 mood dan 80 lagu) berasal dari `data/mood.json` dan `data/lagu.json`, dimasukkan ke Neon oleh `prisma/seed.ts`. Setelah itu, aplikasi hanya memakai data di database.
- Folder `src/generated` dibuat oleh `npx prisma generate` dan tidak ikut diunggah, jadi langkah itu wajib dijalankan setelah kloning.
- Perubahan pada backend Week 10 hanya penambahan CORS di `src/index.ts`, supaya React di port 5173 boleh memanggil API di port 3000.