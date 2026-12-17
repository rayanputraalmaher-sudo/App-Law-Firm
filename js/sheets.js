// ============================================================================
// INTEGRASI GOOGLE SHEETS LIVE & APPS SCRIPT (js/sheets.js)
// ============================================================================

function getSheetUrl() {
  try { return localStorage.getItem(SHEET_URL_KEY) || ''; } catch (e) { return ''; }
}
function setSheetUrl(url) {
  try {
    if (url) localStorage.setItem(SHEET_URL_KEY, url.trim());
    else localStorage.removeItem(SHEET_URL_KEY);
  } catch (e) {}
  updateSyncBadge();
}
function updateSyncBadge() {
  const badge = document.getElementById('syncStatusBadge');
  if (!badge) return;
  if (getSheetUrl()) {
    badge.className = 'inline-flex items-center gap-1 text-sky-300';
    badge.innerHTML = '<span class="w-2 h-2 rounded-full bg-sky-400"></span>Sheet Live';
  } else {
    badge.className = 'inline-flex items-center gap-1 text-emerald-400';
    badge.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-400"></span>Lokal';
  }
}


    const APPS_SCRIPT_CODE = `const ONESIGNAL_REST_API_KEY = 'TEMPEL_REST_API_KEY_ONESIGNAL_DI_SINI';
const TABS = {
  lawyers: 'Lawyers_Staff', clients: 'Clients', conflicts: 'Conflict_Checks',
  matters: 'Matters', hearings: 'Hearings_Deadlines', tasks: 'Tasks',
  documents: 'Documents', timeEntries: 'Time_Entries', expenses: 'Expenses',
  invoices: 'Invoices', payments: 'Payments'
};
function doGet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const result = {};
  Object.keys(TABS).forEach(key => {
    const sheet = ss.getSheetByName(TABS[key]);
    if (!sheet) return;
    const rows = sheet.getDataRange().getValues();
    const headers = rows[0];
    result[key] = rows.slice(1)
      .filter(r => r[0] !== '' && r[0] !== 'Total')
      .map(r => Object.fromEntries(headers.map((h, i) => [h, r[i]])));
  });
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  const payload = JSON.parse(e.postData.contents);
  if (payload.action === 'translate_batch') {
    const srcLang = payload.source || 'id';
    const tgtLang = payload.target || 'en';
    const items = Array.isArray(payload.texts) ? payload.texts : [];
    const translations = items.map(function(txt) {
      if (!txt || !String(txt).trim()) return txt;
      try { return LanguageApp.translate(String(txt), srcLang, tgtLang); } catch (err) { return txt; }
    });
    return ContentService.createTextOutput(JSON.stringify({ translations: translations })).setMimeType(ContentService.MimeType.JSON);
  }
  if (payload.action === 'push_onesignal') {
    if (!ONESIGNAL_REST_API_KEY || ONESIGNAL_REST_API_KEY.indexOf('TEMPEL_') === 0) {
      return ContentService.createTextOutput(JSON.stringify({ status: 'skipped', reason: 'API Key belum diisi' })).setMimeType(ContentService.MimeType.JSON);
    }
    const body = {
      app_id: payload.appId,
      headings: { en: payload.title || 'ACK Law Firm', id: payload.title || 'ACK Law Firm' },
      contents: { en: payload.message || '', id: payload.message || '' },
      chrome_web_icon: 'https://rt009rw012-glitch.github.io/ack-lawfirm-app/assets/icon-192.png',
      chrome_web_badge: 'https://rt009rw012-glitch.github.io/ack-lawfirm-app/assets/badge-96.png?v=2'
    };
    if (payload.url) body.url = payload.url;
    if (Array.isArray(payload.targetEmails) && payload.targetEmails.length > 0) {
      body.include_aliases = { external_id: payload.targetEmails.map(function(x) { return String(x).toLowerCase(); }) };
      body.target_channel = 'push';
    } else {
      body.included_segments = ['Subscribed Users'];
    }
    const resp = UrlFetchApp.fetch('https://api.onesignal.com/notifications', {
      method: 'post',
      contentType: 'application/json',
      headers: { Authorization: 'Key ' + ONESIGNAL_REST_API_KEY },
      payload: JSON.stringify(body),
      muteHttpExceptions: true
    });
    return ContentService.createTextOutput(resp.getContentText()).setMimeType(ContentService.MimeType.JSON);
  }
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TABS[payload.tab]);
  if (!sheet) throw new Error('Tab tidak ditemukan');
  if (payload.action === 'delete') {
    const targetId = String(payload.id);
    const values = sheet.getDataRange().getValues();
    for (let i = values.length - 1; i >= 1; i--) {
      if (String(values[i][0]) === targetId) {
        sheet.deleteRow(i + 1);
      }
    }
    return ContentService.createTextOutput(JSON.stringify({ status: 'deleted', id: targetId })).setMimeType(ContentService.MimeType.JSON);
  }
  sheet.appendRow(payload.row);
  return ContentService.createTextOutput(JSON.stringify({ status: 'ok' })).setMimeType(ContentService.MimeType.JSON);
}`;

    function mapSheetDataToDb(raw) {
      const n = v => Number(String(v || 0).replace(/[^0-9.-]/g, '')) || 0;
      const d = v => String(v || '').slice(0, 10);
      const seed = getSeedData();
      return {
        users: (Array.isArray(raw.users) && raw.users.length > 0) ? raw.users : (Array.isArray(db.users) && db.users.length > 0 ? db.users : seed.users),
        rolePermissions: (db && db.rolePermissions) ? db.rolePermissions : JSON.parse(JSON.stringify(DEFAULT_ROLE_PERMISSIONS)),
        lawyers: (raw.lawyers || db.lawyers).map(r => ({
          id: n(r.staff_id), code: r.employee_code, name: r.full_name, title: r.title_position,
          nia: r.peradi_nia || '-', spec: r.specialization, phone: r.phone,
          rate: n(r.hourly_rate_idr), targetHrs: n(r.monthly_target_hrs), status: r.status || 'active'
        })),
        clients: (raw.clients || db.clients).map(r => {
          const cid = n(r.client_id);
          const existing = (db.clients || []).find(x => x.id === cid);
          return {
            id: cid, code: r.client_code, type: r.client_type, name: r.full_name,
            npwp: r.npwp, industry: r.industry, email: r.email, phone: r.phone, city: r.city,
            isRetainer: Number(r.is_retainer) === 1 || r.is_retainer === true,
            retainerFee: n(r.retainer_fee_idr),
            portalEnabled: r.portal_enabled !== undefined ? (Number(r.portal_enabled) === 1 || r.portal_enabled === true || r.portal_enabled === 'true') : (existing ? existing.portalEnabled !== false : true),
            portalPassword: r.portal_password || (existing && existing.portalPassword) || 'klien2026',
            portalPermissions: (existing && existing.portalPermissions) ? existing.portalPermissions : { progress: true, hearings: true, documents: true, expenses: true, billing: true },
            status: r.status || 'active'
          };
        }),
        conflicts: (raw.conflicts || db.conflicts).map(r => ({
          id: n(r.conflict_id), clientId: n(r.client_id), opposingParty: r.opposing_party,
          relatedParties: r.related_parties || '-', checkedById: n(r.checked_by_staff_id),
          date: d(r.check_date), result: r.result, notes: r.notes
        })),
        matters: (raw.matters || db.matters).map(r => ({
          id: n(r.matter_id), number: r.matter_number, title: r.title, clientId: n(r.client_id),
          practiceArea: r.practice_area, leadPartnerId: n(r.lead_partner_id),
          billingType: r.billing_type, fixedFee: n(r.fixed_fee_idr), estValue: n(r.estimated_value_idr),
          status: r.status, openDate: d(r.open_date), forum: r.court_or_forum,
          registerNo: r.case_register_no || '-', opposingParty: r.opposing_party || '-'
        })),
        hearings: (raw.hearings || db.hearings).map(r => ({
          id: n(r.event_id), matterId: n(r.matter_id), type: r.event_type, title: r.title,
          datetime: String(r.event_datetime || '').slice(0, 16).replace('T', ' '),
          location: r.location, picId: n(r.pic_staff_id), status: r.status
        })),
        tasks: (raw.tasks || db.tasks).map(r => ({
          id: n(r.task_id), matterId: n(r.matter_id), title: r.title,
          assignedToId: n(r.assigned_to_staff_id), priority: r.priority,
          dueDate: d(r.due_date), status: r.status
        })),
        documents: (raw.documents || db.documents).map(r => ({
          id: n(r.document_id), matterId: n(r.matter_id), docNumber: r.doc_number,
          title: r.title, category: r.doc_category, version: String(r.version_no || '1.0'),
          fileName: r.file_name, confidentiality: r.confidentiality, uploadedById: n(r.uploaded_by_staff_id)
        })),
        timeEntries: (raw.timeEntries || db.timeEntries).map(r => ({
          id: n(r.time_entry_id), matterId: n(r.matter_id), staffId: n(r.staff_id),
          workDate: d(r.work_date), durationMins: n(r.duration_mins), activityCode: r.activity_code,
          description: r.description, rate: n(r.hourly_rate_idr),
          isBillable: Number(r.is_billable) === 1 || r.is_billable === true, status: r.billing_status
        })),
        expenses: (raw.expenses || db.expenses).map(r => ({
          id: n(r.expense_id), matterId: n(r.matter_id), staffId: n(r.staff_id),
          date: d(r.expense_date), category: r.category, description: r.description,
          amount: n(r.amount_idr), receipt: r.receipt_ref, status: r.billing_status
        })),
        invoices: (raw.invoices || db.invoices).map(r => ({
          id: n(r.invoice_id), number: r.invoice_number, clientId: n(r.client_id),
          matterId: n(r.matter_id), issueDate: d(r.issue_date), dueDate: d(r.due_date),
          subtotal: n(r.subtotal_idr), ppn: n(r.ppn_amount_idr), pph23: n(r.pph23_amount_idr),
          totalDue: n(r.total_due_idr), paidAmount: n(r.paid_amount_idr),
          status: r.status, notes: r.notes || ''
        })),
        payments: (raw.payments || db.payments).map(r => ({
          id: n(r.payment_id), invoiceId: n(r.invoice_id), date: d(r.payment_date),
          amount: n(r.amount_idr), method: r.payment_method, bank: r.bank_account, ref: r.reference_no
        }))
      };
    }

    async function syncFromSheet(silent = false) {
      const url = getSheetUrl();
      if (!url) {
        if (!silent) openSheetConfigModal();
        return;
      }
      try {
        if (!silent) showToast('Menyinkronkan data dari Google Sheet...');
        const res = await fetch(url);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const raw = await res.json();
        const prevSig = computeDbSignature(db);
        const nextDb = mapSheetDataToDb(raw);
        // Hormati daftar data yang sudah dihapus lokal agar tidak muncul kembali saat sync/refresh
        const deletedMap = typeof getDeletedRecordsMap === 'function' ? getDeletedRecordsMap() : {};
        Object.keys(deletedMap).forEach(col => {
          const ids = new Set((deletedMap[col] || []).map(String));
          if (Array.isArray(nextDb[col]) && ids.size) {
            nextDb[col] = nextDb[col].filter(item => !ids.has(String(item.id)));
          }
        });
        const nextSig = computeDbSignature(nextDb);
        db = nextDb;
        saveState();
        render();
        if (prevSig !== nextSig) {
          pushNotification('Pembaruan Data Google Sheet', 'Terdapat perubahan data baru dari tim atau portal klien.', 'sync', true);
        }
        if (!silent) showToast('Sinkronisasi Google Sheet berhasil!', 'success', true);
      } catch (err) {
        showToast('Gagal sync Google Sheet. Pastikan URL Web App aktif.', 'error');
      }
    }

    async function appendToSheet(tabKey, rowArray) {
      const url = getSheetUrl();
      if (!url) return;
      try {
        await fetch(url, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ tab: tabKey, row: rowArray })
        });
        showToast('Data juga dikirim ke Google Sheet!');
      } catch (err) {
        showToast('Tersimpan lokal, gagal kirim ke Google Sheet.', 'error');
      }
    }

    async function deleteFromSheet(tabKey, id) {
      const url = getSheetUrl();
      if (!url) return;
      try {
        await fetch(url, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'delete', tab: tabKey, id: id })
        });
      } catch (err) {}
    }

    function copyAppsScript() {
      const ta = document.getElementById('appsScriptPreview');
      if (!ta) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(ta.value).then(() => showToast('Kode Apps Script disalin')).catch(() => {
          ta.select(); document.execCommand('copy'); showToast('Kode Apps Script disalin');
        });
      } else {
        ta.select(); document.execCommand('copy'); showToast('Kode Apps Script disalin');
      }
    }

    function toggleSheetGuidePanel() {
      const panel = document.getElementById('sheetGuidePanel');
      const btn = document.getElementById('toggleSheetGuideBtn');
      if (!panel) return;
      const isHidden = panel.classList.toggle('hidden');
      if (btn) {
        btn.textContent = isHidden ? 'Tampilkan Panduan & Kode Apps Script' : 'Sembunyikan Panduan & Kode Apps Script';
      }
    }

    function openSheetConfigModal() {
      openModal('Hubungkan Google Sheet Live', `
        <form id="sheetConfigForm" class="space-y-3">
          <div>
            <label class="block text-xs font-medium mb-1">Google Apps Script Web App URL</label>
            <input name="sheetUrl" type="url" value="${esc(getSheetUrl())}" placeholder="https://script.google.com/macros/s/.../exec" class="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs font-mono" />
          </div>
          <div>
            <button type="button" id="toggleSheetGuideBtn" onclick="toggleSheetGuidePanel()" class="text-[11px] text-slate-500 hover:text-navy-700 font-medium underline">
              Tampilkan Panduan &amp; Kode Apps Script
            </button>
          </div>
          <div id="sheetGuidePanel" class="hidden space-y-3 pt-1">
            <div class="p-3 bg-sky-50 border border-sky-200 rounded-lg text-xs text-sky-900 space-y-1">
              <div class="font-semibold">Cara Menghubungkan:</div>
              <div>1. Buka Google Sheet ACK &amp; Partners → <b>Extensions &gt; Apps Script</b>, tempel kode di bawah, lalu <b>Deploy &gt; Web app</b> (akses: <i>Anyone</i>).</div>
              <div>2. Tempel URL Web App (<code>.../exec</code>) ke kolom di atas lalu klik <b>Simpan &amp; Sync</b>.</div>
            </div>
            <div>
              <div class="flex items-center justify-between mb-1">
                <label class="text-xs font-medium">Kode Google Apps Script (Siap Tempel)</label>
                <button type="button" onclick="copyAppsScript()" class="text-xs text-navy-700 font-semibold hover:underline">Salin Kode</button>
              </div>
              <textarea id="appsScriptPreview" readonly rows="6" class="w-full border border-slate-200 bg-slate-50 rounded-lg p-2.5 text-[11px] font-mono text-slate-700">${esc(APPS_SCRIPT_CODE)}</textarea>
            </div>
          </div>
          <div class="flex flex-wrap justify-between gap-2 pt-2">
            <button type="button" id="disconnectSheetBtn" class="px-3 py-2 rounded-lg border border-rose-200 text-rose-700 text-xs font-medium">Putuskan Koneksi</button>
            <div class="flex gap-2">
              <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-lg border border-slate-300 text-slate-700">Batal</button>
              <button type="submit" class="px-4 py-2 rounded-lg bg-navy-700 text-white font-medium">Simpan &amp; Sync</button>
            </div>
          </div>
        </form>
      `);
      document.getElementById('disconnectSheetBtn').addEventListener('click', () => {
        setSheetUrl(''); closeModal(); showToast('Koneksi Google Sheet diputus (Mode Lokal)');
      });
      document.getElementById('sheetConfigForm').addEventListener('submit', e => {
        e.preventDefault();
        const url = new FormData(e.target).get('sheetUrl').trim();
        setSheetUrl(url);
        closeModal();
        if (url) syncFromSheet(false);
        else showToast('Mode Lokal aktif');
      });
    }

