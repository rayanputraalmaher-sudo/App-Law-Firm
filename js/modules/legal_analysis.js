// ============================================================================
// MODUL ANALISIS HUKUM & PEMBUAT SOMASI (js/modules/legal_analysis.js)
// ============================================================================

const LEGAL_KNOWLEDGE_BASE = {
  wanprestasi: {
    label: 'Wanprestasi / Ingkar Janji Kontrak',
    keywords: ['wanprestasi', 'kontrak', 'perjanjian', 'mou', 'pks', 'cidera janji', 'ingkar janji', 'terlambat', 'keterlambatan', 'pasokan', 'pengiriman', 'prestasi', 'tidak memenuhi', 'batal', 'termin'],
    sources: [
      '• Pasal 1238 KUHPerdata: Debitur dinyatakan lalai apabila telah diberi surat perintah/teguran (somasi) atau berdasarkan kekuatan perikatan sendiri telah melampaui batas waktu.',
      '• Pasal 1243 KUHPerdata: Penggantian biaya, kerugian, dan bunga karena tidak dipenuhinya suatu perikatan mulai diwajibkan apabila debitur tetap lalai setelah dinyatakan lalai.',
      '• Pasal 1266 & 1267 KUHPerdata: Pihak yang dirugikan berhak menuntut pemenuhan perjanjian atau pembatalan perjanjian disertai penggantian biaya, kerugian, dan bunga.',
      '• Pasal 1338 ayat (1) KUHPerdata (Pacta Sunt Servanda): Semua perjanjian yang dibuat secara sah berlaku sebagai undang-undang bagi mereka yang membuatnya.',
      '• UU No. 30 Tahun 1999 tentang Arbitrase & Alternatif Penyelesaian Sengketa (apabila kontrak memuat klausul penyelesaian sengketa melalui BANI/APS).'
    ],
    jurisprudence: [
      '• Putusan MA No. 186 K/Sip/1959: Pernyataan lalai (somasi/ingebrekestelling) merupakan syarat penting untuk membuktikan debitur berada dalam keadaan wanprestasi sebelum gugatan diajukan.',
      '• Putusan MA No. 415 K/Sip/1970: Tuntutan ganti rugi atas dasar wanprestasi harus dirinci dan dibuktikan secara konkret besarnya kerugian yang dialami.',
      '• Putusan MA No. 852 K/Sip/1972: Pihak yang tidak melaksanakan kewajiban kontraktual sesuai jangka waktu yang disepakati dikualifikasikan telah melakukan wanprestasi.'
    ]
  },
  pmh: {
    label: 'Perbuatan Melawan Hukum (PMH)',
    keywords: ['melawan hukum', 'pmh', 'merugikan', 'penipuan', 'penggelapan', 'curang', 'pencemaran', 'fitnah', 'tanpa izin', 'menyerobot', 'menguasai', 'merusak', 'itikad tidak baik', 'manipulasi'],
    sources: [
      '• Pasal 1365 KUHPerdata: Tiap perbuatan yang melanggar hukum dan membawa kerugian kepada orang lain, mewajibkan orang yang karena salahnya menerbitkan kerugian itu mengganti kerugian tersebut.',
      '• Pasal 1366 & 1367 KUHPerdata: Tanggung jawab hukum tidak hanya atas perbuatan yang disengaja, tetapi juga kelalaian/kurang hati-hati serta tanggung jawab atas bawahan/barang di bawah pengawasannya.',
      '• UU No. 1 Tahun 2023 tentang Kitab Undang-Undang Hukum Pidana (KUHP Baru — berlaku efektif 2026): Ketentuan terkait perbuatan curang/penipuan dan penggelapan apabila terdapat indikasi unsur pidana.',
      '• SEMA No. 4 Tahun 2016 (Rumusan Kamar Perdata): Penegasan kriteria iktikad baik dan perlindungan hukum bagi pihak yang dirugikan.'
    ],
    jurisprudence: [
      '• Putusan MA No. 3191 K/Pdt/1984: Perbuatan melawan hukum tidak hanya terbatas pada pelanggaran undang-undang tertulis, tetapi juga melanggar hak subjektif orang lain, kesusilaan, atau kepatutan.',
      '• Putusan MA No. 1296 K/Pdt/2007: Unsur PMH harus memenuhi perbuatan melawan hukum, kesalahan, kerugian, dan hubungan kausalitas langsung antara perbuatan dan kerugian.',
      '• Putusan MA No. 2820 K/Pdt/2012: Penguasaan atau pemanfaatan objek/hak milik pihak lain tanpa alas hak yang sah merupakan Perbuatan Melawan Hukum.'
    ]
  },
  hutang_piutang: {
    label: 'Hutang Piutang & Tunggakan Pembayaran',
    keywords: ['utang', 'hutang', 'piutang', 'bayar', 'pembayaran', 'tagihan', 'invoice', 'tunggakan', 'pinjaman', 'kredit', 'giro', 'cek kosong', 'jatuh tempo', 'pelunasan', 'cicilan'],
    sources: [
      '• Pasal 1238 & 1243 KUHPerdata: Kewajiban pembayaran utang jatuh tempo dan hak menuntut ganti rugi serta bunga atas keterlambatan pelunasan.',
      '• Pasal 1250 KUHPerdata jo. Staatsblad 1848 No. 22: Dalam perikatan yang hanya berhubungan dengan pembayaran sejumlah uang, ganti rugi keterlambatan berupa bunga moratoir (6% per tahun) kecuali diperjanjikan lain.',
      '• Pasal 1754–1769 KUHPerdata: Ketentuan perjanjian pinjam-meminjam dan kewajiban pengembalian dalam jumlah serta kondisi yang sama.',
      '• UU No. 37 Tahun 2004 tentang Kepailitan & PKPU (Pasal 2 ayat (1)): Utang yang telah jatuh waktu dan dapat ditagih bersama minimal satu kreditor lain dapat menjadi dasar permohonan PKPU/Kepailitan.'
    ],
    jurisprudence: [
      '• Putusan MA No. 2106 K/Pdt/2008: Pengakuan utang atau bukti tagihan/invoice yang telah diterima tanpa keberatan mengikat debitur untuk melunasi kewajibannya.',
      '• SEMA No. 3 Tahun 2018 (Rumusan Kamar Perdata): Penegasan pembuktian utang yang telah jatuh tempo dan batas kewajaran bunga/denda keterlambatan.',
      '• Putusan MA No. 701 K/Pdt.Sus-Pailit/2014: Pembuktian sederhana dalam perkara utang jatuh tempo yang dapat ditagih melalui mekanisme PKPU/Kepailitan.'
    ]
  },
  ketenagakerjaan: {
    label: 'Ketenagakerjaan & Hubungan Industrial (PHI)',
    keywords: ['phk', 'karyawan', 'pekerja', 'buruh', 'pesangon', 'upah', 'gaji', 'pkwt', 'pkwtt', 'phi', 'disnaker', 'bipartit', 'tripartit', 'lembur', 'bpjs', 'mutasi'],
    sources: [
      '• UU No. 13 Tahun 2003 tentang Ketenagakerjaan sebagaimana diubah dengan UU No. 6 Tahun 2023 (Penetapan Perppu Cipta Kerja).',
      '• Putusan Mahkamah Konstitusi No. 168/PUU-XXI/2023 (Update Penting): Memperbarui norma jangka waktu PKWT, tata cara PHK wajib perundingan bipartit, serta formula perhitungan upah dan pesangon.',
      '• PP No. 35 Tahun 2021 tentang PKWT, Alih Daya, Waktu Kerja & Istirahat, dan Pemutusan Hubungan Kerja.',
      '• UU No. 2 Tahun 2004 tentang Penyelesaian Perselisihan Hubungan Industrial (PPHI): Tahapan wajib Bipartit, Mediasi/Konsiliasi Disnaker, hingga gugatan ke PHI.'
    ],
    jurisprudence: [
      '• Putusan MK No. 168/PUU-XXI/2023: Pengusaha tidak dapat melakukan PHK sepihak tanpa melalui perundingan bipartit yang sungguh-sungguh dan putusan lembaga penyelesaian PPHI apabila tidak tercapai kesepakatan.',
      '• SEMA No. 3 Tahun 2018 & SEMA No. 2 Tahun 2019 (Kamar Perdata Khusus PHI): Pedoman hak pekerja atas upah proses dan kompensasi berakhirnya PKWT.',
      '• Putusan MA No. 512 K/Pdt.Sus-PHI/2019: Pemutusan hubungan kerja tanpa prosedur peringatan/bipartit yang sah mewajibkan pemenuhan hak-hak normatif pekerja.'
    ]
  },
  properti_tanah: {
    label: 'Sengketa Properti, Konstruksi & Pertanahan',
    keywords: ['tanah', 'sertifikat', 'shm', 'hgb', 'properti', 'konstruksi', 'bangunan', 'sewa', 'kontraktor', 'proyek', 'tower', 'apartemen', 'ppjb', 'ajb', 'lahan', 'kavling'],
    sources: [
      '• UU No. 5 Tahun 1960 tentang Peraturan Dasar Pokok-Pokok Agraria (UUPA) & PP No. 18 Tahun 2021 tentang Hak Pengelolaan, Hak Atas Tanah, Satuan Rumah Susun, dan Pendaftaran Tanah.',
      '• UU No. 2 Tahun 2017 tentang Jasa Konstruksi sebagaimana diubah dengan UU No. 6 Tahun 2023 (Cipta Kerja): Standar kegagalan bangunan dan penyelesaian sengketa konstruksi.',
      '• KUHPerdata Pasal 1548–1600 (Sewa-Menyewa) dan Pasal 1601b (Pemborongan Pekerjaan).',
      '• SEMA No. 4 Tahun 2016: Kriteria perlindungan hukum bagi pembeli beritikad baik atas objek tanah/properti.'
    ],
    jurisprudence: [
      '• Putusan MA No. 1420 K/Pdt/2011: Penyerahan objek bangunan/proyek yang terlambat dan tidak sesuai spesifikasi teknis merupakan wanprestasi pemborongan pekerjaan.',
      '• Putusan MA No. 265 K/Pdt/2012: Pemegang sertifikat hak atas tanah yang sah dilindungi undang-undang sepanjang diperoleh dengan itikad baik.',
      '• SEMA No. 4 Tahun 2016: Perjanjian Pengikatan Jual Beli (PPJB) lunas yang diikuti penguasaan fisik objek memberikan kedudukan hukum kuat bagi pembeli.'
    ]
  },
  hki_ite: {
    label: 'HKI (Merek/Hak Cipta) & ITE',
    keywords: ['merek', 'brand', 'logo', 'hak cipta', 'paten', 'hki', 'djki', 'plagiat', 'tiruan', 'software', 'aplikasi', 'data', 'siber', 'ite', 'elektronik', 'domain'],
    sources: [
      '• UU No. 20 Tahun 2016 tentang Merek dan Indikasi Geografis sebagaimana diubah dengan UU No. 6 Tahun 2023 (Pasal 21 & Pasal 83 tentang gugatan pelanggaran merek).',
      '• UU No. 28 Tahun 2014 tentang Hak Cipta: Hak eksklusif pencipta dan larangan penggunaan komersial tanpa izin.',
      '• UU No. 1 Tahun 2024 tentang Perubahan Kedua atas UU No. 11 Tahun 2008 tentang Informasi dan Transaksi Elektronik (UU ITE Update): Pengakuan alat bukti elektronik dan larangan akses/penyebaran data tanpa hak.'
    ],
    jurisprudence: [
      '• Putusan MA No. 1072 K/Pdt.Sus-HKI/2018: Pendaftaran atau penggunaan merek yang memiliki persamaan pada pokoknya dengan merek terkenal/terdaftar milik pihak lain didasari itikad tidak baik.',
      '• Putusan MA No. 366 K/Pdt.Sus-HKI/2019: Pemilik merek terdaftar berhak menuntut penghentian penggunaan dan ganti rugi terhadap pihak yang memakai merek tanpa hak.'
    ]
  },
  korporasi: {
    label: 'Sengketa Korporasi, RUPS & Pemegang Saham',
    keywords: ['saham', 'rups', 'rupslb', 'direksi', 'komisaris', 'akta', 'dividen', 'akuisisi', 'merger', 'perseroan', 'pt', 'pemegang saham', 'kuorum'],
    sources: [
      '• UU No. 40 Tahun 2007 tentang Perseroan Terbatas sebagaimana diubah dengan UU No. 6 Tahun 2023 (Cipta Kerja): Prinsip Fiduciary Duty Direksi (Pasal 97), pengawasan Komisaris (Pasal 108), dan keabsahan RUPS (Pasal 75–91).',
      '• Pasal 61 UU PT: Hak setiap pemegang saham untuk mengajukan gugatan terhadap Perseroan ke Pengadilan Negeri apabila dirugikan karena tindakan Perseroan yang tidak adil dan tanpa alasan wajar.',
      '• PP No. 8 Tahun 2021 tentang Modal Dasar Perseroan serta Pendaftaran Pendirian, Perubahan, dan Pembubaran Perseroan.'
    ],
    jurisprudence: [
      '• Putusan MA No. 1934 K/Pdt/2010: Keputusan RUPS/RUPSLB yang diambil tanpa memenuhi syarat pemanggilan dan kuorum sebagaimana diatur UU PT dan Anggaran Dasar dapat dibatalkan.',
      '• Putusan MA No. 2539 K/Pdt/2015: Direksi yang melakukan tindakan melampaui kewenangan atau melanggar fiduciary duty bertanggung jawab secara pribadi atas kerugian yang timbul.'
    ]
  }
};

let laState = {
  clientId: '',
  clientCustom: '',
  opposingParty: '',
  opposingAddress: '',
  category: 'auto',
  chronology: '',
  somasiEditedManually: false,
  letterNo: '',
  somasiStage: 'SOMASI I (PERTAMA)',
  deadlineDays: '7 (tujuh)'
};

function detectLegalCategory(chronology, chosenCat) {
  if (chosenCat && chosenCat !== 'auto' && LEGAL_KNOWLEDGE_BASE[chosenCat]) {
    return chosenCat;
  }
  const text = String(chronology || '').toLowerCase();
  if (!text.trim()) return 'wanprestasi';
  let bestKey = 'wanprestasi';
  let bestScore = 0;
  Object.entries(LEGAL_KNOWLEDGE_BASE).forEach(([key, data]) => {
    let score = 0;
    data.keywords.forEach(kw => {
      if (text.includes(kw)) score += 1;
    });
    if (score > bestScore) {
      bestScore = score;
      bestKey = key;
    }
  });
  return bestKey;
}

function getSelectedClientInfo() {
  if (laState.clientId === 'custom') {
    return {
      name: laState.clientCustom.trim() || '[Nama Klien]',
      city: 'Jakarta',
      email: '-',
      type: 'corporate'
    };
  }
  const c = db.clients.find(x => String(x.id) === String(laState.clientId));
  if (c) return c;
  return { name: '[Pilih Nama Klien]', city: 'Jakarta', email: '-', type: 'corporate' };
}

function generateLegalAnalysisOutput() {
  const catKey = detectLegalCategory(laState.chronology, laState.category);
  const kb = LEGAL_KNOWLEDGE_BASE[catKey] || LEGAL_KNOWLEDGE_BASE.wanprestasi;
  const client = getSelectedClientInfo();
  const oppName = laState.opposingParty.trim() || '[Nama Pihak Lawan]';
  const chron = laState.chronology.trim();

  const sourcesText = `[Kategori Terdeteksi: ${kb.label}]\n\n${kb.sources.join('\n\n')}`;
  const jurisText = kb.jurisprudence.join('\n\n');

  const chronExcerpt = chron
    ? `Berdasarkan kronologi yang disampaikan, yaitu:\n"${chron}"`
    : 'Berdasarkan uraian fakta dan hubungan hukum antara Klien dengan Pihak Lawan (lengkapi kolom kronologi untuk analisis fakta yang lebih spesifik),';

  const argsText = [
    `1. KEDUDUKAN HUKUM (LEGAL STANDING):\n${client.name} memiliki hubungan hukum dan kepentingan hukum yang sah serta dirugikan secara langsung akibat tindakan/kelalaian ${oppName}.`,
    `2. ANALISIS UNSUR & FAKTA (${kb.label.toUpperCase()}):\n${chronExcerpt}\nTindakan ${oppName} tersebut memenuhi unsur pelanggaran kewajiban hukum berdasarkan ${kb.label} sebagaimana diatur dalam sumber hukum di atas.`,
    `3. KAUSALITAS KERUGIAN:\nTerdapat hubungan sebab-akibat (kausalitas) langsung antara perbuatan/kelalaian ${oppName} dengan kerugian materiil maupun immateriil yang diderita oleh ${client.name}.`,
    `4. UPAYA HUKUM & TUNTUTAN:\nSebelum menempuh jalur litigasi/arbitrase maupun pelaporan lebih lanjut, ${client.name} melalui kuasa hukumnya patut menyampaikan Somasi/Teguran Tertulis (Pasal 1238 KUHPerdata) agar ${oppName} segera memenuhi kewajiban hukumnya dalam tenggang waktu yang ditentukan.`
  ].join('\n\n');

  return { catKey, label: kb.label, sourcesText, jurisText, argsText };
}

function buildSomasiDraft(analysis) {
  const client = getSelectedClientInfo();
  const oppName = laState.opposingParty.trim() || '[NAMA PIHAK LAWAN]';
  const oppAddr = laState.opposingAddress.trim() || 'Di Tempat';
  const chron = laState.chronology.trim() || '[Uraikan kronologi kejadian, tanggal perjanjian/peristiwa, serta nilai kerugian di sini]';
  const user = (typeof getAuthUser === 'function' && getAuthUser()) || { name: 'Ahmad Cecep Komarudin, S.H., M.H.', title: 'Managing Partner' };

  const now = new Date();
  const bulanRomawi = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][now.getMonth()];
  const tglFormatted = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const nomorSurat = laState.letterNo.trim() || `001/SOM-ACK/${bulanRomawi}/${now.getFullYear()}`;
  const stage = laState.somasiStage || 'SOMASI I (PERTAMA)';
  const deadline = laState.deadlineDays || '7 (tujuh)';

  const sourcesEl = document.getElementById('laLegalSources');
  const argsEl = document.getElementById('laLegalArguments');
  const activeSources = (sourcesEl && sourcesEl.value.trim()) ? sourcesEl.value.trim() : analysis.sourcesText;
  const activeArgs = (argsEl && argsEl.value.trim()) ? argsEl.value.trim() : analysis.argsText;

  return `ACK LAW FIRM | ACK & PARTNERS
Advocates & Legal Consultants
Jakarta, Indonesia | Email: office@acklawfirm.co.id
====================================================================

Jakarta, ${tglFormatted}

Nomor     : ${nomorSurat}
Lampiran  : 1 (satu) berkas Surat Kuasa Khusus
Perihal   : ${stage} — Teguran Hukum & Pemenuhan Kewajiban Hukum (${analysis.label})

Kepada Yth.
${oppName}
${oppAddr}

Dengan hormat,

Yang bertanda tangan di bawah ini, ${user.name}, Advokat dan Konsultan Hukum pada kantor hukum ACK Law Firm | ACK & Partners, dalam hal ini bertindak untuk dan atas nama serta sah mewakili kepentingan hukum klien kami:

   Nama / Badan Hukum : ${client.name}
   Domisili / Kota    : ${client.city || 'Jakarta'}
   (Selanjutnya disebut sebagai "KLIEN KAMI")

Berdasarkan Surat Kuasa Khusus tertanggal ${tglFormatted}, dengan ini kami menyampaikan ${stage} kepada Saudara/i ${oppName} terkait permasalahan hukum sebagai berikut:

I. DUDUK PERKARA (KRONOLOGI)
${chron}

II. DASAR HUKUM & ARGUMENTASI HUKUM
Bahwa atas perbuatan/kelalaian Saudara tersebut di atas, berdasarkan peraturan perundang-undangan yang berlaku di Republik Indonesia antara lain:
${activeSources}

Serta berdasarkan analisis argumentasi hukum kami:
${activeArgs}

III. PERINGATAN & TUNTUTAN (SOMASI)
Berdasarkan seluruh uraian fakta dan dasar hukum tersebut di atas, dengan ini kami memperingatkan dengan tegas agar Saudara/i ${oppName} dalam jangka waktu paling lambat ${deadline} hari kalender terhitung sejak tanggal diterimanya surat ini, segera:
1. Memberikan klarifikasi resmi secara tertulis dan itikad baik penyelesaian kepada kami selaku Kuasa Hukum Klien Kami;
2. Memenuhi seluruh kewajiban hukum dan/atau mengganti seluruh kerugian yang timbul akibat perbuatan/kelalaian Saudara kepada Klien Kami.

Apabila hingga batas waktu tersebut di atas Saudara tidak mengindahkan Somasi ini atau tidak menunjukkan itikad baik untuk menyelesaikan kewajiban Saudara, maka Klien Kami akan menggunakan seluruh hak hukumnya sesuai peraturan perundang-undangan yang berlaku, termasuk namun tidak terbatas pada pengajuan gugatan perdata/niaga ke Pengadilan Negeri yang berwenang, permohonan arbitrase/PKPU, maupun laporan kepada instansi penegak hukum terkait tanpa pemberitahuan lebih lanjut.

Demikian Somasi ini kami sampaikan untuk menjadi perhatian dan dilaksanakan sebagaimana mestinya.

Hormat kami,
Kuasa Hukum ${client.name}
ACK LAW FIRM | ACK & PARTNERS


( ${user.name} )
${user.title || 'Advokat / Kuasa Hukum'}`;
}

const LA_HIDDEN_CLIENTS_KEY = 'ack_la_hidden_client_pills_v1';
const LA_HIDDEN_OPPOSING_KEY = 'ack_la_hidden_opposing_pills_v1';

function getHiddenClientPills() {
  try {
    const raw = localStorage.getItem(LA_HIDDEN_CLIENTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) { return []; }
}

function saveHiddenClientPills(list) {
  try { localStorage.setItem(LA_HIDDEN_CLIENTS_KEY, JSON.stringify(list)); } catch (e) {}
}

function getHiddenOpposingPills() {
  try {
    const raw = localStorage.getItem(LA_HIDDEN_OPPOSING_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) { return []; }
}

function saveHiddenOpposingPills(list) {
  try { localStorage.setItem(LA_HIDDEN_OPPOSING_KEY, JSON.stringify(list)); } catch (e) {}
}

function getAllOpposingPartySuggestions() {
  const hidden = new Set(getHiddenOpposingPills().map(x => String(x).trim().toLowerCase()));
  const set = new Set();
  (db.conflicts || []).forEach(c => {
    const val = (c.opposingParty || '').trim();
    if (val && !hidden.has(val.toLowerCase())) set.add(val);
  });
  (db.matters || []).forEach(m => {
    const val = (m.opposingParty || '').trim();
    if (val && !hidden.has(val.toLowerCase())) set.add(val);
  });
  return Array.from(set);
}

function getVisibleLaClients() {
  const hidden = new Set(getHiddenClientPills().map(x => String(x)));
  return (db.clients || []).filter(c => !hidden.has(String(c.id)));
}

function confirmDeleteLaClient(clientId, name) {
  openModal('Hapus Pilihan Klien', `
    <div class="space-y-4">
      <p class="text-slate-700 text-sm">Hapus <b>${esc(name)}</b> dari pilihan cepat Analisis Hukum &amp; Somasi? (Data klien di menu <b>Klien &amp; Cek Konflik</b> tetap aman dan tidak terhapus.)</p>
      <div class="flex justify-end gap-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-xs font-medium">Batal</button>
        <button type="button" id="confirmDelLaClientBtn" class="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold">Ya, Hapus</button>
      </div>
    </div>
  `);
  document.getElementById('confirmDelLaClientBtn').addEventListener('click', () => {
    const list = getHiddenClientPills();
    if (!list.some(x => String(x) === String(clientId))) {
      list.push(String(clientId));
      saveHiddenClientPills(list);
    }
    const visible = getVisibleLaClients();
    if (String(laState.clientId) === String(clientId)) {
      laState.clientId = visible.length ? String(visible[0].id) : 'custom';
    }
    closeModal();
    render();
    showToast(`Klien "${name}" dihapus dari pilihan cepat`);
  });
}

function removeLaOpposingPill(name) {
  const target = (name || '').trim();
  if (!target) return;
  openModal('Hapus Pilihan Pihak Lawan', `
    <div class="space-y-4">
      <p class="text-slate-700 text-sm">Hapus <b>${esc(target)}</b> dari daftar pilihan cepat Pihak Lawan? (Data perkara &amp; cek konflik tetap aman.)</p>
      <div class="flex justify-end gap-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-xs font-medium">Batal</button>
        <button type="button" id="confirmDelLaOppBtn" class="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold">Ya, Hapus</button>
      </div>
    </div>
  `);
  document.getElementById('confirmDelLaOppBtn').addEventListener('click', () => {
    const list = getHiddenOpposingPills();
    if (!list.some(x => String(x).toLowerCase() === target.toLowerCase())) {
      list.push(target);
      saveHiddenOpposingPills(list);
    }
    if ((laState.opposingParty || '').trim().toLowerCase() === target.toLowerCase()) {
      laState.opposingParty = '';
    }
    closeModal();
    render();
    showToast(`Pihak lawan "${target}" dihapus dari pilihan cepat`);
  });
}

function formatFileSizeKb(bytes) {
  const b = Number(bytes || 0);
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
}

function renderMasterKopCardHtml() {
  const cfg = typeof getMasterLetterheadConfig === 'function'
    ? getMasterLetterheadConfig()
    : { enabled: false, fileName: '', fileSize: 0, uploadedAt: '', dataBase64: '' };
  const hasFile = !!cfg.dataBase64;
  const isActive = cfg.enabled && hasFile;
  const badgeHtml = isActive
    ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">Aktif — Berkop Resmi</span>'
    : (cfg.enabled && !hasFile
      ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">Aktif (Belum Ada File Master)</span>'
      : '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">Nonaktif</span>');

  return `
    <div id="laMasterKopCard" class="p-4 rounded-xl border ${isActive ? 'border-emerald-200 bg-emerald-50/50' : 'border-slate-200 bg-slate-50/70'} space-y-2.5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div class="flex items-center gap-2 flex-wrap">
          <i data-lucide="stamp" class="w-4 h-4 ${isActive ? 'text-emerald-700' : 'text-navy-700'}"></i>
          <span class="font-bold text-xs text-navy-900">Master Kop Surat & Footer Resmi (.docx)</span>
          ${badgeHtml}
        </div>
        <label class="inline-flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-navy-900">
          <input id="laMasterKopToggle" type="checkbox" ${cfg.enabled ? 'checked' : ''} onchange="toggleMasterLetterheadActive(this.checked)" class="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
          Aktifkan kop & footer pada dokumen unduhan
        </label>
      </div>

      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div class="text-[11px] text-slate-600 leading-relaxed">
          ${hasFile
            ? `File master terpasang: <b class="text-navy-900">${esc(cfg.fileName)}</b> (${formatFileSizeKb(cfg.fileSize)} • diunggah ${esc(cfg.uploadedAt)}).`
            : 'Unggah 1 file master <b>.docx</b> kosong yang hanya berisi <b>kop surat (header)</b> dan <b>footer</b> resmi kantor hukum.'}
          <div class="text-[10.5px] text-slate-500 mt-0.5">Standar otomatis saat unduh: Kertas A4, Margin Kiri 4 cm / Atas-Kanan-Bawah 3 cm, Times New Roman (Judul 14 pt Bold Center, Isi 12 pt Justify, Spasi 1,5, Indent 1,25 cm, Nomor Halaman).</div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <label for="laMasterKopInput" class="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-700 hover:bg-navy-800 text-white text-[11px] font-semibold shadow-sm">
            <i data-lucide="upload" class="w-3.5 h-3.5"></i> ${hasFile ? 'Ganti Master .docx' : 'Upload Master .docx'}
          </label>
          <input id="laMasterKopInput" type="file" accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" class="hidden" onchange="handleMasterKopUpload(this)" />
          ${hasFile ? `<button type="button" onclick="removeMasterLetterheadFile()" class="px-2.5 py-1.5 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 text-rose-700 text-[11px] font-semibold">Hapus</button>` : ''}
        </div>
      </div>
    </div>
  `;
}

function refreshMasterKopCard() {
  const card = document.getElementById('laMasterKopCard');
  if (!card) return;
  card.outerHTML = renderMasterKopCardHtml();
  if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();
}

function toggleMasterLetterheadActive(checked) {
  if (typeof setMasterLetterheadEnabled === 'function') {
    setMasterLetterheadEnabled(!!checked);
  }
  const cfg = typeof getMasterLetterheadConfig === 'function' ? getMasterLetterheadConfig() : {};
  if (checked && !cfg.dataBase64) {
    showToast('Ceklis diaktifkan. Silakan unggah file master kop surat (.docx) terlebih dahulu.');
  } else if (checked) {
    showToast('Kop surat & footer resmi DIAKTIFKAN untuk dokumen yang diunduh.');
  } else {
    showToast('Kop surat & footer resmi dinonaktifkan (dokumen memakai format standar polos).');
  }
  refreshMasterKopCard();
}

function handleMasterKopUpload(input) {
  const file = input?.files?.[0];
  if (!file) return;
  if (!/\.docx$/i.test(file.name)) {
    input.value = '';
    return showToast('Format harus berupa file Microsoft Word (.docx).', 'error');
  }
  if (file.size > 3.5 * 1024 * 1024) {
    input.value = '';
    return showToast('Ukuran file terlalu besar (maksimal 3,5 MB).', 'error');
  }
  const reader = new FileReader();
  reader.onload = async () => {
    try {
      const buf = reader.result;
      if (typeof JSZip !== 'undefined') {
        const z = await JSZip.loadAsync(buf);
        if (!z.file('word/document.xml')) {
          input.value = '';
          return showToast('File .docx tidak valid (tidak ditemukan struktur Word).', 'error');
        }
      }
      const b64 = arrayBufferToBase64(buf);
      const uploadedAt = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
      const res = saveMasterLetterheadConfig({
        enabled: true,
        fileName: file.name,
        fileSize: file.size,
        uploadedAt,
        dataBase64: b64
      });
      if (!res.ok) {
        input.value = '';
        return showToast(res.error || 'Gagal menyimpan master kop surat.', 'error');
      }
      showToast(`Master kop surat "${file.name}" berhasil disimpan & diaktifkan.`);
      refreshMasterKopCard();
    } catch (err) {
      input.value = '';
      showToast('Gagal membaca file .docx. Pastikan file tidak rusak atau terkunci password.', 'error');
    }
  };
  reader.readAsArrayBuffer(file);
}

function removeMasterLetterheadFile() {
  if (typeof clearMasterLetterhead === 'function') clearMasterLetterhead();
  showToast('File master kop surat telah dihapus.');
  refreshMasterKopCard();
}

function renderLegalAnalysis() {
  if (!laState.clientId && db.clients.length > 0) {
    laState.clientId = String(db.clients[0].id);
  }
  const visibleLaClients = getVisibleLaClients();
  if (laState.clientId !== 'custom' && !visibleLaClients.some(c => String(c.id) === String(laState.clientId))) {
    laState.clientId = visibleLaClients.length ? String(visibleLaClients[0].id) : 'custom';
  }
  const analysis = generateLegalAnalysisOutput();
  const somasiDraft = buildSomasiDraft(analysis);
  const opposingSuggestions = getAllOpposingPartySuggestions();
  const savedHistory = db.legalAnalyses || [];

  return `
    <div class="space-y-6">
      <!-- Panel 1: Input Kasus (Klien, Pihak Lawan, Kronologi) -->
      <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 class="font-bold text-base text-navy-900 flex items-center gap-2">
              <i data-lucide="scale" class="w-5 h-5 text-navy-700"></i> Input Data Kasus & Kronologi
            </h2>
            <p class="text-xs text-slate-500 mt-0.5">Klik nama klien, klik pihak lawan, lalu masukkan kronologi. Sumber hukum update, yurisprudensi, argumentasi, dan somasi akan otomatis tersusun.</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="fillSampleChronology()" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-medium text-slate-700">
              Isi Contoh Kasus
            </button>
            <button type="button" onclick="runLegalAnalysisNow(true)" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-navy-700 hover:bg-navy-800 text-white text-xs font-semibold shadow-sm">
              <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> Analisis & Perbarui Somasi
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <!-- Klien (Klik) -->
          <div class="space-y-2.5 bg-slate-50/70 p-4 rounded-xl border border-slate-200">
            <label class="block text-xs font-bold uppercase tracking-wider text-navy-800">1. Pilih Klien (Klik Nama Klien)</label>
            <div class="flex flex-wrap gap-1.5" id="laClientPills">
              ${visibleLaClients.map(c => {
                const isSel = String(laState.clientId) === String(c.id);
                const safeName = esc(c.name).replace(/'/g, "\\'");
                return `
                <span data-client-chip="${c.id}" class="inline-flex items-center rounded-lg text-xs font-medium border transition overflow-hidden ${isSel ? 'bg-navy-700 text-white border-navy-700 shadow-xs' : 'bg-white text-slate-700 border-slate-300 hover:border-navy-400'}">
                  <button type="button" data-select-client="${c.id}" onclick="selectLaClient('${c.id}')" class="px-2.5 py-1 text-left">${esc(c.name)}</button>
                  <button type="button" onclick="confirmDeleteLaClient('${c.id}', '${safeName}')" aria-label="Hapus klien ${esc(c.name)}" title="Hapus klien" class="pr-2 pl-1 py-1 ${isSel ? 'text-white/75 hover:text-white' : 'text-slate-400 hover:text-rose-600'} transition">&times;</button>
                </span>`;
              }).join('')}
              <button type="button" data-select-client="custom" onclick="selectLaClient('custom')" class="px-2.5 py-1 rounded-lg text-xs font-medium border transition ${laState.clientId === 'custom' ? 'bg-navy-700 text-white border-navy-700' : 'bg-white text-slate-600 border-dashed border-slate-300 hover:border-navy-400'}">
                + Klien Lainnya
              </button>
            </div>
            <div class="pt-1">
              <select id="laClientId" onchange="selectLaClient(this.value)" class="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg">
                ${visibleLaClients.map(c => `<option value="${c.id}" ${String(laState.clientId) === String(c.id) ? 'selected' : ''}>${esc(c.code)} — ${esc(c.name)}</option>`).join('')}
                <option value="custom" ${laState.clientId === 'custom' ? 'selected' : ''}>+ Input Manual Nama Klien Baru</option>
              </select>
            </div>
            <div id="laClientCustomWrap" class="${laState.clientId === 'custom' ? '' : 'hidden'}">
              <input id="laClientCustom" type="text" value="${esc(laState.clientCustom)}" oninput="laState.clientCustom=this.value; updateAnalysisPanels(false)" placeholder="Ketik nama klien..." class="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg" />
            </div>
          </div>

          <!-- Pihak Lawan (Klik) -->
          <div class="space-y-2.5 bg-slate-50/70 p-4 rounded-xl border border-slate-200">
            <label class="block text-xs font-bold uppercase tracking-wider text-rose-800">2. Pilih Pihak Lawan (Klik atau Ketik)</label>
            <div class="flex flex-wrap gap-1.5" id="laOpposingPills">
              ${opposingSuggestions.length === 0 ? '<span class="text-xs text-slate-400 italic">Belum ada pilihan tersimpan. Ketik nama pihak lawan di bawah.</span>' : opposingSuggestions.map(op => {
                const isSel = laState.opposingParty.trim().toLowerCase() === op.toLowerCase();
                const safeOp = esc(op).replace(/'/g, "\\'");
                return `
                <span data-opposing-chip="${esc(op)}" class="inline-flex items-center rounded-lg text-xs font-medium border transition overflow-hidden ${isSel ? 'bg-rose-700 text-white border-rose-700 shadow-xs' : 'bg-white text-slate-700 border-slate-300 hover:border-rose-400'}">
                  <button type="button" data-select-opposing="${esc(op)}" onclick="selectLaOpposing('${safeOp}')" class="px-2.5 py-1 text-left">${esc(op)}</button>
                  <button type="button" onclick="removeLaOpposingPill('${safeOp}')" aria-label="Hapus pihak lawan ${esc(op)}" title="Hapus pihak lawan" class="pr-2 pl-1 py-1 ${isSel ? 'text-white/75 hover:text-white' : 'text-slate-400 hover:text-rose-600'} transition">&times;</button>
                </span>`;
              }).join('')}
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <input id="laOpposingParty" type="text" value="${esc(laState.opposingParty)}" oninput="laState.opposingParty=this.value; updateAnalysisPanels(false)" placeholder="Nama Pihak Lawan..." class="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg" />
              <input id="laOpposingAddress" type="text" value="${esc(laState.opposingAddress)}" oninput="laState.opposingAddress=this.value; updateAnalysisPanels(false)" placeholder="Alamat / Kota Pihak Lawan..." class="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg" />
            </div>
          </div>
        </div>

        <!-- Kolom Khusus Kronologi -->
        <div class="space-y-2">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <label for="laChronology" class="block text-xs font-bold uppercase tracking-wider text-navy-800">3. Kolom Khusus Kronologi Kasus / Duduk Perkara</label>
            <div class="flex items-center gap-2">
              <span class="text-xs text-slate-500">Bidang Hukum:</span>
              <select id="laCategory" onchange="laState.category=this.value; updateAnalysisPanels(false)" class="px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg font-medium text-navy-900">
                <option value="auto" ${laState.category === 'auto' ? 'selected' : ''}>Deteksi Otomatis dari Kronologi</option>
                ${Object.entries(LEGAL_KNOWLEDGE_BASE).map(([k, v]) => `<option value="${k}" ${laState.category === k ? 'selected' : ''}>${esc(v.label)}</option>`).join('')}
              </select>
            </div>
          </div>
          <textarea id="laChronology" rows="4" oninput="laState.chronology=this.value; updateAnalysisPanels(false)" placeholder="Tuliskan kronologi lengkap: tanggal perjanjian/kejadian, kewajiban yang dilanggar pihak lawan, jumlah kerugian/tagihan, serta upaya komunikasi yang telah dilakukan..." class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-navy-600 bg-white">${esc(laState.chronology)}</textarea>
          <div class="flex items-center justify-between text-xs">
            <span id="laDetectedBadge" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-navy-50 text-navy-800 border border-navy-200 font-semibold">
              <i data-lucide="cpu" class="w-3.5 h-3.5"></i> Kategori Analisis: ${esc(analysis.label)}
            </span>
            <span class="text-slate-400">Ketiga kolom analisis di bawah diperbarui otomatis saat mengetik</span>
          </div>
        </div>
      </div>

      <!-- Panel 2: 3 Kolom Otomatis (Sumber Hukum Update, Yurisprudensi, Argumentasi Hukum) -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col space-y-2.5">
          <div class="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 class="font-bold text-sm text-navy-900 flex items-center gap-1.5">
              <i data-lucide="book-open-check" class="w-4 h-4 text-emerald-600"></i> Sumber Hukum Update
            </h3>
            <button type="button" onclick="copyFieldText('laLegalSources', 'Sumber Hukum')" class="text-xs text-navy-700 hover:underline font-medium">Salin</button>
          </div>
          <textarea id="laLegalSources" rows="11" class="w-full flex-1 p-2.5 text-xs leading-relaxed text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-500">${esc(analysis.sourcesText)}</textarea>
        </div>

        <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col space-y-2.5">
          <div class="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 class="font-bold text-sm text-navy-900 flex items-center gap-1.5">
              <i data-lucide="landmark" class="w-4 h-4 text-amber-600"></i> Yurisprudensi
            </h3>
            <button type="button" onclick="copyFieldText('laJurisprudence', 'Yurisprudensi')" class="text-xs text-navy-700 hover:underline font-medium">Salin</button>
          </div>
          <textarea id="laJurisprudence" rows="11" class="w-full flex-1 p-2.5 text-xs leading-relaxed text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-500">${esc(analysis.jurisText)}</textarea>
        </div>

        <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col space-y-2.5">
          <div class="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 class="font-bold text-sm text-navy-900 flex items-center gap-1.5">
              <i data-lucide="gavel" class="w-4 h-4 text-indigo-600"></i> Argumentasi Hukum
            </h3>
            <button type="button" onclick="copyFieldText('laLegalArguments', 'Argumentasi Hukum')" class="text-xs text-navy-700 hover:underline font-medium">Salin</button>
          </div>
          <textarea id="laLegalArguments" rows="11" class="w-full flex-1 p-2.5 text-xs leading-relaxed text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-500">${esc(analysis.argsText)}</textarea>
        </div>
      </div>

      <!-- Panel 3: Draf Somasi Siap Edit & Tinggal Unduh -->
      <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h3 class="font-bold text-base text-navy-900 flex items-center gap-2">
              <i data-lucide="file-text" class="w-5 h-5 text-navy-700"></i> Draf Surat Somasi (Siap Edit & Tinggal Unduh)
            </h3>
            <p class="text-xs text-slate-500 mt-0.5">Anda dapat mengedit langsung seluruh isi surat di bawah ini sebelum mengunduh ke Microsoft Word (.docx) atau PDF sesuai Standar Baku Penulisan.</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="regenerateSomasiFromAnalysis()" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-medium text-slate-700">
              <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i> Sinkronkan Ulang Draf
            </button>
            <button type="button" onclick="saveLegalAnalysisRecord()" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-navy-300 bg-navy-50 hover:bg-navy-100 text-xs font-semibold text-navy-800">
              <i data-lucide="save" class="w-3.5 h-3.5"></i> Simpan Riwayat
            </button>
            <button type="button" onclick="copyFieldText('laSomasiEditor', 'Surat Somasi')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-medium text-slate-700">
              <i data-lucide="copy" class="w-3.5 h-3.5"></i> Salin
            </button>
            <button type="button" onclick="downloadSomasiWord()" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm">
              <i data-lucide="download" class="w-3.5 h-3.5"></i> Unduh Word (.docx)
            </button>
            <button type="button" onclick="printSomasiPdf()" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-navy-700 hover:bg-navy-800 text-white text-xs font-semibold shadow-sm">
              <i data-lucide="printer" class="w-3.5 h-3.5"></i> Cetak / PDF
            </button>
          </div>
        </div>

        ${renderMasterKopCardHtml()}

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">Nomor Surat</label>
            <input id="laLetterNo" type="text" value="${esc(laState.letterNo)}" oninput="laState.letterNo=this.value; if(!laState.somasiEditedManually) regenerateSomasiFromAnalysis()" placeholder="Otomatis (mis. 001/SOM-ACK/XII/2026)" class="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">Tahap Somasi</label>
            <select id="laSomasiStage" onchange="laState.somasiStage=this.value; if(!laState.somasiEditedManually) regenerateSomasiFromAnalysis()" class="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white">
              <option value="SOMASI I (PERTAMA)" ${laState.somasiStage === 'SOMASI I (PERTAMA)' ? 'selected' : ''}>SOMASI I (PERTAMA)</option>
              <option value="SOMASI II (KEDUA)" ${laState.somasiStage === 'SOMASI II (KEDUA)' ? 'selected' : ''}>SOMASI II (KEDUA)</option>
              <option value="SOMASI III / TERAKHIR" ${laState.somasiStage === 'SOMASI III / TERAKHIR' ? 'selected' : ''}>SOMASI III / TERAKHIR</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">Batas Waktu Tanggapan</label>
            <select id="laDeadlineDays" onchange="laState.deadlineDays=this.value; if(!laState.somasiEditedManually) regenerateSomasiFromAnalysis()" class="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white">
              <option value="3 (tiga)" ${laState.deadlineDays === '3 (tiga)' ? 'selected' : ''}>3 (tiga) hari kalender</option>
              <option value="7 (tujuh)" ${laState.deadlineDays === '7 (tujuh)' ? 'selected' : ''}>7 (tujuh) hari kalender</option>
              <option value="14 (empat belas)" ${laState.deadlineDays === '14 (empat belas)' ? 'selected' : ''}>14 (empat belas) hari kalender</option>
            </select>
          </div>
        </div>

        <textarea id="laSomasiEditor" rows="18" oninput="laState.somasiEditedManually=true" class="w-full p-4 text-xs sm:text-sm font-mono leading-relaxed text-slate-800 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-navy-600">${esc(somasiDraft)}</textarea>
      </div>

      ${savedHistory.length > 0 ? `
      <!-- Riwayat Analisis & Somasi Tersimpan -->
      <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
        <h3 class="font-bold text-sm text-navy-900">Riwayat Analisis Hukum & Somasi Tersimpan (${savedHistory.length})</h3>
        <div class="divide-y divide-slate-100">
          ${savedHistory.slice().reverse().map(item => `
            <div class="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs">
              <div>
                <div class="font-semibold text-navy-900">${esc(item.clientName)} <span class="text-slate-400">vs</span> ${esc(item.opposingParty)}</div>
                <div class="text-slate-500">${esc(item.categoryLabel)} • ${esc(item.date)}</div>
              </div>
              <div class="flex gap-2">
                <button type="button" onclick="loadSavedLegalAnalysis(${item.id})" class="px-2.5 py-1 rounded border border-navy-200 text-navy-700 hover:bg-navy-50 font-medium">Muat Ulang</button>
                <button type="button" onclick="confirmDeleteRecord('legalAnalyses', ${item.id}, 'Analisis ${esc(item.clientName)}')" class="px-2.5 py-1 rounded border border-rose-200 text-rose-700 hover:bg-rose-50 font-medium">Hapus</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>` : ''}
    </div>
  `;
}

function selectLaClient(clientId) {
  laState.clientId = String(clientId);
  const sel = document.getElementById('laClientId');
  if (sel) sel.value = laState.clientId;
  const customWrap = document.getElementById('laClientCustomWrap');
  if (customWrap) customWrap.classList.toggle('hidden', laState.clientId !== 'custom');

  document.querySelectorAll('#laClientPills [data-client-chip]').forEach(chip => {
    const isSel = chip.getAttribute('data-client-chip') === laState.clientId;
    chip.className = `inline-flex items-center rounded-lg text-xs font-medium border transition overflow-hidden ${isSel ? 'bg-navy-700 text-white border-navy-700 shadow-xs' : 'bg-white text-slate-700 border-slate-300 hover:border-navy-400'}`;
    const delBtn = chip.querySelectorAll('button')[1];
    if (delBtn) delBtn.className = `pr-2 pl-1 py-1 ${isSel ? 'text-white/75 hover:text-white' : 'text-slate-400 hover:text-rose-600'} transition`;
  });
  const customBtn = document.querySelector('#laClientPills [data-select-client="custom"]');
  if (customBtn) {
    const isCustom = laState.clientId === 'custom';
    customBtn.className = `px-2.5 py-1 rounded-lg text-xs font-medium border transition ${isCustom ? 'bg-navy-700 text-white border-navy-700' : 'bg-white text-slate-600 border-dashed border-slate-300 hover:border-navy-400'}`;
  }
  updateAnalysisPanels(false);
}

function selectLaOpposing(name) {
  laState.opposingParty = name;
  const inp = document.getElementById('laOpposingParty');
  if (inp) inp.value = name;

  document.querySelectorAll('#laOpposingPills [data-opposing-chip]').forEach(chip => {
    const isSel = (chip.getAttribute('data-opposing-chip') || '').trim().toLowerCase() === name.trim().toLowerCase();
    chip.className = `inline-flex items-center rounded-lg text-xs font-medium border transition overflow-hidden ${isSel ? 'bg-rose-700 text-white border-rose-700 shadow-xs' : 'bg-white text-slate-700 border-slate-300 hover:border-rose-400'}`;
    const delBtn = chip.querySelectorAll('button')[1];
    if (delBtn) delBtn.className = `pr-2 pl-1 py-1 ${isSel ? 'text-white/75 hover:text-white' : 'text-slate-400 hover:text-rose-600'} transition`;
  });
  updateAnalysisPanels(false);
}

function updateAnalysisPanels(forceSomasi) {
  const analysis = generateLegalAnalysisOutput();
  const badge = document.getElementById('laDetectedBadge');
  if (badge) {
    badge.innerHTML = `<i data-lucide="cpu" class="w-3.5 h-3.5"></i> Kategori Analisis: ${esc(analysis.label)}`;
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
  const srcEl = document.getElementById('laLegalSources');
  const jurEl = document.getElementById('laJurisprudence');
  const argEl = document.getElementById('laLegalArguments');
  if (srcEl) srcEl.value = analysis.sourcesText;
  if (jurEl) jurEl.value = analysis.jurisText;
  if (argEl) argEl.value = analysis.argsText;

  if (forceSomasi || !laState.somasiEditedManually) {
    const somEl = document.getElementById('laSomasiEditor');
    if (somEl) somEl.value = buildSomasiDraft(analysis);
  }
}

function runLegalAnalysisNow(forceSomasi) {
  if (forceSomasi) laState.somasiEditedManually = false;
  updateAnalysisPanels(true);
  showToast('Analisis hukum & draf somasi berhasil diperbarui');
}

function regenerateSomasiFromAnalysis() {
  laState.somasiEditedManually = false;
  const analysis = generateLegalAnalysisOutput();
  const somEl = document.getElementById('laSomasiEditor');
  if (somEl) somEl.value = buildSomasiDraft(analysis);
  showToast('Draf Somasi disinkronkan dengan analisis terbaru');
}

function fillSampleChronology() {
  if (!laState.clientId && db.clients.length > 0) laState.clientId = String(db.clients[0].id);
  if (!laState.opposingParty) laState.opposingParty = 'PT Batu Bara Prima';
  laState.chronology = 'Pada tanggal 10 Agustus 2026, Klien dan Pihak Lawan menandatangani Perjanjian Pasokan Batubara senilai Rp 18.500.000.000 dengan jadwal pengiriman tahap pertama paling lambat 15 September 2026. Namun hingga melewati tenggat waktu yang disepakati dan meskipun telah dilakukan penagihan lisan serta rapat klarifikasi pada 2 Oktober 2026, Pihak Lawan tetap terlambat dan tidak memenuhi prestasi pengiriman sesuai kontrak sehingga Klien mengalami kerugian operasional.';
  laState.somasiEditedManually = false;
  render();
  showToast('Contoh kronologi kasus berhasil dimuat');
}

function copyFieldText(elId, label) {
  const el = document.getElementById(elId);
  if (!el) return;
  navigator.clipboard?.writeText(el.value).then(() => {
    showToast(`${label} disalin ke clipboard`);
  }).catch(() => {
    el.select();
    document.execCommand('copy');
    showToast(`${label} disalin ke clipboard`);
  });
}

async function downloadSomasiWord() {
  const somEl = document.getElementById('laSomasiEditor');
  const content = somEl ? somEl.value : '';
  if (!content.trim()) return showToast('Draf Somasi masih kosong', 'error');

  const oppName = (laState.opposingParty || 'Pihak_Lawan').replace(/[^a-zA-Z0-9_-]/g, '_');
  const cfg = typeof getMasterLetterheadConfig === 'function' ? getMasterLetterheadConfig() : {};
  const ok = await downloadTextAsRealDocx(`Somasi_${oppName}`, content, { fontFamily: 'Times New Roman', fontSize: 24 });
  if (ok) {
    if (cfg.enabled && cfg.dataBase64) {
      showToast('Surat Somasi (.docx) berkop resmi & sesuai Standar Baku berhasil diunduh');
    } else {
      showToast('Surat Somasi (.docx) sesuai Standar Baku berhasil diunduh');
    }
  }
}

function printSomasiPdf() {
  const somEl = document.getElementById('laSomasiEditor');
  const content = somEl ? somEl.value : '';
  if (!content.trim()) return showToast('Draf Somasi masih kosong', 'error');

  const w = window.open('', '_blank');
  if (!w) return showToast('Pop-up diblokir browser. Izinkan pop-up untuk mencetak PDF.', 'error');
  const html = typeof buildStandardPrintHtml === 'function'
    ? buildStandardPrintHtml('Cetak Surat Somasi', content)
    : `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Cetak Surat Somasi</title><style>@page{size:A4 portrait;margin:3cm 3cm 3cm 4cm;}body{font-family:"Times New Roman",Times,serif;font-size:12pt;line-height:1.5;text-align:justify;white-space:pre-wrap;}</style></head><body>${esc(content)}</body></html>`;
  w.document.write(html);
  w.document.close();
  w.focus();
  setTimeout(() => w.print(), 250);
}

function saveLegalAnalysisRecord() {
  const client = getSelectedClientInfo();
  const analysis = generateLegalAnalysisOutput();
  if (!Array.isArray(db.legalAnalyses)) db.legalAnalyses = [];
  const nextId = db.legalAnalyses.reduce((m, x) => Math.max(m, x.id || 0), 0) + 1;
  db.legalAnalyses.push({
    id: nextId,
    clientId: laState.clientId,
    clientName: client.name,
    opposingParty: laState.opposingParty.trim() || '-',
    opposingAddress: laState.opposingAddress.trim(),
    category: laState.category,
    categoryLabel: analysis.label,
    chronology: laState.chronology,
    sourcesText: document.getElementById('laLegalSources')?.value || analysis.sourcesText,
    jurisText: document.getElementById('laJurisprudence')?.value || analysis.jurisText,
    argsText: document.getElementById('laLegalArguments')?.value || analysis.argsText,
    somasiText: document.getElementById('laSomasiEditor')?.value || '',
    date: new Date().toISOString().slice(0, 10)
  });
  saveState();
  render();
  showToast('Analisis hukum & draf somasi disimpan ke riwayat');
}

function loadSavedLegalAnalysis(id) {
  const item = (db.legalAnalyses || []).find(x => x.id === id);
  if (!item) return;
  laState.clientId = String(item.clientId || '');
  laState.opposingParty = item.opposingParty || '';
  laState.opposingAddress = item.opposingAddress || '';
  laState.category = item.category || 'auto';
  laState.chronology = item.chronology || '';
  laState.somasiEditedManually = true;
  render();
  setTimeout(() => {
    if (document.getElementById('laLegalSources')) document.getElementById('laLegalSources').value = item.sourcesText || '';
    if (document.getElementById('laJurisprudence')) document.getElementById('laJurisprudence').value = item.jurisText || '';
    if (document.getElementById('laLegalArguments')) document.getElementById('laLegalArguments').value = item.argsText || '';
    if (document.getElementById('laSomasiEditor')) document.getElementById('laSomasiEditor').value = item.somasiText || '';
  }, 50);
  showToast('Riwayat analisis hukum dimuat');
}
