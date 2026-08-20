# B2B Lead Automation Form

Aplikasi frontend berbasis **React + Vite + Tailwind CSS** yang dirancang untuk mengumpulkan formulir prospek bisnis (B2B Leads) dan mengirimkannya secara otomatis ke workflow automation **n8n** melalui Webhook.

## 🔗 Hubungan dengan Workflow n8n

Projek ini berfungsi sebagai penangkap data prospek (lead capture) di sisi klien. Ketika pengguna mengisi formulir dan menekan tombol submit, aplikasi akan mengirimkan permintaan `POST` dengan format JSON ke webhook n8n yang telah dikonfigurasi.

### Struktur Payload JSON yang Dikirim ke n8n
```json
{
  "name": "Nama Lengkap Pengguna",
  "email": "email@perusahaan.com",
  "company": "Nama Perusahaan",
  "gender": "male / female",
  "inquiry": "Pesan atau kebutuhan proyek mereka"
}
```

### Panduan Konfigurasi di n8n
1. **Buat Workflow Baru**: Di dashboard n8n Anda, buat workflow baru.
2. **Tambahkan Node Webhook**:
   - **Method**: `POST`
   - **Path**: Sesuaikan dengan keinginan Anda (contoh: `new-b2b-lead`).
   - **Response Mode**: `When Last Node Finishes` atau `Immediately` (sesuai kebutuhan).
3. **Uji Koneksi**:
   - Aktifkan mode *Listen for test event* di node Webhook n8n.
   - Kirim data dari aplikasi frontend ini.
   - Pastikan data masuk dengan benar di panel n8n.
4. **Integrasi Lanjutan**: Setelah webhook menerima data, Anda bisa menghubungkannya ke node lain di n8n seperti:
   - **Google Sheets** (untuk mencatat leads).
   - **Email/Gmail Node** (untuk mengirim notifikasi instan).
   - **Slack / Discord** (untuk notifikasi internal tim).
   - **CRM** (HubSpot, Salesforce, dll.).

---

## 🛠️ Persiapan & Instalasi

### 1. Prasyarat
Pastikan Anda sudah menginstal:
* [Node.js](https://nodejs.org/) (versi LTS direkomendasikan)
* Git

### 2. Kloning Repositori
```bash
git clone https://github.com/yunikyuroidah/B2B-Automation.git
cd B2B-Automation
```

### 3. Instalasi Dependensi
```bash
npm install
```

### 4. Konfigurasi Endpoint Webhook n8n
Secara default, URL Webhook n8n diatur ke `http://localhost:5678/webhook/new-b2b-lead` di file `src/App.jsx`.

> [!TIP]
> **Praktik Terbaik Keamanan:** Untuk produksi, disarankan menggunakan variabel lingkungan (environment variables).
> 1. Buat file `.env` di root direktori projek.
> 2. Tambahkan variabel baru:
>    ```env
>    VITE_N8N_WEBHOOK_URL=https://n8n-kamu.com/webhook/new-b2b-lead
>    ```
> 3. Ubah pemanggilan URL di file `src/App.jsx` menjadi:
>    ```javascript
>    const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;
>    ```
> File `.env` ini **sudah otomatis masuk dalam daftar `.gitignore`** sehingga kredensial atau URL backend Anda tidak akan terunggah ke repositori GitHub.

---

## 🚀 Menjalankan Aplikasi secara Lokal

### Mode Pengembangan (Development)
Untuk menjalankan aplikasi di lokal dengan fitur Hot Module Replacement (HMR):
```bash
npm run dev
```
Buka browser Anda di alamat yang tertera di terminal (biasanya `http://localhost:5173`).

### Mode Produksi (Production Build)
Untuk melakukan kompilasi projek untuk tahap produksi:
```bash
npm run build
```
Hasil build akan berada di folder `/dist`, yang siap dideploy ke layanan hosting statis seperti Netlify, Vercel, atau GitHub Pages.

---

## 🔒 Keamanan Kode (Security Note)
Semua berkas sensitif seperti:
- Konfigurasi environment (`.env`, `.env.*.local`)
- Dependensi (`node_modules/`)
- Hasil build (`dist/`)
- Log aktivitas (`*.log`)

**TIDAK AKAN** diunggah ke repositori karena sudah dikonfigurasi dengan aman di berkas [`.gitignore`](file:///.gitignore).
