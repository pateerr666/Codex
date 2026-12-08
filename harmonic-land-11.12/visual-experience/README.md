# HARMONIC LAND 11.12 · Visual Experience

Paket klip panggung untuk 31 Desember 2026 di Kedai Sawah 11.12, berdasarkan subpoin *Visual Experience* dalam proposal dan daftar cue panggung terbaru. Tema **Merawat Bumi, Merajut Harmoni** menghubungkan lanskap sawah malam, sorot panggung, gelombang musik, dan pesan solidaritas. Tagline acara adalah **One Earth, One Humanity, One Harmony**. Tipografi menggunakan Outfit ExtraBold dan Outfit Medium.

## Klip dan cue operator

| Klip | Durasi | Cue |
| --- | ---: | --- |
| 01 Opening Visual | 12 detik | Putar saat membuka acara. Judul, tema, tagline, tanggal, dan venue muncul bertahap. |
| 02 Special LED Animation | 18 detik | Putar dalam mode loop untuk segmen sosial-lingkungan. **SAVE OUR FOREST** mulai pada 00:00, **HUMANITY & PEACE** pada 00:06, dan **RISE AGAIN** pada 00:12. Peralihan ke panel berikutnya terjadi menjelang batas tiap segmen. |
| 03 New Year Countdown | 10 detik | Jalankan pada 23.59.50 WIB. Angka **10** sampai **01** masing-masing tampil tepat satu detik. |
| 04 Transition 2026 to 2027 | 6 detik | Sambungkan langsung setelah countdown, pada pukul 00.00.00 WIB. Sapuan mengubah **2026** menjadi **2027** dan disusul salam Tahun Baru. |
| 05 Closing Visual | 10 detik | Jalankan ketika acara ditutup. Pesan terima kasih dan tagline bertahan sebelum layar perlahan menjadi hitam. |
| 06 Safety Event | 15 detik | Putar saat panitia memberi arahan keselamatan. Tiga kartu mengingatkan penonton untuk mengenali jalur evakuasi, menjaga akses keluar, dan mengikuti arahan panitia saat darurat. |
| 07 Pesan & Kesan | 8 detik | Pakai sebagai kartu pembuka sesi, lalu tahan frame terakhir bila diperlukan. Klip 02 dapat menyusul sebagai visual pesan sosial-lingkungan. |
| 08–10 Transisi per band | 5 detik per klip | Panggil sesuai penampil. Setiap klip menampilkan nama band sebelum band mulai bermain. |
| 11–13 Aksen per band | 3 detik per klip | Panggil sesuai penampil sebagai aksen layar penuh pada cue musik. Masing-masing memakai motif cincin, gelombang, atau berlian. |

Semua klip master berukuran 3840 × 1920 piksel, landscape 2:1, 25 fps, H.264, dan tanpa trek audio agar operator bisa memakai audio panggung. Ejaan Chalista Entertaint, B-Flat Acoustic, dan Luzy Zansibar mengikuti daftar penampil di proposal. Urutan klip per band dalam paket mengikuti daftar tersebut. Klip 02 berulang mulus dari frame terakhir ke frame pertama. Siapkan klip 03 dan 04 secara berurutan tanpa jeda pemutar.

## Proyek Remotion

Jalankan `npm ci`, lalu `npm run studio`. Ketiga belas komposisi dapat dipilih dari sidebar Studio. Ubah tema, teks, dan durasi di `src/Visuals.tsx` dan `src/Extras.tsx`. Komposisi panggung terdaftar di `src/index.tsx`, sementara ilustrasi dan font tersimpan di `public/`.

Gunakan `npm run check` untuk pemeriksaan TypeScript. Gunakan `npm run master` untuk merender semua klip ke folder `out/` atau `npm run preview` untuk menghasilkan versi 960 × 480. Jika memakai Chromium yang terpasang sendiri, isi `HARMONIC_CHROMIUM` dengan path executable-nya.

## Unduhan

- [13 klip master 4K dan panduan cue (ZIP)](unduhan/HARMONIC-LAND-Visual-Experience-4K.zip)
- [Pratinjau 13 klip (MP4)](unduhan/HARMONIC-LAND-Visual-Experience-Preview.mp4)
- [Paket proyek Remotion (ZIP)](unduhan/HARMONIC-LAND-Visual-Experience-Remotion.zip)
- [Folder master per klip](master-4k/) dan [panduan cue](master-4k/Cue-Panggung.md)
