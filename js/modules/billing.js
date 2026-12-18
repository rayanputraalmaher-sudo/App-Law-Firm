// Modul billing.js
function renderBilling() {
  return `
    <div class="space-y-6">
      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 class="font-semibold text-navy-900">Daftar Invoice Klien (${db.invoices.length})</h3>
            <p class="text-xs text-slate-500">Perhitungan otomatis PPN 11% dan pemotongan PPh 23 (2%)</p>
          </div>
          <button type="button" onclick="openGenerateInvoiceModal()" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-navy-700 hover:bg-navy-800 text-white text-sm font-medium rounded-lg">
            <i data-lucide="file-plus" class="w-4 h-4"></i> Terbitkan Invoice
          </button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th class="px-4 py-3">No. Invoice</th>
                <th class="px-4 py-3">Klien &amp; Perkara</th>
                <th class="px-4 py-3">Jatuh Tempo</th>
                <th class="px-4 py-3 text-right">Total Tagihan</th>
                <th class="px-4 py-3 text-right">Sisa Piutang</th>
                <th class="px-4 py-3">Status</th>
                <th class="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${db.invoices.map(inv => {
                const out = inv.totalDue - inv.paidAmount;
                return `
                  <tr class="hover:bg-slate-50">
                    <td class="px-4 py-3 font-mono text-xs font-semibold text-navy-700 whitespace-nowrap">${esc(inv.number)}</td>
                    <td class="px-4 py-3">
                      <div class="font-medium text-slate-900">${esc(getClient(inv.clientId).name)}</div>
                      <div class="text-xs text-slate-500">${esc(getMatter(inv.matterId).number)} · ${esc(inv.notes)}</div>
                    </td>
                    <td class="px-4 py-3 text-xs whitespace-nowrap">${esc(inv.dueDate)}</td>
                    <td class="px-4 py-3 text-right font-medium whitespace-nowrap">${fmtIDR(inv.totalDue)}</td>
                    <td class="px-4 py-3 text-right font-semibold whitespace-nowrap ${out > 0 ? 'text-rose-700' : 'text-emerald-700'}">${fmtIDR(out)}</td>
                    <td class="px-4 py-3">${statusBadge(inv.status)}</td>
                    <td class="px-4 py-3 text-right whitespace-nowrap space-x-1">
                      ${out > 0 ? `<button type="button" onclick="openRecordPaymentModal(${inv.id})" class="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium">Bayar</button>` : '<span class="text-xs text-slate-400 mr-1">Lunas</span>'}
                      <button type="button" onclick="openEditInvoiceModal(${inv.id})" class="p-1.5 rounded text-navy-700 hover:bg-navy-50" title="Edit"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                      <button type="button" onclick="confirmDeleteRecord('invoices', ${inv.id}, '${esc(inv.number)}')" class="p-1.5 rounded text-rose-600 hover:bg-rose-50" title="Hapus"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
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
          <h3 class="font-semibold text-navy-900">Riwayat Pembayaran Masuk (${db.payments.length})</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th class="px-4 py-3">Tanggal</th>
                <th class="px-4 py-3">No. Referensi</th>
                <th class="px-4 py-3">Rekening Tujuan</th>
                <th class="px-4 py-3 text-right">Nominal Masuk</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${db.payments.map(p => `
                <tr>
                  <td class="px-4 py-3 text-xs whitespace-nowrap">${esc(p.date)}</td>
                  <td class="px-4 py-3 font-mono text-xs text-navy-700">${esc(p.ref)}</td>
                  <td class="px-4 py-3 text-xs text-slate-600">${esc(p.bank)}</td>
                  <td class="px-4 py-3 text-right font-semibold text-emerald-700 whitespace-nowrap">${fmtIDR(p.amount)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}


function openGenerateInvoiceModal() {
  openModal('Terbitkan Invoice Baru (Otomatis PPN 11% & PPh 23)', `
    <form id="genInvForm" class="space-y-3">
      <div><label class="block text-xs font-medium mb-1">Pilih Perkara (Otomatis menarik item Unbilled)</label>
        <select id="invMatterSelect" name="matterId" class="w-full border border-slate-300 rounded-lg px-3 py-2">
          ${db.matters.map(m => `<option value="${m.id}">${esc(m.number)} — ${esc(getClient(m.clientId).name)}</option>`).join('')}
        </select>
      </div>
      <div id="invPreviewBox" class="p-3.5 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1"></div>
      <div><label class="block text-xs font-medium mb-1">Catatan Invoice</label><input name="notes" value="Tagihan jasa hukum &amp; reimburse biaya perkara." class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Terbitkan Invoice</button>
      </div>
    </form>
  `);

  const sel = document.getElementById('invMatterSelect');
  function updatePreview() {
    const mid = Number(sel.value);
    const times = db.timeEntries.filter(t => t.matterId === mid && t.isBillable && t.status === 'unbilled');
    const exps = db.expenses.filter(x => x.matterId === mid && x.status === 'unbilled');
    const subTime = times.reduce((s, t) => s + (t.durationMins / 60) * t.rate, 0);
    const subExp = exps.reduce((s, x) => s + x.amount, 0);
    const sub = subTime + subExp;
    const ppn = Math.round(sub * 0.11);
    const pph23 = Math.round(subTime * 0.02);
    const total = sub + ppn - pph23;
    document.getElementById('invPreviewBox').innerHTML = `
      <div class="flex justify-between"><span>Unbilled Time (${times.length} entri):</span><span>${fmtIDR(subTime)}</span></div>
      <div class="flex justify-between"><span>Unbilled Expenses (${exps.length} item):</span><span>${fmtIDR(subExp)}</span></div>
      <div class="flex justify-between"><span>PPN 11%:</span><span>+${fmtIDR(ppn)}</span></div>
      <div class="flex justify-between"><span>Potongan PPh 23 (2% jasa):</span><span>-${fmtIDR(pph23)}</span></div>
      <div class="flex justify-between font-bold text-navy-900 border-t border-slate-200 pt-1 mt-1"><span>Total Tagihan Bersih:</span><span>${fmtIDR(total)}</span></div>
    `;
  }
  sel.addEventListener('change', updatePreview);
  updatePreview();

  document.getElementById('genInvForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const mid = Number(fd.get('matterId'));
    const matter = getMatter(mid);
    const times = db.timeEntries.filter(t => t.matterId === mid && t.isBillable && t.status === 'unbilled');
    const exps = db.expenses.filter(x => x.matterId === mid && x.status === 'unbilled');
    const subTime = times.reduce((s, t) => s + (t.durationMins / 60) * t.rate, 0);
    const subExp = exps.reduce((s, x) => s + x.amount, 0);
    const sub = subTime + subExp;
    if (sub <= 0) { showToast('Tidak ada item unbilled pada perkara ini', 'error'); return; }
    const ppn = Math.round(sub * 0.11);
    const pph23 = Math.round(subTime * 0.02);
    const totalDue = sub + ppn - pph23;
    const nextId = Math.max(0, ...db.invoices.map(i => i.id)) + 1;
    db.invoices.push({
      id: nextId, number: `INV/ACK/2026/12/00${nextId}`, clientId: matter.clientId, matterId: mid,
      issueDate: '2026-12-10', dueDate: '2026-12-24', subtotal: sub, ppn, pph23, totalDue,
      paidAmount: 0, status: 'sent', notes: fd.get('notes')
    });
    times.forEach(t => { t.status = 'billed'; });
    exps.forEach(x => { x.status = 'billed'; });
    const newInv = db.invoices[db.invoices.length - 1];
    appendToSheet('invoices', [newInv.id, newInv.number, newInv.clientId, newInv.matterId, newInv.issueDate, newInv.dueDate, newInv.subtotal, newInv.ppn, newInv.pph23, newInv.totalDue, newInv.paidAmount, newInv.status, newInv.notes]);
    saveState(); closeModal(); render(); showToast('Invoice berhasil diterbitkan!');
  });
}

function openRecordPaymentModal(invId) {
  const inv = db.invoices.find(i => i.id === invId);
  if (!inv) return;
  const rem = inv.totalDue - inv.paidAmount;
  openModal(`Catat Pembayaran — ${inv.number}`, `
    <form id="payForm" class="space-y-3">
      <div class="text-xs text-slate-600">Sisa tagihan: <span class="font-bold text-rose-700">${fmtIDR(rem)}</span></div>
      <div><label class="block text-xs font-medium mb-1">Nominal Pembayaran (IDR)</label><input name="amount" type="number" max="${rem}" min="1" value="${rem}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div><label class="block text-xs font-medium mb-1">Rekening Tujuan</label><input name="bank" value="BCA KCU Sudirman - 035-889-1120" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div><label class="block text-xs font-medium mb-1">Nomor Referensi Transfer</label><input name="ref" value="TRF-BCA-20261210-00${db.payments.length + 1}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-emerald-600 text-white font-medium">Simpan Pembayaran</button>
      </div>
    </form>
  `);
  document.getElementById('payForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const amt = Number(fd.get('amount'));
    inv.paidAmount += amt;
    inv.status = inv.paidAmount >= inv.totalDue ? 'paid' : 'partial';
    db.payments.push({
      id: Math.max(0, ...db.payments.map(p => p.id)) + 1,
      invoiceId: inv.id, date: '2026-12-10', amount: amt, method: 'bank_transfer',
      bank: fd.get('bank'), ref: fd.get('ref')
    });
    const newPay = db.payments[db.payments.length - 1];
    appendToSheet('payments', [newPay.id, newPay.invoiceId, newPay.date, newPay.amount, newPay.method, newPay.bank, newPay.ref, 'Dicatat dari aplikasi web']);
    saveState(); closeModal(); render(); showToast('Pembayaran berhasil dicatat');
  });
}


function openEditInvoiceModal(id) {
  const inv = db.invoices.find(x => x.id === id);
  if (!inv) return;
  openModal(`Edit Invoice — ${inv.number}`, `
    <form id="editInvForm" class="space-y-3">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Jatuh Tempo</label><input name="dueDate" type="date" value="${esc(inv.dueDate)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Status</label>
          <select name="status" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            ${['draft','sent','partial','paid','overdue'].map(st => `<option value="${st}" ${inv.status===st?'selected':''}>${esc(statusLabel(st))}</option>`).join('')}
          </select>
        </div>
      </div>
      <div><label class="block text-xs font-medium mb-1">Catatan</label><input name="notes" value="${esc(inv.notes)}" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan</button>
      </div>
    </form>
  `);
  document.getElementById('editInvForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    inv.dueDate = fd.get('dueDate'); inv.status = fd.get('status'); inv.notes = fd.get('notes');
    saveState(); closeModal(); render(); showToast('Invoice diperbarui');
  });
}

