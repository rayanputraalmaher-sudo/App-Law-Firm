// ============================================================================
// PENYIMPANAN DATA LOKAL & FUNGSI BANTU (js/store.js)
// ============================================================================
function getSeedData() {
  return {
    users: [
      { id: 1, staffId: 1, name: 'Ahmad Cecep Komarudin', username: 'ahmad.cecep', email: 'ahmad.cecep@acklawfirm.co.id', password: 'ack2026', role: 'managing_partner', isActive: true },
      { id: 2, staffId: 2, name: 'Ubaidilah', username: 'ubaidilah', email: 'ubaidilah@acklawfirm.co.id', password: 'ack2026', role: 'partner', isActive: true },
      { id: 3, staffId: 3, name: 'Kevin Halim', username: 'kevin.halim', email: 'kevin.halim@ackpartners.co.id', password: 'ack2026', role: 'partner', isActive: true },
      { id: 4, staffId: 4, name: 'Nadia Larasati Putri', username: 'nadia.putri', email: 'nadia.putri@ackpartners.co.id', password: 'ack2026', role: 'senior_associate', isActive: true },
      { id: 5, staffId: 5, name: 'Bagas Pratama', username: 'bagas.pratama', email: 'bagas.pratama@ackpartners.co.id', password: 'ack2026', role: 'associate', isActive: true },
      { id: 6, staffId: 6, name: 'Sinta Dewi', username: 'sinta.dewi', email: 'sinta.dewi@ackpartners.co.id', password: 'ack2026', role: 'paralegal', isActive: true },
      { id: 7, staffId: 7, name: 'Hendra Gunawan', username: 'hendra.gunawan', email: 'hendra.gunawan@ackpartners.co.id', password: 'ack2026', role: 'finance', isActive: true }
    ],
    lawyers: [
      { id: 1, code: 'ACK-EMP-001', name: 'Ahmad Cecep Komarudin, S.H., M.H.', title: 'Managing Partner', nia: '12.04512', spec: 'Litigasi Komersial & Arbitrase', phone: '+62-811-9001-101', rate: 5500000, targetHrs: 120, status: 'active' },
      { id: 2, code: 'ACK-EMP-002', name: 'Ubaidilah, S.H.', title: 'Senior Partner', nia: '14.08821', spec: 'Korporasi, M&A & Pasar Modal', phone: '+62-811-9001-102', rate: 4500000, targetHrs: 130, status: 'active' },
      { id: 3, code: 'ACK-EMP-003', name: 'Kevin Halim, S.H., M.Kn.', title: 'Partner', nia: '16.10234', spec: 'HKI, Teknologi & Ketenagakerjaan', phone: '+62-812-8800-203', rate: 3800000, targetHrs: 140, status: 'active' },
      { id: 4, code: 'ACK-EMP-004', name: 'Nadia Larasati Putri, S.H.', title: 'Senior Associate', nia: '19.03319', spec: 'Litigasi Perdata & PKPU/Kepailitan', phone: '+62-813-7700-304', rate: 2750000, targetHrs: 150, status: 'active' },
      { id: 5, code: 'ACK-EMP-005', name: 'Bagas Pratama, S.H.', title: 'Associate', nia: '22.09145', spec: 'Hukum Perusahaan & Ketenagakerjaan', phone: '+62-815-6600-405', rate: 1850000, targetHrs: 160, status: 'active' },
      { id: 6, code: 'ACK-EMP-006', name: 'Sinta Dewi, S.H.', title: 'Senior Paralegal', nia: '-', spec: 'Riset Hukum & Administrasi Pengadilan', phone: '+62-817-5500-506', rate: 950000, targetHrs: 160, status: 'active' },
      { id: 7, code: 'ACK-EMP-007', name: 'Hendra Gunawan, S.E.', title: 'Finance & Billing Manager', nia: '-', spec: 'Keuangan & Perpajakan Firma', phone: '+62-818-4400-607', rate: 0, targetHrs: 0, status: 'active' }
    ],
    clients: [
      { id: 1, code: 'CL-2026-001', type: 'corporate', name: 'PT Nusantara Energi Mandiri Tbk', npwp: '01.234.567.8-011.000', industry: 'Energi & Pertambangan', email: 'legal@nusantaraenergi.co.id', phone: '+62-21-5790-1122', city: 'Jakarta Selatan', isRetainer: true, retainerFee: 75000000, status: 'active' },
      { id: 2, code: 'CL-2026-002', type: 'corporate', name: 'PT Fintech Karya Bersama', npwp: '02.876.543.2-012.000', industry: 'Teknologi Finansial', email: 'compliance@fintechkarya.id', phone: '+62-21-2988-3344', city: 'Jakarta Selatan', isRetainer: false, retainerFee: 0, status: 'active' },
      { id: 3, code: 'CL-2026-003', type: 'corporate', name: 'PT Graha Properti Sentosa', npwp: '03.445.667.8-021.000', industry: 'Properti & Konstruksi', email: 'corpsec@grahaproperti.co.id', phone: '+62-21-5366-7788', city: 'Jakarta Barat', isRetainer: false, retainerFee: 0, status: 'active' },
      { id: 4, code: 'CL-2026-004', type: 'individual', name: 'Bapak Hendrawan Wijoyo', npwp: '45.678.901.2-015.000', industry: 'Pemegang Saham', email: 'hendrawan.wijoyo@gmail.com', phone: '+62-811-1223-344', city: 'Jakarta Selatan', isRetainer: false, retainerFee: 0, status: 'active' },
      { id: 5, code: 'CL-2026-005', type: 'corporate', name: 'PT Agro Makmur Sejahtera', npwp: '04.112.233.4-051.000', industry: 'Agribisnis & Perkebunan', email: 'legal@agromakmur.co.id', phone: '+62-21-3900-5566', city: 'Jakarta Pusat', isRetainer: true, retainerFee: 50000000, status: 'active' }
    ],
    conflicts: [
      { id: 1, clientId: 1, opposingParty: 'PT Batu Bara Prima', relatedParties: 'Direksi PT Batu Bara Prima, Bank Mandiri', checkedById: 4, date: '2026-09-10', result: 'clear', notes: 'Tidak ada keterwakilan pihak lawan dalam 5 tahun terakhir.' },
      { id: 2, clientId: 2, opposingParty: 'Sdr. Antonius Wibowo', relatedParties: 'Serikat Pekerja Fintech', checkedById: 5, date: '2026-10-02', result: 'clear', notes: 'Bersih, tidak ada benturan kepentingan.' },
      { id: 3, clientId: 3, opposingParty: 'PT Konstruksi Jaya Abadi', relatedParties: 'Subkontraktor Proyek Tower B', checkedById: 4, date: '2026-10-20', result: 'clear', notes: 'Clear setelah verifikasi daftar klien aktif & non-aktif.' },
      { id: 4, clientId: 4, opposingParty: 'PT Mitra Investama', relatedParties: 'Komisaris Utama PT Mitra Investama', checkedById: 1, date: '2026-11-01', result: 'clear', notes: 'Tidak ada hubungan hukum dengan PT Mitra Investama.' },
      { id: 5, clientId: 5, opposingParty: 'CV Makmur Agroindo', relatedParties: 'DJKI Kemenkumham', checkedById: 3, date: '2026-11-15', result: 'clear', notes: 'Clear untuk pendaftaran dan oposisi merek.' }
    ],
    matters: [
      { id: 1, number: 'ACK-2026-LIT-001', title: 'Gugatan Wanprestasi Kontrak Pasokan Batubara', clientId: 1, practiceArea: 'Litigasi Perdata & Niaga', leadPartnerId: 1, billingType: 'hourly', fixedFee: 0, estValue: 18500000000, status: 'active', openDate: '2026-09-15', forum: 'PN Jakarta Selatan', registerNo: '412/Pdt.G/2026/PN Jkt.Sel', opposingParty: 'PT Batu Bara Prima' },
      { id: 2, number: 'ACK-2026-CORP-002', title: 'Legal Due Diligence & Akuisisi 60% Saham PT PayTech', clientId: 2, practiceArea: 'Korporasi, M&A & Pasar Modal', leadPartnerId: 2, billingType: 'fixed_fee', fixedFee: 350000000, estValue: 45000000000, status: 'active', openDate: '2026-10-05', forum: 'Non-Litigasi (OJK & Kemenkumham)', registerNo: '-', opposingParty: 'Pemegang Saham Eksisting PT PayTech' },
      { id: 3, number: 'ACK-2026-PHI-003', title: 'Penyelesaian Sengketa PHK Manajer Operasional', clientId: 2, practiceArea: 'Hukum Ketenagakerjaan & PHI', leadPartnerId: 3, billingType: 'hourly', fixedFee: 0, estValue: 450000000, status: 'active', openDate: '2026-10-12', forum: 'PHI pada PN Jakarta Pusat', registerNo: '188/Pdt.Sus-PHI/2026/PN Jkt.Pst', opposingParty: 'Sdr. Antonius Wibowo' },
      { id: 4, number: 'ACK-2026-ARB-004', title: 'Arbitrase Keterlambatan Proyek Konstruksi Tower B', clientId: 3, practiceArea: 'Arbitrase & APS', leadPartnerId: 1, billingType: 'hourly', fixedFee: 0, estValue: 32000000000, status: 'active', openDate: '2026-10-25', forum: 'BANI', registerNo: '4512/X/ARB-BANI/2026', opposingParty: 'PT Konstruksi Jaya Abadi' },
      { id: 5, number: 'ACK-2026-LIT-005', title: 'Permohonan Pembatalan Keputusan RUPSLB', clientId: 4, practiceArea: 'Litigasi Perdata & Niaga', leadPartnerId: 1, billingType: 'hourly', fixedFee: 0, estValue: 12000000000, status: 'active', openDate: '2026-11-04', forum: 'PN Jakarta Timur', registerNo: '509/Pdt.G/2026/PN Jkt.Tim', opposingParty: 'PT Mitra Investama' },
      { id: 6, number: 'ACK-2026-HKI-006', title: 'Pendaftaran & Oposisi Merek "AGROMAX"', clientId: 5, practiceArea: 'Hak Kekayaan Intelektual', leadPartnerId: 3, billingType: 'retainer', fixedFee: 0, estValue: 1500000000, status: 'closed_won', openDate: '2026-08-01', forum: 'DJKI Kemenkumham', registerNo: 'DID2026044112', opposingParty: 'CV Makmur Agroindo' }
    ],
    hearings: [
      { id: 1, matterId: 1, type: 'hearing', title: 'Sidang Pembuktian Surat Tergugat', datetime: '2026-12-14 09:30', location: 'PN Jakarta Selatan - Ruang Sidang Utama', picId: 4, status: 'scheduled' },
      { id: 2, matterId: 1, type: 'hearing', title: 'Sidang Pemeriksaan Saksi Fakta Penggugat', datetime: '2026-12-21 10:00', location: 'PN Jakarta Selatan - Ruang Sidang Utama', picId: 1, status: 'scheduled' },
      { id: 3, matterId: 3, type: 'hearing', title: 'Sidang Pembacaan Duplik Tergugat (PHI)', datetime: '2026-12-15 11:00', location: 'PN Jakarta Pusat - Ruang Sidang PHI 2', picId: 5, status: 'scheduled' },
      { id: 4, matterId: 4, type: 'statutory_deadline', title: 'Batas Akhir Penyerahan Memorial Pemohon BANI', datetime: '2026-12-18 16:00', location: 'Sekretariat BANI - Wahana Graha Lt. 1', picId: 4, status: 'scheduled' },
      { id: 5, matterId: 2, type: 'client_meeting', title: 'Closing Readiness Meeting Akuisisi PT PayTech', datetime: '2026-12-11 14:00', location: 'Kantor ACK & Partners - Ruang Rapat Sudirman', picId: 2, status: 'scheduled' },
      { id: 6, matterId: 5, type: 'mediation', title: 'Sidang Mediasi Tahap II', datetime: '2026-12-03 10:00', location: 'PN Jakarta Timur - Ruang Mediasi', picId: 4, status: 'completed' }
    ],
    tasks: [
      { id: 1, matterId: 1, title: 'Siapkan Daftar Bukti P-15 s/d P-22 dan Leges Pos', assignedToId: 6, priority: 'high', dueDate: '2026-12-11', status: 'in_progress' },
      { id: 2, matterId: 1, title: 'Briefing 2 Saksi Fakta PT Nusantara Energi', assignedToId: 4, priority: 'high', dueDate: '2026-12-18', status: 'todo' },
      { id: 3, matterId: 2, title: 'Finalisasi Draft Conditional Share Purchase Agreement (CSPA)', assignedToId: 5, priority: 'urgent', dueDate: '2026-12-11', status: 'review' },
      { id: 4, matterId: 3, title: 'Upload Duplik ke Sistem e-Court Mahkamah Agung', assignedToId: 5, priority: 'high', dueDate: '2026-12-14', status: 'todo' },
      { id: 5, matterId: 4, title: 'Verifikasi Perhitungan Kerugian Keterlambatan oleh Quantity Surveyor', assignedToId: 4, priority: 'medium', dueDate: '2026-12-16', status: 'in_progress' }
    ],
    documents: [
      { id: 1, matterId: 1, docNumber: 'DOC-ACK-2026-0001', title: 'Surat Kuasa Khusus PT Nusantara Energi Mandiri', category: 'surat_kuasa', version: '1.0', fileName: 'SKK_Nusantara_Energi_Signed.pdf', confidentiality: 'confidential', uploadedById: 6 },
      { id: 2, matterId: 1, docNumber: 'DOC-ACK-2026-0002', title: 'Surat Gugatan Wanprestasi Final', category: 'gugatan_permohonan', version: '2.1', fileName: 'Gugatan_Wanprestasi_412_Final.pdf', confidentiality: 'confidential', uploadedById: 4 },
      { id: 3, matterId: 2, docNumber: 'DOC-ACK-2026-0003', title: 'Laporan Uji Tuntas Hukum (LDD Report)', category: 'legal_opinion', version: '1.2', fileName: 'LDD_Report_PT_PayTech_v1.2.pdf', confidentiality: 'strictly_confidential', uploadedById: 2 },
      { id: 4, matterId: 2, docNumber: 'DOC-ACK-2026-0004', title: 'Draft Conditional Share Purchase Agreement (CSPA)', category: 'kontrak_perjanjian', version: '3.0', fileName: 'CSPA_FintechKarya_PayTech_v3.docx', confidentiality: 'strictly_confidential', uploadedById: 5 },
      { id: 5, matterId: 4, docNumber: 'DOC-ACK-2026-0005', title: 'Permohonan Arbitrase BANI No. 4512', category: 'gugatan_permohonan', version: '1.0', fileName: 'Permohonan_Arbitrase_BANI_4512.pdf', confidentiality: 'confidential', uploadedById: 1 }
    ],
    timeEntries: [
      { id: 1, matterId: 1, staffId: 1, workDate: '2026-11-05', durationMins: 120, activityCode: 'L120', description: 'Strategi persidangan dan review draf Replik atas Eksepsi Tergugat', rate: 5500000, isBillable: true, status: 'billed' },
      { id: 2, matterId: 1, staffId: 4, workDate: '2026-11-06', durationMins: 240, activityCode: 'L210', description: 'Penyusunan Replik dan verifikasi bukti surat P-1 s/d P-14', rate: 2750000, isBillable: true, status: 'billed' },
      { id: 3, matterId: 1, staffId: 6, workDate: '2026-11-07', durationMins: 180, activityCode: 'L110', description: 'Nazegelen materai dan pemindaian bundel bukti di PN Jaksel', rate: 950000, isBillable: true, status: 'billed' },
      { id: 4, matterId: 1, staffId: 4, workDate: '2026-12-04', durationMins: 150, activityCode: 'L310', description: 'Persiapan daftar bukti tambahan P-15 s/d P-22 untuk sidang 14 Des', rate: 2750000, isBillable: true, status: 'unbilled' },
      { id: 5, matterId: 1, staffId: 1, workDate: '2026-12-08', durationMins: 90, activityCode: 'L140', description: 'Konferensi video dengan Direksi PT Nusantara Energi terkait saksi fakta', rate: 5500000, isBillable: true, status: 'unbilled' },
      { id: 6, matterId: 3, staffId: 3, workDate: '2026-12-02', durationMins: 60, activityCode: 'L210', description: 'Review draf Duplik perkara PHI No. 188', rate: 3800000, isBillable: true, status: 'unbilled' },
      { id: 7, matterId: 3, staffId: 5, workDate: '2026-12-03', durationMins: 210, activityCode: 'L210', description: 'Revisi Duplik dan riset yurisprudensi MA terkait kompensasi PKWT', rate: 1850000, isBillable: true, status: 'unbilled' },
      { id: 8, matterId: 4, staffId: 1, workDate: '2026-12-05', durationMins: 180, activityCode: 'A100', description: 'Rapat dengan Majelis Arbitrase BANI dan peninjauan jadwal prosedural', rate: 5500000, isBillable: true, status: 'unbilled' },
      { id: 9, matterId: 4, staffId: 4, workDate: '2026-12-07', durationMins: 300, activityCode: 'A200', description: 'Penyusunan Memorial Pemohon bagian kronologi keterlambatan proyek', rate: 3000000, isBillable: true, status: 'unbilled' },
      { id: 10, matterId: 5, staffId: 4, workDate: '2026-12-03', durationMins: 120, activityCode: 'L410', description: 'Menghadiri Sidang Mediasi Tahap II di PN Jakarta Timur', rate: 2750000, isBillable: true, status: 'unbilled' },
      { id: 11, matterId: 2, staffId: 5, workDate: '2026-12-09', durationMins: 60, activityCode: 'N100', description: 'Rapat internal koordinasi tim M&A (non-billable)', rate: 1850000, isBillable: false, status: 'written_off' }
    ],
    expenses: [
      { id: 1, matterId: 1, staffId: 6, date: '2026-11-07', category: 'stamp_duty', description: 'Pembelian materai tempel Rp10.000 x 30 lembar dan leges Kantor Pos', amount: 350000, receipt: 'POS-JKS-8812', status: 'billed' },
      { id: 2, matterId: 1, staffId: 4, date: '2026-11-10', category: 'court_fee_pnbp', description: 'Biaya panjar tambahan pemanggilan saksi ahli PN Jaksel', amount: 1500000, receipt: 'VA-PNJKS-0091', status: 'unbilled' },
      { id: 3, matterId: 4, staffId: 4, date: '2026-11-20', category: 'court_fee_pnbp', description: 'Biaya pendaftaran & administrasi perkara BANI tahap awal', amount: 25000000, receipt: 'BANI-INV-4512', status: 'unbilled' },
      { id: 4, matterId: 2, staffId: 5, date: '2026-12-01', category: 'sworn_translation', description: 'Penerjemah tersumpah Akta Pendirian & Anggaran Dasar (ID-EN)', amount: 4200000, receipt: 'TRN-2026-319', status: 'unbilled' }
    ],
    invoices: [
      { id: 1, number: 'INV/ACK/2026/11/001', clientId: 1, matterId: 1, issueDate: '2026-11-15', dueDate: '2026-11-30', subtotal: 25200000, ppn: 2772000, pph23: 504000, totalDue: 27468000, paidAmount: 27468000, status: 'paid', notes: 'Tagihan jasa hukum bulan November 2026 + reimburse leges bukti.' },
      { id: 2, number: 'INV/ACK/2026/11/002', clientId: 2, matterId: 2, issueDate: '2026-11-20', dueDate: '2026-12-05', subtotal: 175000000, ppn: 19250000, pph23: 3500000, totalDue: 190750000, paidAmount: 100000000, status: 'overdue', notes: 'Termin I (50%) Fixed Fee LDD & CSPA Akuisisi PT PayTech.' },
      { id: 3, number: 'INV/ACK/2026/12/001', clientId: 5, matterId: 6, issueDate: '2026-12-01', dueDate: '2026-12-15', subtotal: 50000000, ppn: 5500000, pph23: 1000000, totalDue: 54500000, paidAmount: 0, status: 'sent', notes: 'Retainer fee bulan Desember 2026 PT Agro Makmur Sejahtera.' }
    ],
    payments: [
      { id: 1, invoiceId: 1, date: '2026-11-28', amount: 27468000, method: 'bank_transfer', bank: 'BCA KCU Sudirman - 035-889-1120', ref: 'TRF-BCA-20261128-001' },
      { id: 2, invoiceId: 2, date: '2026-12-04', amount: 100000000, method: 'bank_transfer', bank: 'Bank Mandiri Cab. SCBD - 102-000-778899', ref: 'TRF-MDR-20261204-088' }
    ]
  };
}


function ensureUsersAndRoles(data) {
  if (!data || typeof data !== 'object') return getSeedData();
  const seed = getSeedData();
  if (!Array.isArray(data.users) || data.users.length === 0) {
    data.users = seed.users;
  } else {
    data.users = data.users.map(u => {
      if (u.email === 'aditya.kusuma@ackpartners.co.id') {
        return { ...u, name: 'Ahmad Cecep Komarudin', username: 'ahmad.cecep', email: 'ahmad.cecep@acklawfirm.co.id' };
      }
      if (u.email === 'citra.wijaya@ackpartners.co.id') {
        return { ...u, name: 'Ubaidilah', username: 'ubaidilah', email: 'ubaidilah@acklawfirm.co.id' };
      }
      return u;
    });
  }
  if (!data.rolePermissions || typeof data.rolePermissions !== 'object') {
    data.rolePermissions = JSON.parse(JSON.stringify(DEFAULT_ROLE_PERMISSIONS));
  } else {
    ['managing_partner', 'admin', 'partner', 'senior_associate', 'associate'].forEach(r => {
      if (data.rolePermissions[r] && Array.isArray(data.rolePermissions[r].tabs) && !data.rolePermissions[r].tabs.includes('legal_analysis')) {
        data.rolePermissions[r].tabs.push('legal_analysis');
      }
      if (data.rolePermissions[r] && Array.isArray(data.rolePermissions[r].tabs) && !data.rolePermissions[r].tabs.includes('legal_channel')) {
        data.rolePermissions[r].tabs.push('legal_channel');
      }
    });
    ['managing_partner', 'admin', 'partner', 'senior_associate', 'associate', 'paralegal', 'finance'].forEach(r => {
      if (data.rolePermissions[r] && Array.isArray(data.rolePermissions[r].tabs) && !data.rolePermissions[r].tabs.includes('digital_archive')) {
        data.rolePermissions[r].tabs.push('digital_archive');
      }
      if (data.rolePermissions[r] && Array.isArray(data.rolePermissions[r].tabs) && !data.rolePermissions[r].tabs.includes('sworn_translator')) {
        data.rolePermissions[r].tabs.push('sworn_translator');
      }
    });
  }
  if (!Array.isArray(data.legalAnalyses)) data.legalAnalyses = [];
  if (!Array.isArray(data.customStatutes)) data.customStatutes = [];
  if (!Array.isArray(data.customJurisprudence)) data.customJurisprudence = [];
  return data;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return ensureUsersAndRoles(JSON.parse(raw));
    }
  } catch (e) { /* fallback to seed */ }
  return ensureUsersAndRoles(getSeedData());
}

let db = loadState();
let currentTab = 'dashboard';
let searchQuery = '';
let chartPortfolio = null;
let chartBilling = null;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch (e) { /* ignore storage quota errors */ }
}

function fmtIDR(num) {
  return 'Rp ' + Math.round(Number(num) || 0).toLocaleString('id-ID');
}

function esc(str) {
  return String(str ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function getClient(id) { return db.clients.find(c => c.id === Number(id)) || { name: '-' }; }
function getLawyer(id) { return db.lawyers.find(l => l.id === Number(id)) || { name: '-', rate: 0 }; }
function getMatter(id) { return db.matters.find(m => m.id === Number(id)) || { number: '-', title: '-' }; }

const STATUS_LABELS_ID = {
  active: 'Aktif',
  intake: 'Penerimaan Awal',
  on_hold: 'Ditunda',
  closed_won: 'Selesai (Menang)',
  clear: 'Aman',
  potential_conflict: 'Potensi Konflik',
  blocked: 'Diblokir',
  scheduled: 'Terjadwal',
  completed: 'Selesai',
  todo: 'Belum Dikerjakan',
  in_progress: 'Sedang Dikerjakan',
  review: 'Ditinjau',
  done: 'Selesai',
  unbilled: 'Belum Ditagih',
  billed: 'Sudah Ditagih',
  written_off: 'Dihapusbukukan',
  draft: 'Draf',
  sent: 'Terkirim',
  partial: 'Dibayar Sebagian',
  paid: 'Lunas',
  overdue: 'Jatuh Tempo',
  urgent: 'Mendesak',
  high: 'Tinggi',
  medium: 'Sedang',
  low: 'Rendah',
  internal: 'Internal',
  confidential: 'Rahasia',
  strictly_confidential: 'Sangat Rahasia',
  public: 'Umum'
};

function statusLabel(status) {
  return STATUS_LABELS_ID[status] || String(status).replace(/_/g, ' ');
}

function statusBadge(status) {
  const map = {
    active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    intake: 'bg-sky-50 text-sky-700 border-sky-200',
    on_hold: 'bg-amber-50 text-amber-700 border-amber-200',
    closed_won: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    clear: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    potential_conflict: 'bg-amber-50 text-amber-700 border-amber-200',
    blocked: 'bg-rose-50 text-rose-700 border-rose-200',
    scheduled: 'bg-sky-50 text-sky-700 border-sky-200',
    completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    todo: 'bg-slate-100 text-slate-700 border-slate-200',
    in_progress: 'bg-amber-50 text-amber-700 border-amber-200',
    review: 'bg-purple-50 text-purple-700 border-purple-200',
    done: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    unbilled: 'bg-amber-50 text-amber-700 border-amber-200',
    billed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    written_off: 'bg-slate-100 text-slate-500 border-slate-200',
    paid: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    sent: 'bg-sky-50 text-sky-700 border-sky-200',
    partial: 'bg-amber-50 text-amber-700 border-amber-200',
    overdue: 'bg-rose-50 text-rose-700 border-rose-200',
    urgent: 'bg-rose-100 text-rose-800 border-rose-300',
    high: 'bg-amber-50 text-amber-700 border-amber-200',
    medium: 'bg-sky-50 text-sky-700 border-sky-200'
  };
  const cls = map[status] || 'bg-slate-100 text-slate-700 border-slate-200';
  return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${cls}">${esc(statusLabel(status))}</span>`;
}


function formatFileSize(bytes) {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

function readDocFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve(null);
    if (file.size > 3.5 * 1024 * 1024) {
      return reject(new Error('Ukuran file maksimal 3,5 MB agar dapat disimpan & disinkronkan ke Portal Klien.'));
    }
    const reader = new FileReader();
    reader.onload = () => resolve({
      fileName: file.name,
      fileMime: file.type || 'application/octet-stream',
      fileSize: file.size,
      fileDataUrl: reader.result
    });
    reader.onerror = () => reject(new Error('Gagal membaca file dokumen.'));
    reader.readAsDataURL(file);
  });
}



function xmlEscDocx(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function buildRealDocxBlobFromText(text, opts = {}) {
  if (typeof JSZip === 'undefined') {
    throw new Error('Library JSZip belum termuat. Pastikan koneksi internet aktif.');
  }
  const font = opts.fontFamily || 'Times New Roman';
  const sz = opts.fontSize || 24; // 12pt default
  const headerLines = Array.isArray(opts.headerLines) ? opts.headerLines : [];
  const footerLines = Array.isArray(opts.footerLines) ? opts.footerLines : [];
  const lines = String(text || '').replace(/\r\n/g, '\n').split('\n');

  const zip = new JSZip();
  zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/>
  <Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>
</Types>`);

  zip.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`);

  zip.file('word/_rels/document.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>
</Relationships>`);

  const headerXmlBody = headerLines.map(l => `
    <w:p>
      <w:pPr><w:jc w:val="center"/><w:spacing w:after="40"/></w:pPr>
      <w:r><w:rPr><w:b/><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">${xmlEscDocx(l)}</w:t></w:r>
    </w:p>`).join('') || '<w:p/>';
  zip.file('word/header1.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:hdr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">${headerXmlBody}</w:hdr>`);

  const footerXmlBody = footerLines.map(l => `
    <w:p>
      <w:pPr><w:jc w:val="center"/><w:spacing w:after="20"/></w:pPr>
      <w:r><w:rPr><w:sz w:val="18"/><w:color w:val="475569"/></w:rPr><w:t xml:space="preserve">${xmlEscDocx(l)}</w:t></w:r>
    </w:p>`).join('') || '<w:p/>';
  zip.file('word/footer1.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:ftr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">${footerXmlBody}</w:ftr>`);

  const bodyParagraphs = lines.map(line => `
    <w:p>
      <w:pPr><w:spacing w:after="80" w:line="276" w:lineRule="auto"/></w:pPr>
      <w:r><w:rPr><w:rFonts w:ascii="${xmlEscDocx(font)}" w:hAnsi="${xmlEscDocx(font)}"/><w:sz w:val="${sz}"/></w:rPr><w:t xml:space="preserve">${xmlEscDocx(line)}</w:t></w:r>
    </w:p>`).join('');

  zip.file('word/document.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:body>
    ${bodyParagraphs}
    <w:sectPr>
      <w:headerReference w:type="default" r:id="rId1"/>
      <w:footerReference w:type="default" r:id="rId2"/>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`);

  return await zip.generateAsync({
    type: 'blob',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  });
}

async function downloadTextAsRealDocx(filenameBase, text, opts = {}) {
  try {
    const blob = await buildRealDocxBlobFromText(text, opts);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = String(filenameBase || 'Dokumen').replace(/\.(doc|docx)$/i, '') + '.docx';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch (err) {
    if (typeof showToast === 'function') showToast(err.message || 'Gagal membuat file Word (.docx).', 'error');
    return false;
  }
}
