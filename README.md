# REST API TASK

Backend REST API untuk manajemen tugas yang dilengkapi autentikasi JWT, perlindungan keamanan dasar (Helmet & Rate Limiter), serta penyimpanan basis data MongoDB Atlas.

**URL Produksi:** `[https://backend-oprec.vercel.app](https://backend-oprec.vercel.app)`

---

## Teknologi yang Digunakan
* **Runtime & Framework:** Node.js, Express.js
* **Basis Data:** MongoDB Atlas (Mongoose)
* **Autentikasi & Keamanan:** JSON Web Token (JWT), bcryptjs, Helmet, Express Rate Limit, CORS
* **Deployment:** Vercel

---

## Cara Menjalankan di Komputer Lokal

1. **Unduh (clone) repositori:**

       git clone <url-repositori>
       cd <nama-folder-proyek>

2. **Pasang pustaka (dependencies):**

       npm install

3. **Atur Variabel Lingkungan (`.env`):**
   Buat file `.env` di folder utama proyek dan isi variabel berikut:

       PORT=5000
       MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<nama_database>
       JWT_SECRET=<rahasia_jwt>

4. **Jalankan server:**

       npm start

---

## Daftar Endpoint API

| Metode | Endpoint | Hak Akses | Keterangan |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Publik | Cek status server |
| `POST` | `/api/auth/register` | Publik | Mendaftarkan akun pengguna baru |
| `POST` | `/api/auth/login` | Publik | Masuk akun & mendapatkan Bearer Token |
| `POST` | `/api/tasks` | Bearer Token | Membuat tugas baru |
| `GET` | `/api/tasks` | Bearer Token | Mengambil semua daftar tugas milik pengguna |
| `PUT` | `/api/tasks/:id` | Bearer Token | Memperbarui data tugas berdasarkan ID |
| `DELETE` | `/api/tasks/:id` | Bearer Token | Menghapus tugas berdasarkan ID |

---

## Dokumentasi Pengujian Postman (Produksi)

### 1. Cek Status Server (`GET /`)
<img width="1567" height="685" alt="Screenshot 2026-11-28 123440" src="https://github.com/user-attachments/assets/9afeee31-477a-4fad-9939-7ae17d8755c5" />


### 2. Daftar Pengguna (`POST /api/auth/register`)
<img width="1567" height="741" alt="Screenshot 2026-11-28 123529" src="https://github.com/user-attachments/assets/7f5677cd-358b-46ed-92c7-b7944ccab3e1" />


### 3. Masuk Pengguna (`POST /api/auth/login`)
<img width="1567" height="752" alt="Screenshot 2026-11-28 123543" src="https://github.com/user-attachments/assets/334a3e80-fe34-4902-a221-64dedffab069" />


### 4. Tambah Tugas (`POST /api/tasks`)
<img width="1573" height="852" alt="Screenshot 2026-11-28 123556" src="https://github.com/user-attachments/assets/d154da1c-fd70-45c7-984a-f38bd9121ce4" />


### 5. Lihat Semua Tugas (`GET /api/tasks`)
<img width="1567" height="886" alt="Screenshot 2026-11-28 123615" src="https://github.com/user-attachments/assets/c435c584-7c1a-40e1-bb5d-f80893504a81" />


### 6. Ubah Tugas (`PUT /api/tasks/:id`)
<img width="1568" height="882" alt="Screenshot 2026-11-28 123629" src="https://github.com/user-attachments/assets/fac82f23-6bfb-45a2-b776-42d4727150a8" />


### 7. Hapus Tugas (`DELETE /api/tasks/:id`)
<img width="1571" height="755" alt="Screenshot 2026-11-28 123642" src="https://github.com/user-attachments/assets/910f18a6-14f5-4b0a-8a0a-b1c4881c7d09" />
