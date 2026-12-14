// Modul dashboard.js
function calcUnbilledFees() {
  const timeVal = db.timeEntries
    .filter(t => t.isBillable && t.status === 'unbilled')
    .reduce((s, t) => s + (t.durationMins / 60) * t.rate, 0);
  const expVal = db.expenses
    .filter(e => e.status === 'unbilled')
    .reduce((s, e) => s + e.amount, 0);
  return { timeVal, expVal, total: timeVal + expVal };
}

function renderDashboard() {
  const activeClients = db.clients.filter(c => c.status === 'active').length;
  const activeMatters = db.matters.filter(m => ['active', 'intake', 'on_hold'].includes(m.status));
  const activePortfolio = activeMatters.reduce((s, m) => s + m.estValue, 0);
  const unbilled = calcUnbilledFees();
  const totalInvoiced = db.invoices.reduce((s, i) => s + i.totalDue, 0);
  const totalPaid = db.invoices.reduce((s, i) => s + i.paidAmount, 0);
  const outstandingAR = totalInvoiced - totalPaid;

  const upcomingHearings = db.hearings
    .filter(h => h.status === 'scheduled')
    .sort((a, b) => a.datetime.localeCompare(b.datetime))
    .slice(0, 5);

  const openTasks = db.tasks.filter(t => t.status !== 'done').slice(0, 5);

  return `
    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
        <div class="flex items-center justify-between text-xs font-medium text-slate-500">
          <span>PERKARA AKTIF</span>
          <i data-lucide="briefcase" class="w-4 h-4 text-navy-600"></i>
        </div>
        <div class="mt-2 text-2xl font-bold text-navy-900">${activeMatters.length} <span class="text-xs font-normal text-slate-500">/ ${db.matters.length} total</span></div>
        <div class="mt-1 text-xs text-slate-500">Portofolio: <span class="font-semibold text-navy-700">${fmtIDR(activePortfolio)}</span></div>
      </div>
      <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
        <div class="flex items-center justify-between text-xs font-medium text-slate-500">
          <span>KLIEN AKTIF</span>
          <i data-lucide="building-2" class="w-4 h-4 text-navy-600"></i>
        </div>
        <div class="mt-2 text-2xl font-bold text-navy-900">${activeClients}</div>
        <div class="mt-1 text-xs text-slate-500">Retainer: <span class="font-semibold text-emerald-700">${db.clients.filter(c => c.isRetainer).length} klien</span></div>
      </div>
      <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
        <div class="flex items-center justify-between text-xs font-medium text-slate-500">
          <span>UNBILLED WIP &amp; BIAYA</span>
          <i data-lucide="clock" class="w-4 h-4 text-gold-600"></i>
        </div>
        <div class="mt-2 text-2xl font-bold text-navy-900">${fmtIDR(unbilled.total)}</div>
        <div class="mt-1 text-xs text-slate-500">Jasa: ${fmtIDR(unbilled.timeVal)}</div>
      </div>
      <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
        <div class="flex items-center justify-between text-xs font-medium text-slate-500">
          <span>PIUTANG BERJALAN (AR)</span>
          <i data-lucide="receipt" class="w-4 h-4 text-rose-600"></i>
        </div>
        <div class="mt-2 text-2xl font-bold text-rose-700">${fmtIDR(outstandingAR)}</div>
        <div class="mt-1 text-xs text-slate-500">Terbayar: <span class="font-semibold text-emerald-700">${fmtIDR(totalPaid)}</span></div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <div class="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <h3 class="font-semibold text-sm text-navy-900 mb-3">Nilai Portofolio Perkara per Bidang Praktik (Miliar Rp)</h3>
        <div class="relative h-72"><canvas id="portfolioChart"></canvas></div>
      </div>
      <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <h3 class="font-semibold text-sm text-navy-900 mb-3">Komposisi Penagihan &amp; WIP</h3>
        <div class="relative h-72"><canvas id="billingChart"></canvas></div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div class="flex items-center justify-between mb-3">
          <h3 class="font-semibold text-sm text-navy-900">Jadwal Sidang &amp; Tenggat Terdekat</h3>
          <button type="button" onclick="switchTab('schedule')" class="text-xs font-medium text-navy-600 hover:underline">Lihat semua →</button>
        </div>
        <div class="divide-y divide-slate-100">
          ${upcomingHearings.map(h => `
            <div class="py-2.5 flex items-start justify-between gap-3">
              <div>
                <div class="text-sm font-medium text-slate-800">${esc(h.title)}</div>
                <div class="text-xs text-slate-500">${esc(getMatter(h.matterId).number)} · ${esc(h.location)}</div>
              </div>
              <div class="text-right shrink-0">
                <div class="text-xs font-semibold text-navy-700">${esc(h.datetime)}</div>
                <div class="text-[11px] text-slate-500">${esc(getLawyer(h.picId).name.split(',')[0])}</div>
              </div>
            </div>
          `).join('') || '<p class="text-sm text-slate-400 py-4">Tidak ada jadwal mendatang.</p>'}
        </div>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div class="flex items-center justify-between mb-3">
          <h3 class="font-semibold text-sm text-navy-900">Tugas Tim Hukum Aktif</h3>
          <button type="button" onclick="switchTab('schedule')" class="text-xs font-medium text-navy-600 hover:underline">Kelola tugas →</button>
        </div>
        <div class="divide-y divide-slate-100">
          ${openTasks.map(t => `
            <div class="py-2.5 flex items-center justify-between gap-3">
              <div class="min-w-0">
                <div class="text-sm font-medium text-slate-800 truncate">${esc(t.title)}</div>
                <div class="text-xs text-slate-500">${esc(getLawyer(t.assignedToId).name.split(',')[0])} · Jatuh tempo ${esc(t.dueDate)}</div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                ${statusBadge(t.priority)}
                <button type="button" onclick="cycleTaskStatus(${t.id})" class="text-xs px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium">${esc(t.status.replace(/_/g, ' '))}</button>
              </div>
            </div>
          `).join('') || '<p class="text-sm text-slate-400 py-4">Semua tugas selesai.</p>'}
        </div>
      </div>
    </div>
  `;
}

function initDashboardCharts() {
  const ctx1 = document.getElementById('portfolioChart');
  const ctx2 = document.getElementById('billingChart');
  if (!ctx1 || !ctx2 || typeof Chart === 'undefined') return;

  const byArea = {};
  db.matters.forEach(m => {
    byArea[m.practiceArea] = (byArea[m.practiceArea] || 0) + m.estValue / 1e9;
  });

  if (chartPortfolio) chartPortfolio.destroy();
  chartPortfolio = new Chart(ctx1, {
    type: 'bar',
    data: {
      labels: Object.keys(byArea),
      datasets: [{
        label: 'Nilai Perkara (Miliar Rp)',
        data: Object.values(byArea),
        backgroundColor: '#254777',
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });

  const totalPaid = db.invoices.reduce((s, i) => s + i.paidAmount, 0);
  const totalAR = db.invoices.reduce((s, i) => s + (i.totalDue - i.paidAmount), 0);
  const unbilled = calcUnbilledFees().total;

  if (chartBilling) chartBilling.destroy();
  chartBilling = new Chart(ctx2, {
    type: 'doughnut',
    data: {
      labels: ['Lunas (Paid)', 'Piutang (AR)', 'Unbilled WIP'],
      datasets: [{
        data: [totalPaid, totalAR, unbilled],
        backgroundColor: ['#10B981', '#E11D48', '#C59B27']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom' } }
    }
  });
}

