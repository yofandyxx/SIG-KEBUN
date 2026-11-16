# SIGKEBUN

SIGKEBUN (Sistem Informasi GIS Pemetaan Perkebunan) adalah aplikasi mobile untuk mengelola data kebun, memetakan lokasi menggunakan GPS dan OpenStreetMap, serta menghasilkan laporan. Aplikasi dibangun dengan Expo, React Native, dan TypeScript.

## Fitur

- Login lokal dengan role `ADMIN` dan `PETUGAS`.
- SQLite offline, dashboard statistik, dan CRUD data kebun.
- Peta Leaflet/OpenStreetMap dengan marker dan draft polygon.
- GPS foreground, validasi polygon, serta pengukuran luas dan keliling dengan Turf.js.
- Impor/ekspor GeoJSON, laporan PDF, berbagi PDF, profil, dan logout.

Batasan yang perlu diketahui:
- Master jenis tanaman disediakan melalui seed; belum ada UI CRUD khusus master tanaman/pengguna.
- Form CRUD kebun saat ini belum menyimpan polygon dari layar peta; layar peta bisa membuat draft dan mengukur polygon, namun alur “pilih kebun → gambar → simpan geometri ke SQLite” masih perlu diselesaikan.
- Filter status/jenis, pagination, dan edit polygon belum tersedia sebagai kontrol UI.
- Import GeoJSON memvalidasi geometri dasar dan kode duplikat, tetapi tidak melakukan preview/konfirmasi per fitur sebelum transaksi.
- Hash SHA-256 dengan salt tetap hanya untuk akun demo offline. Ganti dengan PBKDF2/Argon2id di backend untuk produksi; jangan gunakan akun demo pada data nyata.
- Pemeriksaan self-intersection adalah pemeriksaan planar sederhana dan bukan validasi geometri topologi tingkat survei.
- Tile OpenStreetMap membutuhkan internet dan harus mengikuti kebijakan penggunaan tile OSM.

## Teknologi dan persyaratan

- Node.js 22.13+ (major 22), 24.3+ (major 24), atau Node.js 26+.
- npm kompatibel.
- Android Studio + Android SDK untuk development build lokal.
- Expo SDK 58 membutuhkan React Native 0.88 dan React 19.3.

## Instalasi (Windows PowerShell)

```powershell
node -v
npm -v
npm install
npx expo install --fix
npx expo-doctor
npm run typecheck
```

Perintah `expo install --fix` menyelaraskan versi Expo Modules dengan SDK 58.

## Menjalankan

```powershell
npm run start
```

Untuk Android native development build:

```powershell
npm run prebuild
npm run android
```

Jika Expo Go belum mendukung SDK 58 pada perangkat, gunakan native development build.

## Akun demo

| Role | Username | Password |
|---|---|---|
| ADMIN | admin | admin123 |
| PETUGAS | petugas | petugas123 |

Data dibuat di SQLite pada first run.

## Struktur proyek

`App.tsx` adalah entry point. Folder `src` berisi `screens`, `components`, `navigation`, `database`, `services`, `gis`, `types`, dan `theme`. Dokumentasi tambahan ada di folder `docs`.

## Desain data

`users` menyimpan identitas dan role; `crop_types` menjadi master tanaman; `plantations` menyimpan atribut kebun dan satu kolom `polygon_geojson`. Tabel `plantation_vertices` tidak dibuat agar tidak ada dua sumber geometri yang berpotensi tidak sinkron. Jika kelak dibutuhkan query spasial per vertex, migrasikan ke tabel vertex dan tetapkan satu sumber kebenaran.

## Alur GIS

WebView → Leaflet → `postMessage(JSON)` → validasi pesan di React Native. Koordinat GeoJSON memakai urutan `[longitude, latitude]`. Turf menghitung luas (m²), konversi hektare (m² / 10.000), dan panjang perimeter (meter). Hasil dipengaruhi ellipsoid/perhitungan spherical Turf, kualitas GPS, dan kualitas titik batas; bukan pengganti pengukuran kadaster.

## Batasan MVP

- UI CRUD master tanaman/pengguna, filter lengkap, pagination, dan edit polygon belum tersedia.
- Alur menyimpan polygon dari layar peta ke data kebun masih perlu disempurnakan.
- Impor GeoJSON belum memiliki preview/konfirmasi per fitur.
- Hash password saat ini hanya untuk akun demo offline; produksi memerlukan backend dan Argon2id/PBKDF2.
- Validasi self-intersection bersifat planar sederhana, bukan pengganti pengukuran kadaster.

## Pengujian

Gunakan [`docs/TESTING.md`](docs/TESTING.md). Semua skenario dimulai dengan status **BELUM DIUJI**. Jangan mengubah menjadi PASS tanpa bukti uji pada perangkat.
