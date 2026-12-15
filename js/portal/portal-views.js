// ============================================================================
// TAMPILAN MODUL PORTAL KLIEN (js/portal/portal-views.js)
// ============================================================================
function renderTabs(client) {
  const p = client.permissions;
  const defs = [
    { id: 'progress', label: 'Progres Kasus', icon: 'trending-up', show: p.progress },
    { id: 'hearings', label: 'Jadwal Sidang', icon: 'calendar', show: p.hearings },
    { id: 'documents', label: 'Dokumen Perkara', icon: 'file-text', show: p.documents },
    { id: 'expenses', label: 'ACC Biaya Perkara', icon: 'check-circle-2', show: p.expenses },
    { id: 'billing', label: 'Tagihan & Bukti Transfer', icon: 'receipt', show: p.billing }
  ].filter(t => t.show);

  if (!defs.some(t => t.id === activeTab)) {
    activeTab = defs[0] ? defs[0].id : 'none';
  }

  document.getElementById('portalTabs').innerHTML = defs.map(t => {
    const isAct = t.id === activeTab;
    return `
      <button type="button" onclick="switchPortalTab('${t.id}')" class="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition ${isAct ? 'border-navy-700 text-navy-900' : 'border-transparent text-slate-500 hover:text-slate-800'}">
        <i data-lucide="${t.icon}" class="w-4 h-4"></i> ${t.label}
      </button>
    `;
  }).join('');
}

function switchPortalTab(tab) {
  activeTab = tab;
  renderPortal();
}

function renderPortal() {
  const client = getAuthClient();
  const overlay = document.getElementById('clientLoginOverlay');
  if (!client) {
    overlay.classList.remove('hidden');
    if (typeof lucide !== "undefined") lucide.createIcons();
    return;
  }
  overlay.classList.add('hidden');
  document.getElementById('headerClientName').textContent = `${client.name} · PIC: ${client.pic}`;

  renderTabs(client);
  const container = document.getElementById('portalContent');
  const matters = portalDb.matters.filter(m => m.clientId === client.id);
  const matterIds = matters.map(m => m.id);

  if (activeTab === 'none') {
    container.innerHTML = `<div class="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">Seluruh modul tampilan sedang disembunyikan oleh firma. Klik <b>Atur Akses Bagian Klien</b> di kanan atas untuk mengaktifkan bagian yang dapat dilihat.</div>`;
  } else if (activeTab === 'progress') {
    container.innerHTML = `
      <div class="space-y-5">
        ${matters.map(m => `
          <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span class="font-mono text-xs font-semibold text-navy-700 bg-navy-50 px-2 py-0.5 rounded">${esc(m.number)}</span>
                <h2 class="text-lg font-bold text-navy-900 mt-1.5">${esc(m.title)}</h2>
                <p class="text-xs text-slate-500">${esc(m.forum)} · No. Register: ${esc(m.registerNo)} · Partner: ${esc(m.leadPartner)}</p>
              </div>
              <div class="text-right">
                <div class="text-2xl font-bold text-navy-700">${m.progressPct}%</div>
                <div class="text-xs text-slate-500">Progres Penyelesaian</div>
              </div>
            </div>

            <div>
              <div class="flex justify-between text-xs font-medium text-navy-800 mb-1.5">
                <span>Tahap Saat Ini: <b>${esc(m.currentStage)}</b></span>
              </div>
              <div class="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div class="bg-navy-700 h-2.5 rounded-full transition-all" style="width:${m.progressPct}%"></div>
              </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
              ${m.stages.map((st, idx) => {
                const done = idx < m.stageIndex;
                const curr = idx === m.stageIndex;
                return `
                  <div class="p-2.5 rounded-lg border text-xs ${curr ? 'bg-navy-50 border-navy-600 text-navy-900 font-semibold' : done ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-400'}">
                    <div class="text-[10px] uppercase mb-0.5">${done ? 'Selesai' : curr ? 'Berjalan' : 'Tahap ' + (idx + 1)}</div>
                    <div>${esc(st)}</div>
                  </div>
                `;
              }).join('')}
            </div>

            <div class="p-3.5 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-700 leading-relaxed">
              <span class="font-semibold text-navy-900">Ringkasan Advokat:</span> ${esc(m.summary)}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (activeTab === 'hearings') {
    const rows = portalDb.hearings.filter(h => matterIds.includes(h.matterId));
    container.innerHTML = `
      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200">
          <h3 class="font-semibold text-navy-900">Jadwal Sidang &amp; Agenda Mendatang (${rows.length})</h3>
        </div>
        <div class="divide-y divide-slate-100">
          ${rows.map(h => `
            <div class="p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div class="font-semibold text-slate-900">${esc(h.title)}</div>
                <div class="text-xs text-slate-500">${esc(h.location)} · PIC: ${esc(h.pic)}</div>
              </div>
              <div class="text-right">
                <div class="text-sm font-mono font-semibold text-navy-700">${esc(h.datetime)}</div>
                <span class="text-xs text-emerald-700 font-medium">Terjadwal</span>
              </div>
            </div>
          `).join('') || '<p class="p-6 text-sm text-slate-400">Belum ada jadwal mendatang.</p>'}
        </div>
      </div>
    `;
  } else if (activeTab === 'documents') {
    syncFromInternalApp(portalDb);
    const docs = portalDb.documents.filter(d => matterIds.includes(d.matterId) && d.sharedToClient);
    container.innerHTML = `
      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <h3 class="font-semibold text-navy-900">Dokumen Perkara yang Dibagikan ke Klien (${docs.length})</h3>
          <button type="button" onclick="manualSyncPortalDocs()" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-medium text-navy-700">
            <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i> Sinkronkan
          </button>
        </div>
        <div class="divide-y divide-slate-100">
          ${docs.map(d => {
            const ext = String(d.fileName || '').split('.').pop().toUpperCase() || 'FILE';
            const catLabels = {
              akta_korporasi: 'Akta & Legalitas Korporasi',
              surat_kuasa_kontrak: 'Surat Kuasa & Kontrak',
              berkas_litigasi: 'Berkas Litigasi & Putusan',
              alat_bukti_media: 'Alat Bukti, Foto & Rekaman',
              somasi_korespondensi: 'Somasi & Korespondensi',
              legal_opinion_ldd: 'Legal Opinion & LDD',
              keuangan_pajak: 'Keuangan, Pajak & PNBP',
              hki_pertanahan: 'Arsip HKI & Pertanahan',
              surat_kuasa: 'Surat Kuasa & Kontrak',
              gugatan_permohonan: 'Berkas Litigasi & Putusan',
              legal_opinion: 'Legal Opinion & LDD',
              kontrak_perjanjian: 'Surat Kuasa & Kontrak'
            };
            const catName = catLabels[d.category] || 'Arsip Perkara';
            return `
            <div class="p-4 flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-3">
                <div class="p-2 rounded-lg bg-navy-50 text-navy-700"><i data-lucide="file-text" class="w-5 h-5"></i></div>
                <div>
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="font-medium text-slate-900">${esc(d.title)}</span>
                    <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 font-mono text-[10px] font-bold">${esc(ext)}</span>
                    <span class="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-medium">${esc(catName)}</span>
                  </div>
                  <div class="text-xs font-mono text-slate-500 flex flex-wrap items-center gap-1.5 mt-0.5">
                    <span>${esc(d.fileName)} · v${esc(d.version)} · ${esc(d.date || '2026-12-10')}</span>
                    ${d.fileDataUrl ? `<span class="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-sans text-[10px] font-medium">Siap Unduh${d.fileSize ? ' · ' + formatFileSize(d.fileSize) : ''}</span>` : (d.cloudUrl ? `<span class="px-1.5 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200 font-sans text-[10px] font-medium">Tersedia di Cloud</span>` : `<span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-sans text-[10px]">Metadata</span>`)}
                  </div>
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                ${d.cloudUrl ? `<a href="${esc(d.cloudUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-xs font-medium text-emerald-800"><i data-lucide="external-link" class="w-3.5 h-3.5"></i> Buka Cloud</a>` : ''}
                <button type="button" onclick="previewClientDoc(${d.id})" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-xs font-medium text-sky-800">
                  <i data-lucide="eye" class="w-3.5 h-3.5"></i> Lihat
                </button>
                <button type="button" onclick="downloadClientDoc(${d.id})" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-navy-700 hover:bg-navy-800 text-xs font-medium text-white">
                  <i data-lucide="download" class="w-3.5 h-3.5"></i> Unduh
                </button>
              </div>
            </div>
          `;
          }).join('') || '<p class="p-6 text-sm text-slate-400">Belum ada dokumen yang dibagikan.</p>'}
        </div>
      </div>
    `;
  } else if (activeTab === 'expenses') {
    const exps = portalDb.expenses.filter(e => e.clientId === client.id);
    container.innerHTML = `
      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200">
          <h3 class="font-semibold text-navy-900">Persetujuan (ACC) Biaya Perkara (${exps.length})</h3>
          <p class="text-xs text-slate-500">Tinjau dan setujui pengajuan biaya perkara / panjar sebelum dibayarkan atau ditagihkan</p>
        </div>
        <div class="divide-y divide-slate-100">
          ${exps.map(ex => `
            <div class="p-4 flex flex-wrap items-center justify-between gap-4">
              <div class="space-y-1 max-w-xl">
                <div class="flex items-center gap-2">
                  <span class="text-xs font-semibold text-navy-700 bg-navy-50 px-2 py-0.5 rounded">${esc(ex.category)}</span>
                  <span class="text-xs text-slate-400">${esc(ex.date)}</span>
                  ${badge(ex.approvalStatus)}
                </div>
                <div class="font-medium text-slate-900">${esc(ex.description)}</div>
                ${ex.clientNote ? `<div class="text-xs text-slate-500">Catatan Anda: <i>${esc(ex.clientNote)}</i></div>` : ''}
              </div>
              <div class="flex items-center gap-3">
                <div class="text-right font-bold text-navy-900">${fmtIDR(ex.amount)}</div>
                ${ex.approvalStatus === 'pending' ? `
                  <div class="flex gap-1.5">
                    <button type="button" onclick="approveExpense(${ex.id}, 'approved')" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">ACC Biaya</button>
                    <button type="button" onclick="openRevisionExpenseModal(${ex.id})" class="px-3 py-1.5 rounded-lg border border-rose-300 hover:bg-rose-50 text-rose-700 text-xs font-medium">Revisi</button>
                  </div>
                ` : ''}
              </div>
            </div>
          `).join('') || '<p class="p-6 text-sm text-slate-400">Tidak ada pengajuan biaya perkara.</p>'}
        </div>
      </div>
    `;
  } else if (activeTab === 'billing') {
    const invs = portalDb.invoices.filter(i => i.clientId === client.id);
    const trfs = portalDb.transfers.filter(t => t.clientId === client.id);
    container.innerHTML = `
      <div class="space-y-6">
        <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div class="px-5 py-4 border-b border-slate-200">
            <h3 class="font-semibold text-navy-900">Tagihan (Invoice) &amp; Pelampiran Bukti Transfer</h3>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-sm text-left">
              <thead class="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                <tr>
                  <th class="px-4 py-3">No. Invoice</th>
                  <th class="px-4 py-3">Keterangan &amp; Jatuh Tempo</th>
                  <th class="px-4 py-3 text-right">Total Tagihan</th>
                  <th class="px-4 py-3 text-right">Sisa Tagihan</th>
                  <th class="px-4 py-3">Status</th>
                  <th class="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${invs.map(inv => {
                  const rem = inv.totalDue - inv.paidAmount;
                  return `
                    <tr>
                      <td class="px-4 py-3 font-mono text-xs font-semibold text-navy-700 whitespace-nowrap">${esc(inv.number)}</td>
                      <td class="px-4 py-3">
                        <div class="text-slate-900">${esc(inv.notes)}</div>
                        <div class="text-xs text-slate-500">Jatuh tempo: ${esc(inv.dueDate)}</div>
                      </td>
                      <td class="px-4 py-3 text-right font-medium whitespace-nowrap">${fmtIDR(inv.totalDue)}</td>
                      <td class="px-4 py-3 text-right font-semibold whitespace-nowrap ${rem > 0 ? 'text-rose-700' : 'text-emerald-700'}">${fmtIDR(rem)}</td>
                      <td class="px-4 py-3 whitespace-nowrap">${badge(inv.status)}</td>
                      <td class="px-4 py-3 text-right whitespace-nowrap">
                        ${rem > 0 ? `<button type="button" onclick="openUploadTransferModal(${inv.id})" class="px-3 py-1.5 rounded-lg bg-navy-700 hover:bg-navy-800 text-white text-xs font-medium">Lampirkan Bukti Transfer</button>` : '<span class="text-xs text-emerald-700 font-medium">Lunas</span>'}
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div class="px-5 py-4 border-b border-slate-200">
            <h3 class="font-semibold text-navy-900">Riwayat Bukti Transfer Terlampir (${trfs.length})</h3>
          </div>
          <div class="divide-y divide-slate-100">
            ${trfs.map(tr => `
              <div class="p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div class="font-medium text-slate-900">${esc(tr.refNo)} · <span class="font-semibold text-emerald-700">${fmtIDR(tr.amount)}</span></div>
                  <div class="text-xs text-slate-500">${esc(tr.date)} · ${esc(tr.bankFrom)} · Lampiran: <span class="font-mono">${esc(tr.fileName)}</span></div>
                </div>
                <div class="flex items-center gap-2">
                  ${badge(tr.verificationStatus)}
                  ${tr.fileDataUrl ? `<button type="button" onclick="previewTransferFile(${tr.id})" class="px-2.5 py-1 rounded border border-slate-300 text-xs font-medium hover:bg-slate-50">Lihat Lampiran</button>` : ''}
                </div>
              </div>
            `).join('') || '<p class="p-6 text-sm text-slate-400">Belum ada bukti transfer yang dilampirkan.</p>'}
          </div>
        </div>
      </div>
    `;
  }

  if (typeof lucide !== "undefined") lucide.createIcons();
}

function approveExpense(id, status) {
  const ex = portalDb.expenses.find(e => e.id === id);
  if (!ex) return;
  ex.approvalStatus = status;
  ex.clientNote = 'Disetujui (ACC) oleh Klien melalui Portal';
  savePortalState();
  renderPortal();
  showToast('Biaya perkara berhasil di-ACC!');
}

function openRevisionExpenseModal(id) {
  const ex = portalDb.expenses.find(e => e.id === id);
  if (!ex) return;
  openModal('Minta Revisi Biaya Perkara', `
    <form id="revExpForm" class="space-y-3">
      <p class="text-xs text-slate-600">${esc(ex.description)} (<b>${fmtIDR(ex.amount)}</b>)</p>
      <div><label class="block text-xs font-medium mb-1">Catatan Revisi untuk Advokat</label><textarea name="note" rows="3" required class="w-full border border-slate-300 rounded-lg px-3 py-2" placeholder="Mohon lampirkan rincian atau kuitansi resmi..."></textarea></div>
      <div class="flex justify-end gap-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-rose-600 text-white font-medium">Kirim Catatan Revisi</button>
      </div>
    </form>
  `);
  document.getElementById('revExpForm').addEventListener('submit', e => {
    e.preventDefault();
    ex.approvalStatus = 'revision';
    ex.clientNote = new FormData(e.target).get('note');
    savePortalState(); closeModal(); renderPortal(); showToast('Permintaan revisi dikirim');
  });
}

function openUploadTransferModal(invId) {
  const inv = portalDb.invoices.find(i => i.id === invId);
  if (!inv) return;
  const rem = inv.totalDue - inv.paidAmount;
  openModal(`Lampirkan Bukti Transfer — ${inv.number}`, `
    <form id="uploadTrfForm" class="space-y-3">
      <div class="p-3 bg-navy-50 rounded-lg text-xs text-navy-900">
        <div>Rekening Firma: <b>BCA KCU Sudirman — 035-889-1120 (a.n. ACK Law Firm | ACK &amp; Partners)</b></div>
        <div class="mt-0.5">Sisa Tagihan: <b>${fmtIDR(rem)}</b></div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Nominal Transfer (IDR)</label><input name="amount" type="number" min="1" max="${rem}" value="${rem}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Tanggal Transfer</label><input name="date" type="date" value="2026-12-10" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Bank Pengirim</label><input name="bankFrom" required placeholder="Bank Mandiri / BCA" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">No. Referensi</label><input name="refNo" required value="TRF-KLIEN-20261210" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      </div>
      <div>
        <label class="block text-xs font-medium mb-1">Upload File Bukti Transfer (JPG / PNG / PDF)</label>
        <input id="transferFileInput" type="file" accept="image/*,.pdf" required class="w-full text-xs border border-slate-300 rounded-lg p-2 bg-slate-50" />
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Kirim Bukti Transfer</button>
      </div>
    </form>
  `);

  document.getElementById('uploadTrfForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const fileInput = document.getElementById('transferFileInput');
    const file = fileInput.files[0];
    const amt = Number(fd.get('amount'));

    const finishSave = (dataUrl) => {
      portalDb.transfers.push({
        id: Math.max(0, ...portalDb.transfers.map(t => t.id)) + 1,
        invoiceId: inv.id, clientId: inv.clientId, date: fd.get('date'),
        amount: amt, bankFrom: fd.get('bankFrom'), refNo: fd.get('refNo'),
        fileName: file ? file.name : 'Bukti_Transfer.png',
        fileDataUrl: dataUrl || '',
        verificationStatus: 'waiting_verification'
      });
      inv.paidAmount += amt;
      inv.status = inv.paidAmount >= inv.totalDue ? 'paid' : 'partial';
      savePortalState(); closeModal(); renderPortal();
      showToast('Bukti transfer berhasil dilampirkan!');
    };

    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => finishSave(reader.result);
      reader.readAsDataURL(file);
    } else {
      finishSave('');
    }
  });
}

function previewTransferFile(trId) {
  const tr = portalDb.transfers.find(t => t.id === trId);
  if (!tr || !tr.fileDataUrl) return;
  openModal(`Lampiran Bukti Transfer — ${tr.refNo}`, `
    <div class="text-center space-y-2">
      <img src="${tr.fileDataUrl}" alt="${esc(tr.fileName)}" class="max-w-full max-h-96 mx-auto rounded-lg border border-slate-200" />
      <div class="text-xs text-slate-500 font-mono">${esc(tr.fileName)}</div>
    </div>
  `);
}

function openVisibilityModal() {
  const client = getAuthClient();
  if (!client) return;
  const p = client.permissions;
  openModal(`Atur Bagian yang Bisa Dilihat — ${client.name}`, `
    <form id="visForm" class="space-y-3">
      <p class="text-xs text-slate-600">Kontrol admin firma untuk menentukan modul apa saja yang ditampilkan kepada klien ini:</p>
      <div class="space-y-2">
        <label class="flex items-center justify-between p-3 rounded-lg border border-slate-200 cursor-pointer">
          <span class="font-medium text-slate-800">Progres Kasus &amp; Milestone</span>
          <input type="checkbox" name="progress" ${p.progress ? 'checked' : ''} class="w-4 h-4" />
        </label>
        <label class="flex items-center justify-between p-3 rounded-lg border border-slate-200 cursor-pointer">
          <span class="font-medium text-slate-800">Jadwal Sidang &amp; Agenda</span>
          <input type="checkbox" name="hearings" ${p.hearings ? 'checked' : ''} class="w-4 h-4" />
        </label>
        <label class="flex items-center justify-between p-3 rounded-lg border border-slate-200 cursor-pointer">
          <span class="font-medium text-slate-800">Dokumen Perkara</span>
          <input type="checkbox" name="documents" ${p.documents ? 'checked' : ''} class="w-4 h-4" />
        </label>
        <label class="flex items-center justify-between p-3 rounded-lg border border-slate-200 cursor-pointer">
          <span class="font-medium text-slate-800">ACC Biaya Perkara</span>
          <input type="checkbox" name="expenses" ${p.expenses ? 'checked' : ''} class="w-4 h-4" />
        </label>
        <label class="flex items-center justify-between p-3 rounded-lg border border-slate-200 cursor-pointer">
          <span class="font-medium text-slate-800">Tagihan &amp; Lampirkan Bukti Transfer</span>
          <input type="checkbox" name="billing" ${p.billing ? 'checked' : ''} class="w-4 h-4" />
        </label>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Terapkan Hak Akses</button>
      </div>
    </form>
  `);
  document.getElementById('visForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    client.permissions = {
      progress: fd.get('progress') === 'on',
      hearings: fd.get('hearings') === 'on',
      documents: fd.get('documents') === 'on',
      expenses: fd.get('expenses') === 'on',
      billing: fd.get('billing') === 'on'
    };
    savePortalState(); closeModal(); renderPortal();
    showToast('Pembagian akses bagian klien diperbarui');
  });
}

function fillClientDemo(email) {
  document.getElementById('clientEmail').value = email;
  document.getElementById('clientPass').value = 'klien2026';
}


function previewClientDoc(id) {
  const d = portalDb.documents.find(x => x.id === id);
  if (!d) return;
  let bodyHtml = '';
  if (d.fileDataUrl) {
    const mime = (d.fileMime || '').toLowerCase();
    const isPdf = mime.includes('pdf') || (d.fileName || '').toLowerCase().endsWith('.pdf');
    const isImg = mime.startsWith('image/') || /\.(png|jpg|jpeg|webp|gif)$/i.test(d.fileName || '');
    if (isPdf) {
      bodyHtml = `<iframe src="${d.fileDataUrl}" class="w-full h-[65vh] rounded-lg border border-slate-200"></iframe>`;
    } else if (isImg) {
      bodyHtml = `<div class="bg-slate-50 p-3 rounded-lg border border-slate-200 flex justify-center"><img src="${d.fileDataUrl}" alt="${esc(d.title)}" class="max-h-[65vh] rounded shadow" /></div>`;
    } else {
      bodyHtml = `<div class="p-6 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-2">
        <p class="text-sm font-semibold text-navy-900">${esc(d.fileName)}</p>
        <p class="text-xs text-slate-500">Pratinjau langsung tidak tersedia untuk format file ini (${formatFileSize(d.fileSize) || 'siap diunduh'}). Silakan klik tombol <b>Unduh</b> di bawah.</p>
      </div>`;
    }
  } else {
    bodyHtml = `<div class="p-5 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-800 space-y-1">
      <div class="font-semibold">File fisik belum diunggah oleh tim advokat</div>
      <p>Dokumen ini tercatat sebagai <b>${esc(d.fileName)}</b> (v${esc(d.version)}). Tim ACK &amp; Partners dapat mengunggah file PDF/DOCX melalui aplikasi internal agar dapat langsung dilihat di sini.</p>
    </div>`;
  }
  openModal(`Dokumen — ${d.title}`, `
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
        <span>File: <b class="font-mono text-slate-700">${esc(d.fileName)}</b></span>
        <span>Versi <b>v${esc(d.version)}</b> · ${esc(d.date || '2026-12-10')}</span>
      </div>
      ${bodyHtml}
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 text-xs font-medium">Tutup</button>
        <button type="button" onclick="downloadClientDoc(${d.id})" class="px-4 py-2 rounded-lg bg-navy-700 hover:bg-navy-800 text-white text-xs font-medium inline-flex items-center gap-1.5"><i data-lucide="download" class="w-3.5 h-3.5"></i> Unduh File</button>
      </div>
    </div>
  `);
}

function downloadClientDoc(id) {
  const d = portalDb.documents.find(x => x.id === id);
  if (!d) return;
  if (d.fileDataUrl) {
    const a = document.createElement('a');
    a.href = d.fileDataUrl;
    a.download = d.fileName || `dokumen-${d.id}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast(`Mengunduh ${d.fileName}...`);
  } else {
    showToast(`File fisik untuk ${d.fileName} belum diunggah oleh firma hukum.`, 'error');
  }
}

