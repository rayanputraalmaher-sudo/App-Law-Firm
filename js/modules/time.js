// Modul time.js
function renderTime() {
  const totalBillable = db.timeEntries.filter(t => t.isBillable).reduce((s, t) => s + (t.durationMins / 60) * t.rate, 0);
  const totalExpenses = db.expenses.reduce((s, e) => s + e.amount, 0);
  return `
    <div class="space-y-6">
      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 class="font-semibold text-navy-900">Time Entries Advokat (${db.timeEntries.length})</h3>
            <p class="text-xs text-slate-500">Total nilai jam billable tercatat: <span class="font-semibold text-navy-800">${fmtIDR(totalBillable)}</span></p>
          </div>
          <button type="button" onclick="openAddTimeModal()" class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-navy-700 hover:bg-navy-800 text-white text-sm font-medium rounded-lg">
            <i data-lucide="plus" class="w-4 h-4"></i> Catat Jam Kerja
          </button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th class="px-4 py-3">Tanggal</th>
                <th class="px-4 py-3">Perkara &amp; Advokat</th>
                <th class="px-4 py-3">Aktivitas</th>
                <th class="px-4 py-3 text-right">Durasi</th>
                <th class="px-4 py-3 text-right">Nilai Billable</th>
                <th class="px-4 py-3">Status</th>
                <th class="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${db.timeEntries.slice().reverse().map(te => {
                const val = te.isBillable ? (te.durationMins / 60) * te.rate : 0;
                return `
                  <tr class="hover:bg-slate-50">
                    <td class="px-4 py-3 text-xs whitespace-nowrap">${esc(te.workDate)}</td>
                    <td class="px-4 py-3">
                      <div class="text-xs font-mono font-semibold text-navy-700">${esc(getMatter(te.matterId).number)}</div>
                      <div class="text-xs text-slate-600">${esc(getLawyer(te.staffId).name.split(',')[0])}</div>
                    </td>
                    <td class="px-4 py-3">
                      <span class="text-xs font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-700 mr-1">${esc(te.activityCode)}</span>
                      <span class="text-slate-800">${esc(te.description)}</span>
                    </td>
                    <td class="px-4 py-3 text-right whitespace-nowrap text-xs">${(te.durationMins / 60).toFixed(2)} jam</td>
                    <td class="px-4 py-3 text-right font-medium whitespace-nowrap">${fmtIDR(val)}</td>
                    <td class="px-4 py-3 whitespace-nowrap">${statusBadge(te.status)}</td>
                    <td class="px-4 py-3 text-right whitespace-nowrap">
                      <button type="button" onclick="openEditTimeModal(${te.id})" class="p-1.5 rounded text-navy-700 hover:bg-navy-50" title="Edit"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                      <button type="button" onclick="confirmDeleteRecord('timeEntries', ${te.id}, '${esc(te.activityCode)}')" class="p-1.5 rounded text-rose-600 hover:bg-rose-50" title="Hapus"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 class="font-semibold text-navy-900">Biaya Perkara &amp; Reimbursable Expenses (${db.expenses.length})</h3>
            <p class="text-xs text-slate-500">Total pengeluaran: <span class="font-semibold text-navy-800">${fmtIDR(totalExpenses)}</span></p>
          </div>
          <button type="button" onclick="openAddExpenseModal()" class="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-medium rounded-lg">
            <i data-lucide="plus" class="w-3.5 h-3.5"></i> Catat Biaya
          </button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th class="px-4 py-3">Tanggal</th>
                <th class="px-4 py-3">Perkara</th>
                <th class="px-4 py-3">Deskripsi &amp; Kuitansi</th>
                <th class="px-4 py-3 text-right">Nominal</th>
                <th class="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${db.expenses.map(ex => `
                <tr>
                  <td class="px-4 py-3 text-xs whitespace-nowrap">${esc(ex.date)}</td>
                  <td class="px-4 py-3 text-xs font-mono text-navy-700">${esc(getMatter(ex.matterId).number)}</td>
                  <td class="px-4 py-3">
                    <div class="text-slate-800">${esc(ex.description)}</div>
                    <div class="text-xs text-slate-400">Ref: ${esc(ex.receipt)} · ${esc(ex.category)}</div>
                  </td>
                  <td class="px-4 py-3 text-right font-medium whitespace-nowrap">${fmtIDR(ex.amount)}</td>
                  <td class="px-4 py-3">${statusBadge(ex.status)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}


function openAddTimeModal() {
  const activeLawyers = db.lawyers.filter(l => l.status !== 'inactive');
  const firstRate = activeLawyers.length ? Number(activeLawyers[0].rate || 0) : 0;
  openModal('Catat Jam Kerja Advokat (Time Entry)', `
    <form id="addTimeForm" class="space-y-3">
      <div><label class="block text-xs font-medium mb-1">Perkara</label>
        <select name="matterId" class="w-full border border-slate-300 rounded-lg px-3 py-2">
          ${db.matters.map(m => `<option value="${m.id}">${esc(m.number)} — ${esc(m.title)}</option>`).join('')}
        </select>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Advokat / Paralegal</label>
          <select id="timeStaffSelect" name="staffId" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            ${activeLawyers.map(l => `<option value="${l.id}">${esc(l.name.split(',')[0])} — ${esc(l.title)} (${l.rate > 0 ? fmtIDR(l.rate) + '/jam' : 'Rp 0'})</option>`).join('')}
          </select>
        </div>
        <div><label class="block text-xs font-medium mb-1">Tarif / Jam (Rp) <span class="text-[10px] text-slate-400">(Bisa Diedit)</span></label>
          <input id="timeRateInput" name="rate" type="number" min="0" step="50000" value="${firstRate}" required class="w-full border border-slate-300 rounded-lg px-3 py-2 font-semibold text-navy-900" />
        </div>
        <div><label class="block text-xs font-medium mb-1">Durasi (Menit)</label><input name="durationMins" type="number" min="15" step="15" value="60" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Tanggal Kerja</label><input name="workDate" type="date" value="2026-12-10" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      </div>
      <div><label class="block text-xs font-medium mb-1">Kode Aktivitas</label><input name="activityCode" value="L210" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div><label class="block text-xs font-medium mb-1">Uraian Pekerjaan</label><textarea name="description" rows="2" required class="w-full border border-slate-300 rounded-lg px-3 py-2" placeholder="Penyusunan dokumen hukum / riset / menghadiri sidang..."></textarea></div>
      <label class="inline-flex items-center gap-2 text-xs font-medium"><input type="checkbox" name="isBillable" checked class="rounded" /> Dapat ditagihkan ke klien (Billable)</label>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan Jam Kerja</button>
      </div>
    </form>
  `);
  document.getElementById('timeStaffSelect').addEventListener('change', ev => {
    const chosen = getLawyer(ev.target.value);
    document.getElementById('timeRateInput').value = Number(chosen.rate || 0);
  });
  document.getElementById('addTimeForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const staff = getLawyer(fd.get('staffId'));
    const isBillable = fd.get('isBillable') === 'on';
    const customRate = Number(fd.get('rate')) || 0;
    const nextId = Math.max(0, ...db.timeEntries.map(t => t.id)) + 1;
    db.timeEntries.push({
      id: nextId, matterId: Number(fd.get('matterId')), staffId: staff.id,
      workDate: fd.get('workDate'), durationMins: Number(fd.get('durationMins')),
      activityCode: fd.get('activityCode'), description: fd.get('description'),
      rate: customRate, isBillable, status: isBillable ? 'unbilled' : 'written_off'
    });
    const newTe = db.timeEntries[db.timeEntries.length - 1];
    appendToSheet('timeEntries', [newTe.id, newTe.matterId, newTe.staffId, newTe.workDate, newTe.durationMins, newTe.activityCode, newTe.description, newTe.rate, newTe.isBillable ? 1 : 0, newTe.status]);
    saveState(); closeModal(); render(); showToast('Time entry berhasil dicatat');
  });
}

function openAddExpenseModal() {
  openModal('Catat Biaya Perkara (Expense)', `
    <form id="addExpForm" class="space-y-3">
      <div><label class="block text-xs font-medium mb-1">Perkara</label>
        <select name="matterId" class="w-full border border-slate-300 rounded-lg px-3 py-2">
          ${db.matters.map(m => `<option value="${m.id}">${esc(m.number)} — ${esc(m.title)}</option>`).join('')}
        </select>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Kategori</label>
          <select name="category" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            <option value="court_fee_pnbp">PNBP / Panjar Pengadilan</option>
            <option value="stamp_duty">Materai &amp; Leges</option>
            <option value="sworn_translation">Penerjemah Tersumpah</option>
            <option value="travel_accommodation">Akomodasi Sidang</option>
          </select>
        </div>
        <div><label class="block text-xs font-medium mb-1">Nominal (IDR)</label><input name="amount" type="number" min="1000" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      </div>
      <div><label class="block text-xs font-medium mb-1">Deskripsi &amp; No. Kuitansi</label><input name="description" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan Biaya</button>
      </div>
    </form>
  `);
  document.getElementById('addExpForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const nextId = Math.max(0, ...db.expenses.map(x => x.id)) + 1;
    db.expenses.push({
      id: nextId, matterId: Number(fd.get('matterId')), staffId: 4, date: '2026-12-10',
      category: fd.get('category'), description: fd.get('description'),
      amount: Number(fd.get('amount')), receipt: `RCP-2026-${nextId}`, status: 'unbilled'
    });
    const newEx = db.expenses[db.expenses.length - 1];
    appendToSheet('expenses', [newEx.id, newEx.matterId, newEx.staffId, newEx.date, newEx.category, newEx.description, newEx.amount, newEx.receipt, 1, newEx.status]);
    saveState(); closeModal(); render(); showToast('Biaya perkara dicatat');
  });
}


function openEditTimeModal(id) {
  const te = db.timeEntries.find(x => x.id === id);
  if (!te) return;
  openModal('Edit Catatan Jam Kerja', `
    <form id="editTimeForm" class="space-y-3">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Durasi (Menit)</label><input name="durationMins" type="number" min="15" step="15" value="${te.durationMins}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Status Tagihan</label>
          <select name="status" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            ${['unbilled','billed','written_off'].map(st => `<option value="${st}" ${te.status===st?'selected':''}>${esc(statusLabel(st))}</option>`).join('')}
          </select>
        </div>
      </div>
      <div><label class="block text-xs font-medium mb-1">Uraian Pekerjaan</label><textarea name="description" rows="2" required class="w-full border border-slate-300 rounded-lg px-3 py-2">${esc(te.description)}</textarea></div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan</button>
      </div>
    </form>
  `);
  document.getElementById('editTimeForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    te.durationMins = Number(fd.get('durationMins'));
    te.status = fd.get('status');
    te.description = fd.get('description');
    saveState(); closeModal(); render(); showToast('Time entry diperbarui');
  });
}

