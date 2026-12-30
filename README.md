# SMA Nusa Cendekia — Website Demo (Paket Starter)

Website demo sekolah menengah atas swasta fiktif **SMA Nusa Cendekia** (Pekalongan, Jawa Tengah), dirancang dan dibangun oleh **Mizumoto Creative Studio** untuk memperlihatkan cakupan tampilan, struktur, dan alur konversi WhatsApp bagi calon klien sekolah.

> **Catatan:** SMA Nusa Cendekia adalah sekolah fiktif untuk contoh tampilan. Seluruh alamat, angka, dan teks yang ditampilkan bersifat simulasi. Tombol WhatsApp pada demo ini tersambung ke WhatsApp Mizumoto Creative Studio.

## Fitur Utama

- **Satu halaman, enam bagian:** Beranda (Hero), Tentang, Program, Fasilitas, Pendaftaran, dan Kontak.
- **Alur konversi WhatsApp:** Semua tombol WhatsApp mengarah ke `https://wa.me/...` dengan pesan otomatis terenkode URL.
- **Formulir kontak tervalidasi:** Validasi bahasa Indonesia untuk nama, nomor WhatsApp, dan pesan. Saat valid, pesan dirangkai otomatis dan dibuka di tab baru melalui tautan `wa.me` — lengkap dengan fallback nomor dan tombol **Salin nomor** apabila tab diblokir browser.
- **Sistem tema multi-paket:** Tiga tema warna (Starter, Bisnis, Profesional) berbasis CSS custom properties yang diatur melalui atribut `data-theme`.
- **Foto hero dengan fallback SVG:** Foto kelas berasio 16:10 dimuat secara *eager* dengan dimensi eksplisit; jika file tidak ditemukan atau gagal dimuat, ilustrasi SVG geometris otomatis tampil sebagai pengganti.
- **Responsif & aksesibel:** Rapi di lebar layar 360px, 768px, hingga 1280px tanpa *horizontal scroll*, navigasi *sticky* dengan menu mobile, indikator *focus-visible*, dukungan `prefers-reduced-motion`, dan ikon SVG inline tanpa pustaka ikon tambahan.

## Teknologi

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Google Fonts: **Plus Jakarta Sans** (700, 800) & **Inter** (400, 500, 600)

## Menjalankan Secara Lokal

Pastikan Node.js sudah terpasang, lalu jalankan:

```bash
# 1. Pasang dependensi
npm install

# 2. Jalankan server pengembangan (port 3000)
npm run dev

# 3. Cek tipe TypeScript
npm run lint

# 4. Buat build produksi
npm run build

# 5. Pratinjau hasil build produksi
npm run preview
```

Hasil build statis tersedia di folder `dist/` dan dapat langsung di-deploy ke layanan hosting statis.

## How to switch package

Buka `src/config/site.ts` dan ubah dua konstanta berikut:

- `ACTIVE_PACKAGE`: `'starter' | 'bisnis' | 'pro'`
  - `'starter'` — tema hijau & amber, `"Contoh Paket Starter"`, `"Harga Perintis Rp 700.000"`
  - `'bisnis'` — tema biru navy & emas, `"Contoh Paket Bisnis"`, `"Harga Perintis Rp 1.500.000"`
  - `'pro'` — tema marun & teal, `"Contoh Paket Profesional"`, `"Harga Perintis Rp 2.500.000"`
- `SHOW_DEMO_RIBBON`: `true` untuk menampilkan pita demo di bagian paling atas, atau `false` untuk menyembunyikannya.

Mengubah `ACTIVE_PACKAGE` akan otomatis memperbarui atribut `data-theme`, seluruh token warna, label serta harga pada pita demo, dan nama paket pada pesan WhatsApp tanpa perlu mengedit file lain.

## Mengubah Konten & Nomor WhatsApp

- **Teks dan daftar:** Seluruh teks antarmuka berbahasa Indonesia disimpan di `src/data/content.ts`. Mengubah isi halaman tidak memerlukan perubahan pada komponen.
- **Nomor WhatsApp:** Ubah `WHATSAPP_NUMBER` (format kode negara tanpa `+`, contoh `'6285640066619'`) dan `DEFAULT_WA_MESSAGE` di `src/config/site.ts`.

## How to replace the hero photo

1. Ganti file `public/images/hero.webp` dengan foto lanskap berasio **16:10** (format WebP disarankan agar ringan).
2. Perbarui `HERO_CONTENT.imageAlt` di `src/data/content.ts` dengan deskripsi bahasa Indonesia yang jelas.
3. Jika mengganti file dengan nama yang sama dan browser masih menampilkan cache lama, perbarui parameter versi pada `HERO_CONTENT.image` (misalnya `/images/hero.webp?v=3`).

Jika `public/images/hero.webp` dihapus atau gagal dimuat, bagian hero otomatis menampilkan ilustrasi SVG abstrak bawaan.

## Struktur Proyek

```text
├── docs/
│   └── PROMPT_MASTER.md       # Dokumen acuan identitas, tema, dan ruang lingkup demo
├── public/
│   └── images/
│       └── hero.webp          # Foto hero (1280×800, 16:10)
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── DemoRibbon.tsx
│   │   ├── FacilitiesSection.tsx
│   │   ├── FloatingWhatsApp.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Icons.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProgramsSection.tsx
│   │   └── RegistrationSection.tsx
│   ├── config/
│   │   └── site.ts            # Pengaturan paket aktif, pita demo, dan helper WhatsApp
│   ├── data/
│   │   └── content.ts         # Seluruh konten teks dan daftar
│   ├── themes/
│   │   └── themes.css         # Token warna CSS variables untuk 3 paket
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Lisensi & Kredit

Dibuat oleh **Mizumoto Creative Studio** sebagai contoh portofolio website sekolah. Bebas disesuaikan untuk kebutuhan proyek internal sesuai kebijakan studio.
