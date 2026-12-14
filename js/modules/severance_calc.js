// ============================================================================
// KALKULATOR PESANGON, UPH, UANG PISAH & CUTI (PP 35/2021 jo. MK 168/2023)
// (js/modules/severance_calc.js)
// ============================================================================

const PHK_REASONS = [
  { id: 'efisiensi_normal', label: 'Efisiensi / Tutup Bukan karena Rugi / Merger (1x UP + 1x UPMK + UPH)', upMult: 1, upmkMult: 1, hasUangPisah: false, ref: 'Pasal 41–43 ayat (2) PP 35/2021' },
  { id: 'efisiensi_rugi', label: 'Efisiensi Perusahaan Rugi / Force Majeure (0,5x UP + 1x UPMK + UPH)', upMult: 0.5, upmkMult: 1, hasUangPisah: false, ref: 'Pasal 43 ayat (1) / 44–45 PP 35/2021' },
  { id: 'pensiun', label: 'Pensiun (1,75x UP + 1x UPMK + UPH)', upMult: 1.75, upmkMult: 1, hasUangPisah: false, ref: 'Pasal 56 PP 35/2021' },
  { id: 'meninggal', label: 'Pekerja Meninggal Dunia (2x UP + 1x UPMK + UPH)', upMult: 2, upmkMult: 1, hasUangPisah: false, ref: 'Pasal 57 PP 35/2021' },
  { id: 'sakit_lama', label: 'Sakit Berkepanjangan / Cacat Kerja > 12 Bln (2x UP + 1x UPMK + UPH)', upMult: 2, upmkMult: 1, hasUangPisah: false, ref: 'Pasal 55 PP 35/2021' },
  { id: 'sp3', label: 'Pelanggaran PK/PP/PKB Setelah SP I, II, III (0,5x UP + 1x UPMK + UPH)', upMult: 0.5, upmkMult: 1, hasUangPisah: false, ref: 'Pasal 52 ayat (1) PP 35/2021' },
  { id: 'pelanggaran_pengusaha', label: 'Pengusaha Melakukan Pelanggaran terhadap Pekerja (1x UP + 1x UPMK + UPH)', upMult: 1, upmkMult: 1, hasUangPisah: false, ref: 'Pasal 36 huruf g jo. MK 168/2023' },
  { id: 'resign', label: 'Mengundurkan Diri Sukarela / Resign (UPH + Uang Pisah)', upMult: 0, upmkMult: 0, hasUangPisah: true, ref: 'Pasal 50 PP 35/2021' },
  { id: 'mangkir', label: 'Mangkir >= 5 Hari Berturut-turut (UPH + Uang Pisah)', upMult: 0, upmkMult: 0, hasUangPisah: true, ref: 'Pasal 51 PP 35/2021' },
  { id: 'mendesak', label: 'Pelanggaran Bersifat Mendesak (UPH + Uang Pisah)', upMult: 0, upmkMult: 0, hasUangPisah: true, ref: 'Pasal 52 ayat (2) PP 35/2021' },
  { id: 'custom_bipartit', label: 'Kesepakatan Bipartit / Simulasi 2x UP (2x UP + 1x UPMK + UPH)', upMult: 2, upmkMult: 1, hasUangPisah: false, ref: 'Putusan MK 168/PUU-XXI/2023 (Bipartit)' }
];

function renderLcSeverance() {
  return `
    <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h3 class="font-bold text-base text-navy-900 flex items-center gap-2">
            <i data-lucide="briefcase" class="w-5 h-5 text-navy-700"></i> Kalkulator Pesangon, UPH, Uang Pisah & Cuti (Terbaru)
          </h3>
          <p class="text-xs text-slate-500">Mengacu pada UU Cipta Kerja (UU No. 6/2023), PP No. 35/2021, Putusan MK No. 168/PUU-XXI/2023, dan PPh 21 Final PP 68/2009.</p>
        </div>
        <div class="flex gap-2">
          <button type="button" onclick="calculateSeverance()" class="px-4 py-2 rounded-lg bg-navy-700 hover:bg-navy-800 text-white text-xs font-bold shadow-sm">Hitung Hak PHK</button>
          <button type="button" onclick="exportSeveranceWord()" class="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">Unduh Rincian (.doc)</button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <!-- KIRI: RINCIAN PENGHASILAN & PARAMETER PHK -->
        <div class="lg:col-span-6 space-y-4 text-xs">
          <!-- Blok 1: Komponen Penghasilan Rinci -->
          <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
            <div class="font-bold text-navy-900 uppercase tracking-wider">A. Rincian Penghasilan Bulanan Pekerja</div>

            <div class="p-2.5 rounded-lg bg-emerald-50/80 border border-emerald-200 space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="font-bold text-emerald-900">1. Komponen MASUK Perhitungan Pesangon</span>
                <span class="px-2 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-bold">Dasar Upah (Ps. 157)</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label class="block font-medium text-slate-700 mb-1">Gaji Pokok (Rp)</label>
                  <input id="svBasicSalary" type="number" value="10000000" oninput="calculateSeverance()" class="w-full px-3 py-1.5 border border-emerald-300 rounded-lg bg-white font-semibold" />
                </div>
                <div>
                  <label class="block font-medium text-slate-700 mb-1">Tunjangan Jabatan Tetap (Rp)</label>
                  <input id="svAllowJabatan" type="number" value="2500000" oninput="calculateSeverance()" class="w-full px-3 py-1.5 border border-emerald-300 rounded-lg bg-white" />
                </div>
                <div>
                  <label class="block font-medium text-slate-700 mb-1">Tunjangan Keluarga / Tetap Lain (Rp)</label>
                  <input id="svAllowFixedOther" type="number" value="1000000" oninput="calculateSeverance()" class="w-full px-3 py-1.5 border border-emerald-300 rounded-lg bg-white" />
                </div>
                <div>
                  <label class="block font-medium text-slate-700 mb-1">Tunjangan Keahlian/Perumahan Tetap (Rp)</label>
                  <input id="svAllowHousing" type="number" value="500000" oninput="calculateSeverance()" class="w-full px-3 py-1.5 border border-emerald-300 rounded-lg bg-white" />
                </div>
              </div>
            </div>

            <div class="p-2.5 rounded-lg bg-slate-100 border border-slate-300 space-y-2.5">
              <div class="flex items-center justify-between">
                <span class="font-bold text-slate-800">2. Komponen TIDAK MASUK Perhitungan Pesangon</span>
                <span class="px-2 py-0.5 rounded-full bg-slate-600 text-white text-[10px] font-bold">Non-Dasar Pesangon</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label class="block font-medium text-slate-600 mb-1">Tunj. Makan & Transport (Tidak Tetap) (Rp)</label>
                  <input id="svAllowVariable" type="number" value="1200000" oninput="calculateSeverance()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white" />
                </div>
                <div>
                  <label class="block font-medium text-slate-600 mb-1">Lembur / Bonus / Komisi Bulanan (Rp)</label>
                  <input id="svBonus" type="number" value="800000" oninput="calculateSeverance()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white" />
                </div>
                <div>
                  <label class="block font-medium text-slate-600 mb-1">BPJS Kesehatan (Iuran Perusahaan 4%) (Rp)</label>
                  <input id="svBpjsKes" type="number" value="480000" oninput="calculateSeverance()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white" />
                </div>
                <div>
                  <label class="block font-medium text-slate-600 mb-1">BPJS Ketenagakerjaan (JHT/JP/JKK/JKM) (Rp)</label>
                  <input id="svBpjsTk" type="number" value="750000" oninput="calculateSeverance()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white" />
                </div>
              </div>
            </div>
          </div>

          <!-- Blok 2: Masa Kerja, Alasan PHK, Cuti & Uang Pisah -->
          <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
            <div class="font-bold text-navy-900 uppercase tracking-wider">B. Masa Kerja, Alasan PHK, Cuti & Uang Pisah</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label class="block font-medium text-slate-700 mb-1">Masa Kerja (Tahun)</label>
                <input id="svYears" type="number" min="0" step="0.5" value="6" oninput="calculateSeverance()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white font-semibold" />
              </div>
              <div>
                <label class="block font-medium text-slate-700 mb-1">Sisa Cuti Belum Diambil (Hari)</label>
                <input id="svLeaveDays" type="number" min="0" value="8" oninput="calculateSeverance()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white font-semibold" />
              </div>
              <div class="sm:col-span-2">
                <label class="block font-medium text-slate-700 mb-1">Alasan PHK (PP No. 35 Tahun 2021 jo. Putusan MK 168/2023)</label>
                <select id="svReason" onchange="calculateSeverance()" class="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-medium text-navy-900">
                  ${PHK_REASONS.map(r => `<option value="${r.id}">${esc(r.label)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block font-medium text-slate-700 mb-1">Pembagi Upah Cuti (Hari Kerja/Bln)</label>
                <select id="svLeaveDivisor" onchange="calculateSeverance()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white">
                  <option value="21">21 Hari Kerja (5 Hari/Minggu)</option>
                  <option value="25">25 Hari Kerja (6 Hari/Minggu)</option>
                </select>
              </div>
              <div>
                <label class="block font-medium text-slate-700 mb-1">Uang Pisah (Sesuai PP/PKB — Bulan Upah)</label>
                <input id="svUangPisahMonths" type="number" min="0" step="0.5" value="1" oninput="calculateSeverance()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white" />
              </div>
              <div>
                <label class="block font-medium text-slate-700 mb-1">Biaya Ongkos Pulang (UPH) (Rp)</label>
                <input id="svTravelCost" type="number" min="0" value="0" oninput="calculateSeverance()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white" />
              </div>
              <div>
                <label class="block font-medium text-slate-700 mb-1">Hak Lain Sesuai PK/PP/PKB (UPH) (Rp)</label>
                <input id="svOtherRights" type="number" min="0" value="0" oninput="calculateSeverance()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white" />
              </div>
            </div>
          </div>
        </div>

        <!-- KANAN: HASIL RINCIAN PERHITUNGAN -->
        <div class="lg:col-span-6 space-y-3" id="svResultBox"></div>
      </div>
    </div>
  `;
}

function getUpMonths(years) {
  if (years < 1) return 1;
  if (years < 2) return 2;
  if (years < 3) return 3;
  if (years < 4) return 4;
  if (years < 5) return 5;
  if (years < 6) return 6;
  if (years < 7) return 7;
  if (years < 8) return 8;
  return 9;
}

function getUpmkMonths(years) {
  if (years < 3) return 0;
  if (years < 6) return 2;
  if (years < 9) return 3;
  if (years < 12) return 4;
  if (years < 15) return 5;
  if (years < 18) return 6;
  if (years < 21) return 7;
  if (years < 24) return 8;
  return 10;
}

function calcPph21Pesangon(bruto) {
  let rem = Math.max(0, bruto);
  let tax = 0;
  const tiers = [
    { limit: 50000000, rate: 0 },
    { limit: 50000000, rate: 0.05 },   // 50jt - 100jt
    { limit: 400000000, rate: 0.15 },  // 100jt - 500jt
    { limit: Infinity, rate: 0.25 }    // > 500jt
  ];
  for (const t of tiers) {
    if (rem <= 0) break;
    const chunk = Math.min(rem, t.limit);
    tax += chunk * t.rate;
    rem -= chunk;
  }
  return tax;
}

function calculateSeverance() {
  const box = document.getElementById('svResultBox');
  if (!box) return;

  const basic = Math.max(0, Number(document.getElementById('svBasicSalary')?.value || 0));
  const jab = Math.max(0, Number(document.getElementById('svAllowJabatan')?.value || 0));
  const fixedOther = Math.max(0, Number(document.getElementById('svAllowFixedOther')?.value || 0));
  const housing = Math.max(0, Number(document.getElementById('svAllowHousing')?.value || 0));
  const baseWage = basic + jab + fixedOther + housing; // Dasar Pesangon (Pasal 157)

  const varAllow = Math.max(0, Number(document.getElementById('svAllowVariable')?.value || 0));
  const bonus = Math.max(0, Number(document.getElementById('svBonus')?.value || 0));
  const bpjsKes = Math.max(0, Number(document.getElementById('svBpjsKes')?.value || 0));
  const bpjsTk = Math.max(0, Number(document.getElementById('svBpjsTk')?.value || 0));
  const nonBaseTotal = varAllow + bonus + bpjsKes + bpjsTk;
  const totalPackage = baseWage + nonBaseTotal;

  const years = Math.max(0, Number(document.getElementById('svYears')?.value || 0));
  const leaveDays = Math.max(0, Number(document.getElementById('svLeaveDays')?.value || 0));
  const divisor = Number(document.getElementById('svLeaveDivisor')?.value || 21);
  const reasonId = document.getElementById('svReason')?.value || 'efisiensi_normal';
  const reason = PHK_REASONS.find(r => r.id === reasonId) || PHK_REASONS[0];
  const uangPisahMonths = Math.max(0, Number(document.getElementById('svUangPisahMonths')?.value || 0));
  const travelCost = Math.max(0, Number(document.getElementById('svTravelCost')?.value || 0));
  const otherRights = Math.max(0, Number(document.getElementById('svOtherRights')?.value || 0));

  const upMonths = getUpMonths(years);
  const upmkMonths = getUpmkMonths(years);
  const upAmount = baseWage * upMonths * reason.upMult;
  const upmkAmount = baseWage * upmkMonths * reason.upmkMult;
  const leavePay = (leaveDays / divisor) * baseWage;
  const uphTotal = leavePay + travelCost + otherRights;
  const uangPisahAmount = reason.hasUangPisah ? (baseWage * uangPisahMonths) : 0;

  const totalBruto = upAmount + upmkAmount + uphTotal + uangPisahAmount;
  const pph21 = calcPph21Pesangon(upAmount + upmkAmount + uangPisahAmount);
  const totalNetto = totalBruto - pph21;

  window.__lastSeveranceSummary = {
    basic, jab, fixedOther, housing, baseWage, nonBaseTotal, totalPackage,
    years, reason, upMonths, upmkMonths, upAmount, upmkAmount,
    leaveDays, divisor, leavePay, travelCost, otherRights, uphTotal,
    uangPisahMonths, uangPisahAmount, totalBruto, pph21, totalNetto
  };

  box.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
      <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
        <div class="text-emerald-700 font-medium">Upah Dasar Pesangon</div>
        <div class="font-bold text-emerald-900 text-sm">${fmtIDR(baseWage)}</div>
        <div class="text-[10px] text-emerald-700 mt-0.5">Gaji Pokok + Tunj. Tetap</div>
      </div>
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
        <div class="text-slate-500 font-medium">Non-Dasar Pesangon</div>
        <div class="font-bold text-slate-700 text-sm">${fmtIDR(nonBaseTotal)}</div>
        <div class="text-[10px] text-slate-500 mt-0.5">Tunj. Tidak Tetap & BPJS</div>
      </div>
      <div class="p-3 rounded-xl bg-navy-900 text-white">
        <div class="text-slate-300 font-medium">Total Hak Bersih (Netto)</div>
        <div class="font-bold text-amber-300 text-sm">${fmtIDR(totalNetto)}</div>
        <div class="text-[10px] text-slate-300 mt-0.5">Setelah Est. PPh 21 Final</div>
      </div>
    </div>

    <div class="overflow-x-auto border border-slate-200 rounded-xl">
      <table class="w-full text-xs text-left">
        <thead class="bg-slate-50 text-slate-600 uppercase border-b border-slate-200">
          <tr><th class="px-3 py-2.5">Komponen Hak PHK</th><th class="px-3 py-2.5">Rumus & Dasar Hukum</th><th class="px-3 py-2.5 text-right">Nominal</th></tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr>
            <td class="px-3 py-2.5 font-semibold text-navy-900">1. Uang Pesangon (UP)</td>
            <td class="px-3 py-2.5 text-slate-600">${reason.upMult}x &times; ${upMonths} bln &times; ${fmtIDR(baseWage)}<br><span class="text-[10px] text-slate-400">Ps. 40(2) & ${esc(reason.ref)}</span></td>
            <td class="px-3 py-2.5 text-right font-bold text-navy-900">${fmtIDR(upAmount)}</td>
          </tr>
          <tr>
            <td class="px-3 py-2.5 font-semibold text-navy-900">2. Uang Penghargaan Masa Kerja (UPMK)</td>
            <td class="px-3 py-2.5 text-slate-600">${reason.upmkMult}x &times; ${upmkMonths} bln &times; ${fmtIDR(baseWage)}<br><span class="text-[10px] text-slate-400">Ps. 40(3) PP 35/2021</span></td>
            <td class="px-3 py-2.5 text-right font-bold text-navy-900">${fmtIDR(upmkAmount)}</td>
          </tr>
          <tr>
            <td class="px-3 py-2.5 font-semibold text-navy-900">3. UPH — Cuti Belum Diambil</td>
            <td class="px-3 py-2.5 text-slate-600">(${leaveDays} / ${divisor} hari) &times; ${fmtIDR(baseWage)}<br><span class="text-[10px] text-slate-400">Ps. 40(4) huruf a PP 35/2021</span></td>
            <td class="px-3 py-2.5 text-right font-bold text-emerald-700">${fmtIDR(leavePay)}</td>
          </tr>
          <tr>
            <td class="px-3 py-2.5 font-semibold text-navy-900">4. UPH — Ongkos Pulang & Hak PK/PP/PKB</td>
            <td class="px-3 py-2.5 text-slate-600">Ongkos (${fmtIDR(travelCost)}) + Lainnya (${fmtIDR(otherRights)})<br><span class="text-[10px] text-slate-400">Ps. 40(4) huruf b & c PP 35/2021</span></td>
            <td class="px-3 py-2.5 text-right font-bold text-emerald-700">${fmtIDR(travelCost + otherRights)}</td>
          </tr>
          <tr>
            <td class="px-3 py-2.5 font-semibold text-navy-900">5. Uang Pisah (Sesuai PP/PKB)</td>
            <td class="px-3 py-2.5 text-slate-600">${reason.hasUangPisah ? `${uangPisahMonths} bln &times; ${fmtIDR(baseWage)}` : 'Tidak berlaku pada alasan PHK ini'}<br><span class="text-[10px] text-slate-400">Ps. 50–52 PP 35/2021</span></td>
            <td class="px-3 py-2.5 text-right font-bold text-navy-900">${fmtIDR(uangPisahAmount)}</td>
          </tr>
          <tr class="bg-slate-50 font-bold">
            <td class="px-3 py-2.5 text-navy-900" colspan="2">Total Hak PHK Bruto (UP + UPMK + UPH + Uang Pisah)</td>
            <td class="px-3 py-2.5 text-right text-navy-900">${fmtIDR(totalBruto)}</td>
          </tr>
          <tr>
            <td class="px-3 py-2 text-rose-700 font-medium" colspan="2">Estimasi PPh 21 Final Pesangon (PP 68/2009: 0% s/d 50jt, 5% 50–100jt, 15% 100–500jt, 25% &gt;500jt)</td>
            <td class="px-3 py-2 text-right font-semibold text-rose-700">- ${fmtIDR(pph21)}</td>
          </tr>
          <tr class="bg-emerald-50 font-bold text-sm">
            <td class="px-3 py-3 text-emerald-900" colspan="2">Estimasi Terima Bersih Pekerja (Netto)</td>
            <td class="px-3 py-3 text-right text-emerald-900">${fmtIDR(totalNetto)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function exportSeveranceWord() {
  const s = window.__lastSeveranceSummary;
  if (!s) return showToast('Silakan hitung terlebih dahulu', 'error');
  const txt = `RINCIAN PERHITUNGAN HAK PESANGON, UPMK, UPH, UANG PISAH & CUTI
ACK LAW FIRM | ACK & PARTNERS
====================================================================
Dasar Hukum: UU No. 6 Tahun 2023 (Cipta Kerja), PP No. 35 Tahun 2021, Putusan MK No. 168/PUU-XXI/2023

I. KOMPONEN PENGHASILAN BULANAN
A. Masuk Perhitungan Pesangon (Pasal 157 UU Ketenagakerjaan):
   - Gaji Pokok                        : ${fmtIDR(s.basic)}
   - Tunjangan Jabatan Tetap           : ${fmtIDR(s.jab)}
   - Tunjangan Keluarga / Tetap Lain   : ${fmtIDR(s.fixedOther)}
   - Tunjangan Keahlian/Perumahan Tetap: ${fmtIDR(s.housing)}
   TOTAL UPAH DASAR PESANGON           : ${fmtIDR(s.baseWage)}

B. Tidak Masuk Perhitungan Pesangon:
   - Tunjangan Tidak Tetap, Lembur/Bonus & BPJS Perusahaan: ${fmtIDR(s.nonBaseTotal)}
   - Total Paket Penghasilan Bulanan   : ${fmtIDR(s.totalPackage)}

II. RINCIAN HAK PHK (Masa Kerja ${s.years} Tahun — ${s.reason.label})
1. Uang Pesangon (${s.reason.upMult}x x ${s.upMonths} bln)          : ${fmtIDR(s.upAmount)}
2. Uang Penghargaan Masa Kerja (${s.reason.upmkMult}x x ${s.upmkMonths} bln): ${fmtIDR(s.upmkAmount)}
3. UPH - Cuti Belum Diambil (${s.leaveDays}/${s.divisor} hr) : ${fmtIDR(s.leavePay)}
4. UPH - Ongkos Pulang & Hak PK/PP/PKB       : ${fmtIDR(s.travelCost + s.otherRights)}
5. Uang Pisah                                : ${fmtIDR(s.uangPisahAmount)}
--------------------------------------------------------------------
TOTAL HAK PHK BRUTO                          : ${fmtIDR(s.totalBruto)}
Estimasi PPh 21 Final Pesangon (PP 68/2009)  : - ${fmtIDR(s.pph21)}
ESTIMASI TERIMA BERSIH (NETTO)               : ${fmtIDR(s.totalNetto)}`;

  const htmlBody = esc(txt).replace(/\n/g, '<br>');
  const docHtml = `<!DOCTYPE html><html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>@page{size:A4;margin:2.5cm;}body{font-family:"Courier New",monospace;font-size:10.5pt;line-height:1.45;}</style></head><body>${htmlBody}</body></html>`;
  const blob = new Blob(['\ufeff', docHtml], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'Perhitungan_Pesangon_PHK.doc';
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Rincian perhitungan pesangon (.doc) berhasil diunduh');
}
