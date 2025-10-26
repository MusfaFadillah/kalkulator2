# Kalkulator Sederhana — HTML • CSS • JavaScript (Vanilla)

> Aplikasi kalkulator web ringan untuk perhitungan dasar langsung di browser. **Tanpa backend** dan **tanpa routing** (sesuai kategori *Simple Application*).

**Demo (Deployment):** `https://kalkulatormusfa2.netlify.app/`
**Repository:** `https://github.com/MusfaFadillah/kalkulator2/`

---

## Deskripsi / Project Overview

**Tujuan.** Membangun kalkulator web sederhana yang cepat, ringan, dan mudah diakses untuk kebutuhan perhitungan sehari-hari tanpa perlu instalasi atau koneksi ke layanan pihak ketiga.

**Latar belakang.** Banyak kalkulator online yang berat atau penuh distraksi (iklan/telemetri). Untuk tugas *Simple Application*, diperlukan solusi **statik** berbasis **vanilla JS** yang fokus pada logika/UX dasar, tanpa backend dan tanpa routing.

**Pendekatan.**

* Satu halaman: `index.html` + `style.css` + `script.js`.
* **State kalkulator** dikelola di JavaScript (operand pertama, operator aktif, kontrol overwrite, dsb.).
* **Chained operations** (berantai) seperti kalkulator fisik pada umumnya.
* Penanganan **floating-point** (pembulatan wajar) agar hasil seperti `0.1 + 0.2` tampil **0.3**.
* Aksesibilitas dasar (`aria-live`, label tombol) & dukungan **keyboard**.

---

## Technologies Used (dan Alasan)

* **HTML5 + CSS3 (Grid/Flex)** — Struktur semantik, layout responsif, fokus ring yang jelas untuk aksesibilitas.
* **JavaScript murni (Vanilla JS)** — Sesuai ketentuan *Simple Application* (tanpa framework/bundler); kontrol penuh DOM & event; ukuran kecil & cepat dimuat.
* **Static hosting**: Netlify / Vercel / Firebase — Deploy cepat untuk situs statik, CDN global, URL publik mudah dibagikan.

> Tidak ada framework, library eksternal, atau backend yang dilibatkan agar tetap patuh pada kriteria tugas.

---

## Features

* **Operasi dasar:** `+`, `−`, `×`, `÷`
* **Desimal:** tombol `.`
* **Persen `%`:**

  * Pada `+ / −`: `second = first × (second/100)` → contoh `200 + 10% = 220`
  * Pada `× / ÷`: `second = second / 100`
* **Ubah tanda `±`**
* **C/AC kontekstual:**

  * **C** = *clear entry* (menghapus entri aktif)
  * **AC** = *all clear* (reset penuh state & display)
* **Sama dengan `=`**
* **Chained operations:** menekan operator berikutnya otomatis menghitung hasil sebelumnya lebih dulu.
* **Handling floating-point:** pembulatan wajar (hindari hasil seperti `0.3000000004`).
* **Keyboard support:**

  * Angka `0–9`, titik `.`
  * Operator: `+`, `-`, `*`, `/`
  * Eksekusi: `Enter` atau `=`
  * Edit/Reset: `Backspace` (hapus digit), `Esc/Delete` (AC)
  * `%` untuk persen
* **Aksesibilitas dasar:** `aria-live` untuk layar baca, label tombol yang deskriptif.

---

## Struktur Proyek

```
/ (root)
├─ index.html    # markup & display kalkulator + About modal
├─ style.css     # tema gelap, grid keypad, fokus/aksesibilitas
└─ script.js     # logika kalkulator, state machine, keyboard
```

---

## Setup Instructions

> Proyek ini **statik**. Kamu bisa langsung buka `index.html` di browser modern.
> Opsi lain: jalankan server statik lokal untuk pengalaman yang lebih konsisten.

### 1) Buka langsung

1. Unduh/clone repo.
2. Klik dua kali `index.html` → terbuka di browser.

### 2) Jalankan server statik (opsional)

Menggunakan **VS Code + Live Server** (ekstensi) atau Node:

```bash
# contoh dengan npx serve (opsional)
npx serve .
# lalu buka URL yang ditampilkan (mis. http://localhost:3000)
```

### 3) Deployment (pilih salah satu)

* **Netlify**: drag-and-drop folder repo ke Netlify atau hubungkan ke GitHub → pilih root → deploy.
* **Vercel**: “New Project” → import repo GitHub → *Framework = Other/Static* → deploy (output root).
* **Firebase Hosting**: `firebase init hosting` → pilih folder root → `firebase deploy`.

---

## Cara Kerja (Ringkas)

* **State utama:**

  * `first` (operand pertama), `operator` (add/subtract/multiply/divide), `overwrite` (apakah input berikutnya menimpa display), `lastKeyType` (digit/operator/equals/action).
* **Alur dasar:**

  1. Input digit → render ke display.
  2. Pilih operator → simpan `first` & operator; tampilkan sub-display.
  3. Input operand kedua → `=` → `compute()` → hasil.
  4. Tekan operator lain → *chaining* (hitung hasil lama dulu).
* **Keandalan:** guard pembagian 0 → tampilkan `Error` & reset aman; pembulatan hasil untuk mengurangi noise float.

---

## AI Support Explanation (IBM Granite)

**Ruang lingkup (dev-only).**

* *Scaffolding ringan* (kerangka fungsi & komentar JSDoc).
* *Refactor & review* (penamaan variabel, penyederhanaan fungsi).
* *Dokumentasi* (draf awal README & checklist uji manual).

**Batasan & Kepatuhan.**

* **Tidak ada AI di runtime / produk akhir.**
* Tidak ada import/dependensi AI, tidak ada panggilan API AI di kode produksi.

**Verifikasi “No AI at runtime”.**
Jalankan pencarian string sederhana pada repo:

```bash
grep -Rin "ai\|granite\|openai\|model" .
# Harusnya tidak ada hasil pada file runtime (HTML/CSS/JS),
# kecuali jika kata tersebut ada di README/AI_USAGE.md.
```

**Dampak nyata (selama pengembangan).**

* Percepatan setup & konsistensi komentar (~30–40%).
* Kode lebih rapi (penamaan & pemisahan fungsi).
* (Opsional) Catatan singkat di `AI_USAGE.md` berisi prompt ringkas & file yang terdampak.
