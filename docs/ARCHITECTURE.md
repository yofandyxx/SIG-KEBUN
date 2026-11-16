# Rancangan Arsitektur SIGKEBUN

## Lapisan
1. Presentation: React Native screens dan reusable components.
2. Navigation: AuthStack dan MainTabs; layar utama dibungkus setelah sesi tersedia.
3. Application services: auth, plantation, location, GeoJSON, report.
4. Data: SQLite dengan foreign key, unique code, parameter binding dan transaksi.
5. GIS: Leaflet di WebView; Turf.js pada TypeScript untuk pengukuran.

## Relasi database
- `crop_types (1) ─── (N) plantations`
- `users` berdiri sendiri pada prototipe lokal; audit user_id dapat ditambahkan melalui migrasi berikutnya.
- `plantations.polygon_geojson` adalah satu-satunya sumber geometri polygon. Tabel plantation_vertices tidak dipakai agar koordinat tidak disimpan ganda.

## Role
- ADMIN: CRUD kebun, akses laporan, impor/ekspor, akses fitur administrasi.
- PETUGAS: melihat dan menambah/memperbarui data operasional. Penghapusan dibatasi di service/UI; versi produksi wajib menegakkan otorisasi di backend juga.
- UI role pada MVP baru membatasi aksi hapus. Admin/user management belum diimplementasikan.

## Komunikasi WebView
Pesan berbentuk `{ type, payload }` JSON. Tipe aktif: `MAP_TAP`, `SET_PLANTATIONS`, `CENTER`, `DRAFT_ADD`, `DRAFT_UNDO`, `DRAFT_RESET`. WebView mem-parsing JSON dan mengabaikan tipe yang tidak dikenal. Jangan menyisipkan string input pengguna ke dalam HTML; data dikirim setelah halaman dimuat melalui postMessage.
