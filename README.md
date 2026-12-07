# Latihan Mandiri Pertemuan 23–24–25
Pengembangan Aplikasi Web II – Universitas Multi Data Palembang

- Nama: [Isi nama Anda]
- NIM: [Isi NIM Anda]
- Stack: React (Vite), Axios, React Router, Node.js, Express, MongoDB (Mongoose), JWT.

## Menjalankan project
Prasyarat: Node.js 20.19+ atau 22.12+, npm, MongoDB lokal aktif atau MongoDB Atlas.

Terminal 1:
```bash
cd backend
npm install
cp .env.example .env
npm start
```
Windows CMD: gunakan `copy .env.example .env` sebagai pengganti `cp`. Isi MONGODB_URI dan JWT_SECRET unik pada .env sebelum menjalankan.

Terminal 2:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Buka http://localhost:5173. Buat akun melalui tombol Login > Buat akun, lalu login. Password minimal 8 karakter. Pengunjung tanpa login dapat melihat daftar.

## Fitur
- Mahasiswa: tampil, tambah, edit, hapus; NIM 7 digit, konfirmasi hapus, pagination API.
- Prodi: GET /prodi, GET /prodi/:id publik; POST /prodi, PUT /prodi/:id, DELETE /prodi/:id wajib Bearer token. Jenjang D3/S1/S2.
- Penanganan 401, error server, mode edit/batal, pembaruan state tanpa reload.

## Pengujian
Import `postman/Mandiri.postman_collection.json`. Jalankan Collection Runner berurutan. Backend harus aktif. Registrasi membuat akun uji unik, login menyimpan token, dan POST valid menyimpan ID Prodi. Lihat `LAPORAN.md` untuk daftar bukti tangkapan layar yang perlu diambil sendiri.

## GitHub
Upload isi folder ini (backend, frontend, postman, README, .gitignore, LAPORAN). Jangan upload .env atau node_modules. Repository disarankan bernama `latihan-mandiri-23-25`.

Catatan: project dibuat ulang berdasarkan spesifikasi PPT karena source praktikum awal tidak disertakan. Pengujian integrasi dengan MongoDB belum dilakukan.
