Project Title : Kalkulator Musfa

Description :
Tujuan
- Membangun kalkulator web ringan untuk perhitungan dasar harian langsung di browser.

Latar Belakang & Masalah
- Kebutuhan kalkulasi cepat tanpa instalasi aplikasi.
- Banyak contoh kalkulator online berat/beriklan; dibutuhkan versi ringan & tanpa koneksi.

Pendekatan
- Aplikasi statik satu halaman (HTML, CSS, JS murni).
- State kalkulator dikelola di script.js (operand, operator, chaining).
- Tanpa backend dan tanpa routing → sesuai kategori Simple Application.

Technologies Used :

HTML5 + CSS3 (Grid)
- Struktur semantik, layout rapi, fokus ring & aksesibilitas dasar.

Vanilla JavaScript
- Memenuhi ketentuan Simple Application (no framework).
- Kontrol penuh DOM & event; footprint kecil; cepat di-load.

Static Hosting (Netlify/Vercel/Firebase)
- Deploy mudah; CDN cepat; cocok untuk halaman statik.

(Opsional Dev Tools)
- Linting/format (VS Code + Prettier/ESLint lokal) untuk kualitas kode.

Features :
- Operasi dasar: + − × ÷
- Desimal: tombol .
- Persen (%): sesuai praktik kalkulator umum
- ± (ubah tanda)
- C/AC: Clear entry vs All clear (kontekstual)
- = (sama dengan)
- Chained operations (berantai tanpa harus = tiap langkah)
- Keyboard support: 0–9 . + - * / Enter = Backspace Esc %
- Aksesibilitas: aria-live untuk pembacaan layar, label tombol
- Handling floating point: pembulatan wajar (hindari 0.30000004)
