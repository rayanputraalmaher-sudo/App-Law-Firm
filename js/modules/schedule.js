// Modul schedule.js
function renderSchedule() {
  return `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 class="font-semibold text-navy-900">Jadwal Sidang &amp; Tenggat (${db.hearings.length})</h3>
          <button type="button" onclick="openAddHearingModal()" class="inline-flex items-center gap-1 px-3 py-1.5 bg-navy-700 hover:bg-navy-800 text-white text-xs font-medium rounded-lg">
            <i data-lucide="plus" class="w-3.5 h-3.5"></i> Tambah Jadwal
          </button>
        </div>
        <div class="divide-y divide-slate-100">
          ${db.hearings.slice().sort((a,b) => a.datetime.localeCompare(b.datetime)).map(h => `
            <div class="p-4 flex items-start justify-between gap-3 hover:bg-slate-50">
              <div>
                <div class="flex items-center gap-2">
                  ${statusBadge(h.type)}
                  <span class="text-xs font-mono text-navy-700 font-semibold">${esc(getMatter(h.matterId).number)}</span>
                </div>
                <div class="font-medium text-slate-900 mt-1">${esc(h.title)}</div>
                <div class="text-xs text-slate-500 mt-0.5">${esc(h.datetime)} · ${esc(h.location)}</div>
                <div class="text-xs text-slate-500">PIC: ${esc(getLawyer(h.picId).name.split(',')[0])}</div>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" onclick="toggleHearingStatus(${h.id})">${statusBadge(h.status)}</button>
                <button type="button" onclick="openEditHearingModal(${h.id})" class="p-1 rounded text-navy-700 hover:bg-navy-50" title="Edit"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                <button type="button" onclick="confirmDeleteRecord('hearings', ${h.id}, '${esc(h.title)}')" class="p-1 rounded text-rose-600 hover:bg-rose-50" title="Hapus"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 class="font-semibold text-navy-900">Tugas Tim Hukum (${db.tasks.length})</h3>
          <button type="button" onclick="openAddTaskModal()" class="inline-flex items-center gap-1 px-3 py-1.5 bg-navy-700 hover:bg-navy-800 text-white text-xs font-medium rounded-lg">
            <i data-lucide="plus" class="w-3.5 h-3.5"></i> Tambah Tugas
          </button>
        </div>
        <div class="divide-y divide-slate-100">
          ${db.tasks.map(t => `
            <div class="p-4 flex items-center justify-between gap-3 hover:bg-slate-50">
              <div class="min-w-0">
                <div class="flex items-center gap-2">
                  ${statusBadge(t.priority)}
                  <span class="text-xs font-mono text-navy-700">${esc(getMatter(t.matterId).number)}</span>
                </div>
                <div class="font-medium text-slate-900 mt-1">${esc(t.title)}</div>
                <div class="text-xs text-slate-500">Assignee: ${esc(getLawyer(t.assignedToId).name.split(',')[0])} · Due: ${esc(t.dueDate)}</div>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" onclick="cycleTaskStatus(${t.id})" title="Klik untuk ubah status" class="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium">${esc(t.status.replace(/_/g, ' '))}</button>
                <button type="button" onclick="openEditTaskModal(${t.id})" class="p-1 rounded text-navy-700 hover:bg-navy-50" title="Edit"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                <button type="button" onclick="confirmDeleteRecord('tasks', ${t.id}, '${esc(t.title)}')" class="p-1 rounded text-rose-600 hover:bg-rose-50" title="Hapus"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}


function cycleTaskStatus(id) {
  const order = ['todo', 'in_progress', 'review', 'done'];
  const task = db.tasks.find(t => t.id === id);
  if (!task) return;
  task.status = order[(order.indexOf(task.status) + 1) % order.length];
  saveState();
  render();
  showToast(`Status tugas diubah menjadi "${task.status.replace(/_/g, ' ')}"`);
}

function toggleHearingStatus(id) {
  const h = db.hearings.find(x => x.id === id);
  if (!h) return;
  h.status = h.status === 'scheduled' ? 'completed' : 'scheduled';
  saveState();
  render();
  showToast(`Status jadwal diperbarui menjadi "${h.status}"`);
}


function openAddHearingModal() {
  openModal('Tambah Jadwal Sidang / Tenggat', `
    <form id="addHearingForm" class="space-y-3">
      <div><label class="block text-xs font-medium mb-1">Perkara</label>
        <select name="matterId" class="w-full border border-slate-300 rounded-lg px-3 py-2">
          ${db.matters.map(m => `<option value="${m.id}">${esc(m.number)} — ${esc(m.title)}</option>`).join('')}
        </select>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Jenis Agenda</label>
          <select name="type" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            <option value="hearing">Sidang Pengadilan</option>
            <option value="mediation">Mediasi</option>
            <option value="statutory_deadline">Tenggat Statutori</option>
            <option value="client_meeting">Rapat Klien</option>
          </select>
        </div>
        <div><label class="block text-xs font-medium mb-1">Waktu (YYYY-MM-DD HH:MM)</label><input name="datetime" required value="2026-12-22 10:00" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      </div>
      <div><label class="block text-xs font-medium mb-1">Judul Agenda</label><input name="title" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Lokasi</label><input name="location" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">PIC Advokat</label>
          <select name="picId" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            ${db.lawyers.slice(0, 6).map(l => `<option value="${l.id}">${esc(l.name.split(',')[0])}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan Jadwal</button>
      </div>
    </form>
  `);
  document.getElementById('addHearingForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const nextId = Math.max(0, ...db.hearings.map(h => h.id)) + 1;
    db.hearings.push({
      id: nextId, matterId: Number(fd.get('matterId')), type: fd.get('type'),
      title: fd.get('title'), datetime: fd.get('datetime'), location: fd.get('location'),
      picId: Number(fd.get('picId')), status: 'scheduled'
    });
    const newH = db.hearings[db.hearings.length - 1];
    appendToSheet('hearings', [newH.id, newH.matterId, newH.type, newH.title, newH.datetime, newH.location, '', newH.picId, newH.status, '']);
    saveState(); closeModal(); render(); showToast('Jadwal berhasil ditambahkan');
  });
}

function openAddTaskModal() {
  openModal('Tambah Tugas Tim Hukum', `
    <form id="addTaskForm" class="space-y-3">
      <div><label class="block text-xs font-medium mb-1">Perkara</label>
        <select name="matterId" class="w-full border border-slate-300 rounded-lg px-3 py-2">
          ${db.matters.map(m => `<option value="${m.id}">${esc(m.number)} — ${esc(m.title)}</option>`).join('')}
        </select>
      </div>
      <div><label class="block text-xs font-medium mb-1">Deskripsi Tugas</label><input name="title" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div><label class="block text-xs font-medium mb-1">Ditugaskan Ke</label>
          <select name="assignedToId" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            ${db.lawyers.slice(0, 6).map(l => `<option value="${l.id}">${esc(l.name.split(',')[0])}</option>`).join('')}
          </select>
        </div>
        <div><label class="block text-xs font-medium mb-1">Prioritas</label>
          <select name="priority" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            <option value="high">High</option><option value="urgent">Urgent</option><option value="medium">Medium</option>
          </select>
        </div>
        <div><label class="block text-xs font-medium mb-1">Jatuh Tempo</label><input name="dueDate" type="date" value="2026-12-17" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan Tugas</button>
      </div>
    </form>
  `);
  document.getElementById('addTaskForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const nextId = Math.max(0, ...db.tasks.map(t => t.id)) + 1;
    db.tasks.push({
      id: nextId, matterId: Number(fd.get('matterId')), title: fd.get('title'),
      assignedToId: Number(fd.get('assignedToId')), priority: fd.get('priority'),
      dueDate: fd.get('dueDate'), status: 'todo'
    });
    const newT = db.tasks[db.tasks.length - 1];
    appendToSheet('tasks', [newT.id, newT.matterId, newT.title, newT.assignedToId, 1, newT.priority, newT.dueDate, newT.status]);
    saveState(); closeModal(); render(); showToast('Tugas baru ditambahkan');
  });
}


function openEditHearingModal(id) {
  const h = db.hearings.find(x => x.id === id);
  if (!h) return;
  openModal('Edit Jadwal Sidang / Tenggat', `
    <form id="editHearingForm" class="space-y-3">
      <div><label class="block text-xs font-medium mb-1">Judul Agenda</label><input name="title" value="${esc(h.title)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Waktu</label><input name="datetime" value="${esc(h.datetime)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
        <div><label class="block text-xs font-medium mb-1">Lokasi</label><input name="location" value="${esc(h.location)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan</button>
      </div>
    </form>
  `);
  document.getElementById('editHearingForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    h.title = fd.get('title'); h.datetime = fd.get('datetime'); h.location = fd.get('location');
    saveState(); closeModal(); render(); showToast('Jadwal diperbarui');
  });
}

function openEditTaskModal(id) {
  const t = db.tasks.find(x => x.id === id);
  if (!t) return;
  openModal('Edit Tugas Tim Hukum', `
    <form id="editTaskForm" class="space-y-3">
      <div><label class="block text-xs font-medium mb-1">Deskripsi Tugas</label><input name="title" value="${esc(t.title)}" required class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label class="block text-xs font-medium mb-1">Prioritas</label>
          <select name="priority" class="w-full border border-slate-300 rounded-lg px-3 py-2">
            ${['low','medium','high','urgent'].map(pr => `<option value="${pr}" ${t.priority===pr?'selected':''}>${pr}</option>`).join('')}
          </select>
        </div>
        <div><label class="block text-xs font-medium mb-1">Jatuh Tempo</label><input name="dueDate" type="date" value="${esc(t.dueDate)}" class="w-full border border-slate-300 rounded-lg px-3 py-2" /></div>
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300">Batal</button>
        <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan</button>
      </div>
    </form>
  `);
  document.getElementById('editTaskForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    t.title = fd.get('title'); t.priority = fd.get('priority'); t.dueDate = fd.get('dueDate');
    saveState(); closeModal(); render(); showToast('Tugas diperbarui');
  });
}

