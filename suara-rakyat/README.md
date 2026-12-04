# DON'T DEAD FACE

Bumper panggung untuk malam tahun baru pada 31 Desember di Kedai Sawah Sebelas 12. Panggung, kerumunan, konfeti, dan hitung waktu tengah malam membingkai selipan karhutla. Komposisi `DontDeadFace` berdurasi 1.500 frame pada 25 fps dengan kanvas 3.840 × 1.920 piksel (2:1).

## Buka dan edit

```sh
npm ci
npm run studio
```

Pilih komposisi **DontDeadFace**. Cue tersedia di `src/palette.js` dalam frame yang dihitung dari nol. Adegan, teks, mask, dan transformasi pose dapat diedit di `src/index.jsx`. Bentuk tajuk, daun, asap, api, warga, dan tangan tersedia di `src/art.jsx`. Lampu, konfeti, kembang api grafis, dan gerak penonton tersedia di `src/festival.jsx`. Tangan digambar sebagai satu aset dan digerakkan pada level grup untuk menjaga bentuk jari dan telapak.

```sh
npm run master
npm run preview
```

Remotion CLI merender gambar dan audio. FFmpeg memangkas padding AAC pada batas 60 detik tanpa mengodekan ulang video. Preview diturunkan ke 1.280 × 640 dengan audio AAC yang sama. Untuk Chromium lokal di Linux, jalankan `npm run render -- --browser-executable=/usr/bin/chromium`, lalu `npm run finish-master`.

## Aset

| Aset | Lokasi | Sumber |
|---|---|---|
| Hutan tropis, daun foreground, siluet warga, asap, bara, api, dan salam tiga jari | `src/art.jsx` | Ilustrasi vektor orisinal untuk proyek ini |
| Jam tengah malam, mask asap, dan tipografi | `src/index.jsx` | Layer animasi Remotion |
| Kalimantan, Sumatera, dan Papua | `src/maps.js` | [Natural Earth 1:10m Admin 1](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_10m_admin_1_states_provinces.geojson), domain publik. Batas administratif digabung per wilayah, disederhanakan untuk layar panggung, dan diproyeksikan dengan koreksi lintang setempat. Kalimantan dan Papua menggambarkan sisi Indonesia. Sumatera mencakup kelompok provinsi di Sumatera dan kepulauan sekitarnya. |
| Tata cahaya, konfeti, dan kembang api | `src/festival.jsx` | Ilustrasi vektor orisinal untuk pembuka, pesta, dan penutup |
| Tekstur tinta | `public/ink-grain.png` | Tekstur raster buatan proyek |
| Anton Regular | `public/fonts/` | [Google Fonts](https://github.com/google/fonts/tree/main/ofl/anton), SIL Open Font License 1.1. Lisensi disertakan. |
| Feast – Tarian Penghancur Raya | `public/feast.mp3` | File sumber unggahan pengguna, satu-satunya BGM |
| Higgsfield | `public/higgsfield/asap.mp4` | Slot opsional untuk klip asap. Aset dari Higgsfield belum tersedia. Lihat [brief produksi](HIGGSFIELD.md). |

## Cue musik dan adegan

Potongan kontinu **00:34,400–01:34,400** dari file musik asli. Nama unggahan berakhiran .mp3, sementara pemeriksaan media menunjukkan audio AAC dalam kontainer MP4. Proyek menyimpan file asli sesuai ekstensi unggahan. Awal dipilih pada onset yang jelas, lalu energi turun menjelang kemunculan tangan sebelum kembali naik. Cue diperiksa dari PCM sumber yang didekode dengan FFmpeg dan puncak perubahan spektrum antarframe. Gambar dan gain musik naik bersama selama sekitar 1,2 detik di awal, lalu turun bersama hingga hitam dan senyap pada frame terakhir. Referensi MP4 hanya dipakai untuk mempelajari gerak.

| Peristiwa | Frame | Master | Sumber musik |
|---|---:|---:|---:|
| Pembuka malam tahun baru dan fade-in | 0 | 00:00,000 | 00:34,400 |
| Fade-in selesai | 30 | 00:01,200 | 00:35,600 |
| Pesta dan musik | 165 | 00:06,600 | 00:41,000 |
| Asap dan bara | 350 | 00:14,000 | 00:48,400 |
| Kalimantan | 500 | 00:20,000 | 00:54,400 |
| Sumatera | 560 | 00:22,400 | 00:56,800 |
| Papua | 620 | 00:24,800 | 00:59,200 |
| KARHUTLA, tagline, dan pesan utama | 680 | 00:27,200 | 01:01,600 |
| Pesta berlanjut | 875 | 00:35,000 | 01:09,400 |
| Tangan mulai naik | 1066 | 00:42,640 | 01:17,040 |
| Pose salam tiga jari utuh | 1095 | 00:43,800 | 01:18,200 |
| Jam menjelang tengah malam | 1155 | 00:46,200 | 01:20,600 |
| 00:00 dan kembang api | 1224 | 00:48,960 | 01:23,360 |
| Identitas acara kembali tampil | 1267 | 00:50,680 | 01:25,080 |
| Fade-out mulai | 1470 | 00:58,800 | 01:33,200 |
| Akhir (batas eksklusif) | 1500 | 01:00,000 | 01:34,400 |

Cue pose, jam tengah malam, dan judul penutup mengikuti transien terukur di sekitar 01:18,202, 01:23,341, dan 01:25,057 pada sumber musik. Pemilihan cue dilakukan melalui analisis sinyal audio.

### Pesan di layar

**KARHUTLA**

**“LET THE MUSIC BURN, NOT THE FOREST.”**

Kita boleh merayakan pergantian tahun, tetapi jangan melupakan bumi yang kita tinggali.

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

Master 3.840 × 1.920 dan preview 1.280 × 640 sama-sama berisi 1.500 frame pada 25 fps. Video H.264, audio AAC stereo, dan kontainer masing-masing terukur tepat 60,000 detik. Sinkronisasi audio cocok pada lima titik uji. Fade gambar dan audio diperiksa pada preview, serta tagline, pesan utama, nama acara, tanggal, dan lokasi pada sampel selebar 420 piksel.
