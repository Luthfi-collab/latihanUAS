# University Admissions & Enrollment – Website

## Struktur Folder

```
university-admissions/
│
├── index.html              ← Halaman utama (struktur HTML)
│
├── css/
│   ├── reset.css           ← Normalize & box-sizing
│   ├── variables.css       ← Design tokens (warna, font, spacing)
│   ├── layout.css          ← Shared section layout, tombol, footer
│   ├── hero.css            ← Hero section styles
│   ├── timeline.css        ← Navbar, ribbon chips, vertical timeline
│   ├── cards.css           ← Reusable card component
│   └── animations.css      ← Reveal on scroll & transisi
│
├── js/
│   ├── data.js             ← Sumber data semua tahap (ubah di sini!)
│   ├── steps.js            ← Render ribbon horizontal dari data.js
│   ├── timeline.js         ← Render timeline vertikal dari data.js
│   ├── scroll.js           ← IntersectionObserver reveal
│   └── navbar.js           ← Navbar scroll & hamburger mobile
│
└── README.md
```

## Cara Menambah/Mengubah Tahap

Edit **`js/data.js`** saja. Setiap objek dalam array `steps` memiliki:

| Field     | Keterangan |
|-----------|------------|
| `num`     | Nomor tahap (e.g. `"01"`) |
| `icon`    | Emoji ikon |
| `label`   | Label singkat di ribbon |
| `color`   | `"gold"` / `"teal"` / `"blue"` |
| `subtitle`| Sub-judul Bahasa Indonesia |
| `titleID` | Judul HTML (bisa pakai `<br/>`) |
| `desc`    | Deskripsi lengkap |
| `tags`    | Array tag/badge |

## Cara Menjalankan

Cukup buka `index.html` di browser. Tidak ada build step yang diperlukan.

Untuk development, gunakan Live Server (VS Code) agar perubahan langsung terlihat.
