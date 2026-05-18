# 💕 Love Story - Dokumentasi Lengkap

Selamat datang di aplikasi **Love Story**! Ini adalah web app interaktif untuk merayakan cinta Anda dengan fitur lengkap.

## 📁 Struktur Folder

```
d:\belajar\
├── index.html                 ← File utama (CSS & JS sudah di-inline)
├── assets/
│   ├── music/                 ← Folder untuk musik
│   │   ├── song1.mp3         ← Lagu 1 (ganti dengan file asli)
│   │   ├── song2.mp3         ← Lagu 2 (ganti dengan file asli)
│   │   ├── song3.mp3         ← Lagu 3 (ganti dengan file asli)
│   │   └── README.md         ← Panduan musik
│   └── images/               ← Folder untuk foto
│       ├── photo1.jpg        ← Foto 1 (ganti dengan file asli)
│       ├── photo2.jpg        ← Foto 2 (ganti dengan file asli)
│       ├── photo3.jpg        ← Foto 3 (ganti dengan file asli)
│       └── README.md         ← Panduan foto
└── README.md                 ← File ini
```

## 🚀 Cara Membuka

1. Buka file `index.html` dengan browser (double-click atau drag ke browser)
2. Atau klik kanan pada `index.html` → "Open with" → pilih browser favorit

## ✨ Fitur-Fitur

### 1. 📅 Timeline (Perjalanan Cinta)
- Tampilkan momen-momen spesial kalian
- Edit di `index.html` cari `const timelineEvents = [`
- Tambah/hapus/ubah event sesuai kebutuhan

### 2. 📸 Galeri Foto
- Tampilkan koleksi foto kalian
- Bisa like/unlike foto
- Edit di `index.html` cari `const photos = [`
- Ikuti panduan di `assets/images/README.md`

### 3. ❤️ Love Counter
- Hitung hari, jam, menit, detik sejak hubungan dimulai
- Edit tanggal awal di `index.html` cari `const START_DATE = `
- Format: `new Date(TAHUN, BULAN-1, HARI)`
- Contoh: `new Date(2024, 1, 14)` = 14 Februari 2024

### 4. 🎵 Music Player
- Putar lagu favorit kalian
- Edit di `index.html` cari `const playlist = [`
- Ikuti panduan di `assets/music/README.md`
- Bisa gunakan URL musik online untuk kemudahan

### 5. 🎯 Date Plan
- Rencana kencan masa depan
- Bisa di-check saat sudah jadi
- Edit di `index.html` cari `const dateIdeas = [`

## 📝 Cara Edit Konten

### Edit Nama Penerima
Cari di `index.html` dan edit nilai `recipientName`:
```javascript
// Cari baris ini di bagian data
// Sudah ada di timeline, gallery, dll
```

### Edit Timeline
Buka `index.html`, cari `const timelineEvents = [` dan edit:
```javascript
const timelineEvents = [
    { date: 'TANGGAL', title: 'JUDUL', description: 'DESKRIPSI', icon: 'EMOJI', color: '#WARNA' },
    // Tambah lebih banyak...
];
```

### Edit Foto
Buka `index.html`, cari `const photos = [` dan edit:
```javascript
const photos = [
    { id: 1, url: 'PATH_ATAU_URL_FOTO', caption: 'DESKRIPSI', date: 'TANGGAL' },
    // Tambah lebih banyak...
];
```

### Edit Musik
Buka `index.html`, cari `const playlist = [` dan edit:
```javascript
const playlist = [
    { title: 'JUDUL_LAGU', artist: 'PENYANYI', url: 'PATH_ATAU_URL_MUSIK' },
    // Tambah lebih banyak...
];
```

### Edit Rencana Kencan
Buka `index.html`, cari `const dateIdeas = [` dan edit:
```javascript
const dateIdeas = [
    { id: 1, icon: 'EMOJI', title: 'JUDUL', description: 'DESKRIPSI', duration: 'DURASI', location: 'LOKASI' },
    // Tambah lebih banyak...
];
```

## 🎨 Kustomisasi Warna

Edit CSS di dalam `<style>` tag di `index.html`:
- `#667eea` dan `#764ba2` = Gradasi utama (ungu)
- `#ff6b6b` = Merah/Pink
- `#ec4899` = Pink elektrik
- Ganti warna sesuai selera

## 💡 Tips Penting

### 1. Gunakan URL Musik Online
Lebih mudah daripada upload file MP3:
- YouTube Music, Spotify (perlu scraping)
- SoundCloud
- Archive.org (musik gratis)
- SoundHelix.com (demo audio)

### 2. Gunakan URL Foto Online
Lebih cepat loading:
- Google Photos (share & copy link)
- Unsplash, Pexels, Pixabay (gratis)
- picsum.photos (random beautiful photos)
- Atau upload ke hosting cloud gratis

### 3. LocalStorage
Data yang tersimpan di browser:
- Foto yang di-like
- Rencana kencan yang sudah di-check
- Data otomatis tersimpan di device

### 4. Share dengan Pasangan
- Upload ke hosting gratis (GitHub Pages, Netlify, Vercel)
- Share link dengan pasangan
- Atau buka file HTML langsung dari drive bersama

## 🔧 Troubleshooting

**Musik/Foto tidak muncul?**
- Cek URL apakah valid
- Cek path file apakah benar
- Buka console browser (F12) lihat error message

**Background musik tidak jalan?**
- Browser harus HTTPS untuk autoplay
- Atau klik button "Putar Musik" terlebih dahulu

**Data tidak tersimpan?**
- Browser harus allow cookies/localStorage
- Buka in-private/incognito mode tidak tersimpan

**Desain tidak bagus?**
- Cek responsive di browser (F12)
- Edit CSS di bagian `<style>`

## 📞 Bantuan & Ide

- Tambahkan pesan khusus di Love Letter (edit HTML)
- Ubah fonts di bagian CSS
- Tambahkan animasi/efek baru
- Customisasi lebih lanjut sesuai kreativitas!

## 💌 Salam Cinta

Semoga aplikasi ini membuat momen spesial kalian lebih bermakna! 
Selamat menikmati! 💕✨

---
**Last Updated:** May 2026
**Made with ❤️**
