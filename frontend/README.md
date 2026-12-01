# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.


# Mood Jar — Toples Kenangan Lagu

Aplikasi untuk menyimpan lagu berdasarkan suasana hati dan momen saat mendengarnya.
Front-end dibuat dengan **React + Tailwind CSS**, back-end dengan **Express + Prisma**,
dan data disimpan di **PostgreSQL (Neon)**.

**Nama:** [nama lengkap] · **NRP:** 5027251011

## Alur Data

```
React (Fetch API) → Express → Prisma → Neon (PostgreSQL)
```

## Fitur

- Menampilkan daftar lagu dari API (GET)
- Menambah lagu lewat form (POST)
- Mengubah lagu lewat tombol Edit (PUT)
- Menghapus lagu lewat tombol Hapus (DELETE)
- Pesan sukses dan pesan error saat permintaan gagal
- Tampilan responsif (ponsel dan desktop) dengan Tailwind CSS

## Struktur

```
├── frontend/     # React + Vite + Tailwind
├── src/          # Back-end Express (routes, controllers, middlewares)
├── prisma/       # Schema, migrasi, seed
├── data/         # Data awal (mood.json, lagu.json)
└── screenshots/  # Tangkapan layar
```

## Menjalankan

Butuh Node.js 20.19 atau lebih baru dan database Neon.

### 1. Backend (terminal pertama, dari root proyek)

```bash
npm install
```

Salin `.env.example` menjadi `.env`, lalu isi connection string dari dashboard Neon
(tombol **Connect**).

```bash
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

API berjalan di `http://localhost:3000`.

### 2. Frontend (terminal kedua)

```bash
cd frontend
npm install
```

Salin `frontend/.env.example` menjadi `frontend/.env`.

```bash
npm run dev
```

Buka `http://localhost:5173`. **Backend harus sudah berjalan.**

## Endpoint yang Dipakai

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/mood` | Daftar mood untuk dropdown |
| GET | `/api/lagu` | Semua lagu beserta mood-nya |
| POST | `/api/lagu` | Tambah lagu |
| PUT | `/api/lagu/:id` | Ubah lagu |
| DELETE | `/api/lagu/:id` | Hapus lagu |

## Variabel Lingkungan

| File | Variabel |
|---|---|
| `.env` | `DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `PORT`, `FRONTEND_URL` |
| `frontend/.env` | `VITE_API_URL` |

File `.env` tidak diunggah. Contohnya ada di `.env.example` dan `frontend/.env.example`.

## Tangkapan Layar

**Halaman utama**

![Halaman utama](screenshots/halaman-utama.png)

**Form dan hasil perubahan data**

![Form edit](screenshots/form-edit.png)