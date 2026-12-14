# Panduan Arsitektur Modular — ACK Law Firm & Portal Klien

Proyek ini sudah dipecah menjadi file-file modular yang ringan sehingga Anda dapat menambah menu, mengubah fitur, atau memperbarui tampilan tanpa perlu menyentuh seluruh isi `index.html` atau `portal.html`.

## Struktur Folder
- `index.html` — Kerangka utama Aplikasi Manajemen Firma Hukum
- `portal.html` — Kerangka utama Portal Klien
- `OneSignalSDKWorker.js` — Service Worker push notification
- `assets/logo.png`, `assets/styles.css`, `assets/tailwind-config.js` — Logo, tema warna Navy & Gold, dan CSS bersama
- `js/config.js` — Pengaturan daftar menu (`APP_MENUS`), izin peran (`DEFAULT_ROLE_PERMISSIONS`), dan kunci penyimpanan
- `js/store.js` — Database lokal, data awal (*seed*), dan fungsi bantu (`fmtIDR`, `esc`, dll.)
- `js/notifications.js` — OneSignal Push, Mode Standby & Pusat Notifikasi
- `js/sheets.js` — Sinkronisasi Google Sheets Live & Kode Apps Script
- `js/auth.js` — Login, Logout & hak akses peran
- `js/app.js` — Router tab, modal, dan pengikat event
- `js/modules/` — Masing-masing fitur dalam 1 file terpisah:
  - `dashboard.js`, `matters.js`, `clients.js`, `schedule.js`, `time.js`, `billing.js`, `team.js`, `accounts.js`
- `js/portal/` — Modul khusus Portal Klien:
  - `portal-store.js`, `portal-notifications.js`, `portal-views.js`, `portal-app.js`

## Cara Menambah Menu Baru di Aplikasi Firma (3 Langkah)
1. **Buat file modul baru** di `js/modules/laporan.js`:
   ```javascript
   function renderLaporan() {
     return `<div class="bg-white rounded-xl border border-slate-200 p-6">
       <h2 class="font-bold text-lg text-navy-900">Laporan Keuangan</h2>
       <p class="text-sm text-slate-600 mt-1">Isi fitur baru Anda di sini.</p>
     </div>`;
   }
   ```
2. **Daftarkan menu di `js/config.js`** pada bagian `APP_MENUS` (dan tambahkan `'laporan'` ke `DEFAULT_ROLE_PERMISSIONS` bila perlu):
   ```javascript
   { id: 'laporan', label: 'Laporan Keuangan', icon: 'bar-chart-3' }
   ```
3. **Muat skripnya di `index.html`** (sebelum `<script src="js/app.js"></script>`) dan daftarkan di `MODULE_RENDERERS` dalam `js/app.js`:
   ```html
   <script src="js/modules/laporan.js"></script>
   ```
   ```javascript
   // di js/app.js -> MODULE_RENDERERS
   laporan: renderLaporan
   ```
