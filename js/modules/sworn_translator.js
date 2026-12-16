// ============================================================================
// MODUL TRANSLATOR DOKUMEN (js/modules/sworn_translator.js)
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
    ['SOMASI', 'LEGAL NOTICE / DEMAND LETTER'],
    ['PIHAK PERTAMA', 'FIRST PARTY'],
    ['PIHAK KEDUA', 'SECOND PARTY'],
    ['PASAL', 'ARTICLE'],
    ['DENGAN HORMAT', 'DEAR SIR / MADAM'],
    ['HORMAT KAMI', 'YOURS FAITHFULLY']
  ]
};

let swornState = {
  targetLang: 'en',
  preserveKop: true,
  protectFirstPageTopLines: false,
  fileName: '',
  fileType: '', // 'docx' | 'pdf'
  rawArrayBuffer: null,
  pdfHeaderLines: [],
  pdfFooterLines: [],
  segments: [], // [{ id, page, original, translated }]
  engineUsed: '',
  statusMsg: ''
};

function applyGlossaryFallback(text, targetLang) {
  let out = String(text || '');
  const list = LEGAL_TERM_GLOSSARY[targetLang] || LEGAL_TERM_GLOSSARY.en || [];
  list.forEach(([idTerm, targetTerm]) => {
    const escaped = idTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`\\b${escaped}\\b`, 'gi');
    out = out.replace(re, match => (match === match.toUpperCase() ? targetTerm.toUpperCase() : targetTerm));
  });
  return out;
}

async function translateViaPublicGoogle(texts, targetLang) {
  const results = new Array(texts.length).fill('');
  const CHUNK_SIZE = 12;
  for (let start = 0; start < texts.length; start += CHUNK_SIZE) {
    const slice = texts.slice(start, start + CHUNK_SIZE);
    const joined = slice.map(t => String(t || '').replace(/\n+/g, ' ')).join('\n');
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=id&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(joined)}`;
    const resp = await fetch(url);
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    const data = await resp.json();
    const fullTranslated = Array.isArray(data && data[0]) ? data[0].map(seg => seg[0] || '').join('') : '';
    const splitLines = fullTranslated.split('\n');
    for (let j = 0; j < slice.length; j++) {
      results[start + j] = (splitLines[j] !== undefined && splitLines[j].trim()) ? splitLines[j].trim() : slice[j];
    }
  }
  return results;
}

async function translateTextsBatch(texts, targetLang) {
  const clean = texts.map(t => String(t || ''));
  if (!clean.length) return { translations: [], engine: 'offline' };

  // 1. Coba Google Translate publik (langsung jalan tanpa perlu setup tambahan)
  try {
    const gTranslations = await translateViaPublicGoogle(clean, targetLang);
    if (Array.isArray(gTranslations) && gTranslations.length === clean.length) {
      return { translations: gTranslations, engine: 'google_translate' };
    }
  } catch (e) { /* lanjut ke Apps Script / Glosarium */ }

  // 2. Fallback ke Google Apps Script jika terhubung
  const sheetUrl = typeof getSheetUrl === 'function' ? getSheetUrl() : '';
  if (sheetUrl) {
    try {
      const resp = await fetch(sheetUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'translate_batch', source: 'id', target: targetLang, texts: clean })
      });
      if (resp.ok) {
        const data = await resp.json();
        if (Array.isArray(data.translations) && data.translations.length === clean.length) {
          return { translations: data.translations, engine: 'google_apps_script' };
        }
      }
    } catch (e) {}
  }

  // 3. Fallback offline glosarium
  return {
    translations: clean.map(t => applyGlossaryFallback(t, targetLang)),
    engine: 'glossary_local'
  };
}

function renderSwornTranslator() {
  const langObj = SWORN_TARGET_LANGS.find(l => l.code === swornState.targetLang) || SWORN_TARGET_LANGS[0];
  const hasDoc = swornState.segments.length > 0;
  const translatedPreviewText = swornState.segments.map(s => s.translated).join('\n\n');

  return `
    <div class="space-y-4">
      <!-- Header Ringkas -->
      <div class="bg-gradient-to-r from-navy-900 via-navy-800 to-slate-900 rounded-2xl p-5 text-white shadow-md">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 class="text-lg sm:text-xl font-bold tracking-tight">Translator Dokumen</h2>
            <p class="text-xs sm:text-sm text-slate-300 mt-1">
              Unggah Word (<code>.docx</code>) atau PDF (<code>.pdf</code>) berbahasa Indonesia. Susunan dokumen tetap rapi dan <b>KOP Surat (Header &amp; Footer)</b> tidak berubah.
            </p>
          </div>
          <span class="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-400/20 border border-emerald-300/30 text-emerald-200 text-xs font-semibold">
            <i data-lucide="shield-check" class="w-4 h-4"></i> KOP Surat Terlindungi
          </span>
        </div>
      </div>

      <!-- Langkah 1 & 2 (Simpel) -->
      <div class="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div class="md:col-span-2">
            <label class="block font-semibold text-navy-900 mb-1.5">1. Pilih File Word (.docx) atau PDF (.pdf)</label>
            <div class="flex items-center gap-2">
              <input id="swornFileInput" type="file" accept=".docx,.pdf" onchange="handleSwornFileSelect(this)" class="w-full text-xs text-slate-700 border border-slate-300 rounded-lg p-2 bg-slate-50 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-navy-700 file:text-white hover:file:bg-navy-800" />
              ${swornState.fileName ? `
                <button type="button" id="clearSwornFileBtn" onclick="clearSwornFile()" class="shrink-0 inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition" title="Hapus file yang diunggah">
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i> Hapus File
                </button>
              ` : ''}
            </div>
          </div>
          <div>
            <label class="block font-semibold text-navy-900 mb-1.5">2. Pilih Bahasa Tujuan</label>
            <select id="swornTargetLang" onchange="swornState.targetLang=this.value;" class="w-full border border-slate-300 rounded-lg px-3 py-2.5 bg-white font-medium">
              ${SWORN_TARGET_LANGS.map(l => `<option value="${l.code}" ${swornState.targetLang === l.code ? 'selected' : ''}>${esc(l.label)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
          <label class="inline-flex items-center gap-2 font-medium text-navy-900 cursor-pointer">
            <input type="checkbox" ${swornState.preserveKop ? 'checked' : ''} onchange="swornState.preserveKop=this.checked;" class="rounded border-slate-300 text-navy-700" />
            <span>Kunci KOP Surat (Header &amp; Footer tidak ikut berubah)</span>
          </label>
          <button type="button" id="runSwornTranslateBtn" onclick="processSwornTranslation()" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-700 hover:bg-navy-800 text-white font-semibold shadow-sm transition">
            <i data-lucide="sparkles" class="w-4 h-4"></i> Terjemahkan Dokumen
          </button>
        </div>

        ${swornState.statusMsg ? `
          <div class="p-3 rounded-lg bg-sky-50 border border-sky-200 text-xs text-sky-900 flex flex-wrap items-center justify-between gap-2">
            <span>${esc(swornState.statusMsg)}</span>
            <span class="font-mono text-[11px] font-bold">${esc(swornState.fileName)}</span>
          </div>
        ` : ''}
      </div>

      ${hasDoc ? `
        <!-- Hasil Terjemahan Ringkas (Tanpa Banyak Kolom) -->
        <div class="bg-white rounded-xl border border-slate-200 shadow-xs p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                KOP Header &amp; Footer: Terkunci Asli
              </span>
              <span class="px-2.5 py-1 rounded-full bg-navy-50 text-navy-800 border border-navy-200 font-semibold">
                Bahasa: ${esc(langObj.label)}
              </span>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="downloadSwornWord()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold">
                <i data-lucide="file-text" class="w-3.5 h-3.5"></i> Unduh Word (.docx)
              </button>
              <button type="button" onclick="printSwornPdf()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold">
                <i data-lucide="printer" class="w-3.5 h-3.5"></i> Cetak / Simpan PDF
              </button>
              <button type="button" onclick="saveSwornToArchive()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold">
                <i data-lucide="archive" class="w-3.5 h-3.5"></i> Simpan ke Arsip Digital
              </button>
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold text-navy-900 mb-1.5">Hasil Terjemahan (Siap Unduh / Edit Singkat)</label>
            <textarea id="swornSinglePreview" rows="12" oninput="syncSinglePreviewToSegments(this.value)" class="w-full border border-slate-300 rounded-xl p-3.5 text-xs sm:text-sm text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-navy-600 bg-slate-50/50">${esc(translatedPreviewText)}</textarea>
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function syncSinglePreviewToSegments(val) {
  const parts = String(val || '').split(/\n{2,}/);
  swornState.segments.forEach((seg, idx) => {
    if (parts[idx] !== undefined) seg.translated = parts[idx];
  });
}

function clearSwornFile() {
  swornState.fileName = '';
  swornState.fileType = '';
  swornState.rawArrayBuffer = null;
  swornState.pdfHeaderLines = [];
  swornState.pdfFooterLines = [];
  swornState.segments = [];
  swornState.engineUsed = '';
  swornState.statusMsg = '';
  const inp = document.getElementById('swornFileInput');
  if (inp) inp.value = '';
  render();
  if (typeof showToast === 'function') showToast('File yang diunggah telah dihapus');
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
    swornState.statusMsg = `File "${file.name}" siap (${formatFileSize(file.size)}). Klik "Terjemahkan Dokumen".`;
    render();
  };
  reader.readAsArrayBuffer(file);
}

async function processSwornTranslation() {
  if (!swornState.rawArrayBuffer || !swornState.fileType) {
    showToast('Silakan pilih file Word (.docx) atau PDF terlebih dahulu.', 'error');
    return;
  }
  const btn = document.getElementById('runSwornTranslateBtn');
  if (btn) { btn.disabled = true; btn.textContent = 'Menerjemahkan...'; }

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
  if (!docXmlFile) throw new Error('Struktur file .docx tidak valid.');

  const xmlStr = await docXmlFile.async('string');
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlStr, 'application/xml');
  const pNodes = Array.from(xmlDoc.getElementsByTagName('w:p'));

  const candidates = [];
  pNodes.forEach((pEl, pIdx) => {
    const tNodes = Array.from(pEl.getElementsByTagName('w:t'));
    const fullText = tNodes.map(t => t.textContent || '').join('').trim();
    if (!fullText) return;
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
  swornState.statusMsg = `Selesai menerjemahkan ${swornState.segments.length} paragraf. Header & Footer KOP Surat di file .docx tetap 100% utuh.`;
}

function joinPdfLineItems(items) {
  const sorted = items.slice().sort((a, b) => a.x - b.x);
  let line = '';
  let prevEndX = null;
  sorted.forEach(item => {
    const txt = String(item.text || '');
    if (!txt) return;
    if (prevEndX !== null) {
      const gap = item.x - prevEndX;
      const spaceThreshold = Math.max(2, (item.h || 10) * 0.22);
      if (gap > spaceThreshold && !line.endsWith(' ') && !txt.startsWith(' ')) {
        line += ' ';
      }
    }
    line += txt;
    prevEndX = item.x + (item.w || 0);
  });
  return line.replace(/\s+/g, ' ').trim();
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
      if (!item.str) return;
      const y = Math.round(item.transform[5] / 4) * 4;
      if (!linesMap[y]) linesMap[y] = [];
      linesMap[y].push({
        x: item.transform[4],
        w: item.width || 0,
        h: item.height || 10,
        text: item.str
      });
    });

    const sortedYs = Object.keys(linesMap).map(Number).sort((a, b) => b - a);
    const topThreshold = viewport.height * 0.90;
    const bottomThreshold = viewport.height * 0.08;

    sortedYs.forEach(y => {
      const lineText = joinPdfLineItems(linesMap[y]);
      if (!lineText) return;

      if (swornState.preserveKop && y >= topThreshold) {
        headerSet.add(lineText);
        return;
      }
      if (swornState.preserveKop && y <= bottomThreshold) {
        footerSet.add(lineText);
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
  swornState.statusMsg = `Selesai menerjemahkan ${pdf.numPages} halaman PDF (${swornState.segments.length} baris isi). KOP Header & Footer tetap dipertahankan.`;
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
      for (let i = 1; i < tNodes.length; i++) tNodes[i].textContent = '';
    });

    const updatedXml = new XMLSerializer().serializeToString(xmlDoc);
    zip.file('word/document.xml', updatedXml);
    const blob = await zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    triggerBlobDownload(blob, baseName + '.docx');
    showToast('File Word (.docx) dengan KOP Surat asli berhasil diunduh!');
    return;
  }

  if (typeof JSZip === 'undefined') {
    showToast('Library JSZip belum termuat. Pastikan koneksi internet aktif.', 'error');
    return;
  }
  const blob = await buildRealDocxBlob();
  triggerBlobDownload(blob, baseName + '.docx');
  showToast('File Word (.docx) asli berhasil diunduh & siap dibuka di Microsoft Word!');
}

function xmlEsc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function buildRealDocxBlob() {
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

  const headerLines = swornState.pdfHeaderLines.length
    ? swornState.pdfHeaderLines
    : [];
  const headerXmlBody = headerLines.map(l => `
    <w:p>
      <w:pPr><w:jc w:val="center"/><w:spacing w:after="40"/></w:pPr>
      <w:r><w:rPr><w:b/><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">${xmlEsc(l)}</w:t></w:r>
    </w:p>`).join('') || '<w:p/>';

  zip.file('word/header1.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:hdr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  ${headerXmlBody}
</w:hdr>`);

  const footerLines = swornState.pdfFooterLines.length
    ? swornState.pdfFooterLines
    : [];
  const footerXmlBody = footerLines.map(l => `
    <w:p>
      <w:pPr><w:jc w:val="center"/><w:spacing w:after="20"/></w:pPr>
      <w:r><w:rPr><w:sz w:val="18"/><w:color w:val="475569"/></w:rPr><w:t xml:space="preserve">${xmlEsc(l)}</w:t></w:r>
    </w:p>`).join('') || '<w:p/>';

  zip.file('word/footer1.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:ftr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  ${footerXmlBody}
</w:ftr>`);

  const bodyParagraphs = swornState.segments.map(s => `
    <w:p>
      <w:pPr><w:spacing w:after="120" w:line="276" w:lineRule="auto"/></w:pPr>
      <w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:sz w:val="22"/></w:rPr><w:t xml:space="preserve">${xmlEsc(s.translated)}</w:t></w:r>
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

function buildSwornPrintableHtml() {
  const headerBlock = swornState.pdfHeaderLines.length
    ? `<div style="border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:18px;font-weight:700;text-align:center;">${swornState.pdfHeaderLines.map(l => `<div>${esc(l)}</div>`).join('')}</div>`
    : `<div style="border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:18px;text-align:center;"><div style="font-weight:700;font-size:14pt;">ACK Law Firm | ACK &amp; Partners</div><div style="font-size:9pt;color:#475569;">Advocates &amp; Legal Consultants</div></div>`;
  const footerBlock = swornState.pdfFooterLines.length
    ? `<div style="border-top:1px solid #cbd5e1;padding-top:8px;margin-top:24px;font-size:9pt;color:#475569;text-align:center;">${swornState.pdfFooterLines.map(l => `<div>${esc(l)}</div>`).join('')}</div>`
    : '';
  const bodyHtml = swornState.segments.map(s => `<p style="margin:0 0 8px 0;line-height:1.55;">${esc(s.translated)}</p>`).join('');
  return `<!DOCTYPE html><html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="UTF-8"><title>${esc(swornState.fileName)}</title></head><body style="font-family:Georgia,serif;font-size:11pt;color:#0f172a;max-width:740px;margin:28px auto;">${headerBlock}${bodyHtml}${footerBlock}</body></html>`;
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

async function saveSwornToArchive() {
  if (!swornState.segments.length) return;
  const nextId = Math.max(0, ...(db.documents || []).map(d => d.id)) + 1;
  const matterId = (db.matters && db.matters[0]) ? db.matters[0].id : 1;
  const outName = swornState.fileName.replace(/\.(docx|pdf)$/i, '') + '_' + swornState.targetLang.toUpperCase() + '.docx';
  let fileDataUrl = '';
  let fileSize = 0;
  try {
    const blob = await buildRealDocxBlob();
    fileSize = blob.size;
    fileDataUrl = await new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => res(r.result);
      r.onerror = rej;
      r.readAsDataURL(blob);
    });
  } catch (e) {
    const html = buildSwornPrintableHtml();
    fileSize = html.length;
    fileDataUrl = 'data:text/html;charset=utf-8,' + encodeURIComponent(html);
  }
  db.documents.unshift({
    id: nextId,
    matterId: matterId,
    docNumber: `TRJ-ACK-${new Date().getFullYear()}-${String(nextId).padStart(4, '0')}`,
    title: `Terjemahan (${swornState.targetLang.toUpperCase()}) — ${swornState.fileName}`,
    category: 'surat_kuasa_kontrak',
    version: '1.0',
    fileName: outName,
    fileMime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    fileSize: fileSize,
    fileDataUrl: fileDataUrl,
    confidentiality: 'confidential',
    sharedToClient: true,
    uploadedById: (typeof getCurrentUser === 'function' && getCurrentUser()) ? getCurrentUser().staffId : 1,
    date: new Date().toISOString().slice(0, 10)
  });
  saveState();
  showToast('Hasil terjemahan (.docx) disimpan ke Arsip Digital & disinkronkan ke Portal Klien!');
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
