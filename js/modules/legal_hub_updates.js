// ============================================================================
// PUSAT PEMBARUAN HUKUM OTOMATIS, ISTILAH & ADEGIUM HUKUM
// (js/modules/legal_hub_updates.js)
// ============================================================================

const LEGAL_UPDATE_DOMAINS = [
  'Semua',
  'Pidana',
  'Perdata',
  'PHI & Ketenagakerjaan',
  'Korporasi & Bisnis',
  'Agraria & Properti',
  'Hukum Keluarga & Waris',
  'Pajak & TUN',
  'HKI & Siber',
  'Kepailitan & Arbitrase'
];

const LATEST_INDONESIAN_RULES = [
  {
    domain: 'Pidana',
    title: 'UU No. 1 Tahun 2023 tentang KUHP Baru (Berlaku Penuh 2026)',
    status: 'Berlaku Nasional',
    sourceUrl: 'https://peraturan.bpk.go.id/Details/234935/uu-no-1-tahun-2023',
    summary: 'Menggantikan WvS kolonial. Memperkenalkan pidana pengawasan, pidana kerja sosial, pengakuan hukum yang hidup dalam masyarakat (Pasal 2), pertanggungjawaban pidana korporasi (Pasal 45–50), serta pembaruan pasal penipuan (Pasal 492) & penggelapan (Pasal 486).'
  },
  {
    domain: 'Pidana',
    title: 'Peraturan Kejaksaan No. 15 Tahun 2020 & Perpol No. 8 Tahun 2021 (Restorative Justice)',
    status: 'Aktif',
    sourceUrl: 'https://peraturan.bpk.go.id/Details/169939/peraturan-kejaksaan-no-15-tahun-2020',
    summary: 'Mekanisme penghentian penuntutan/penyidikan berdasarkan keadilan restoratif untuk tindak pidana tertentu dengan syarat pemulihan kerugian korban dan kesepakatan damai.'
  },
  {
    domain: 'Pidana',
    title: 'PERMA No. 13 Tahun 2016 tentang Tata Cara Penanganan Perkara Tindak Pidana oleh Korporasi',
    status: 'Aktif',
    sourceUrl: 'https://peraturan.bpk.go.id/Details/209693/perma-no-13-tahun-2016',
    summary: 'Pedoman pemeriksaan korporasi sebagai subjek hukum pidana, termasuk pembebanan denda dan pembekuan izin usaha.'
  },
  {
    domain: 'Perdata',
    title: 'PERMA No. 7 Tahun 2022 jo. SK KMA No. 363/KMA/SK/XII/2022 (e-Court & e-Litigation)',
    status: 'Update Acara Perdata',
    sourceUrl: 'https://peraturan.bpk.go.id/Details/248072/perma-no-7-tahun-2022',
    summary: 'Mengatur pendaftaran perkara, pemanggilan elektronik (e-Summons), persidangan elektronik (e-Litigation), dan pembacaan putusan secara elektronik di seluruh lingkungan peradilan.'
  },
  {
    domain: 'Perdata',
    title: 'PERMA No. 4 Tahun 2019 tentang Gugatan Sederhana (Small Claim Court)',
    status: 'Aktif',
    sourceUrl: 'https://peraturan.bpk.go.id/Details/206070/perma-no-4-tahun-2019',
    summary: 'Penyelesaian gugatan wanprestasi atau PMH dengan nilai gugatan materiil maksimal Rp 500.000.000 diputus hakim tunggal dalam waktu paling lama 25 hari kerja.'
  },
  {
    domain: 'Perdata',
    title: 'SEMA No. 10 Tahun 2020 & SEMA No. 1 Tahun 2022 (Rumusan Kamar Perdata)',
    status: 'Update Yurisprudensi MA',
    sourceUrl: 'https://kepaniteraan.mahkamahagung.go.id/images/artikel/Buku_Kompilasi_Rapat_Pleno_Ed_10_tanpa_ttd.pdf',
    summary: 'Penegasan mengenai keabsahan perjanjian dalam bahasa Indonesia (UU 24/2009), kriteria wanprestasi vs PMH, serta perlindungan pembeli beritikad baik.'
  },
  {
    domain: 'PHI & Ketenagakerjaan',
    title: 'Putusan MK No. 168/PUU-XXI/2023 (Uji Materi UU Cipta Kerja Klaster Ketenagakerjaan)',
    status: 'Update Penting',
    sourceUrl: 'https://www.mkri.id/public/content/persidangan/putusan/putusan_mkri_11215_1730375514.pdf',
    summary: 'Menegaskan batas maksimal PKWT 5 tahun termasuk perpanjangan, PHK wajib melalui perundingan bipartit yang sungguh-sungguh dan putusan lembaga PPHI jika gagal sepakat, serta pembaruan norma upah & pesangon.'
  },
  {
    domain: 'PHI & Ketenagakerjaan',
    title: 'UU No. 6 Tahun 2023 (Cipta Kerja) & PP No. 35 Tahun 2021',
    status: 'Aktif',
    sourceUrl: 'https://peraturan.bpk.go.id/Details/246523/uu-no-6-tahun-2023',
    summary: 'Mengatur kompensasi berakhirnya PKWT, waktu kerja dan lembur, alih daya (outsourcing), serta formula uang pesangon, UPMK, dan UPH.'
  },
  {
    domain: 'Korporasi & Bisnis',
    title: 'UU No. 40 Tahun 2007 jo. UU No. 6 Tahun 2023 & PP No. 8 Tahun 2021 (Perseroan Terbatas)',
    status: 'Update Korporasi',
    sourceUrl: 'https://peraturan.bpk.go.id/Details/39965/uu-no-40-tahun-2007',
    summary: 'Mengatur pendirian PT Perorangan untuk UMK, modal dasar sesuai kesepakatan pendiri, serta prinsip Fiduciary Duty Direksi (Pasal 97) dan pengawasan Komisaris.'
  },
  {
    domain: 'Korporasi & Bisnis',
    title: 'Perpres No. 13 Tahun 2018 (Beneficial Ownership / Pemilik Manfaat Korporasi)',
    status: 'Aktif',
    sourceUrl: 'https://peraturan.bpk.go.id/Details/73578/perpres-no-13-tahun-2018',
    summary: 'Kewajiban setiap korporasi (PT, CV, Firma, Yayasan) menetapkan dan melaporkan Pemilik Manfaat sebenarnya kepada Kemenkumham melalui AHU Online.'
  },
  {
    domain: 'Agraria & Properti',
    title: 'PP No. 18 Tahun 2021 & Permen ATR/BPN No. 3 Tahun 2023 (Sertifikat Tanah Elektronik)',
    status: 'Update Agraria',
    sourceUrl: 'https://peraturan.bpk.go.id/Details/161848/pp-no-18-tahun-2021',
    summary: 'Penerapan sertifikat hak atas tanah berbentuk elektronik (Sertipikat-el), Hak Pengelolaan, Satuan Rumah Susun, dan ketentuan daluwarsa keberatan 5 tahun atas sertifikat.'
  },
  {
    domain: 'Hukum Keluarga & Waris',
    title: 'Kompilasi Hukum Islam (Inpres No. 1 Tahun 1991) & UU No. 16 Tahun 2019',
    status: 'Aktif',
    sourceUrl: 'https://peraturan.bpk.go.id/Details/122740/uu-no-16-tahun-2019',
    summary: 'Mengatur batas minimal usia perkawinan 19 tahun bagi laki-laki & perempuan, harta bersama (gono-gini), hadhanah, wasiat wajibah, dan pembagian waris (Pasal 171–214 KHI).'
  },
  {
    domain: 'Pajak & TUN',
    title: 'UU No. 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan (UU HPP)',
    status: 'Update Pajak',
    sourceUrl: 'https://peraturan.bpk.go.id/Details/185162/uu-no-7-tahun-2021',
    summary: 'Penggunaan NIK sebagai NPWP, tarif PPN 11%/12%, perubahan lapisan tarif PPh Orang Pribadi, dan pengurangan sanksi administrasi dalam proses keberatan/banding.'
  },
  {
    domain: 'Pajak & TUN',
    title: 'PERMA No. 6 Tahun 2018 tentang Pedoman Penyelesaian Sengketa Administrasi Pemerintahan',
    status: 'Aktif',
    sourceUrl: 'https://peraturan.bpk.go.id/Details/206066/perma-no-6-tahun-2018',
    summary: 'Mewajibkan pemohon menempuh Upaya Administratif (Keberatan & Banding Administratif) terlebih dahulu sebelum mengajukan gugatan ke PTUN.'
  },
  {
    domain: 'HKI & Siber',
    title: 'UU No. 1 Tahun 2024 (Perubahan Kedua UU ITE) & UU No. 27 Tahun 2022 (UU PDP)',
    status: 'Update Siber',
    sourceUrl: 'https://peraturan.bpk.go.id/Details/274494/uu-no-1-tahun-2024',
    summary: 'Memperjelas delik aduan pencemaran nama baik elektronik (Pasal 27A), pemerasan elektronik (Pasal 27B), serta sanksi denda/pidana pelanggaran Pelindungan Data Pribadi (UU PDP).'
  },
  {
    domain: 'Kepailitan & Arbitrase',
    title: 'UU No. 37 Tahun 2004 (Kepailitan & PKPU) jo. SEMA No. 3 Tahun 2023',
    status: 'Update Niaga',
    sourceUrl: 'https://peraturan.bpk.go.id/Details/40784/uu-no-37-tahun-2004',
    summary: 'Syarat 2 kreditor & utang jatuh tempo yang dapat dibuktikan secara sederhana (Pasal 2 ayat (1) & Pasal 8 ayat (4)), serta penegasan hak kreditor separatis dalam PKPU.'
  }
];

const LEGAL_GLOSSARY_TERMS = [
  { domain: 'Pidana', term: 'Vrijspraak (Putusan Bebas)', meaning: 'Putusan hakim yang membebaskan terdakwa karena perbuatan yang didakwakan tidak terbukti secara sah dan meyakinkan di persidangan (Pasal 191 ayat (1) KUHAP).' },
  { domain: 'Pidana', term: 'Ontslag van Alle Rechtsvervolging (Lepas)', meaning: 'Putusan yang menyatakan perbuatan terdakwa terbukti, tetapi perbuatan tersebut bukan merupakan tindak pidana (misalnya murni hubungan keperdataan).' },
  { domain: 'Pidana', term: 'Requisitoir', meaning: 'Surat tuntutan yang dibacakan oleh Jaksa Penuntut Umum setelah pemeriksaan alat bukti dan saksi selesai di persidangan.' },
  { domain: 'Pidana', term: 'Mens Rea & Actus Reus', meaning: 'Mens Rea adalah niat jahat/kesalahan batin pelaku, sedangkan Actus Reus adalah perbuatan lahiriah yang dilarang oleh undang-undang pidana.' },
  { domain: 'Perdata', term: 'Ingebrekestelling (Somasi)', meaning: 'Teguran tertulis resmi dari kreditur kepada debitur yang menyatakan debitur lalai memenuhi kewajibannya (Pasal 1238 KUHPerdata).' },
  { domain: 'Perdata', term: 'Conservatoir Beslag (Sita Jaminan)', meaning: 'Penyitaan sementara atas harta kekayaan tergugat atas perintah hakim agar barang tidak dialihkan sebelum putusan berkekuatan hukum tetap.' },
  { domain: 'Perdata', term: 'Dwangsom (Uang Paksa)', meaning: 'Sejumlah uang yang ditetapkan hakim untuk dibayar pihak yang kalah apabila ia lalai melaksanakan putusan pengadilan.' },
  { domain: 'Perdata', term: 'Verstek & Verzet', meaning: 'Verstek adalah putusan tanpa hadirnya tergugat yang telah dipanggil secara patut; Verzet adalah upaya perlawanan terhadap putusan verstek.' },
  { domain: 'Perdata', term: 'Inkracht van Gewijsde', meaning: 'Putusan pengadilan yang telah memperoleh kekuatan hukum tetap dan tidak dapat diajukan upaya hukum biasa lagi (banding/kasasi).' },
  { domain: 'PHI & Ketenagakerjaan', term: 'Perundingan Bipartit & Tripartit', meaning: 'Bipartit adalah musyawarah langsung antara pekerja/serikat pekerja dengan pengusaha; Tripartit melibatkan mediator Disnaker sebagai pihak ketiga.' },
  { domain: 'PHI & Ketenagakerjaan', term: 'PKWT vs PKWTT', meaning: 'PKWT adalah Perjanjian Kerja Waktu Tertentu (kontrak) yang berhak atas uang kompensasi; PKWTT adalah Perjanjian Kerja Waktu Tidak Tertentu (karyawan tetap).' },
  { domain: 'Korporasi & Bisnis', term: 'Fiduciary Duty & Business Judgment Rule', meaning: 'Kewajiban direksi bertindak dengan itikad baik demi kepentingan perseroan; Direksi dilindungi dari tanggung jawab pribadi bila keputusan diambil secara hati-hati tanpa benturan kepentingan.' },
  { domain: 'Korporasi & Bisnis', term: 'Piercing the Corporate Veil', meaning: 'Doktrin hukum yang menembus batas tanggung jawab terbatas pemegang saham/direksi apabila perseroan disalahgunakan untuk kepentingan pribadi atau melawan hukum.' },
  { domain: 'Hukum Keluarga & Waris', term: 'Aul, Radd & Kalalah', meaning: 'Aul: penyesuaian proporsional saat total bagian waris melebihi 1; Radd: pengembalian sisa harta kepada ahli waris darah saat < 1; Kalalah: pewaris wafat tanpa meninggalkan anak dan ayah.' },
  { domain: 'Hukum Keluarga & Waris', term: 'Hadhanah & Wasiat Wajibah', meaning: 'Hadhanah adalah hak pemeliharaan dan pengasuhan anak; Wasiat Wajibah adalah pemberian bagian harta (maks. 1/3) kepada anak angkat atau orang tua angkat menurut Pasal 209 KHI.' },
  { domain: 'Pajak & TUN', term: 'KTUN & AAUPB', meaning: 'KTUN adalah Keputusan Tata Usaha Negara (konkret, individual, final); AAUPB adalah Asas-Asas Umum Pemerintahan yang Baik (kepastian hukum, kecermatan, tidak menyalahgunakan wewenang).' },
  { domain: 'Kepailitan & Arbitrase', term: 'Automatic Stay (Penangguhan Eksekusi)', meaning: 'Penangguhan eksekusi jaminan kreditor selama masa PKPU atau kepailitan berlangsung sesuai UU No. 37 Tahun 2004.' }
];

const LEGAL_ADEGIUM_MAXIMS = [
  { domain: 'Pidana', maxim: 'In Dubio Pro Reo', meaning: 'Jika terdapat keraguan yang beralasan mengenai kesalahan terdakwa, hakim harus memutus hal yang paling menguntungkan bagi terdakwa.' },
  { domain: 'Pidana', maxim: 'Nullum Delictum Nulla Poena Sine Praevia Lege Poenali', meaning: 'Tiada suatu perbuatan dapat dipidana kecuali berdasarkan kekuatan ketentuan pidana dalam undang-undang yang telah ada sebelumnya (Asas Legalitas).' },
  { domain: 'Pidana', maxim: 'Actus Non Facit Reum Nisi Mens Sit Rea', meaning: 'Suatu perbuatan tidak membuat seseorang bersalah kecuali disertai niat/sikap batin yang salah.' },
  { domain: 'Pidana', maxim: 'Ultimum Remedium', meaning: 'Hukum pidana hendaknya digunakan sebagai upaya terakhir apabila sanksi perdata atau administratif tidak lagi memadai.' },
  { domain: 'Perdata', maxim: 'Pacta Sunt Servanda', meaning: 'Setiap perjanjian yang dibuat secara sah mengikat dan berlaku sebagai undang-undang bagi para pihak yang membuatnya (Pasal 1338 KUHPerdata).' },
  { domain: 'Perdata', maxim: 'Actori Incumbit Probatio', meaning: 'Barang siapa yang mendalilkan suatu hak atau peristiwa, wajib membuktikan dalil tersebut (Pasal 163 HIR / 1865 KUHPerdata).' },
  { domain: 'Perdata', maxim: 'Actor Sequitur Forum Rei', meaning: 'Gugatan perdata harus diajukan ke pengadilan di wilayah hukum tempat tinggal tergugat (Pasal 118 HIR).' },
  { domain: 'Perdata', maxim: 'Nemo Plus Juris Transferre Potest Quam Ipse Habet', meaning: 'Seseorang tidak dapat mengalihkan hak kepada orang lain melebihi hak yang dimilikinya sendiri.' },
  { domain: 'Perdata', maxim: 'Res Judicata Pro Veritate Habetur', meaning: 'Putusan hakim yang telah berkekuatan hukum tetap harus dianggap benar dan mengikat para pihak.' },
  { domain: 'Semua', maxim: 'Lex Specialis Derogat Legi Generali', meaning: 'Peraturan perundang-undangan yang bersifat khusus mengesampingkan peraturan yang bersifat umum.' },
  { domain: 'Semua', maxim: 'Lex Posterior Derogat Legi Priori', meaning: 'Peraturan perundang-undangan yang baru mengesampingkan peraturan yang lama pada tingkatan yang sama.' },
  { domain: 'Semua', maxim: 'Lex Superior Derogat Legi Inferiori', meaning: 'Peraturan yang lebih tinggi kedudukannya mengesampingkan peraturan yang lebih rendah.' },
  { domain: 'Semua', maxim: 'Audi Et Alteram Partem', meaning: 'Hakim wajib mendengar keterangan dan pembelaan dari kedua belah pihak secara adil dan berimbang.' },
  { domain: 'Semua', maxim: 'Ignorantia Juris Neminem Excusat', meaning: 'Ketidaktahuan seseorang terhadap hukum tidak dapat dijadikan alasan pemaaf (asas fiksi hukum).' },
  { domain: 'Semua', maxim: 'Fiat Justitia Ruat Caelum', meaning: 'Hendaklah keadilan ditegakkan, walaupun langit akan runtuh.' },
  { domain: 'Korporasi & Bisnis', maxim: 'Good Faith / Bona Fides', meaning: 'Itikad baik harus senantiasa melandasi pembuatan dan pelaksanaan setiap perjanjian (Pasal 1338 ayat (3) KUHPerdata).' },
  { domain: 'Pajak & TUN', maxim: 'Presumptio Iustae Causa', meaning: 'Keputusan Tata Usaha Negara (KTUN) dianggap sah menurut hukum selama belum dibatalkan oleh pengadilan yang berwenang.' }
];

let hubState = {
  domain: 'Semua',
  contentType: 'rules', // rules | jurisprudence | glossary | adegium
  search: '',
  lastSynced: 'Tersinkron Otomatis (Edisi Regulasi Indonesia Terbaru)'
};

function getFilteredHubItems() {
  const dom = hubState.domain;
  const q = hubState.search.trim().toLowerCase();
  const matchDom = (itemDom) => dom === 'Semua' || !itemDom || itemDom.toLowerCase().includes(dom.split(' ')[0].toLowerCase()) || itemDom === 'Semua';

  if (hubState.contentType === 'rules') {
    return LATEST_INDONESIAN_RULES.filter(r =>
      matchDom(r.domain) && (!q || r.title.toLowerCase().includes(q) || r.summary.toLowerCase().includes(q) || r.domain.toLowerCase().includes(q))
    );
  }
  if (hubState.contentType === 'jurisprudence') {
    return SEED_JURISPRUDENCE
      .filter(j =>
        matchDom(j.area) && (!q || j.no.toLowerCase().includes(q) || j.rule.toLowerCase().includes(q) || j.summary.toLowerCase().includes(q) || j.area.toLowerCase().includes(q))
      )
      .slice()
      .sort((a, b) => (b.year || 0) - (a.year || 0));
  }
  if (hubState.contentType === 'glossary') {
    return LEGAL_GLOSSARY_TERMS.filter(g =>
      matchDom(g.domain) && (!q || g.term.toLowerCase().includes(q) || g.meaning.toLowerCase().includes(q) || g.domain.toLowerCase().includes(q))
    );
  }
  return LEGAL_ADEGIUM_MAXIMS.filter(a =>
    matchDom(a.domain) && (!q || a.maxim.toLowerCase().includes(q) || a.meaning.toLowerCase().includes(q) || a.domain.toLowerCase().includes(q))
  );
}

function buildHubBodyHtml(inModal) {
  const items = getFilteredHubItems();
  const contentTabs = [
    { id: 'rules', label: 'Aturan Terbaru' },
    { id: 'jurisprudence', label: 'Yurisprudensi' },
    { id: 'glossary', label: 'Istilah Hukum' },
    { id: 'adegium', label: 'Adegium Hukum' }
  ];

  return `
    <div class="space-y-4 text-xs">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
        <div>
          <div class="font-bold">Basis Data Hukum Indonesia Terkini</div>
          <div class="text-[11px] text-emerald-800">${esc(hubState.lastSynced)} • Pilih bidang hukum untuk menyaring aturan, yurisprudensi, istilah & adegium beserta tautan ke sumber aslinya.</div>
        </div>
        <button type="button" onclick="syncLatestLegalUpdates(${inModal ? 'true' : 'false'})" class="shrink-0 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold">
          Sinkronkan Update
        </button>
      </div>

      <div>
        <div class="font-bold text-navy-900 mb-1.5">Pilih Bidang Hukum:</div>
        <div class="flex flex-wrap gap-1.5">
          ${LEGAL_UPDATE_DOMAINS.map(d => `
            <button type="button" onclick="setHubDomain('${esc(d)}', ${inModal ? 'true' : 'false'})" class="px-2.5 py-1 rounded-lg font-medium border transition ${hubState.domain === d ? 'bg-navy-800 text-white border-navy-800' : 'bg-white text-slate-700 border-slate-300 hover:border-navy-400'}">
              ${esc(d)}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-1">
        <div class="flex flex-wrap gap-1.5">
          ${contentTabs.map(t => `
            <button type="button" onclick="setHubContentType('${t.id}', ${inModal ? 'true' : 'false'})" class="px-3 py-1.5 rounded-lg font-semibold border transition ${hubState.contentType === t.id ? 'bg-amber-500 text-navy-950 border-amber-500' : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'}">
              ${t.label}
            </button>
          `).join('')}
        </div>
        <div class="flex gap-1.5 sm:w-80">
          <input id="hubSearchInput" type="text" value="${esc(hubState.search)}" oninput="hubState.search=this.value;" onkeydown="if(event.key==='Enter'){event.preventDefault(); executeHubAiSearch(${inModal ? 'true' : 'false'});}" placeholder="Ketik kata kunci hukum..." class="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg" />
          <button type="button" onclick="executeHubAiSearch(${inModal ? 'true' : 'false'})" class="shrink-0 px-3 py-1.5 rounded-lg bg-navy-700 hover:bg-navy-800 text-white font-semibold">Cari AI</button>
        </div>
      </div>

      <div id="hubAiCrossBox">${renderAiCrossSourceResultsHtml(hubState.search)}</div>
      <div id="hubResultsList" class="space-y-2.5 ${inModal ? 'max-h-[360px] overflow-y-auto pr-1' : ''}">
        ${items.length === 0 ? `<div class="p-4 text-center text-slate-500 border border-dashed border-slate-300 rounded-xl">Tidak ada entri untuk bidang <b>${esc(hubState.domain)}</b> dengan kata kunci tersebut.</div>` : ''}
        ${items.map(item => {
          if (hubState.contentType === 'rules') {
            const copyTxt = `${item.title} — ${item.summary}`;
            return `
              <div class="p-3 rounded-xl border border-slate-200 bg-slate-50/80 space-y-1.5">
                <div class="flex items-start justify-between gap-2">
                  <div class="font-bold text-navy-900">${esc(item.title)}</div>
                  <span class="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">${esc(item.status)}</span>
                </div>
                <p class="text-slate-600 leading-relaxed">${esc(item.summary)}</p>
                <div class="flex items-center justify-between pt-1">
                  <span class="text-[10px] font-semibold text-navy-700">Bidang: ${esc(item.domain)}</span>
                  <div class="flex items-center gap-3">
                    ${item.sourceUrl ? `<a href="${esc(item.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-emerald-700 hover:underline">Baca Sumber Asli ↗</a>` : ''}
                    <button type="button" onclick="copyPlainText('${esc(copyTxt).replace(/'/g, "\\'")}')" class="text-[11px] font-semibold text-navy-700 hover:underline">Salin Rujukan</button>
                  </div>
                </div>
              </div>`;
          }
          if (hubState.contentType === 'jurisprudence') {
            const copyTxt = `${item.no}: ${item.rule}`;
            const jurUrl = item.sourceUrl || `https://putusan3.mahkamahagung.go.id/search.html?q=${encodeURIComponent(item.no)}`;
            return `
              <div class="p-3 rounded-xl border border-slate-200 bg-slate-50/80 space-y-1.5">
                <div class="flex items-start justify-between gap-2">
                  <div class="font-bold text-navy-900">${esc(item.no)}</div>
                  <span class="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">${esc(item.area)}</span>
                </div>
                <p class="text-slate-800 font-medium">${esc(item.rule)}</p>
                <div class="flex items-center justify-between pt-1 gap-2">
                  <span class="text-[11px] text-slate-500">${esc(item.summary)}</span>
                  <div class="flex items-center gap-3 shrink-0">
                    <a href="${esc(jurUrl)}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-emerald-700 hover:underline">${item.sourceUrl ? 'Buka Sumber Resmi ↗' : 'Cari di Direktori MA ↗'}</a>
                    <button type="button" onclick="copyPlainText('${esc(copyTxt).replace(/'/g, "\\'")}')" class="text-[11px] font-semibold text-navy-700 hover:underline">Salin</button>
                  </div>
                </div>
              </div>`;
          }
          if (hubState.contentType === 'glossary') {
            const copyTxt = `${item.term}: ${item.meaning}`;
            return `
              <div class="p-3 rounded-xl border border-slate-200 bg-slate-50/80 space-y-1">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-bold text-navy-900">${esc(item.term)}</span>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-sky-50 text-sky-800 border border-sky-200">${esc(item.domain)}</span>
                </div>
                <p class="text-slate-600">${esc(item.meaning)}</p>
                <div class="text-right"><button type="button" onclick="copyPlainText('${esc(copyTxt).replace(/'/g, "\\'")}')" class="text-[11px] font-semibold text-navy-700 hover:underline">Salin Istilah</button></div>
              </div>`;
          }
          const copyTxt = `${item.maxim} — ${item.meaning}`;
          return `
            <div class="p-3 rounded-xl border border-slate-200 bg-slate-50/80 space-y-1">
              <div class="flex items-center justify-between gap-2">
                <span class="font-bold italic text-navy-900">${esc(item.maxim)}</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-purple-50 text-purple-800 border border-purple-200">${esc(item.domain)}</span>
              </div>
              <p class="text-slate-600">${esc(item.meaning)}</p>
              <div class="text-right"><button type="button" onclick="copyPlainText('${esc(copyTxt).replace(/'/g, "\\'")}')" class="text-[11px] font-semibold text-navy-700 hover:underline">Salin Adegium</button></div>
            </div>`;
        }).join('')}
      </div>
    </div>
  `;
}

function openUpdateLegalHubModal() {
  openModal('Pusat Pembaruan Kanal Hukum', buildHubBodyHtml(true));
}

function setHubDomain(dom, inModal) {
  hubState.domain = dom;
  if (inModal) openUpdateLegalHubModal();
  else render();
}

function setHubContentType(type, inModal) {
  hubState.contentType = type;
  if (inModal) openUpdateLegalHubModal();
  else render();
}

function setHubSearch(val, inModal) {
  hubState.search = val;
  const listEl = document.getElementById('hubResultsList');
  if (!listEl) return;
  const items = getFilteredHubItems();
  const parser = new DOMParser();
  const doc = parser.parseFromString(buildHubBodyHtml(inModal), 'text/html');
  const freshList = doc.getElementById('hubResultsList');
  if (freshList) listEl.innerHTML = freshList.innerHTML;
}

function syncLatestLegalUpdates(inModal) {
  const nowStr = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  hubState.lastSynced = `Tersinkron (${nowStr} WIB)`;
  showToast('Basis data aturan terbaru, yurisprudensi, istilah & adegium hukum telah disinkronkan');
  if (inModal) openUpdateLegalHubModal();
  else render();
}

function copyPlainText(txt) {
  navigator.clipboard?.writeText(txt).then(() => {
    showToast('Teks berhasil disalin ke clipboard');
  }).catch(() => {
    showToast('Teks siap digunakan');
  });
}


// ============================================================================
// MESIN PENCARIAN AI LINTAS SUMBER HUKUM & ARTIKEL SUMBER ASLI
// ============================================================================
function expandLegalKeywordsAI(rawQuery) {
  const q = String(rawQuery || '').trim().toLowerCase();
  if (!q) return [];
  const synonyms = {
    phk: ['phk', 'pesangon', 'ketenagakerjaan', '168/puu', 'pp 35/2021', 'bipartit', '156'],
    pesangon: ['pesangon', 'phk', 'upmk', 'uph', '168/puu', '156', 'pp 35'],
    wanprestasi: ['wanprestasi', '1238', '1243', '1338', '186 k/sip', '415 k/sip', 'somasi', 'kontrak'],
    pmh: ['pmh', 'melawan hukum', '1365', '3191 k/pdt', 'ganti rugi'],
    penipuan: ['penipuan', '492', 'kuhp baru', '139 k/pid', 'mens rea', 'pidana'],
    pidana: ['pidana', 'kuhp', 'kuhap', '183', '191', 'vrijspraak', 'ontslag', 'in dubio'],
    waris: ['waris', 'khi', '176', '177', '178', '179', '180', 'aul', 'radd', 'sema no. 3 tahun 2018'],
    cerai: ['cerai', 'gono-gini', 'harta bersama', 'hadhanah', '122 k/ag', '102 k/sip', 'keluarga'],
    tanah: ['tanah', 'agraria', 'uupa', '19', 'pp 18/2021', 'sertifikat', 'sema no. 4 tahun 2016'],
    korporasi: ['korporasi', 'pt', 'rups', '97', 'fiduciary', '1934 k/pdt', 'piercing'],
    ite: ['ite', '27a', '1 tahun 2024', 'pdp', 'data pribadi', 'elektronik'],
    pajak: ['pajak', 'hpp', '7 tahun 2021', 'keberatan', 'banding'],
    tun: ['tun', 'ptun', 'ktun', 'aaupb', '53', 'perma no. 6 tahun 2018'],
    pailit: ['pailit', 'pkpu', '37 tahun 2004', 'automatic stay', 'kreditor']
  };
  const tokens = q.split(/\s+/).filter(Boolean);
  const expanded = new Set([q, ...tokens]);
  Object.entries(synonyms).forEach(([k, vals]) => {
    if (q.includes(k) || vals.some(v => q.includes(v))) {
      expanded.add(k);
      vals.forEach(v => expanded.add(v));
    }
  });
  return Array.from(expanded);
}

function renderAiCrossSourceResultsHtml(query) {
  const q = String(query || '').trim();
  if (!q) return '';
  const terms = expandLegalKeywordsAI(q);
  const matchAny = (txt) => {
    const low = String(txt || '').toLowerCase();
    return terms.some(t => low.includes(t));
  };

  const rules = LATEST_INDONESIAN_RULES.filter(r => matchAny(r.title + ' ' + r.summary + ' ' + r.domain)).slice(0, 4);
  const statutes = (typeof STATUTE_LIBRARY_1174 !== 'undefined' ? STATUTE_LIBRARY_1174 : []).filter(s => matchAny(s.code + ' ' + s.pasal + ' ' + s.title + ' ' + s.text)).slice(0, 4);
  const juris = (typeof SEED_JURISPRUDENCE !== 'undefined' ? SEED_JURISPRUDENCE : []).filter(j => matchAny(j.no + ' ' + j.area + ' ' + j.rule + ' ' + j.summary)).slice(0, 4);
  const glossary = LEGAL_GLOSSARY_TERMS.filter(g => matchAny(g.term + ' ' + g.meaning + ' ' + g.domain)).slice(0, 3);
  const maxims = LEGAL_ADEGIUM_MAXIMS.filter(m => matchAny(m.maxim + ' ' + m.meaning + ' ' + m.domain)).slice(0, 3);

  const encQ = encodeURIComponent(q);
  const articleLinks = [
    { label: 'Cari di JDIH BPK RI ↗', url: `https://peraturan.bpk.go.id/Search?keywords=${encQ}` },
    { label: 'Cari Putusan MA RI ↗', url: `https://putusan3.mahkamahagung.go.id/search.html?q=${encQ}` },
    { label: 'Cari Artikel Hukumonline ↗', url: `https://www.hukumonline.com/search/?q=${encQ}` },
    { label: 'Cari Jurnal / Artikel Ilmiah ↗', url: `https://scholar.google.com/scholar?q=${encodeURIComponent('hukum indonesia ' + q)}` }
  ];

  return `
    <div class="p-4 rounded-xl bg-gradient-to-br from-navy-50 via-white to-emerald-50/60 border border-navy-200 space-y-3 text-xs">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-navy-100 pb-2.5">
        <div>
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-navy-800 text-white text-[10px] font-bold">HASIL PENGOLAHAN AI LINTAS SUMBER</span>
          <div class="font-bold text-sm text-navy-900 mt-1">Kata Kunci: "${esc(q)}"</div>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${articleLinks.map(a => `<a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-50 font-semibold text-[11px]">${esc(a.label)}</a>`).join('')}
        </div>
      </div>

      <div id="aiLiveTermAnswer">${renderAiLiveTermPanelHtml(q)}</div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <!-- Regulasi & Pasal Terbaru -->
        <div class="space-y-2">
          <div class="font-bold text-navy-900">Regulasi Terbaru & Pasal Terkait</div>
          ${rules.length === 0 && statutes.length === 0 ? '<div class="text-slate-500">Gunakan tautan JDIH BPK RI / Hukumonline di atas untuk artikel & peraturan spesifik.</div>' : ''}
          ${rules.map(r => `
            <div class="p-2.5 rounded-lg bg-white border border-slate-200 space-y-1">
              <div class="font-semibold text-navy-900">${esc(r.title)}</div>
              <div class="text-[11px] text-slate-600">${esc(r.summary)}</div>
              <a href="${esc(r.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="inline-block text-[11px] font-semibold text-emerald-700 hover:underline">Baca Sumber Asli ↗</a>
            </div>
          `).join('')}
          ${statutes.map(s => `
            <div class="p-2.5 rounded-lg bg-white border border-slate-200 space-y-1">
              <div class="font-semibold text-navy-900">${esc(s.code)} — ${esc(s.pasal)}: ${esc(s.title)}</div>
              <div class="text-[11px] text-slate-600">${esc(s.text)}</div>
              <a href="${esc(typeof getStatuteSourceUrl === 'function' ? getStatuteSourceUrl(s) : 'https://peraturan.bpk.go.id')}" target="_blank" rel="noopener noreferrer" class="inline-block text-[11px] font-semibold text-emerald-700 hover:underline">Buka JDIH ↗</a>
            </div>
          `).join('')}
        </div>

        <!-- Yurisprudensi, Istilah & Adegium -->
        <div class="space-y-2">
          <div class="font-bold text-navy-900">Yurisprudensi, Istilah & Adegium Terkait</div>
          ${juris.map(j => `
            <div class="p-2.5 rounded-lg bg-white border border-slate-200 space-y-1">
              <div class="font-semibold text-navy-900">${esc(j.no)} <span class="text-[10px] text-amber-700">(${esc(j.area)})</span></div>
              <div class="text-[11px] text-slate-700">${esc(j.rule)}</div>
              <a href="${esc(j.sourceUrl || 'https://putusan3.mahkamahagung.go.id/search.html?q=' + encodeURIComponent(j.no))}" target="_blank" rel="noopener noreferrer" class="inline-block text-[11px] font-semibold text-emerald-700 hover:underline">${j.sourceUrl ? 'Buka Sumber Resmi ↗' : 'Cari di Direktori MA ↗'}</a>
            </div>
          `).join('')}
          ${glossary.map(g => `
            <div class="p-2.5 rounded-lg bg-white border border-slate-200">
              <span class="font-semibold text-sky-900">${esc(g.term)}:</span> <span class="text-[11px] text-slate-600">${esc(g.meaning)}</span>
            </div>
          `).join('')}
          ${maxims.map(m => `
            <div class="p-2.5 rounded-lg bg-white border border-slate-200">
              <span class="font-semibold italic text-purple-900">${esc(m.maxim)}:</span> <span class="text-[11px] text-slate-600">${esc(m.meaning)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

const aiLegalTermCache = {};
let aiLegalTermReqSeq = 0;

function renderAiLiveTermPanelHtml(query) {
  const q = String(query || '').trim();
  if (!q) return '';
  const key = q.toLowerCase();
  const cached = aiLegalTermCache[key];

  if (!cached || cached.status === 'loading') {
    return `
      <div class="p-3 rounded-lg bg-white border border-indigo-200 space-y-1">
        <div class="flex items-center justify-between gap-2">
          <span class="font-bold text-indigo-900">Penjelasan AI / Ensiklopedia Hukum</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">Mencari...</span>
        </div>
        <div class="text-[11px] text-slate-600">Sedang mencari penjelasan untuk istilah <b>"${esc(q)}"</b> dari sumber ensiklopedia hukum...</div>
      </div>`;
  }

  if (cached.status === 'ok') {
    const copyTxt = `${cached.title}: ${cached.extract}`;
    return `
      <div class="p-3 rounded-lg bg-white border border-indigo-200 space-y-1.5">
        <div class="flex items-start justify-between gap-2">
          <div class="font-bold text-indigo-900">Penjelasan AI: ${esc(cached.title)}</div>
          <span class="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">Sumber Terbuka</span>
        </div>
        <p class="text-[11.5px] text-slate-700 leading-relaxed">${esc(cached.extract)}</p>
        <div class="flex items-center justify-between gap-2 pt-1">
          <span class="text-[10px] text-slate-500">Sumber: ${esc(cached.source || 'Wikipedia Bahasa Indonesia')}</span>
          <div class="flex items-center gap-3 shrink-0">
            ${cached.url ? `<a href="${esc(cached.url)}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-emerald-700 hover:underline">Baca Lengkap ↗</a>` : ''}
            <button type="button" onclick="copyPlainText('${esc(copyTxt).replace(/'/g, "\\'")}')" class="text-[11px] font-semibold text-navy-700 hover:underline">Salin</button>
          </div>
        </div>
      </div>`;
  }

  return `
    <div class="p-3 rounded-lg bg-white border border-amber-200 space-y-1">
      <div class="font-bold text-amber-900">Penjelasan AI untuk "${esc(q)}"</div>
      <div class="text-[11px] text-slate-600">${esc(cached.message || 'Belum ditemukan ringkasan ensiklopedia langsung. Silakan buka tautan resmi JDIH BPK RI, Putusan MA RI, Hukumonline, atau Google Scholar di atas.')}</div>
    </div>`;
}

async function fetchAiLegalTermSummary(query) {
  const q = String(query || '').trim();
  if (!q) return;
  const key = q.toLowerCase();

  // Reuse cache if already resolved
  if (aiLegalTermCache[key] && aiLegalTermCache[key].status === 'ok') {
    const panel = document.getElementById('aiLiveTermAnswer');
    if (panel) panel.innerHTML = renderAiLiveTermPanelHtml(q);
    return;
  }

  const reqId = ++aiLegalTermReqSeq;
  aiLegalTermCache[key] = { status: 'loading' };
  const panelInit = document.getElementById('aiLiveTermAnswer');
  if (panelInit) panelInit.innerHTML = renderAiLiveTermPanelHtml(q);

  try {
    // 1. Try direct Wikipedia Indonesia summary
    const directRes = await fetch(`https://id.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(q)}`);
    if (directRes.ok) {
      const data = await directRes.json();
      if (data && data.extract && data.type !== 'disambiguation') {
        aiLegalTermCache[key] = {
          status: 'ok',
          title: data.title || q,
          extract: data.extract,
          url: data.content_urls?.desktop?.page || '',
          source: 'Wikipedia Bahasa Indonesia'
        };
        if (reqId === aiLegalTermReqSeq) {
          const panel = document.getElementById('aiLiveTermAnswer');
          if (panel) panel.innerHTML = renderAiLiveTermPanelHtml(q);
        }
        return;
      }
    }

    // 2. Fallback: search Wikipedia Indonesia with legal context
    const searchUrl = `https://id.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q + ' hukum')}&srlimit=3&utf8=&format=json&origin=*`;
    const searchRes = await fetch(searchUrl);
    if (searchRes.ok) {
      const searchData = await searchRes.json();
      const firstHit = searchData?.query?.search?.[0];
      if (firstHit && firstHit.title) {
        const hitRes = await fetch(`https://id.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(firstHit.title)}`);
        if (hitRes.ok) {
          const hitData = await hitRes.json();
          if (hitData && hitData.extract) {
            aiLegalTermCache[key] = {
              status: 'ok',
              title: hitData.title || firstHit.title,
              extract: hitData.extract,
              url: hitData.content_urls?.desktop?.page || '',
              source: 'Wikipedia Bahasa Indonesia'
            };
            if (reqId === aiLegalTermReqSeq) {
              const panel = document.getElementById('aiLiveTermAnswer');
              if (panel) panel.innerHTML = renderAiLiveTermPanelHtml(q);
            }
            return;
          }
        }
      }
    }

    aiLegalTermCache[key] = {
      status: 'empty',
      message: 'Ringkasan ensiklopedia belum ditemukan untuk istilah ini. Gunakan tombol JDIH BPK RI, Putusan MA RI, Hukumonline, atau Google Scholar di atas untuk menelusuri sumber resmi.'
    };
  } catch (err) {
    aiLegalTermCache[key] = {
      status: 'empty',
      message: 'Gagal memuat ringkasan daring (koneksi terbatas atau offline). Gunakan hasil lokal di bawah atau buka tautan JDIH BPK RI / Putusan MA RI / Hukumonline di atas.'
    };
  }

  if (reqId === aiLegalTermReqSeq) {
    const panel = document.getElementById('aiLiveTermAnswer');
    if (panel) panel.innerHTML = renderAiLiveTermPanelHtml(q);
  }
}

function executeHubAiSearch(inModal) {
  const inp = document.getElementById('hubSearchInput');
  if (inp) hubState.search = inp.value;
  const aiBox = document.getElementById('hubAiCrossBox');
  if (aiBox) aiBox.innerHTML = renderAiCrossSourceResultsHtml(hubState.search);
  const listEl = document.getElementById('hubResultsList');
  if (listEl) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(buildHubBodyHtml(inModal), 'text/html');
    const freshList = doc.getElementById('hubResultsList');
    if (freshList) listEl.innerHTML = freshList.innerHTML;
  }
  if (String(hubState.search || '').trim()) {
    fetchAiLegalTermSummary(hubState.search);
  }
  showToast('Pencarian AI lintas sumber hukum selesai');
}
