// ============================================================================
// MODUL TERJEMAHAN RESMI & SWORN DRAFT (js/modules/sworn_translator.js)
// Upload Word (.docx) & PDF (.pdf) berbahasa Indonesia -> Terjemahan ke bahasa
// pilihan dengan susunan tetap dan KOP Surat (Header & Footer) tidak berubah.
// ============================================================================

const SWORN_TARGET_LANGS = [
  { code: 'en', label: 'Inggris (English)', badge: 'EN' },
  { code: 'zh-CN', label: 'Mandarin (中文)', badge: 'ZH' },
  { code: 'ar', label: 'Arab (العربية)', badge: 'AR' },
  { code: 'ja', label: 'Jepang (日本語)', badge: 'JA' },
  { code: 'nl', label: 'Belanda (Nederlands)', badge: 'NL' },
  { code: 'ms', label: 'Melayu (Bahasa Melayu)', badge: 'MS' },
  { code: 'fr', label: 'Prancis (Français)', badge: 'FR' },
  { code: 'de', label: 'Jerman (Deutsch)', badge: 'DE' }
];

const LEGAL_TERM_GLOSSARY = {
  en: [
    ['SURAT KUASA KHUSUS', 'SPECIAL POWER OF ATTORNEY'],
    ['SURAT PERJANJIAN KERJA SAMA', 'COOPERATION AGREEMENT'],
    ['PERJANJIAN KERJA SAMA', 'COOPERATION AGREEMENT'],
    ['PERJANJIAN SEWA MENYEWA', 'LEASE AGREEMENT'],
    ['SURAT PERINGATAN', 'WARNING LETTER'],
    ['SOMASI', 'LEGAL NOTICE / DEMAND LETTER'],
    ['PENDAPAT HUKUM', 'LEGAL OPINION'],
    ['BERITA ACARA', 'MINUTES OF MEETING / OFFICIAL REPORT'],
    ['YANG BERTANDA TANGAN DI BAWAH INI', 'THE UNDERSIGNED'],
    ['PIHAK PERTAMA', 'FIRST PARTY'],
    ['PIHAK KEDUA', 'SECOND PARTY'],
    ['PARA PIHAK', 'THE PARTIES'],
    ['SELANJUTNYA DISEBUT', 'HEREINAFTER REFERRED TO AS'],
    ['PASAL', 'ARTICLE'],
    ['AYAT', 'PARAGRAPH'],
    ['MENIMBANG', 'WHEREAS'],
    ['MENGINGAT', 'HAVING REGARD TO'],
    ['MEMUTUSKAN', 'HEREBY DECIDES'],
    ['DENGAN HORMAT', 'DEAR SIR / MADAM'],
    ['HORMAT KAMI', 'YOURS FAITHFULLY'],
    ['KUASA HUKUM', 'LEGAL COUNSEL'],
    ['ADVOKAT & KONSULTAN HUKUM', 'ADVOCATES & LEGAL CONSULTANTS'],
    ['PENGADILAN NEGERI', 'DISTRICT COURT'],
    ['MAHKAMAH AGUNG', 'SUPREME COURT'],
    ['WANPRESTASI', 'BREACH OF CONTRACT'],
    ['PERBUATAN MELAWAN HUKUM', 'UNLAWFUL ACT'],
    ['GANTI RUGI', 'COMPENSATION / DAMAGES'],
    ['PENGGUGAT', 'PLAINTIFF'],
    ['TERGUGAT', 'DEFENDANT'],
    ['PEMOHON', 'PETITIONER'],
    ['TERMOHON', 'RESPONDENT'],
    ['JAKSA PENUNTUT UMUM', 'PUBLIC PROSECUTOR'],
    ['TERDAKWA', 'DEFENDANT / ACCUSED'],
    ['DEMIKIAN', 'IN WITNESS WHEREOF'],
    ['MATERAI CUKUP', 'SUFFICIENTLY STAMPED'],
    ['TANDA TANGAN', 'SIGNATURE']
  ],
  'zh-CN': [
    ['SURAT KUASA KHUSUS', '特别授权委托书'],
    ['PERJANJIAN KERJA SAMA', '合作协议'],
    ['SOMASI', '律师催告函'],
    ['PIHAK PERTAMA', '甲方'],
    ['PIHAK KEDUA', '乙方'],
    ['PARA PIHAK', '双方'],
    ['PASAL', '第条'],
    ['DENGAN HORMAT', '敬启者'],
    ['HORMAT KAMI', '此致敬礼'],
    ['KUASA HUKUM', '法律顾问'],
    ['PENGADILAN NEGERI', '地方法院']
  ],
  ar: [
    ['SURAT KUASA KHUSUS', 'توكيل رسمي خاص'],
    ['PERJANJIAN KERJA SAMA', 'اتفاقية تعاون'],
    ['SOMASI', 'إنذار قانوني'],
    ['PIHAK PERTAMA', 'الطرف الأول'],
    ['PIHAK KEDUA', 'الطرف الثاني'],
    ['PASAL', 'المادة'],
    ['DENGAN HORMAT', 'تحية طيبة وبعد'],
    ['HORMAT KAMI', 'وتفضلوا بقبول فائق الاحترام'],
    ['KUASA HUKUM', 'المستشار القانوني']
  ],
  ja: [
    ['SURAT KUASA KHUSUS', '特別委任状'],
    ['PERJANJIAN KERJA SAMA', '業務提携契約書'],
    ['SOMASI', '催告書'],
    ['PIHAK PERTAMA', '甲'],
    ['PIHAK KEDUA', '乙'],
    ['PASAL', '第条'],
    ['DENGAN HORMAT', '拝啓'],
    ['HORMAT KAMI', '敬具']
  ],
  nl: [
    ['SURAT KUASA KHUSUS', 'BIJZONDERE VOLMACHT'],
    ['PERJANJIAN KERJA SAMA', 'SAMENWERKINGSOVEREENKOMST'],
    ['SOMASI', 'INGEBREKESTELLING'],
    ['PIHAK PERTAMA', 'EERSTE PARTIJ'],
    ['PIHAK KEDUA', 'TWEEDE PARTIJ'],
    ['PASAL', 'ARTIKEL'],
    ['WANPRESTASI', 'WANPRESTATIE'],
    ['PERBUATAN MELAWAN HUKUM', 'ONRECHTMATIGE DAAD']
  ]
};

let swornState = {
  targetLang: 'en',
  preserveKop: true,
  protectFirstPageTopLines: false,
  fileName: '',
  fileType: '', // 'docx' | 'pdf'
  rawArrayBuffer: null,
  docxNodeEntries: [], // [{ index, original, translated }]
  pdfHeaderLines: [],
  pdfFooterLines: [],
  segments: [], // [{ id, page, original, translated }]
  engineUsed: '',
  isProcessing: false,
  statusMsg: ''
};

function applyGlossaryFallback(text, targetLang) {
  let out = String(text || '');
  const list = LEGAL_TERM_GLOSSARY[targetLang] || LEGAL_TERM_GLOSSARY.en || [];
  list.forEach(([idTerm, targetTerm]) => {
    const escaped = idTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`\\b${escaped}\\b`, 'gi');
    out = out.replace(re, match => {
      if (match === match.toUpperCase()) return targetTerm.toUpperCase();
      return targetTerm;
    });
  });
  return out;
}

async function translateTextsBatch(texts, targetLang) {
  const clean = texts.map(t => String(t || ''));
  if (!clean.length) return { translations: [], engine: 'offline' };

  const sheetUrl = typeof getSheetUrl === 'function' ? getSheetUrl() : '';
  if (sheetUrl) {
    try {
      const resp = await fetch(sheetUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'translate_batch',
          source: 'id',
          target: targetLang,
          texts: clean
        })
      });
      if (resp.ok) {
        const data = await resp.json();
        if (Array.isArray(data.translations) && data.translations.length === clean.length) {
          return { translations: data.translations, engine: 'google_apps_script' };
        }
      }
    } catch (e) {
      // Fallback to built-in legal glossary if Apps Script not updated/reachable
    }
  }

  return {
    translations: clean.map(t => applyGlossaryFallback(t, targetLang)),
    engine: 'glossary_local'
  };
}

function renderSwornTranslator() {
  const langObj = SWORN_TARGET_LANGS.find(l => l.code === swornState.targetLang) || SWORN_TARGET_LANGS[0];
  const hasDoc = swornState.segments.length > 0;
  const sheetConnected = typeof getSheetUrl === 'function' && !!getSheetUrl();

  return `
    <div class="space-y-5">
      <!-- Header Banner -->
      <div class="bg-gradient-to-r from-navy-900 via-navy-800 to-slate-900 rounded-2xl p-5 sm:p-6 text-white shadow-md">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div class="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-300/30 text-amber-200 text-[11px] font-semibold mb-2">
              <i data-lucide="languages" class="w-3.5 h-3.5"></i> PRESERVASI KOP SURAT (HEADER &amp; FOOTER)
            </div>
            <h2 class="text-lg sm:text-xl font-bold tracking-tight">Terjemahan Resmi &amp; Sworn Draft</h2>
            <p class="text-xs sm:text-sm text-slate-300 mt-1">
              Unggah dokumen Word (<code>.docx</code>) atau PDF (<code>.pdf</code>) berbahasa Indonesia. Susunan tata letak &amp; KOP Surat (Header/Footer) tetap utuh, hanya isi dokumen yang diterjemahkan.
            </p>
          </div>
          <div class="shrink-0 text-xs bg-white/10 rounded-xl px-3.5 py-2.5 border border-white/10">
            <div class="text-slate-300">Mesin Terjemahan</div>
            <div class="font-bold mt-0.5 ${sheetConnected ? 'text-emerald-300' : 'text-amber-300'}">
              ${sheetConnected ? 'Google Translate Live (Apps Script)' : 'Glosarium Hukum Lokal + Mode Edit'}
            </div>
          </div>
        </div>
      </div>

      <!-- Kontrol Upload & Pengaturan -->
      <div class="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div class="md:col-span-2">
            <label class="block font-semibold text-navy-900 mb-1.5">1. Unggah Dokumen Sumber (Bahasa Indonesia — Word .docx atau .pdf)</label>
            <input id="swornFileInput" type="file" accept=".docx,.pdf" onchange="handleSwornFileSelect(this)" class="w-full text-xs text-slate-700 border border-slate-300 rounded-lg p-2 bg-slate-50 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-navy-700 file:text-white hover:file:bg-navy-800" />
          </div>
          <div>
            <label class="block font-semibold text-navy-900 mb-1.5">2. Bahasa Tujuan Terjemahan</label>
            <select id="swornTargetLang" onchange="swornState.targetLang=this.value;" class="w-full border border-slate-300 rounded-lg px-3 py-2.5 bg-white font-medium">
              ${SWORN_TARGET_LANGS.map(l => `<option value="${l.code}" ${swornState.targetLang === l.code ? 'selected' : ''}>${esc(l.label)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
          <div class="flex flex-wrap items-center gap-4">
            <label class="inline-flex items-center gap-2 font-medium text-navy-900 cursor-pointer">
              <input type="checkbox" ${swornState.preserveKop ? 'checked' : ''} onchange="swornState.preserveKop=this.checked;" class="rounded border-slate-300 text-navy-700" />
              <span>Kunci KOP Surat (Header &amp; Footer tidak ikut berubah)</span>
            </label>
            <label class="inline-flex items-center gap-2 text-slate-600 cursor-pointer">
              <input type="checkbox" ${swornState.protectFirstPageTopLines ? 'checked' : ''} onchange="swornState.protectFirstPageTopLines=this.checked;" class="rounded border-slate-300 text-navy-700" />
              <span>Lindungi 3 baris teratas halaman 1 (jika KOP ditulis di badan surat)</span>
            </label>
          </div>
          <button type="button" id="runSwornTranslateBtn" onclick="processSwornTranslation()" class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-navy-700 hover:bg-navy-800 text-white font-semibold shadow-sm transition">
            <i data-lucide="sparkles" class="w-4 h-4"></i> Proses &amp; Terjemahkan Dokumen
          </button>
        </div>

        ${swornState.statusMsg ? `
          <div class="p-3 rounded-lg bg-sky-50 border border-sky-200 text-xs text-sky-900 flex items-center justify-between gap-2">
            <span>${esc(swornState.statusMsg)}</span>
            <span class="font-mono text-[11px] font-bold">${esc(swornState.fileName)}</span>
          </div>
        ` : ''}
      </div>

      ${hasDoc ? `
        <!-- Status KOP Surat & Tombol Ekspor -->
        <div class="bg-white rounded-xl border border-slate-200 shadow-xs p-4 flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
              KOP Header &amp; Footer: Terkunci Asli
            </span>
            <span class="px-2.5 py-1 rounded-full bg-navy-50 text-navy-800 border border-navy-200 font-semibold">
              Target: ${esc(langObj.label)}
            </span>
            <span class="text-slate-500">${swornState.segments.length} segmen isi diproses</span>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" onclick="downloadSwornWord()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold">
              <i data-lucide="file-text" class="w-3.5 h-3.5"></i> Unduh Word (${swornState.fileType === 'docx' ? '.docx Asli' : '.doc'})
            </button>
            <button type="button" onclick="printSwornPdf()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold">
              <i data-lucide="printer" class="w-3.5 h-3.5"></i> Cetak / Simpan PDF
            </button>
            <button type="button" onclick="saveSwornToArchive()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold">
              <i data-lucide="archive" class="w-3.5 h-3.5"></i> Simpan ke Arsip Digital
            </button>
          </div>
        </div>

        ${(swornState.pdfHeaderLines.length || swornState.pdfFooterLines.length) ? `
          <div class="bg-amber-50/70 rounded-xl border border-amber-200 p-4 text-xs space-y-2">
            <div class="font-bold text-amber-900">Area KOP Surat Terdeteksi (Dipertahankan Tanpa Terjemahan):</div>
            ${swornState.pdfHeaderLines.length ? `<div><span class="font-semibold">Header:</span> ${esc(swornState.pdfHeaderLines.join(' | '))}</div>` : ''}
            ${swornState.pdfFooterLines.length ? `<div><span class="font-semibold">Footer:</span> ${esc(swornState.pdfFooterLines.join(' | '))}</div>` : ''}
          </div>
        ` : ''}

        <!-- Pratinjau & Editor Side-by-Side -->
        <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div class="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
            <span class="font-bold text-navy-900">Pratinjau Susunan &amp; Penyuntingan Terjemahan</span>
            <span class="text-slate-500">Anda dapat menyempurnakan redaksi terjemahan di kolom kanan sebelum mengunduh</span>
          </div>
          <div class="divide-y divide-slate-100 max-h-[520px] overflow-y-auto">
            ${swornState.segments.map((seg, idx) => `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3 p-3.5 text-xs items-start">
                <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 whitespace-pre-wrap leading-relaxed">
                  <div class="text-[10px] font-mono text-slate-400 mb-1">Asli #${idx + 1}${seg.page ? ' · Hal ' + seg.page : ''}</div>
                  ${esc(seg.original)}
                </div>
                <div>
                  <div class="text-[10px] font-mono text-navy-600 mb-1">Terjemahan (${esc(langObj.badge)}) #${idx + 1}</div>
                  <textarea rows="${Math.max(2, Math.min(6, Math.ceil(seg.original.length / 65)))}" oninput="swornState.segments[${idx}].translated=this.value;" class="w-full border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-navy-600 leading-relaxed">${esc(seg.translated)}</textarea>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function handleSwornFileSelect(input) {
  const file = input && input.files && input.files[0];
  if (!file) return;
  const ext = file.name.split('.').pop().toLowerCase();
  if (!['docx', 'pdf'].includes(ext)) {
    showToast('Mohon unggah file Word (.docx) atau PDF (.pdf).', 'error');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    swornState.fileName = file.name;
    swornState.fileType = ext;
    swornState.rawArrayBuffer = reader.result;
    swornState.segments = [];
    swornState.pdfHeaderLines = [];
    swornState.pdfFooterLines = [];
    swornState.statusMsg = `File "${file.name}" siap diproses (${formatFileSize(file.size)}). Klik "Proses & Terjemahkan Dokumen".`;
    render();
  };
  reader.readAsArrayBuffer(file);
}

async function processSwornTranslation() {
  if (!swornState.rawArrayBuffer || !swornState.fileType) {
    showToast('Silakan unggah dokumen Word (.docx) atau PDF terlebih dahulu.', 'error');
    return;
  }
  const btn = document.getElementById('runSwornTranslateBtn');
  if (btn) { btn.disabled = true; btn.textContent = 'Memproses dokumen...'; }

  try {
    if (swornState.fileType === 'docx') {
      await processDocxTranslation();
    } else {
      await processPdfTranslation();
    }
    showToast('Dokumen berhasil diterjemahkan dengan KOP Surat tetap terjaga!');
  } catch (err) {
    showToast(err.message || 'Gagal memproses dokumen.', 'error');
  } finally {
    if (btn) btn.disabled = false;
    render();
  }
}

async function processDocxTranslation() {
  if (typeof JSZip === 'undefined') {
    throw new Error('Library JSZip belum termuat. Pastikan koneksi internet aktif.');
  }
  const zip = await JSZip.loadAsync(swornState.rawArrayBuffer);
  const docXmlFile = zip.file('word/document.xml');
  if (!docXmlFile) throw new Error('Struktur file .docx tidak valid (word/document.xml tidak ditemukan).');

  const xmlStr = await docXmlFile.async('string');
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlStr, 'application/xml');
  const pNodes = Array.from(xmlDoc.getElementsByTagName('w:p'));

  const candidates = [];
  let nonEmptyIdx = 0;
  pNodes.forEach((pEl, pIdx) => {
    const tNodes = Array.from(pEl.getElementsByTagName('w:t'));
    const fullText = tNodes.map(t => t.textContent || '').join('').trim();
    if (!fullText) return;
    nonEmptyIdx++;
    if (swornState.protectFirstPageTopLines && nonEmptyIdx <= 3) return;
    candidates.push({ pIdx, original: fullText });
  });

  const { translations, engine } = await translateTextsBatch(candidates.map(c => c.original), swornState.targetLang);
  swornState.engineUsed = engine;
  swornState.pdfHeaderLines = [];
  swornState.pdfFooterLines = [];
  swornState.segments = candidates.map((c, i) => ({
    id: c.pIdx,
    page: null,
    original: c.original,
    translated: translations[i] || c.original
  }));
  swornState.statusMsg = `Berhasil memproses ${swornState.segments.length} paragraf dari ${swornState.fileName}. Header & Footer KOP Surat di file .docx tetap 100% utuh.`;
}

async function processPdfTranslation() {
  if (typeof pdfjsLib === 'undefined') {
    throw new Error('Library PDF.js belum termuat. Pastikan koneksi internet aktif.');
  }
  if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }
  const pdf = await pdfjsLib.getDocument({ data: swornState.rawArrayBuffer.slice(0) }).promise;
  const headerSet = new Set();
  const footerSet = new Set();
  const bodyChunks = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const viewport = page.getViewport({ scale: 1 });
    const content = await page.getTextContent();
    const linesMap = {};

    content.items.forEach(item => {
      const str = String(item.str || '').trim();
      if (!str) return;
      const y = Math.round(item.transform[5] / 4) * 4;
      if (!linesMap[y]) linesMap[y] = [];
      linesMap[y].push({ x: item.transform[4], text: item.str });
    });

    const sortedYs = Object.keys(linesMap).map(Number).sort((a, b) => b - a);
    const topThreshold = viewport.height * 0.87;
    const bottomThreshold = viewport.height * 0.11;

    sortedYs.forEach((y, lineIdx) => {
      const lineText = linesMap[y].sort((a, b) => a.x - b.x).map(i => i.text).join(' ').replace(/\s+/g, ' ').trim();
      if (!lineText) return;

      if (swornState.preserveKop && y >= topThreshold) {
        headerSet.add(lineText);
        return;
      }
      if (swornState.preserveKop && y <= bottomThreshold) {
        footerSet.add(lineText);
        return;
      }
      if (swornState.protectFirstPageTopLines && pageNum === 1 && lineIdx < 3) {
        headerSet.add(lineText);
        return;
      }
      bodyChunks.push({ page: pageNum, original: lineText });
    });
  }

  const { translations, engine } = await translateTextsBatch(bodyChunks.map(b => b.original), swornState.targetLang);
  swornState.engineUsed = engine;
  swornState.pdfHeaderLines = Array.from(headerSet);
  swornState.pdfFooterLines = Array.from(footerSet);
  swornState.segments = bodyChunks.map((b, i) => ({
    id: i,
    page: b.page,
    original: b.original,
    translated: translations[i] || b.original
  }));
  swornState.statusMsg = `Berhasil mengekstrak ${pdf.numPages} halaman PDF (${swornState.segments.length} baris isi). Area KOP Header & Footer dipisahkan agar tidak berubah.`;
}

async function downloadSwornWord() {
  if (!swornState.segments.length) return;
  const baseName = swornState.fileName.replace(/\.(docx|pdf)$/i, '') + '_' + swornState.targetLang.toUpperCase();

  if (swornState.fileType === 'docx' && typeof JSZip !== 'undefined' && swornState.rawArrayBuffer) {
    const zip = await JSZip.loadAsync(swornState.rawArrayBuffer);
    const docXmlFile = zip.file('word/document.xml');
    const xmlStr = await docXmlFile.async('string');
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlStr, 'application/xml');
    const pNodes = Array.from(xmlDoc.getElementsByTagName('w:p'));

    swornState.segments.forEach(seg => {
      const pEl = pNodes[seg.id];
      if (!pEl) return;
      const tNodes = Array.from(pEl.getElementsByTagName('w:t'));
      if (!tNodes.length) return;
      tNodes[0].textContent = seg.translated;
      for (let i = 1; i < tNodes.length; i++) {
        tNodes[i].textContent = '';
      }
    });

    const serializer = new XMLSerializer();
    const updatedXml = serializer.serializeToString(xmlDoc);
    zip.file('word/document.xml', updatedXml);
    const blob = await zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    triggerBlobDownload(blob, baseName + '.docx');
    showToast('File Word (.docx) dengan KOP Surat asli berhasil diunduh!');
    return;
  }

  // Fallback / PDF -> .doc with preserved Header/Footer KOP
  const html = buildSwornPrintableHtml();
  const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
  triggerBlobDownload(blob, baseName + '.doc');
  showToast('File Word (.doc) dengan KOP Surat terjaga berhasil diunduh!');
}

function buildSwornPrintableHtml() {
  const headerBlock = swornState.pdfHeaderLines.length
    ? `<div style="border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:18px;font-weight:700;text-align:center;">${swornState.pdfHeaderLines.map(l => `<div>${esc(l)}</div>`).join('')}</div>`
    : `<div style="border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:18px;text-align:center;"><div style="font-weight:700;font-size:14pt;">ACK Law Firm | ACK &amp; Partners</div><div style="font-size:9pt;color:#475569;">Advocates &amp; Legal Consultants</div></div>`;
  const footerBlock = swornState.pdfFooterLines.length
    ? `<div style="border-top:1px solid #cbd5e1;padding-top:8px;margin-top:24px;font-size:9pt;color:#475569;text-align:center;">${swornState.pdfFooterLines.map(l => `<div>${esc(l)}</div>`).join('')}</div>`
    : '';
  const bodyHtml = swornState.segments.map(s => `<p style="margin:0 0 8px 0;line-height:1.55;">${esc(s.translated)}</p>`).join('');
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${esc(swornState.fileName)}</title></head><body style="font-family:Georgia,serif;font-size:11pt;color:#0f172a;max-width:740px;margin:28px auto;">${headerBlock}${bodyHtml}${footerBlock}</body></html>`;
}

function printSwornPdf() {
  if (!swornState.segments.length) return;
  const win = window.open('', '_blank');
  if (!win) {
    showToast('Popup diblokir browser. Izinkan popup untuk mencetak PDF.', 'error');
    return;
  }
  win.document.write(buildSwornPrintableHtml());
  win.document.close();
  setTimeout(() => { win.focus(); win.print(); }, 300);
}

function saveSwornToArchive() {
  if (!swornState.segments.length) return;
  const nextId = Math.max(0, ...(db.documents || []).map(d => d.id)) + 1;
  const matterId = (db.matters && db.matters[0]) ? db.matters[0].id : 1;
  const html = buildSwornPrintableHtml();
  const dataUrl = 'data:application/msword;charset=utf-8,' + encodeURIComponent(html);
  const outName = swornState.fileName.replace(/\.(docx|pdf)$/i, '') + '_' + swornState.targetLang.toUpperCase() + '.doc';
  db.documents.unshift({
    id: nextId,
    matterId: matterId,
    docNumber: `TRJ-ACK-${new Date().getFullYear()}-${String(nextId).padStart(4, '0')}`,
    title: `Terjemahan (${swornState.targetLang.toUpperCase()}) — ${swornState.fileName}`,
    category: 'surat_kuasa_kontrak',
    version: '1.0',
    fileName: outName,
    fileMime: 'application/msword',
    fileSize: html.length,
    fileDataUrl: dataUrl,
    confidentiality: 'confidential',
    sharedToClient: true,
    uploadedById: (typeof getCurrentUser === 'function' && getCurrentUser()) ? getCurrentUser().staffId : 1,
    date: new Date().toISOString().slice(0, 10)
  });
  saveState();
  showToast('Hasil terjemahan disimpan ke Arsip Digital & disinkronkan ke Portal Klien!');
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
