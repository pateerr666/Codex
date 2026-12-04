# Produksi aset Higgsfield untuk DON'T DEAD FACE

Gunakan Higgsfield untuk membuat still asap dan menganimasikannya menjadi satu klip smoke plate. Tempatnya pada adegan **Asap dan bara**, dari **00:14,000 hingga 00:20,000** (frame 350–499). Remotion menempatkan klip di atas hutan dan di belakang caption, mewarnainya dengan Violet, dan meleburkannya ke sapuan yang membuka Kalimantan.

## Still tanpa teks

> Ultra-wide 2:1 motion design plate. A hand-cut, layered two-dimensional smoke ribbon rolling horizontally, indigo and purple screenprint poster aesthetic. For compositing, paint the smoke itself in grayscale, from dark gray at the edges to soft light gray in the cores, on a solid pure black background. Two broad uneven billows extend across the lower half and leave ample clear black space above. Crisp graphic contours with a restrained fine print grain, still image. No typography, no logos, no people, no flames, no scenery, no lens effects.

## Image-to-video

> Animate only the isolated smoke from the reference illustration. In a locked wide 2:1 frame, the smoke rolls slowly from left to right in one broad motion. Billow shapes curl and expand as a continuous plume, emerging gently and growing denser near the right side. Preserve the layered 2D cut-paper contours and solid black background, with no camera pan, tilt, zoom, cuts, flicker, added objects, logos, or text. The upper third stays mostly black. Six seconds of continuous movement.

## Masukkan ekspor

Gunakan klip dengan gerak yang bersih selama minimal enam detik. Simpan sebagai `public/higgsfield/asap.mp4`. Jika ekspor memakai rasio atau fps lain, normalisasi menjadi 2:1 dan 25 fps. Potongan memakai enam detik pertama, jadi gunakan awal klip yang sudah bergerak. Contoh konversi dari ekspor lanskap yang lebih lebar atau lebih tinggi dari frame target.

```sh
mkdir -p public/higgsfield
ffmpeg -i higgsfield-export.mp4 -an -t 6 \
  -vf 'fps=25,scale=1920:960:force_original_aspect_ratio=increase,crop=1920:960,setsar=1' \
  -c:v libx264 -crf 17 -pix_fmt yuv420p public/higgsfield/asap.mp4
```

Aktifkan layer dan ekspor.

```sh
npm run studio -- --props='{"higgsfieldSmoke":"higgsfield/asap.mp4"}'
npm run render -- --props='{"higgsfieldSmoke":"higgsfield/asap.mp4"}'
npm run finish-master
npm run preview
```

Layer membisukan suara klip. Gunakan folder ekspor terpisah bila ingin menyimpan master versi sebelumnya.
