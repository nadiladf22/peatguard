# PeatGuard — Kalender Panas Risiko Kebakaran Lahan Gambut

**Proyek UAS Sistem Informasi Kehutanan**  
Program Studi Teknologi Rekayasa Perangkat Lunak (TRPL)  
Politeknik Pertanian Negeri Samarinda

PeatGuard merupakan aplikasi web prototipe untuk memantau dan mengklasifikasikan risiko kebakaran lahan gambut melalui kalender heatmap berdasarkan data pengamatan lingkungan.

## 1. Konsep Proyek

- **Konsep:** Digit NIM 5 — Kalender Panas Risiko (*Daily Risk Heatmap*)
- **Pengguna sasaran:** Pengelola lahan gambut
- **Lokasi data:** Sabangau
- **Platform:** Web
- **Teknologi:** React, Vite, JavaScript

## 2. Fitur Aplikasi

- Dataset Sabangau berisi 192 pengamatan yang disimpan di `public/data/sabangau_sample.csv`.
- Parser CSV mendukung desimal koma dan nilai kosong.
- Tabel sensor, grafik deret waktu, serta penanda data hilang.
- Imputasi data menggunakan interpolasi linier dan *moving average*.
- Evaluasi metode imputasi menggunakan simulasi masking sekitar 10%, RMSE, MAE, dan MAPE.
- Proyeksi muka air tanah empat langkah menggunakan regresi linier dari maksimal 30 titik terakhir.
- Klasifikasi risiko ke dalam empat tingkat: Rendah, Sedang, Tinggi, dan Ekstrem.
- Kalender heatmap risiko harian.
- Rekomendasi tindakan berdasarkan tingkat risiko.
- Halaman metodologi dan keterbatasan sistem.
- Fitur ekspor hasil analisis ke CSV.

## 3. Menjalankan Aplikasi Secara Lokal

### Persyaratan
- Node.js versi LTS
- Visual Studio Code
- Browser Google Chrome atau browser modern lainnya

### Langkah menjalankan
1. Ekstrak folder proyek PeatGuard.
2. Buka folder `peatguard` menggunakan Visual Studio Code.
3. Buka terminal pada folder proyek.
4. Instal dependensi dengan perintah:

   ```bash
   npm install
   ```

5. Jalankan aplikasi:

   ```bash
   npm run dev
   ```

6. Buka alamat lokal yang ditampilkan oleh Vite. Secara umum:

   ```text
   http://localhost:5173
   ```

## 4. Build Produksi

Untuk membuat build aplikasi:

```bash
npm run build
```

Untuk melihat hasil build secara lokal:

```bash
npm run preview
```

Hasil build produksi tersimpan pada folder `dist`.

## 5. Deploy ke GitHub dan Vercel

Repository GitHub proyek:

[https://github.com/nadiladf22/peatguard](https://github.com/nadiladf22/peatguard)

Website PeatGuard:

[https://peatguard-mwba.vercel.app](https://peatguard-mwba.vercel.app)

### Konfigurasi Vercel
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`
- **Environment Variables:** Tidak diperlukan untuk prototipe ini.

Aplikasi dapat diperbarui melalui repository GitHub yang terhubung dengan Vercel.

## 6. Aturan Klasifikasi Risiko

Klasifikasi risiko pada aplikasi menggunakan sistem skor berbasis aturan prototipe.

| Parameter | Kondisi | Skor |
|---|---|---:|
| Water Table | ≤ −0,4 m | +2 |
| Water Table | ≤ −0,6 m | +1 tambahan |
| Soil Moisture | < 40% | +1 |
| Soil Moisture | < 30% | +1 tambahan |
| Rainfall | < 1 mm | +1 |
| Temperature | ≥ 32°C | +1 |

### Tingkat Risiko

| Total Skor | Tingkat Risiko |
|---|---|
| 0–1 | Rendah |
| 2–3 | Sedang |
| 4 | Tinggi |
| ≥ 5 | Ekstrem |

Ambang variabel pendukung merupakan asumsi operasional untuk prototipe akademik, bukan ambang regulasi. Rekomendasi tindakan pada aplikasi bersifat edukatif.

## 7. Ringkasan Evaluasi

Evaluasi metode imputasi dihitung secara otomatis di browser berdasarkan dataset yang dimuat.

Evaluasi menggunakan pemilihan acak deterministik dengan seed tetap, yaitu sekitar 10% nilai yang diketahui pada setiap variabel. Penggunaan seed tetap memungkinkan hasil evaluasi direproduksi.

Metrik evaluasi yang digunakan:
- **RMSE (Root Mean Square Error):** Akar dari rata-rata kuadrat selisih antara nilai prediksi dan nilai aktual.
- **MAE (Mean Absolute Error):** Mengukur rata-rata kesalahan absolut.
- **MAPE (Mean Absolute Percentage Error):** Mengukur kesalahan persentase absolut. Nilai aktual nol tidak dimasukkan dalam perhitungan MAPE.

Hasil evaluasi dapat dilihat pada menu Data Sensor. Nilai metrik digunakan untuk membandingkan kinerja metode imputasi pada data uji.

## 8. Keterbatasan Sistem

- Regresi linier sederhana hanya digunakan sebagai baseline untuk proyeksi tren jangka pendek.
- Aturan klasifikasi risiko merupakan prototipe dan belum menggantikan model PFVI yang tervalidasi.
- Aplikasi belum menggunakan data cuaca real-time.
- Keakuratan sistem bergantung pada kualitas data dan verifikasi sensor.
- Hasil aplikasi tidak menggantikan inspeksi lapangan atau keputusan lembaga berwenang.
- Dataset Sabangau digunakan sebagai data pengamatan untuk keperluan tugas akademik.

## 9. Referensi

- Peraturan Pemerintah Republik Indonesia Nomor 57 Tahun 2016.
- Mahdiyasa et al. (2025). *Ecological Informatics*. DOI: [10.1016/j.ecoinf.2025.103532](https://doi.org/10.1016/j.ecoinf.2025.103532).
- Taufik et al. (2022). *Agricultural and Forest Meteorology*.
- Syam’ani (2025). *Pemrosesan Citra Penginderaan Jauh Berbasis Python dan Google Earth Engine*. Vol. 1. ULM Press.
- Dataset `sabangau_sample.csv`, berisi 192 pengamatan harian lahan gambut Sabangau.

## 10. Disclaimer

PeatGuard merupakan prototipe akademik untuk keperluan pembelajaran dan evaluasi UAS. Aplikasi ini bukan sistem peringatan dini kebakaran lahan gambut resmi dan tidak digunakan sebagai pengganti keputusan pihak berwenang.

## 11. Tangkapan Layar

### Kalender Risiko
![Kalender Risiko](Dokumentasi_Pengujian_PeatGuard/01_Kalender_Risiko.png)
![Detail Kalender](Dokumentasi_Pengujian_PeatGuard/02_Kalender_Risiko_Lanjutan.png)

### Data Sensor dan Evaluasi
![Data Sensor](Dokumentasi_Pengujian_PeatGuard/03_Data_Sensor.png)
![Evaluasi Akurasi](Dokumentasi_Pengujian_PeatGuard/04_Evaluasi_Akurasi.png)

### Metodologi
![Metodologi](Dokumentasi_Pengujian_PeatGuard/05_Halaman_Methodology.png)

### Grafik
![Water Table](Dokumentasi_Pengujian_PeatGuard/06_Grafik_Water_Table.png)
![Temperature](Dokumentasi_Pengujian_PeatGuard/07_Grafik_Temperature.png)
![Soil Moisture](Dokumentasi_Pengujian_PeatGuard/08_Grafik_Soil_Moisture.png)
![Rainfall](Dokumentasi_Pengujian_PeatGuard/09_Grafik_Rainfall.png)
