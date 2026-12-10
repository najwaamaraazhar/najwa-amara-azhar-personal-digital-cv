# Personal Digital CV: Najwa Amara Azhar

Website CV pribadi bergaya ceria dan interaktif, dibuat untuk tugas mata kuliah **Manajemen Jaringan Telekomunikasi** dengan metode **Vibe Coding** (pengembangan dibantu AI).

- **Website:** *(https://najwa-amara-azhar-personal-digital.vercel.app)*
- **Repository:** *(https://github.com/najwaamaraazhar/najwa-amara-azhar-personal-digital-cv)*

## Deskripsi

Satu halaman yang berisi Profile, About Me, Education, Skills, Experience, Projects, Certificates, dan Contact. Desain visual dirancang sendiri (tema krem, coral, oranye, kuning, dan navy dengan kartu bergaya stiker, latar bagian selang-seling polos dan bertekstur halus). AI Coding Agent berperan menerjemahkan desain dan konten ke kode HTML, CSS, dan JavaScript.

## Fitur

- Navigasi pil dengan indikator yang meluncur ke bagian yang sedang dibaca
- Menu hamburger untuk smartphone
- Filter pada Experience dan Projects
- Latar selang-seling: bagian polos dan bagian bertekstur halus (grain)
- Printilan latar (bentuk kecil dan blob) yang berputar saat scroll dan menjauh saat didekati kursor
- Percikan bintang kecil saat klik
- Foto interaktif (klik untuk konfeti) dan dekorasi yang bergerak halus mengikuti mouse
- Tombol salin email
- Responsif (desktop, tablet, smartphone), mendukung `prefers-reduced-motion`, ada tautan lewati konten, fokus keyboard terlihat, dan meta SEO dasar

## Teknologi

| Bagian | Yang dipakai |
| --- | --- |
| Struktur | HTML5 |
| Tampilan | CSS3 (variabel, grid, flexbox, animasi) |
| Interaksi | JavaScript (vanilla, tanpa library) |
| Font | Poppins (Google Fonts) |
| Hosting | Vercel (static site) |
| Versi kode | Git dan GitHub |
| AI Coding | Claude (Anthropic) |

Tidak ada backend, database, atau API berbayar.

## Struktur Proyek

```
personal-digital-cv/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Menjalankan Secara Lokal

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python -m http.server 8000
# lalu buka http://localhost:8000
```

## Deploy ke Vercel

1. Push repository ke GitHub (status **Public**).
2. Di vercel.com pilih **Add New → Project**, lalu pilih repository ini.
3. Framework Preset: **Other** (static). Tidak perlu build command.
4. Klik **Deploy**.

## Mengubah Konten

Semua teks ada di `index.html`, warna dan font di bagian `:root` pada `style.css`. Gambar (foto, tangan, tablet) disimpan langsung di dalam `index.html` dalam bentuk base64, di bagian `<script>` paling bawah, jadi tidak ada file gambar terpisah.

## Catatan

Informasi yang dipublikasikan hanya data yang aman (tanpa alamat rumah, nomor identitas, atau data sensitif lainnya).
