# Checklist Pengujian SIGKEBUN

Status awal seluruh item: **BELUM DIUJI**. Catat perangkat, tanggal, langkah, hasil aktual, dan bukti sebelum mengubah status.

| No | Skenario | Status |
|---:|---|---|
|1|Login Admin|BELUM DIUJI|
|2|Login Petugas|BELUM DIUJI|
|3|Password salah|BELUM DIUJI|
|4|Username kosong|BELUM DIUJI|
|5|Password kosong|BELUM DIUJI|
|6|Sesi tersimpan setelah restart|BELUM DIUJI|
|7|Logout|BELUM DIUJI|
|8|Pembatasan role|BELUM DIUJI|
|9|Tambah kebun|BELUM DIUJI|
|10|Edit kebun|BELUM DIUJI|
|11|Hapus kebun oleh Admin|BELUM DIUJI|
|12|Hapus kebun oleh Petugas ditolak|BELUM DIUJI|
|13|Kode kebun duplikat|BELUM DIUJI|
|14|Pencarian nama/kode|BELUM DIUJI|
|15|Filter dan pengurutan|BELUM DIUJI|
|16|Pagination|BELUM DIUJI|
|17|Dashboard dinamis|BELUM DIUJI|
|18|Statistik luas|BELUM DIUJI|
|19|Grafik distribusi tanaman|BELUM DIUJI|
|20|Peta OpenStreetMap|BELUM DIUJI|
|21|Marker kebun|BELUM DIUJI|
|22|Polygon|BELUM DIUJI|
|23|Undo titik|BELUM DIUJI|
|24|Reset titik|BELUM DIUJI|
|25|Polygon kurang dari 3 titik ditolak|BELUM DIUJI|
|26|Titik duplikat ditolak|BELUM DIUJI|
|27|Polygon berpotongan ditolak|BELUM DIUJI|
|28|Hitung luas|BELUM DIUJI|
|29|Hitung keliling|BELUM DIUJI|
|30|Edit polygon dan hitung ulang|BELUM DIUJI|
|31|GPS aktif|BELUM DIUJI|
|32|GPS mati|BELUM DIUJI|
|33|Izin lokasi ditolak|BELUM DIUJI|
|34|Simpan SQLite|BELUM DIUJI|
|35|Baca SQLite|BELUM DIUJI|
|36|Data bertahan setelah restart|BELUM DIUJI|
|37|CRUD offline|BELUM DIUJI|
|38|Impor GeoJSON|BELUM DIUJI|
|39|Ekspor GeoJSON|BELUM DIUJI|
|40|GeoJSON tidak valid|BELUM DIUJI|
|41|Laporan PDF|BELUM DIUJI|
|42|Berbagi PDF|BELUM DIUJI|
|43|Navigasi|BELUM DIUJI|
|44|Android device test|BELUM DIUJI|
|45|Expo dependency check|BELUM DIUJI|
|46|TypeScript check|BELUM DIUJI|
|47|Expo Doctor|BELUM DIUJI|

## Referensi geometri
Buat polygon persegi panjang kecil pada lokasi terukur, hitung luas referensi dari dimensi lapangan, bandingkan dengan Turf. Catat toleransi dan sumber selisih (GPS, bentuk bumi, proyeksi, titik batas). Jangan mengklaim akurasi survei.
