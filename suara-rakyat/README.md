# DON'T DEAD FACE

Bumper panggung untuk malam tahun baru pada 31 Desember di Kedai Sawah Sebelas 12. Identitas acara membuka dan menutup bumper. Di bagian tengah, tiga wilayah, warga bersuara, dan salam tiga jari membawa pesan SUARA RAKYAT · HENTIKAN KARHUTLA. Komposisi `DontDeadFace` berdurasi 1.500 frame pada 25 fps, dengan kanvas 3.840 × 1.920 piksel (2:1).

## Buka dan edit

```sh
npm ci
npm run studio
```

Pilih komposisi **DontDeadFace**. Cue tersedia di `src/palette.js` dalam frame yang dihitung dari nol. Adegan, teks, mask, dan transformasi pose dapat diedit di `src/index.jsx`. Bentuk tajuk, frond, asap, api, warga, dan tangan tersedia di `src/art.jsx`. Tangan digambar sebagai satu aset dan digerakkan pada level grup untuk menjaga bentuk jari dan telapak.

```sh
npm run master
npm run preview
```

Remotion CLI merender gambar dan audio. FFmpeg memangkas padding AAC pada batas 60 detik tanpa mengodekan ulang video. Preview diturunkan ke 1.280 × 640 dengan audio AAC yang sama. Untuk Chromium lokal di Linux, jalankan `npm run render -- --browser-executable=/usr/bin/chromium`, lalu `npm run finish-master`.

## Aset

| Aset | Lokasi | Sumber |
|---|---|---|
| Hutan tropis, daun foreground, siluet warga, asap, bara, api, dan salam tiga jari | `src/art.jsx` | Ilustrasi vektor orisinal untuk proyek ini |
| Motif jam, gelombang suara, mask asap, dan tipografi | `src/index.jsx` | Layer animasi Remotion |
| Kalimantan, Sumatera, dan Papua | `src/maps.js` | [Natural Earth 1:10m Admin 1](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_10m_admin_1_states_provinces.geojson), domain publik. Batas administratif digabung per wilayah, disederhanakan untuk layar panggung, dan diproyeksikan dengan koreksi lintang setempat. Kalimantan dan Papua menggambarkan sisi Indonesia. Sumatera mencakup kelompok provinsi di Sumatera dan kepulauan sekitarnya. |
| Tekstur tinta | `public/ink-grain.png` | Tekstur raster buatan proyek |
| Anton Regular | `public/fonts/` | [Google Fonts](https://github.com/google/fonts/tree/main/ofl/anton), SIL Open Font License 1.1. Lisensi disertakan. |
| Feast – Tarian Penghancur Raya | `public/feast.mp3` | File sumber unggahan pengguna, satu-satunya BGM |
| Higgsfield | `public/higgsfield/asap.mp4` | Slot opsional untuk klip asap. Aset dari Higgsfield belum tersedia. Lihat [brief produksi](HIGGSFIELD.md). |

## Cue musik dan adegan

Potongan kontinu **00:34,400–01:34,400** dari file musik asli. Nama unggahan berakhiran .mp3, sementara pemeriksaan media menunjukkan audio AAC dalam kontainer MP4. Proyek menyimpan file asli sesuai ekstensi unggahan. Awal dipilih pada onset yang jelas, lalu energi turun menjelang kemunculan tangan sebelum kembali naik. Cue diperiksa dari PCM sumber yang didekode dengan FFmpeg dan puncak perubahan spektrum antarframe. Gambar dan gain musik naik bersama selama sekitar 1,2 detik di awal, lalu turun bersama hingga hitam dan senyap pada frame terakhir. Referensi MP4 hanya dipakai untuk mempelajari gerak.

| Peristiwa | Frame | Master | Sumber MP3 |
|---|---:|---:|---:|
| Hutan, identitas acara, dan awal fade-in | 0 | 00:00,000 | 00:34,400 |
| Fade-in selesai | 30 | 00:01,200 | 00:35,600 |
| Asap dan bara | 200 | 00:08,000 | 00:42,400 |
| Kalimantan | 450 | 00:18,000 | 00:52,400 |
| Sumatera | 525 | 00:21,000 | 00:55,400 |
| Papua | 600 | 00:24,000 | 00:58,400 |
| Tiga wilayah | 675 | 00:27,000 | 01:01,400 |
| Siluet warga | 700 | 00:28,000 | 01:02,400 |
| SUARA | 763 | 00:30,520 | 01:04,920 |
| RAKYAT | 849 | 00:33,960 | 01:08,360 |
| Tangan mulai naik | 1.066 | 00:42,640 | 01:17,040 |
| Pose tangan utuh | 1.095 | 00:43,800 | 01:18,200 |
| Tangan bergeser ke kiri | 1.275 | 00:51,000 | 01:25,400 |
| Judul acara masuk | 1.326 | 00:53,040 | 01:27,440 |
| Judul acara stabil | 1.340 | 00:53,600 | 01:28,000 |
| Fade-out mulai | 1.470 | 00:58,800 | 01:33,200 |
| Akhir (batas eksklusif) | 1.500 | 01:00,000 | 01:34,400 |

Pemilihan cue menggunakan analisis sinyal audio. Sesi produksi tidak menyediakan pemantauan audio melalui pendengaran. Puncak transien yang terukur untuk SUARA, RAKYAT, pose tangan, dan judul muncul sekitar 01:04,913, 01:08,345, 01:18,202, dan 01:27,421 pada sumber musik. Pose utuh bertepatan dalam satu frame dengan transien terkuat yang terdeteksi pada rentang klimaks 01:17–01:20. Judul acara, tanggal, dan tempat stabil selama 5,2 detik sebelum fade-out.

## Pembacaan gerak referensi

MP4 diputar sebagai deretan frame pada interval 0,5 detik. Di sekitar pergantian, frame dipilih ulang pada resolusi waktu sumber 30 fps. Timecode di bawah menunjukkan awal perubahan visual yang tampak dan dibulatkan. Lama shot mencakup transisi yang melekat pada shot. Posisi dan skala dianalisis secara visual.

| Timecode sumber | Lama | Perubahan yang diamati | Adaptasi |
|---|---:|---|---|
| 00:00,00–00:02,07 | 2,07 dtk | Kolase pembuka mendorong ke tengah. Skala lingkaran naik makin cepat menjelang transisi. Bingkai berbentuk cincin membuka adegan di dalamnya. | Dorongan radial pada pembuka hutan, lalu perlambatan saat tajuk mulai terbaca. |
| 00:02,07–00:03,50 | 1,43 dtk | Mulut berada di tengah dan membesar seiring bingkai lama keluar. Bentuk di bagian dalam mulut muncul kecil, naik skala dengan cepat, lalu mengambil layar. | Gunakan batas bentuk sebagai mask dan pisahkan gerak foreground dari bidang di belakang. |
| 00:03,50–00:07,57 | 4,07 dtk | Bidang kapal menetap. Lapisan tepi bergerak menyamping pada laju berbeda. Di ujung shot ada dorongan diagonal, diikuti komposisi cincin. | Parallax tipis pada tajuk dan gerak asap menyamping setelah kamera berhenti. |
| 00:07,57–00:10,67 | 3,10 dtk | Kolase berporos tengah. Lingkaran mengembang. Objek bergetar singkat dengan jeda bertempo. Bentuk gitar memotong dari atas kanan secara diagonal. | Gelombang yang berkembang dari kerumunan dan sapuan asap dengan akselerasi di tengah. |
| 00:10,67–00:14,70 | 4,03 dtk | Huruf muncul per kelompok ketika bentuk diagonal lewat. Blok vokal menunjukkan hentakan pendek sebelum berhenti. Bidang teks kemudian menyapu naik. | SUARA dan RAKYAT punya dorongan skala berlawanan arah dan koreksi pendek sebelum stabil. |
| 00:14,70–00:19,17 | 4,47 dtk | Layar bergeser vertikal ke lanskap. Latar dan tepian bergerak horizontal. Bingkai kendaraan masuk dari tepi, mengecil ke pusat, lalu melambat. | Sumbu sapuan berganti. Peta tiap wilayah mendarat cepat dan diikuti tahan nama. |
| 00:19,17–00:21,63 | 2,46 dtk | Irisan warna menyapu diagonal ke kolase pusat. Elemen tepi parallax. Mulut dan lingkaran masuk melalui pembesaran cepat. | Sapuan menuju warga dan gesture yang diluncurkan dengan perlambatan di ujung. |
| 00:21,63–00:22,73 | 1,10 dtk | Komposisi merah muncul setelah gerak pusat yang cepat, judul kecil di atas, lalu huruf besar mengambil bidang. | Akhiri perpindahan gesture sebelum penguncian judul. |
| 00:22,73–00:24,13 | 1,40 dtk | Huruf besar mulai terpotong tepi dan skala menyusut cepat. Huruf berhenti dan panel lain mulai terlihat. | Judul masuk melalui mask pembatas, turun sedikit di bawah skala akhir, lalu menetap. |
| 00:24,13–00:26,50 | 2,37 dtk | Komposisi panel latar bergerak ringan. Judul tetap terbaca sampai akhir. | Tahan judul dan pose, lanjutkan gerak asap, bara halus, dan gelombang di belakang. |

Huruf referensi memadukan display tebal dan rapat dengan serif blok serta aksen skrip. Judul festival berhuruf kapital lebar dengan kontur gelap dan permukaan cetak bertekstur. Anton dipilih untuk bobot dan keterbacaan panggung. Lebar judul, jarak huruf, outline Dark Navy, dan tekstur tinta diatur terpisah di proyek ini.

## Verifikasi ekspor

Master 3.840 × 1.920 dan preview 1.280 × 640 masing-masing berisi 1.500 frame pada 25 fps. Video H.264, audio AAC stereo, dan kontainer terukur tepat 60,000 detik. Sinkronisasi potongan lagu cocok pada lima titik uji. Pada preview, frame pertama dan terakhir tampil hitam, dan level musik naik serta turun mengikuti kurva fade. Nama acara, tanggal, lokasi, tiga wilayah, dan salam tiga jari diperiksa pada sampel ekspor selebar 420 piksel.
