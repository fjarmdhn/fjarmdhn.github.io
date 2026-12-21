# CV builder

Satu sumber isi CV (ID + EN) menghasilkan PDF dan Word.

| File | Fungsi |
|---|---|
| `content.mjs` | Satu-satunya sumber teks CV (profil, pengalaman, skill, portofolio, pendidikan) untuk `id` dan `en`. Edit teks **hanya di sini**. |
| `build.mjs` | Membuat PDF (ID + EN) lewat Edge headless. |
| `build-docx.mjs` | Membuat Word `.docx` (ID + EN) dengan paket `docx`. |

## Dua varian

| Varian | Email | No. HP | Format | Tujuan |
|---|---|---|---|---|
| **public** | `mfajarramadhan211+portfolio@gmail.com` | tidak ada | PDF | `web/public/cv/`, dipakai tombol download di situs, ikut repo |
| **apply** | `mfajarramadhan211@gmail.com` | dari `CV_PHONE` | PDF dan DOCX | folder `CV_APPLY_DIR`, **di luar repo**, untuk melamar kerja |

Alias `+portfolio` sengaja dipakai di versi publik (tidak membuka nomor HP, mudah melacak spam). Versi apply memakai email asli dan nomor HP.

## Persiapan

```bash
cd web
npm install
```

PDF butuh Microsoft Edge di `C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe` (path ada di `build.mjs`). DOCX tidak butuh Edge.

## Perintah

```bash
# PDF publik -> web/public/cv/ (tanpa env)
npm run cv

# PDF apply + varian publik sekaligus
CV_APPLY_DIR="C:/Users/bedev/Documents/CV" CV_PHONE="+62 812-xxxx-xxxx" npm run cv

# Word apply (ID + EN)
CV_APPLY_DIR="C:/Users/bedev/Documents/CV" CV_PHONE="+62 812-xxxx-xxxx" npm run cv:docx
```

Di PowerShell, set env dulu:

```powershell
$env:CV_APPLY_DIR = "C:/Users/bedev/Documents/CV"; $env:CV_PHONE = "+62 812-xxxx-xxxx"; npm run cv:docx
```

Keluaran: `CV-Muhamad-Fajar-Ramadhan-ID|EN.pdf` dan `.docx`.

## Env

| Variabel | Dipakai oleh | Arti |
|---|---|---|
| `CV_APPLY_DIR` | `build.mjs`, `build-docx.mjs` | Folder keluaran varian apply. Sebaiknya di luar repo. |
| `CV_PHONE` | `build.mjs`, `build-docx.mjs` | Nomor HP yang dicetak di header. Tanpa ini varian apply dilewati. |
| `CV_KEEP_HTML` | `build.mjs` | Folder opsional untuk menyimpan HTML sumber PDF (debug layout). |

`build-docx.mjs` tidak menulis apa pun kalau `CV_APPLY_DIR` atau `CV_PHONE` kosong, jadi nomor HP tidak mungkin ikut ke repo secara tidak sengaja.

## Alur ubah isi CV

1. Edit teks di `content.mjs` (ID dan EN, jaga agar tetap sinkron).
2. Pastikan teks yang sama di situs (`web/src/data/profile.ts`) tetap selaras.
3. Jalankan `npm run cv` untuk memperbarui PDF publik, lalu commit hasilnya di `web/public/cv/`.
4. Untuk melamar, jalankan `npm run cv` dan `npm run cv:docx` dengan env di atas.

## Catatan layout

- **PDF:** dipaksa 1 halaman A4 (`overflow:hidden`). Kalau teks bertambah dan terpotong, pangkas teks atau kecilkan font di `css` pada `build.mjs`.
- **DOCX:** A4, margin 13 mm atas/bawah dan 15 mm kiri/kanan, font Calibri, tanpa tabel (ramah ATS dan mudah diedit). Tanggal rata kanan lewat tab stop. Nomor HP dan email jadi link `tel:` dan `mailto:`. Saat teks bertambah, cek jumlah halaman di Word karena tidak ada pemotongan otomatis.
- Font Segoe UI (PDF) dan Calibri (DOCX) berbeda, jadi pemotongan baris bisa sedikit berbeda antar format.
