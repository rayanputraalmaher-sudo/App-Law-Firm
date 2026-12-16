// ============================================================================
// KONFIGURASI UTAMA & DAFTAR MENU (js/config.js)
// Untuk menambah menu baru: tambahkan 1 objek ke APP_MENUS di bawah ini,
// lalu buat file modulnya di js/modules/ dan daftarkan di index.html & js/app.js.
// ============================================================================
const STORAGE_KEY = 'ack_partners_db_v2';
const SHEET_URL_KEY = 'ack_partners_sheet_url_v1';

const DEFAULT_ROLE_PERMISSIONS = {
  managing_partner: { label: 'Managing Partner', tabs: ['dashboard','matters','clients','digital_archive','legal_analysis','legal_channel','sworn_translator','schedule','time','billing','team','accounts'], canEdit: true, canDelete: true, canBilling: true, canManageAccounts: true },
  admin:            { label: 'Administrator',    tabs: ['dashboard','matters','clients','digital_archive','legal_analysis','legal_channel','sworn_translator','schedule','time','billing','team','accounts'], canEdit: true, canDelete: true, canBilling: true, canManageAccounts: true },
  partner:          { label: 'Partner',          tabs: ['dashboard','matters','clients','digital_archive','legal_analysis','legal_channel','sworn_translator','schedule','time','billing','team'],           canEdit: true, canDelete: false, canBilling: true, canManageAccounts: false },
  senior_associate: { label: 'Senior Associate', tabs: ['dashboard','matters','clients','digital_archive','legal_analysis','legal_channel','sworn_translator','schedule','time','team'],                     canEdit: true, canDelete: false, canBilling: false, canManageAccounts: false },
  associate:        { label: 'Associate',        tabs: ['dashboard','matters','clients','digital_archive','legal_analysis','legal_channel','sworn_translator','schedule','time','team'],                     canEdit: true, canDelete: false, canBilling: false, canManageAccounts: false },
  paralegal:        { label: 'Paralegal',        tabs: ['dashboard','matters','digital_archive','sworn_translator','schedule','time','team'],                               canEdit: false, canDelete: false, canBilling: false, canManageAccounts: false },
  finance:          { label: 'Finance & Billing',tabs: ['dashboard','matters','clients','digital_archive','sworn_translator','time','billing'],                           canEdit: true, canDelete: false, canBilling: true, canManageAccounts: false }
};

const ALL_TABS_LIST = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'matters', label: 'Perkara' },
  { id: 'clients', label: 'Klien' },
  { id: 'digital_archive', label: 'Arsip Digital' },
  { id: 'legal_analysis', label: 'Analisis & Somasi' },
  { id: 'legal_channel', label: 'Kanal Hukum' },
  { id: 'sworn_translator', label: 'Terjemahan Resmi & Sworn Draft' },
  { id: 'schedule', label: 'Sidang & Tugas' },
  { id: 'time', label: 'Time & Biaya' },
  { id: 'billing', label: 'Invoice' },
  { id: 'team', label: 'Tim & Dokumen' },
  { id: 'accounts', label: 'Akun & Peran' }
];


const TAB_META = {
  dashboard: ['Dashboard Eksekutif', 'Ringkasan operasional, perkara aktif, jadwal sidang, dan arus kas firma hukum'],
  matters: ['Perkara & Proyek Hukum', 'Kelola perkara litigasi, korporasi, PHI, arbitrase BANI, dan HKI'],
  clients: ['Klien & Cek Konflik Kepentingan', 'Direktori klien korporasi/perorangan serta skrining konflik wajib'],
  digital_archive: ['Arsip Digital Multi-Format', 'Penyimpanan terpadu PDF, Word, Excel, PPT, Foto/Scan, Audio, Video & Cloud untuk Manajemen, Advokat & Klien'],
  legal_analysis: ['Analisis Hukum & Pembuat Somasi', 'Analisis sumber hukum terkini, yurisprudensi MA, argumentasi hukum otomatis, dan draf somasi siap edit & unduh'],
  legal_channel: ['Kanal Hukum — ACK Legal Suite', 'Analisis Kasus Berbasis AI, Generator Surat Profesional, Sumber Hukum Terkait, Pleidoi Advanced, Kalkulator Waris KHI & Yurisprudensi'],
  sworn_translator: ['Terjemahan Resmi & Sworn Draft', 'Alih bahasa dokumen Word (.docx) & PDF dengan susunan tetap dan KOP Surat (Header/Footer) terlindungi'],
  schedule: ['Jadwal Sidang, Tenggat & Tugas', 'Kalender persidangan pengadilan, tenggat statutori, dan penugasan tim'],
  time: ['Time Tracking & Pengeluaran', 'Pencatatan jam kerja advokat (billable/non-billable) dan biaya perkara'],
  billing: ['Invoice & Pembayaran', 'Penerbitan tagihan PPN 11% / PPh 23 serta pelacakan piutang klien'],
  team: ['Tim Advokat & Registri Dokumen', 'Direktori advokat PERADI, utilisasi jam kerja, dan arsip dokumen'],
  accounts: ['Pengelolaan Akun & Pembagian Peran', 'Kelola akun pengguna, kata sandi, status aktif, dan hak akses berbasis peran (RBAC)']
};


const APP_MENUS = [
  { id: 'dashboard', label: 'Dashboard Eksekutif', icon: 'layout-dashboard' },
  { id: 'matters',   label: 'Perkara & Proyek',     icon: 'briefcase' },
  { id: 'clients',   label: 'Klien & Cek Konflik',  icon: 'building-2' },
  { id: 'digital_archive', label: 'Arsip Digital',    icon: 'archive' },
  { id: 'legal_analysis', label: 'Analisis Hukum & Somasi', icon: 'scale' },
  { id: 'legal_channel',  label: 'Kanal Hukum',       icon: 'book-marked' },
  { id: 'sworn_translator', label: 'Terjemahan Resmi & Sworn Draft', icon: 'languages' },
  { id: 'schedule',  label: 'Sidang & Tugas',       icon: 'calendar-clock' },
  { id: 'time',      label: 'Time & Expenses',      icon: 'clock' },
  { id: 'billing',   label: 'Invoice & Pembayaran', icon: 'receipt' },
  { id: 'team',      label: 'Tim Advokat & Dokumen',icon: 'users' },
  { id: 'accounts',  label: 'Akun & Peran',         icon: 'shield' }
];
