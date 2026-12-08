# HARMONIC LAND 11.12

Bumper panggung untuk 31 Desember 2026 di Kedai Sawah Sebelas 12. Komposisi `HarmonicLand1112` berdurasi 60,00 detik dengan 1.500 frame pada 25 fps. Master 3840 × 1920 piksel untuk layar landscape 2:1. Pratinjau 960 × 480 piksel.

## Buka proyek

Jalankan `npm ci` lalu `npm run studio`. Buka alamat yang dicetak Remotion Studio dan pilih **HarmonicLand1112**. Gunakan `npm run check` untuk memeriksa TypeScript, `npm run master` untuk merender master H.264/AAC dan `npm run preview` untuk merender pratinjau langsung dari komposisi. Kedua perintah ekspor memakai FFmpeg di PATH untuk mengunci durasi kontainer MP4 ke 60,00 detik.

## Penyuntingan

- `src/cues.ts` memuat teks, palet, batas adegan, aksen musik, serta waktu fade.
- `src/Bumper.tsx` memuat susunan adegan, hierarki tipografi, transisi, dan volume.
- `src/Art.tsx` memuat layer ilustrasi pematang, hutan, asap, warga, salam tiga jari, cahaya, gelombang, dan konfeti.
- `public/bgm.mp3` adalah MP3 asli yang diberikan untuk produksi. BGM diambil sebagai satu bagian kontinu dan ditrim di Remotion.
- Font **Outfit ExtraBold (800)** untuk judul, angka, dan tagline. **Outfit Medium (500)** untuk label “MENUJU”, tanggal, dan venue. Kedua file font disertakan di `public/`.

## Cue sheet

Kolom waktu menggunakan **mm:ss.ss** dalam detik desimal. Nomor frame dihitung dari nol. Sumber audio “Tarian Penghancur Raya” oleh .Feast dimulai pada **00:43.44** dan berakhir pada **01:43.44** (batas akhir eksklusif).

| Cue | Frame | Waktu bumper | Waktu sumber |
| --- | ---: | ---: | ---: |
| Aksen cahaya pembuka | 33 | 00:01.32 | 00:44.76 |
| Masuk judul **HARMONIC LAND 11.12** | 108 | 00:04.32 | 00:47.76 |
| Masuk **MENUJU 2027** pada pembuka | 183 | 00:07.32 | 00:50.76 |
| Peralihan ke hutan | 376 | 00:15.04 | 00:58.48 |
| Masuk siluet warga | 553 | 00:22.12 | 01:05.56 |
| Salam tiga jari mencapai pose penuh | 719 | 00:28.76 | 01:12.20 |
| Gelombang cahaya lepas | 778 | 00:31.12 | 01:14.56 |
| Masuk **MENUJU 2027** pada puncak perayaan | 805 | 00:32.20 | 01:15.64 |
| **LET THE MUSIC BURN,** | 1126 | 00:45.04 | 01:28.48 |
| **NOT THE FOREST.** | 1147 | 00:45.88 | 01:29.32 |
| Masuk identitas acara | 1303 | 00:52.12 | 01:35.56 |
| Semua teks penutup terkunci | 1335 | 00:53.40 | 01:36.84 |
| Mulai fade visual dan BGM | 1460 | 00:58.40 | 01:41.84 |
| Frame hitam terakhir | 1499 | 00:59.96 | 01:43.40 |

Fade masuk visual 1,20 detik dan audio 0,80 detik. Kedua baris tagline terbaca utuh mulai 00:46.44, dengan waktu baca stabil lebih dari lima detik. Identitas akhir bertahan stabil selama lima detik sebelum fade.

## Catatan produksi

Bumper referensi menjadi acuan ritme cut, sapuan, zoom, jeda judul, dan tekstur kolase. Ilustrasi menggunakan palet terlampir. Pose tangan digambar mengikuti deskripsi storyboard karena tidak ada foto tangan. Pengajuan gambar Higgsfield ditolak karena batas paket dan pengajuan klip ditolak karena saldo 0 kredit. Seluruh ilustrasi dan klip animasi dalam proyek ini dibuat langsung di Remotion sebagai layer yang dapat disunting.

## Aset ornamen

Folder [ornamen](ornamen/) berisi 52 aset terpisah. Lihat [indeks visual](ornamen/INDEKS.png) dan [panduan layer](ornamen/PANDUAN.md).

## Visual Experience panggung

Buka [Visual Experience](visual-experience/) untuk 13 klip panggung, pratinjau, panduan cue, dan proyek Remotion.
