// ============================================================================
// KONFIGURASI UTAMA & DAFTAR MENU (js/config.js)
// Untuk menambah menu baru: tambahkan 1 objek ke APP_MENUS di bawah ini,
// lalu buat file modulnya di js/modules/ dan daftarkan di index.html & js/app.js.
// ============================================================================
const STORAGE_KEY = 'ack_partners_db_v2';
const SHEET_URL_KEY = 'ack_partners_sheet_url_v1';

const DEFAULT_ROLE_PERMISSIONS = {
  managing_partner: { label: 'Managing Partner', tabs: ['dashboard','team','clients','matters','legal_analysis','schedule','time','billing','legal_channel','sworn_translator','digital_archive','accounts'], canEdit: true, canDelete: true, canBilling: true, canManageAccounts: true },
  admin:            { label: 'Administrator',    tabs: ['dashboard','team','clients','matters','legal_analysis','schedule','time','billing','legal_channel','sworn_translator','digital_archive','accounts'], canEdit: true, canDelete: true, canBilling: true, canManageAccounts: true },
  partner:          { label: 'Partner',          tabs: ['dashboard','team','clients','matters','legal_analysis','schedule','time','billing','legal_channel','sworn_translator','digital_archive'],           canEdit: true, canDelete: false, canBilling: true, canManageAccounts: false },
  senior_associate: { label: 'Senior Associate', tabs: ['dashboard','team','clients','matters','legal_analysis','schedule','time','legal_channel','sworn_translator','digital_archive'],                     canEdit: true, canDelete: false, canBilling: false, canManageAccounts: false },
  associate:        { label: 'Associate',        tabs: ['dashboard','team','clients','matters','legal_analysis','schedule','time','legal_channel','sworn_translator','digital_archive'],                     canEdit: true, canDelete: false, canBilling: false, canManageAccounts: false },
  paralegal:        { label: 'Paralegal',        tabs: ['dashboard','team','schedule','time','sworn_translator','digital_archive'],                                                                          canEdit: false, canDelete: false, canBilling: false, canManageAccounts: false },
  finance:          { label: 'Finance & Billing',tabs: ['dashboard','clients','matters','time','billing','sworn_translator','digital_archive'],                                                               canEdit: true, canDelete: false, canBilling: true, canManageAccounts: false }
};

const ALL_TABS_LIST = [
  { id: 'dashboard',        label: 'Dashboard' },
  { id: 'team',             label: 'Tim Advocat' },
  { id: 'clients',          label: 'Klien & Cek Konflik' },
  { id: 'matters',          label: 'Daftar Perkara' },
  { id: 'legal_analysis',   label: 'Analisis Hukum & Somasi' },
  { id: 'schedule',         label: 'Sidang & Tugas' },
  { id: 'time',             label: 'Time & Expenses' },
  { id: 'billing',          label: 'Invoice & Pembayaran' },
  { id: 'legal_channel',    label: 'Kanal Hukum' },
  { id: 'sworn_translator', label: 'Translator Dokumen' },
  { id: 'digital_archive',  label: 'Arsip Digital' },
  { id: 'accounts',         label: 'Akun & Peran' }
];


const TAB_META = {
  dashboard:        ['Dashboard', 'Ringkasan operasional, perkara aktif, jadwal sidang, dan arus kas firma hukum'],
  team:             ['Tim Advocat', 'Direktori advokat PERADI dan utilisasi jam kerja'],
  clients:          ['Klien & Cek Konflik Kepentingan', 'Direktori klien korporasi/perorangan serta skrining konflik wajib'],
  matters:          ['Daftar Perkara', 'Kelola perkara litigasi, korporasi, PHI, arbitrase BANI, dan HKI'],
  legal_analysis:   ['Analisis Hukum & Pembuat Somasi', 'Analisis sumber hukum terkini, yurisprudensi MA, argumentasi hukum otomatis, dan draf somasi siap edit & unduh'],
  schedule:         ['Jadwal Sidang, Tenggat & Tugas', 'Kalender persidangan pengadilan, tenggat statutori, dan penugasan tim'],
  time:             ['Time Tracking & Pengeluaran', 'Pencatatan jam kerja advokat (billable/non-billable) dan biaya perkara'],
  billing:          ['Invoice & Pembayaran', 'Penerbitan tagihan PPN 11% / PPh 23 serta pelacakan piutang klien'],
  legal_channel:    ['Kanal Hukum — ACK Legal Suite', 'Analisis Kasus Berbasis AI, Generator Surat Profesional, Sumber Hukum Terkait, Pleidoi Advanced, Kalkulator Waris KHI & Yurisprudensi'],
  sworn_translator: ['Translator Dokumen', 'Alih bahasa dokumen Word (.docx) & PDF dengan susunan tetap dan KOP Surat (Header/Footer) terlindungi'],
  digital_archive:  ['Arsip Digital Multi-Format', 'Penyimpanan terpadu PDF, Word, Excel, PPT, Foto/Scan, Audio, Video & Cloud untuk Manajemen, Advokat & Klien'],
  accounts:         ['Pengelolaan Akun & Pembagian Peran', 'Kelola akun pengguna, kata sandi, status aktif, dan hak akses berbasis peran (RBAC)']
};


const APP_MENUS = [
  { id: 'dashboard',        label: 'Dashboard',               icon: 'layout-dashboard' },
  { id: 'team',             label: 'Tim Advocat',             icon: 'users' },
  { id: 'clients',          label: 'Klien & Cek Konflik',     icon: 'building-2' },
  { id: 'matters',          label: 'Daftar Perkara',          icon: 'briefcase' },
  { id: 'legal_analysis',   label: 'Analisis Hukum & Somasi', icon: 'scale' },
  { id: 'schedule',         label: 'Sidang & Tugas',          icon: 'calendar-clock' },
  { id: 'time',             label: 'Time & Expenses',         icon: 'clock' },
  { id: 'billing',          label: 'Invoice & Pembayaran',    icon: 'receipt' },
  { id: 'legal_channel',    label: 'Kanal Hukum',             icon: 'book-marked' },
  { id: 'sworn_translator', label: 'Translator Dokumen',      icon: 'languages' },
  { id: 'digital_archive',  label: 'Arsip Digital',           icon: 'archive' },
  { id: 'accounts',         label: 'Akun & Peran',            icon: 'shield' }
];
