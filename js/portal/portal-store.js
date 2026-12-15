// ============================================================================
// PENYIMPANAN & SINKRONISASI PORTAL KLIEN (js/portal/portal-store.js)
// ============================================================================
const PORTAL_STORAGE_KEY = 'ack_partners_client_portal_v2';
const PORTAL_AUTH_KEY = 'ack_partners_client_auth_v1';

function getSeedPortal() {
  return {
    clients: [
      { id: 1, name: 'PT Nusantara Energi Mandiri Tbk', email: 'legal@nusantaraenergi.co.id', pic: 'Rina Kartika (VP Legal)', permissions: { progress: true, hearings: true, documents: true, expenses: true, billing: true } },
      { id: 2, name: 'PT Fintech Karya Bersama', email: 'compliance@fintechkarya.id', pic: 'Dimas Pratama (Head of Legal)', permissions: { progress: true, hearings: true, documents: true, expenses: true, billing: true } },
      { id: 3, name: 'PT Graha Properti Sentosa', email: 'corpsec@grahaproperti.co.id', pic: 'Ratna Sari (GM Legal)', permissions: { progress: true, hearings: true, documents: false, expenses: true, billing: true } }
    ],
    matters: [
      {
        id: 1, clientId: 1, number: 'ACK-2026-LIT-001',
        title: 'Gugatan Wanprestasi Kontrak Pasokan Batubara',
        forum: 'PN Jakarta Selatan', registerNo: '412/Pdt.G/2026/PN Jkt.Sel',
        leadPartner: 'Ahmad Cecep Komarudin, S.H., M.H.', status: 'active',
        progressPct: 65, currentStage: 'Tahap Pembuktian (Saksi & Bukti Surat)',
        stages: ['Intake & Somasi', 'Pendaftaran Gugatan', 'Mediasi & Jawaban', 'Pembuktian', 'Kesimpulan & Putusan'],
        stageIndex: 3,
        summary: 'Sidang Replik & Duplik telah selesai. Agenda berikutnya adalah penyerahan bukti surat tambahan P-15 s/d P-22 dan pemeriksaan saksi fakta.'
      },
      {
        id: 2, clientId: 2, number: 'ACK-2026-CORP-002',
        title: 'Legal Due Diligence & Akuisisi 60% Saham PT PayTech',
        forum: 'Non-Litigasi (OJK & Kemenkumham)', registerNo: '-',
        leadPartner: 'Ubaidilah, S.H.', status: 'active',
        progressPct: 80, currentStage: 'Finalisasi CSPA & Pemenuhan Syarat Tangguh',
        stages: ['Kick-off & Data Room', 'Legal Due Diligence', 'Drafting CSPA', 'Signing & Pelaporan OJK', 'Closing'],
        stageIndex: 3,
        summary: 'Laporan LDD v1.2 sudah final. Saat ini tim sedang menyelesaikan draf CSPA v3.0 menjelang Closing Readiness Meeting.'
      },
      {
        id: 3, clientId: 2, number: 'ACK-2026-PHI-003',
        title: 'Penyelesaian Sengketa PHK Manajer Operasional',
        forum: 'PHI pada PN Jakarta Pusat', registerNo: '188/Pdt.Sus-PHI/2026/PN Jkt.Pst',
        leadPartner: 'Kevin Halim, S.H., M.Kn.', status: 'active',
        progressPct: 50, currentStage: 'Pembacaan Duplik Tergugat via e-Court',
        stages: ['Bipartit & Tripartit', 'Gugatan PHI', 'Jawaban & Replik-Duplik', 'Pembuktian', 'Putusan'],
        stageIndex: 2,
        summary: 'Draf Duplik sudah direview oleh Partner dan siap diunggah ke sistem e-Court sebelum sidang 15 Desember.'
      },
      {
        id: 4, clientId: 3, number: 'ACK-2026-ARB-004',
        title: 'Arbitrase Keterlambatan Proyek Konstruksi Tower B',
        forum: 'BANI (Badan Arbitrase Nasional Indonesia)', registerNo: '4512/X/ARB-BANI/2026',
        leadPartner: 'Ahmad Cecep Komarudin, S.H., M.H.', status: 'active',
        progressPct: 40, currentStage: 'Penyusunan Memorial Pemohon BANI',
        stages: ['Permohonan Arbitrase', 'Penunjukan Majelis', 'Memorial Pemohon', 'Sidang Pemeriksaan', 'Putusan Final'],
        stageIndex: 2,
        summary: 'Majelis Arbitrase telah terbentuk. Batas akhir penyerahan Memorial Pemohon ditetapkan pada 18 Desember 2026.'
      }
    ],
    hearings: [
      { id: 1, matterId: 1, datetime: '2026-12-14 09:30', title: 'Sidang Pembuktian Surat Tergugat', location: 'PN Jakarta Selatan - Ruang Sidang Utama', pic: 'Nadia Larasati Putri, S.H.', status: 'scheduled' },
      { id: 2, matterId: 1, datetime: '2026-12-21 10:00', title: 'Sidang Pemeriksaan Saksi Fakta Penggugat', location: 'PN Jakarta Selatan - Ruang Sidang Utama', pic: 'Ahmad Cecep Komarudin, S.H., M.H.', status: 'scheduled' },
      { id: 3, matterId: 2, datetime: '2026-12-11 14:00', title: 'Closing Readiness Meeting Akuisisi PT PayTech', location: 'Kantor ACK & Partners - Ruang Rapat Sudirman', pic: 'Ubaidilah, S.H.', status: 'scheduled' },
      { id: 4, matterId: 3, datetime: '2026-12-15 11:00', title: 'Sidang Pembacaan Duplik Tergugat (PHI)', location: 'PN Jakarta Pusat - Ruang Sidang PHI 2', pic: 'Bagas Pratama, S.H.', status: 'scheduled' },
      { id: 5, matterId: 4, datetime: '2026-12-18 16:00', title: 'Batas Akhir Penyerahan Memorial Pemohon BANI', location: 'Sekretariat BANI - Wahana Graha Lt. 1', pic: 'Nadia Larasati Putri, S.H.', status: 'scheduled' }
    ],
    documents: [
      { id: 1, matterId: 1, title: 'Surat Kuasa Khusus PT Nusantara Energi Mandiri', fileName: 'SKK_Nusantara_Energi_Signed.pdf', version: '1.0', date: '2026-09-15', sharedToClient: true },
      { id: 2, matterId: 1, title: 'Surat Gugatan Wanprestasi Final', fileName: 'Gugatan_Wanprestasi_412_Final.pdf', version: '2.1', date: '2026-10-02', sharedToClient: true },
      { id: 3, matterId: 2, title: 'Laporan Uji Tuntas Hukum (LDD Report)', fileName: 'LDD_Report_PT_PayTech_v1.2.pdf', version: '1.2', date: '2026-11-28', sharedToClient: true },
      { id: 4, matterId: 2, title: 'Draft Conditional Share Purchase Agreement (CSPA)', fileName: 'CSPA_FintechKarya_PayTech_v3.docx', version: '3.0', date: '2026-12-08', sharedToClient: true },
      { id: 5, matterId: 4, title: 'Permohonan Arbitrase BANI No. 4512', fileName: 'Permohonan_Arbitrase_BANI_4512.pdf', version: '1.0', date: '2026-10-25', sharedToClient: true }
    ],
    expenses: [
      { id: 1, matterId: 1, clientId: 1, date: '2026-12-09', category: 'PNBP / Saksi Ahli', description: 'Biaya panjar tambahan pemanggilan saksi ahli & leges bukti P-15 s/d P-22', amount: 1850000, approvalStatus: 'pending', clientNote: '' },
      { id: 2, matterId: 1, clientId: 1, date: '2026-11-07', category: 'Materai & Leges', description: 'Pembelian materai tempel Rp10.000 x 30 lembar dan leges Kantor Pos', amount: 350000, approvalStatus: 'approved', clientNote: 'Disetujui oleh Ibu Rina Kartika' },
      { id: 3, matterId: 2, clientId: 2, date: '2026-12-01', category: 'Penerjemah Tersumpah', description: 'Penerjemah tersumpah Akta Pendirian & Anggaran Dasar (ID-EN)', amount: 4200000, approvalStatus: 'pending', clientNote: '' },
      { id: 4, matterId: 4, clientId: 3, date: '2026-11-20', category: 'Biaya BANI', description: 'Biaya pendaftaran & administrasi perkara BANI tahap awal', amount: 25000000, approvalStatus: 'pending', clientNote: '' }
    ],
    invoices: [
      { id: 1, clientId: 1, matterId: 1, number: 'INV/ACK/2026/11/001', issueDate: '2026-11-15', dueDate: '2026-11-30', totalDue: 27468000, paidAmount: 27468000, status: 'paid', notes: 'Tagihan jasa hukum November 2026 + reimburse leges bukti.' },
      { id: 2, clientId: 1, matterId: 1, number: 'INV/ACK/2026/12/004', issueDate: '2026-12-08', dueDate: '2026-12-22', totalDue: 16540000, paidAmount: 0, status: 'sent', notes: 'Tagihan persiapan pembuktian Desember 2026.' },
      { id: 3, clientId: 2, matterId: 2, number: 'INV/ACK/2026/11/002', issueDate: '2026-11-20', dueDate: '2026-12-05', totalDue: 190750000, paidAmount: 100000000, status: 'overdue', notes: 'Termin I (50%) Fixed Fee LDD & CSPA Akuisisi PT PayTech.' },
      { id: 4, clientId: 3, matterId: 4, number: 'INV/ACK/2026/12/002', issueDate: '2026-12-05', dueDate: '2026-12-19', totalDue: 45000000, paidAmount: 0, status: 'sent', notes: 'Retainer & panjar administrasi arbitrase BANI.' }
    ],
    transfers: [
      { id: 1, invoiceId: 1, clientId: 1, date: '2026-11-28', amount: 27468000, bankFrom: 'Bank Mandiri Corporate', refNo: 'TRF-MDR-20261128-991', fileName: 'Bukti_Transfer_INV001.pdf', fileDataUrl: '', verificationStatus: 'verified' },
      { id: 2, invoiceId: 3, clientId: 2, date: '2026-12-04', amount: 100000000, bankFrom: 'BCA Bisnis', refNo: 'TRF-BCA-20261204-088', fileName: 'Slip_Transfer_Termin1.png', fileDataUrl: '', verificationStatus: 'verified' }
    ]
  };
}

function formatFileSize(bytes) {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

function syncFromInternalApp(targetDb) {
  try {
    const rawInternal = localStorage.getItem('ack_partners_db_v2');
    if (!rawInternal) return targetDb;
    const internal = JSON.parse(rawInternal);
    if (Array.isArray(internal.clients)) {
      const existingClients = Array.isArray(targetDb.clients) ? targetDb.clients : [];
      targetDb.clients = internal.clients.map(ic => {
        const prev = existingClients.find(x => Number(x.id) === Number(ic.id) || String(x.email || '').toLowerCase() === String(ic.email || '').toLowerCase());
        return {
          id: Number(ic.id),
          name: ic.name,
          email: ic.email,
          pic: (prev && prev.pic) ? prev.pic : `${ic.name} (${ic.city || 'Klien'})`,
          portalEnabled: ic.portalEnabled !== undefined ? ic.portalEnabled !== false : (prev ? prev.portalEnabled !== false : true),
          portalPassword: (ic.portalPassword && String(ic.portalPassword).trim()) ? String(ic.portalPassword).trim() : ((prev && prev.portalPassword) || 'klien2026'),
          permissions: ic.portalPermissions ? ic.portalPermissions : ((prev && prev.permissions) ? prev.permissions : { progress: true, hearings: true, documents: true, expenses: true, billing: true })
        };
      });
    }
    if (Array.isArray(internal.matters) && Array.isArray(targetDb.matters)) {
      internal.matters.forEach(im => {
        const prevM = targetDb.matters.find(x => Number(x.id) === Number(im.id));
        if (prevM) {
          prevM.title = im.title || prevM.title;
          prevM.status = im.status || prevM.status;
          prevM.clientId = Number(im.clientId || prevM.clientId);
        } else {
          targetDb.matters.push({
            id: Number(im.id),
            clientId: Number(im.clientId),
            number: im.number || `ACK-2026-00${im.id}`,
            title: im.title,
            forum: im.forum || im.practiceArea || 'Konsultasi & Penanganan Hukum',
            registerNo: im.registerNo || '-',
            leadPartner: 'Tim Advokat ACK & Partners',
            status: im.status || 'active',
            progressPct: 35,
            currentStage: 'Penanganan Berjalan',
            stages: ['Intake', 'Analisis & Dokumen', 'Proses Hukum', 'Finalisasi', 'Selesai'],
            stageIndex: 1,
            summary: im.description || 'Perkara aktif sedang ditangani oleh tim advokat ACK Law Firm.'
          });
        }
      });
    }
    if (Array.isArray(internal.documents)) {
      targetDb.documents = internal.documents.map(d => ({
        id: d.id,
        matterId: Number(d.matterId),
        docNumber: d.docNumber || `DOC-ACK-2026-000${d.id}`,
        title: d.title,
        fileName: d.fileName,
        version: String(d.version || '1.0'),
        date: d.date || '2026-12-10',
        fileMime: d.fileMime || '',
        fileSize: d.fileSize || 0,
        category: d.category || '',
        cloudUrl: d.cloudUrl || '',
        fileDataUrl: d.fileDataUrl || '',
        sharedToClient: d.sharedToClient !== undefined ? !!d.sharedToClient : d.confidentiality !== 'internal'
      }));
    }
  } catch (e) {}
  return targetDb;
}

function loadPortalState() {
  let state = getSeedPortal();
  try {
    const raw = localStorage.getItem(PORTAL_STORAGE_KEY);
    if (raw) state = JSON.parse(raw);
  } catch (e) {}
  return syncFromInternalApp(state);
}

let portalDb = loadPortalState();
let activeTab = 'progress';

function savePortalState() {
  try { localStorage.setItem(PORTAL_STORAGE_KEY, JSON.stringify(portalDb)); } catch (e) {}
}

function getAuthClient() {
  try {
    const raw = localStorage.getItem(PORTAL_AUTH_KEY);
    return raw ? portalDb.clients.find(c => c.id === JSON.parse(raw).id) || null : null;
  } catch (e) { return null; }
}

function fmtIDR(n) {
  return 'Rp ' + Math.round(Number(n) || 0).toLocaleString('id-ID');
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}


function badge(status) {
  const map = {
    pending: 'bg-amber-50 text-amber-700 border-amber-200',
    approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    revision: 'bg-rose-50 text-rose-700 border-rose-200',
    paid: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    sent: 'bg-sky-50 text-sky-700 border-sky-200',
    overdue: 'bg-rose-50 text-rose-700 border-rose-200',
    partial: 'bg-amber-50 text-amber-700 border-amber-200',
    verified: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    waiting_verification: 'bg-amber-50 text-amber-700 border-amber-200'
  };
  const labelMap = {
    pending: 'Menunggu ACC', approved: 'Disetujui (ACC)', revision: 'Perlu Revisi',
    paid: 'Lunas', sent: 'Belum Lunas', overdue: 'Jatuh Tempo', partial: 'Sebagian',
    verified: 'Terverifikasi', waiting_verification: 'Menunggu Verifikasi Firma'
  };
  const cls = map[status] || 'bg-slate-100 text-slate-700 border-slate-200';
  return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${cls}">${esc(labelMap[status] || status)}</span>`;
}

