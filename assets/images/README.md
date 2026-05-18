# 📸 Folder Gambar (Images Folder)

Folder ini untuk menyimpan file-file foto yang akan ditampilkan di aplikasi Love Story.

## Cara Menggunakan:

1. **Ganti file placeholder dengan foto asli:**
   - Letakkan file JPG/PNG di folder ini
   - Edit `index.html` dan cari bagian `const photos = [`
   - Ubah URL di setiap item untuk menunjuk ke file lokal atau URL online

2. **Contoh untuk file lokal:**
   ```
   { id: 1, url: 'assets/images/photo1.jpg', caption: 'Foto kita...', date: 'Tanggal' }
   ```

3. **Atau gunakan URL online (lebih mudah):**
   ```
   { id: 1, url: 'https://picsum.photos/id/64/400/400', caption: 'Foto kita...', date: 'Tanggal' }
   ```

## Format yang Didukung:
- JPG/JPEG (.jpg, .jpeg)
- PNG (.png)
- WebP (.webp)
- GIF (.gif)

## Ukuran Rekomendasi:
- Minimal: 400x400 piksel
- Optimal: 800x800 piksel atau lebih
- Format: Square (1:1 ratio) untuk tampilan terbaik

## Tips:
1. **Foto dari galeri lokal:** Copy file ke folder ini, lalu gunakan path `assets/images/namafile.jpg`
2. **Foto online:** Gunakan URL dari Unsplash, Pexels, Pixabay, atau Google Photos
3. **Mengatur urutan:** Edit di file `index.html`, ubah `const photos = [...]`
4. **Caption:** Ganti teks di field `caption:` untuk deskripsi foto
5. **Tanggal:** Update field `date:` sesuai waktu foto diambil

## Edit di index.html:
Cari baris yang dimulai dengan `const photos = [` dan edit sesuai kebutuhan:
- Tambah foto baru: Tambahkan object baru dalam array
- Hapus foto: Hapus baris object foto tersebut
- Ubah urutan: Urutkan kembali object dalam array
