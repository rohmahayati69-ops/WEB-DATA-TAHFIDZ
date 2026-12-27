// =========================================================================
// APP.JS — LOGIKA FRONTEND APLIKASI REKAP TAHFIDZ AL-QUR'AN
// SMP ISLAM NURUSSALAM AL-KHOIR SUKOHARJO
// =========================================================================

const STORAGE_KEYS = {
  LOGO: 'tahfidz_nurussalam_logo_v1',
  GAS_URL: 'tahfidz_nurussalam_gas_url_v1',
  DEMO_DB: 'tahfidz_nurussalam_demo_db_v1'
};

// Seed data demo (digunakan otomatis bila GAS_WEBAPP_URL belum diatur)
const SEED_DEMO_DB = {
  guru: [
    { ID_Guru: 'ADM01', Nama_Guru: 'Admin Tahfidz', Role: 'Admin', Username: 'admin', Password: '123456', Kelompok_Binaan: 'Semua Halaqah' },
    { ID_Guru: 'GRU01', Nama_Guru: 'Ustadz Ahmad Fauzi', Role: 'Guru', Username: 'ahmad', Password: '123456', Kelompok_Binaan: 'Halaqah Umar' },
    { ID_Guru: 'GRU02', Nama_Guru: 'Ustadzah Siti Aminah', Role: 'Guru', Username: 'siti', Password: '123456', Kelompok_Binaan: 'Halaqah Aisyah' }
  ],
  siswa: [
    { ID_Siswa: 'SIS001', Nama_Siswa: 'Aisyah Kautsar Kamila', Kelas_Halaqah: 'Halaqah Aisyah', ID_Guru: 'GRU02', Target_Juz: 30, No_WA_Ortu: '6281234567801', Kode_Akses: '12301', Status_Aktif: 'Aktif' },
    { ID_Siswa: 'SIS002', Nama_Siswa: 'Muhammad Falih Hafizh', Kelas_Halaqah: 'Halaqah Umar', ID_Guru: 'GRU01', Target_Juz: 30, No_WA_Ortu: '6281234567802', Kode_Akses: '12302', Status_Aktif: 'Aktif' },
    { ID_Siswa: 'SIS003', Nama_Siswa: 'Fatimah Nikmatul Izzati', Kelas_Halaqah: 'Halaqah Aisyah', ID_Guru: 'GRU02', Target_Juz: 30, No_WA_Ortu: '6281234567803', Kode_Akses: '12303', Status_Aktif: 'Aktif' },
    { ID_Siswa: 'SIS004', Nama_Siswa: 'Achmad Iqbal', Kelas_Halaqah: 'Halaqah Umar', ID_Guru: 'GRU01', Target_Juz: 29, No_WA_Ortu: '6281234567804', Kode_Akses: '12304', Status_Aktif: 'Aktif' },
    { ID_Siswa: 'SIS005', Nama_Siswa: 'Kinara Fadhilah Azzahra', Kelas_Halaqah: 'Halaqah Aisyah', ID_Guru: 'GRU02', Target_Juz: 30, No_WA_Ortu: '6281234567805', Kode_Akses: '12305', Status_Aktif: 'Aktif' }
  ],
  setoran: [
    { ID_Setoran: 'STR-20261227-001', Timestamp: '2026-12-27 07:30:00', Tanggal: getTodayISO(), ID_Siswa: 'SIS001', Nama_Siswa: 'Aisyah Kautsar Kamila', ID_Guru: 'GRU02', Status_Setor: 'Sudah Setor', Jenis_Setoran: 'Ziyadah', Juz: 30, Nama_Surat: "An-Naba'", Ayat_Awal: 1, Ayat_Akhir: 20, Jumlah_Ayat: 20, Nilai_Kelancaran: 92, Nilai_Tajwid: 90, Nilai_Makhraj: 88, Status_Kelulusan: 'Lulus', Catatan_Guru: "Bacaan lancar, pertahankan mad thabi'i", Status_WA: 'Terkirim' },
    { ID_Setoran: 'STR-20261227-002', Timestamp: '2026-12-27 07:45:00', Tanggal: getTodayISO(), ID_Siswa: 'SIS002', Nama_Siswa: 'Muhammad Falih Hafizh', ID_Guru: 'GRU01', Status_Setor: 'Sudah Setor', Jenis_Setoran: 'Ziyadah', Juz: 30, Nama_Surat: "An-Naba'", Ayat_Awal: 1, Ayat_Akhir: 15, Jumlah_Ayat: 15, Nilai_Kelancaran: 88, Nilai_Tajwid: 85, Nilai_Makhraj: 86, Status_Kelulusan: 'Lulus', Catatan_Guru: 'Perhatikan dengung ghunnah ayat 12', Status_WA: 'Belum' },
    { ID_Setoran: 'STR-20261227-003', Timestamp: '2026-12-27 08:00:00', Tanggal: getTodayISO(), ID_Siswa: 'SIS003', Nama_Siswa: 'Fatimah Nikmatul Izzati', ID_Guru: 'GRU02', Status_Setor: 'Sudah Setor', Jenis_Setoran: "Muraja'ah", Juz: 30, Nama_Surat: "An-Nazi'at", Ayat_Awal: 1, Ayat_Akhir: 25, Jumlah_Ayat: 25, Nilai_Kelancaran: 78, Nilai_Tajwid: 80, Nilai_Makhraj: 82, Status_Kelulusan: 'Ulang', Catatan_Guru: "Muraja'ah lagi ayat 18-22 besok", Status_WA: 'Belum' },
    { ID_Setoran: 'STR-20261227-004', Timestamp: '2026-12-27 08:15:00', Tanggal: getTodayISO(), ID_Siswa: 'SIS004', Nama_Siswa: 'Achmad Iqbal', ID_Guru: 'GRU01', Status_Setor: 'Sudah Setor', Jenis_Setoran: 'Ziyadah', Juz: 29, Nama_Surat: 'Al-Mulk', Ayat_Awal: 1, Ayat_Akhir: 10, Jumlah_Ayat: 10, Nilai_Kelancaran: 95, Nilai_Tajwid: 92, Nilai_Makhraj: 90, Status_Kelulusan: 'Lulus', Catatan_Guru: 'Mumtaz, makhraj sangat jelas', Status_WA: 'Terkirim' }
  ]
};

// State Aplikasi
let state = {
  user: null,         // { role: 'Admin'|'Guru'|'Ortu', data: {...} }
  siswa: [],
  setoran: [],
  masterAlQuran: DEFAULT_MASTER_ALQURAN
};

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getActiveGasUrl() {
  const saved = localStorage.getItem(STORAGE_KEYS.GAS_URL);
  return (saved !== null && saved.trim() !== '') ? saved.trim() : (APP_CONFIG.GAS_WEBAPP_URL || '').trim();
}

function loadDemoDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DEMO_DB);
    if (!raw) return JSON.parse(JSON.stringify(SEED_DEMO_DB));
    return JSON.parse(raw);
  } catch (e) {
    return JSON.parse(JSON.stringify(SEED_DEMO_DB));
  }
}

function saveDemoDB(db) {
  localStorage.setItem(STORAGE_KEYS.DEMO_DB, JSON.stringify(db));
}

// =========================================================================
// UTILITAS UI & BRANDING
// =========================================================================
function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  const div = document.createElement('div');
  div.className = `toast toast-${type}`;
  div.innerHTML = `<span>${escapeHtml(msg)}</span><button style="background:none;border:none;color:#fff;font-size:1.1rem;cursor:pointer;" onclick="this.parentElement.remove()">&times;</button>`;
  container.appendChild(div);
  setTimeout(() => div.remove(), 4200);
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function applyBranding() {
  const logoSrc = localStorage.getItem(STORAGE_KEYS.LOGO) || APP_CONFIG.DEFAULT_LOGO_URL;
  document.querySelectorAll('.school-logo-slot').forEach(slot => {
    slot.innerHTML = `<img src="${logoSrc}" alt="Logo SMP Islam Nurussalam Al-Khoir" style="width:100%;height:100%;object-fit:contain;" />`;
  });

  const gasUrl = getActiveGasUrl();
  const badge = document.getElementById('connection-status-badge');
  if (badge) {
    badge.textContent = gasUrl ? 'Terhubung Google Sheets (Online)' : 'Mode Demo (Lokal)';
  }
  const sheetLink = document.getElementById('link-open-sheet');
  if (sheetLink) sheetLink.href = APP_CONFIG.SPREADSHEET_URL;

  const gasInput = document.getElementById('setting-gas-url');
  if (gasInput) gasInput.value = gasUrl;

  const todayLbl = document.getElementById('today-date-label');
  if (todayLbl) {
    todayLbl.textContent = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
}

function handleUploadLogo(e) {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    showToast('Ukuran gambar logo maksimal 2 MB.', 'error');
    return;
  }
  const reader = new FileReader();
  reader.onload = ev => {
    localStorage.setItem(STORAGE_KEYS.LOGO, ev.target.result);
    applyBranding();
    showToast('Logo sekolah berhasil diperbarui!', 'success');
  };
  reader.readAsDataURL(file);
}

function resetDefaultLogo() {
  localStorage.removeItem(STORAGE_KEYS.LOGO);
  applyBranding();
  showToast('Logo dikembalikan ke logo resmi SMP Islam Nurussalam Al-Khoir.', 'info');
}

function saveGasUrlSetting() {
  const url = document.getElementById('setting-gas-url').value.trim();
  localStorage.setItem(STORAGE_KEYS.GAS_URL, url);
  applyBranding();
  showToast(url ? 'URL Google Apps Script disimpan. Klik Muat Ulang untuk sinkronisasi.' : 'URL dikosongkan (Mode Demo aktif).', 'success');
}

// =========================================================================
// KOMUNIKASI BACKEND (GOOGLE APPS SCRIPT / FALLBACK DEMO)
// =========================================================================
async function apiCall(action, payload = {}) {
  const gasUrl = getActiveGasUrl();

  // Jika URL Google Apps Script sudah diisi, kirim request ke backend GAS
  if (gasUrl) {
    const res = await fetch(gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action, ...payload })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.message || 'Terjadi kesalahan server.');
    return data;
  }

  // Fallback Mode Demo (LocalStorage)
  const db = loadDemoDB();
  if (action === 'loginGuru') {
    const found = db.guru.find(g => g.Username.toLowerCase() === payload.username.toLowerCase() && String(g.Password) === String(payload.password));
    if (!found) throw new Error('Username atau password tidak sesuai.');
    return { ok: true, guru: found };
  }
  if (action === 'loginOrtu') {
    const found = db.siswa.find(s => String(s.ID_Siswa).toLowerCase() === payload.idSiswa.toLowerCase() && String(s.Kode_Akses) === String(payload.kodeAkses));
    if (!found) throw new Error('ID Siswa atau Kode Akses tidak ditemukan.');
    const setoranAnak = db.setoran.filter(r => r.ID_Siswa === found.ID_Siswa);
    return { ok: true, siswa: found, setoran: setoranAnak };
  }
  if (action === 'getBootstrapData') {
    let siswaList = db.siswa;
    let setoranList = db.setoran;
    if (payload.role !== 'Admin' && payload.idGuru) {
      siswaList = db.siswa.filter(s => s.ID_Guru === payload.idGuru);
      const ids = siswaList.map(s => s.ID_Siswa);
      setoranList = db.setoran.filter(r => ids.includes(r.ID_Siswa));
    }
    return { ok: true, siswa: siswaList, setoran: setoranList, masterAlQuran: DEFAULT_MASTER_ALQURAN };
  }
  if (action === 'simpanSetoran') {
    const now = new Date();
    const id = 'STR-' + getTodayISO().replace(/-/g, '') + '-' + String(db.setoran.length + 1).padStart(3, '0');
    const rec = {
      ID_Setoran: id,
      Timestamp: now.toISOString().replace('T', ' ').slice(0, 19),
      Tanggal: getTodayISO(),
      ...payload.record,
      Jumlah_Ayat: Math.max(0, Number(payload.record.Ayat_Akhir) - Number(payload.record.Ayat_Awal) + 1),
      Status_WA: 'Belum'
    };
    db.setoran.unshift(rec);
    saveDemoDB(db);
    return { ok: true, record: rec };
  }
  if (action === 'updateStatusWA') {
    const idx = db.setoran.findIndex(r => r.ID_Setoran === payload.idSetoran);
    if (idx !== -1) {
      db.setoran[idx].Status_WA = 'Terkirim';
      saveDemoDB(db);
    }
    return { ok: true };
  }
  if (action === 'tambahSiswa') {
    db.siswa.push(payload.siswa);
    saveDemoDB(db);
    return { ok: true, siswa: payload.siswa };
  }
  throw new Error('Aksi tidak dikenali.');
}

// =========================================================================
// NAVIGASI LOGIN & LOGOUT
// =========================================================================
function switchLoginTab(tab) {
  document.getElementById('tab-login-guru').classList.toggle('active', tab === 'guru');
  document.getElementById('tab-login-ortu').classList.toggle('active', tab === 'ortu');
  document.getElementById('form-login-guru').classList.toggle('hidden', tab !== 'guru');
  document.getElementById('form-login-ortu').classList.toggle('hidden', tab !== 'ortu');
}

function fillDemoGuru() {
  document.getElementById('guru-username').value = 'admin';
  document.getElementById('guru-password').value = '123456';
}

function fillDemoOrtu() {
  document.getElementById('ortu-id-siswa').value = 'SIS001';
  document.getElementById('ortu-kode-akses').value = '12301';
}

async function handleLoginGuru(e) {
  e.preventDefault();
  const username = document.getElementById('guru-username').value.trim();
  const password = document.getElementById('guru-password').value.trim();
  const btn = document.getElementById('btn-submit-guru');
  btn.disabled = true;
  btn.textContent = 'Memverifikasi...';

  try {
    const res = await apiCall('loginGuru', { username, password });
    state.user = { role: res.guru.Role, data: res.guru };
    document.getElementById('active-user-name').textContent = res.guru.Nama_Guru;
    document.getElementById('active-user-role').textContent = `${res.guru.Role} • ${res.guru.Kelompok_Binaan}`;
    document.getElementById('topbar-halaqah-info').textContent = `Binaan: ${res.guru.Kelompok_Binaan}`;

    await refreshAllData();
    showView('view-dashboard');
    switchDashboardTab('input');
    showToast(`Selamat datang, ${res.guru.Nama_Guru}!`, 'success');
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Masuk Dashboard Tahfidz';
  }
}

async function handleLoginOrtu(e) {
  e.preventDefault();
  const idSiswa = document.getElementById('ortu-id-siswa').value.trim();
  const kodeAkses = document.getElementById('ortu-kode-akses').value.trim();

  try {
    const res = await apiCall('loginOrtu', { idSiswa, kodeAkses });
    state.user = { role: 'Ortu', data: res.siswa };
    state.siswa = [res.siswa];
    state.setoran = res.setoran || [];
    renderOrtuPortal();
    showView('view-ortu');
    showToast(`Menampilkan progres hafalan ${res.siswa.Nama_Siswa}`, 'success');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function handleLogout() {
  state.user = null;
  showView('view-login');
  showToast('Anda telah keluar dari aplikasi.', 'info');
}

function showView(viewId) {
  ['view-login', 'view-dashboard', 'view-ortu'].forEach(id => {
    document.getElementById(id).classList.toggle('hidden', id !== viewId);
  });
}

// =========================================================================
// DASHBOARD GURU / ADMIN
// =========================================================================
async function refreshAllData() {
  if (!state.user || state.user.role === 'Ortu') return;
  try {
    const res = await apiCall('getBootstrapData', {
      role: state.user.role,
      idGuru: state.user.data.ID_Guru
    });
    state.siswa = res.siswa || [];
    state.setoran = res.setoran || [];
    if (res.masterAlQuran && res.masterAlQuran.length > 0) {
      state.masterAlQuran = res.masterAlQuran;
    }
    populateSiswaDropdown();
    populateJuzDropdowns();
    populateSuratByJuz();
    updateStats();
    renderRiwayatTable();
    renderProgresTable();
    renderBelumSetorTable();
  } catch (err) {
    showToast('Gagal memuat data: ' + err.message, 'error');
  }
}

function switchDashboardTab(tab) {
  ['input', 'riwayat', 'progres', 'belum', 'pengaturan'].forEach(t => {
    document.getElementById(`panel-${t}`).classList.toggle('hidden', t !== tab);
    document.getElementById(`pill-${t}`).classList.toggle('active', t === tab);
  });
}

function populateSiswaDropdown() {
  const sel = document.getElementById('input-siswa');
  if (!sel) return;
  sel.innerHTML = state.siswa.map(s =>
    `<option value="${escapeHtml(s.ID_Siswa)}">${escapeHtml(s.Nama_Siswa)} — ${escapeHtml(s.Kelas_Halaqah)}</option>`
  ).join('');
}

function populateJuzDropdowns() {
  const juzNums = [...new Set(state.masterAlQuran.map(m => Number(m.juz)))].sort((a, b) => a - b);

  // 1. Dropdown Juz di Form Input Setoran (default ke Juz 30 bila belum dipilih)
  const inputJuz = document.getElementById('input-juz');
  if (inputJuz) {
    const prevVal = inputJuz.value || '30';
    inputJuz.innerHTML = juzNums.map(j => {
      const segs = state.masterAlQuran.filter(m => Number(m.juz) === j);
      const firstS = segs[0]?.nama || '';
      const lastS = segs[segs.length - 1]?.nama || '';
      const label = firstS === lastS ? `Juz ${j} — ${firstS}` : `Juz ${j} — ${firstS} s.d. ${lastS}`;
      return `<option value="${j}">${escapeHtml(label)}</option>`;
    }).join('');
    inputJuz.value = juzNums.includes(Number(prevVal)) ? prevVal : String(juzNums[juzNums.length - 1] || 30);
  }

  // 2. Dropdown Filter Juz di Riwayat Setoran
  const filterJuz = document.getElementById('filter-juz');
  if (filterJuz) {
    const prevF = filterJuz.value || 'ALL';
    filterJuz.innerHTML = `<option value="ALL">Semua Juz (1–30)</option>` +
      juzNums.map(j => `<option value="${j}">Juz ${j}</option>`).join('');
    filterJuz.value = prevF;
  }

  // 3. Dropdown Target Juz di Form Tambah Santri
  const targetJuz = document.getElementById('new-target-juz');
  if (targetJuz && targetJuz.tagName === 'SELECT') {
    const prevT = targetJuz.value || '30';
    targetJuz.innerHTML = juzNums.map(j => `<option value="${j}">Juz ${j}</option>`).join('');
    targetJuz.value = juzNums.includes(Number(prevT)) ? prevT : '30';
  }
}

function populateSuratByJuz() {
  const juzEl = document.getElementById('input-juz');
  const sel = document.getElementById('input-surat');
  if (!juzEl || !sel) return;
  const juz = Number(juzEl.value) || 30;
  const list = state.masterAlQuran.filter(m => Number(m.juz) === juz);
  sel.innerHTML = list.map(m =>
    `<option value="${escapeHtml(m.nama)}" data-min="${m.mulai}" data-max="${m.akhir}" data-total="${m.total}">${m.no}. ${escapeHtml(m.nama)} (Ayat ${m.mulai}–${m.akhir} • ${m.total} ayat)</option>`
  ).join('');
  updateAyatBounds(true);
}

function updateAyatBounds(resetValues = false) {
  const sel = document.getElementById('input-surat');
  const opt = sel && sel.options[sel.selectedIndex];
  if (!opt) return;
  const minAyat = Number(opt.dataset.min) || 1;
  const maxAyat = Number(opt.dataset.max) || 40;
  const totalInJuz = Number(opt.dataset.total) || (maxAyat - minAyat + 1);
  const juz = document.getElementById('input-juz')?.value || '';

  const infoEl = document.getElementById('max-ayat-info');
  if (infoEl) infoEl.textContent = `Ayat ${minAyat}–${maxAyat}`;
  const noteEl = document.getElementById('surah-juz-note');
  if (noteEl) noteEl.textContent = `${totalInJuz} ayat di Juz ${juz}`;

  const awal = document.getElementById('input-ayat-awal');
  const akhir = document.getElementById('input-ayat-akhir');
  awal.min = minAyat;
  awal.max = maxAyat;
  akhir.min = minAyat;
  akhir.max = maxAyat;

  if (resetValues || Number(awal.value) < minAyat || Number(awal.value) > maxAyat) {
    awal.value = minAyat;
  }
  if (resetValues || Number(akhir.value) < Number(awal.value) || Number(akhir.value) > maxAyat) {
    akhir.value = Math.min(minAyat + 9, maxAyat);
  }
  updateLiveAyatCount();
}

function updateLiveAyatCount() {
  const awal = Number(document.getElementById('input-ayat-awal')?.value) || 0;
  const akhir = Number(document.getElementById('input-ayat-akhir')?.value) || 0;
  const pill = document.getElementById('live-ayat-count');
  if (!pill) return;
  const jml = akhir >= awal && awal > 0 ? (akhir - awal + 1) : 0;
  pill.textContent = `${jml} ayat`;
}

function updateStats() {
  const today = getTodayISO();
  const setorHariIniIds = new Set(
    state.setoran.filter(r => String(r.Tanggal).slice(0, 10) === today && r.Status_Setor === 'Sudah Setor').map(r => r.ID_Siswa)
  );
  const totalAyatLulus = state.setoran
    .filter(r => r.Jenis_Setoran === 'Ziyadah' && r.Status_Kelulusan === 'Lulus')
    .reduce((sum, r) => sum + (Number(r.Jumlah_Ayat) || 0), 0);

  document.getElementById('stat-total-siswa').textContent = state.siswa.length;
  document.getElementById('stat-setor-hari-ini').textContent = setorHariIniIds.size;
  document.getElementById('stat-belum-setor').textContent = Math.max(0, state.siswa.length - setorHariIniIds.size);
  document.getElementById('stat-total-ayat').textContent = totalAyatLulus;
}

async function handleSimpanSetoran(e) {
  e.preventDefault();
  const idSiswa = document.getElementById('input-siswa').value;
  const siswaObj = state.siswa.find(s => s.ID_Siswa === idSiswa);
  if (!siswaObj) return;

  const ayatAwal = Number(document.getElementById('input-ayat-awal').value);
  const ayatAkhir = Number(document.getElementById('input-ayat-akhir').value);
  const suratSel = document.getElementById('input-surat');
  const suratOpt = suratSel.options[suratSel.selectedIndex];
  const minAyat = Number(suratOpt?.dataset.min) || 1;
  const maxAyat = Number(suratOpt?.dataset.max) || 286;

  if (ayatAwal < minAyat || ayatAkhir > maxAyat) {
    showToast(`Rentang ayat untuk surat ini di Juz tersebut adalah ${minAyat} sampai ${maxAyat}.`, 'error');
    return;
  }
  if (ayatAkhir < ayatAwal) {
    showToast('Ayat Akhir tidak boleh lebih kecil dari Ayat Awal.', 'error');
    return;
  }

  const record = {
    ID_Siswa: siswaObj.ID_Siswa,
    Nama_Siswa: siswaObj.Nama_Siswa,
    ID_Guru: state.user.data.ID_Guru,
    Status_Setor: document.getElementById('input-status-setor').value,
    Jenis_Setoran: document.getElementById('input-jenis').value,
    Juz: Number(document.getElementById('input-juz').value),
    Nama_Surat: document.getElementById('input-surat').value,
    Ayat_Awal: ayatAwal,
    Ayat_Akhir: ayatAkhir,
    Nilai_Kelancaran: Number(document.getElementById('input-kelancaran').value),
    Nilai_Tajwid: Number(document.getElementById('input-tajwid').value),
    Nilai_Makhraj: Number(document.getElementById('input-makhraj').value),
    Status_Kelulusan: document.getElementById('input-kelulusan').value,
    Catatan_Guru: document.getElementById('input-catatan').value.trim() || '-'
  };

  const btn = document.getElementById('btn-simpan-setoran');
  btn.disabled = true;
  btn.textContent = 'Menyimpan...';

  try {
    await apiCall('simpanSetoran', { record });
    await refreshAllData();
    document.getElementById('input-catatan').value = '';
    showToast(`Setoran ${siswaObj.Nama_Siswa} berhasil disimpan!`, 'success');
    switchDashboardTab('riwayat');
  } catch (err) {
    showToast('Gagal menyimpan: ' + err.message, 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Simpan Data Setoran';
  }
}

function renderRiwayatTable() {
  const tbody = document.getElementById('tbody-riwayat');
  const q = (document.getElementById('filter-search').value || '').toLowerCase();
  const fJuz = document.getElementById('filter-juz')?.value || 'ALL';
  const fJenis = document.getElementById('filter-jenis').value;
  const fLulus = document.getElementById('filter-lulus').value;

  const filtered = state.setoran.filter(r => {
    const matchText = (r.Nama_Siswa || '').toLowerCase().includes(q) || (r.Nama_Surat || '').toLowerCase().includes(q);
    const matchJuz = fJuz === 'ALL' || String(r.Juz) === String(fJuz);
    const matchJenis = fJenis === 'ALL' || r.Jenis_Setoran === fJenis;
    const matchLulus = fLulus === 'ALL' || r.Status_Kelulusan === fLulus;
    return matchText && matchJuz && matchJenis && matchLulus;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:28px; color:var(--slate-500);">Belum ada data setoran yang sesuai filter.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(r => {
    const jenisBadge = r.Jenis_Setoran === 'Ziyadah' ? 'badge-ziyadah' : 'badge-murajaah';
    const lulusBadge = r.Status_Kelulusan === 'Lulus' ? 'badge-lulus' : 'badge-ulang';
    const waStatus = r.Status_WA === 'Terkirim'
      ? `<span class="badge badge-sent" style="margin-left:4px;">✓</span>`
      : '';

    return `
      <tr>
        <td>${escapeHtml(String(r.Tanggal).slice(0, 10))}</td>
        <td><strong>${escapeHtml(r.Nama_Siswa)}</strong></td>
        <td><span class="badge ${jenisBadge}">${escapeHtml(r.Jenis_Setoran)}</span></td>
        <td>Juz ${r.Juz} • <strong>${escapeHtml(r.Nama_Surat)}</strong> (${r.Ayat_Awal}–${r.Ayat_Akhir})</td>
        <td>${r.Nilai_Kelancaran} / ${r.Nilai_Tajwid} / ${r.Nilai_Makhraj}</td>
        <td><span class="badge ${lulusBadge}">${escapeHtml(r.Status_Kelulusan)}</span></td>
        <td style="max-width:200px;">${escapeHtml(r.Catatan_Guru)}</td>
        <td>
          <button type="button" class="btn btn-wa" onclick="kirimLaporanWA('${escapeHtml(r.ID_Setoran)}')">
            Kirim WA
          </button>${waStatus}
        </td>
      </tr>
    `;
  }).join('');
}

async function kirimLaporanWA(idSetoran) {
  const rec = state.setoran.find(r => r.ID_Setoran === idSetoran);
  if (!rec) return;
  const siswaObj = state.siswa.find(s => s.ID_Siswa === rec.ID_Siswa);
  const noWa = siswaObj ? String(siswaObj.No_WA_Ortu).replace(/[^0-9]/g, '') : '';

  if (!noWa) {
    showToast('Nomor WhatsApp orang tua belum diisi di Data_Siswa.', 'error');
    return;
  }

  const pesan =
`Assalamu'alaikum Wr. Wb.
*LAPORAN SETORAN TAHFIDZ AL-QUR'AN*
*SMP Islam Nurussalam Al-Khoir Sukoharjo*

Nama Santri : *${rec.Nama_Siswa}*
Tanggal : ${String(rec.Tanggal).slice(0, 10)}
Jenis Setoran : ${rec.Jenis_Setoran}
Hafalan : Juz ${rec.Juz} — QS. ${rec.Nama_Surat} (Ayat ${rec.Ayat_Awal}–${rec.Ayat_Akhir})
Nilai : Kelancaran ${rec.Nilai_Kelancaran} | Tajwid ${rec.Nilai_Tajwid} | Makhraj ${rec.Nilai_Makhraj}
Status : *${rec.Status_Kelulusan}*
Catatan Guru : ${rec.Catatan_Guru}

Semoga Allah mudahkan ananda dalam menjaga hafalan Al-Qur'an. Aamiin.
Wassalamu'alaikum Wr. Wb.`;

  window.open(`https://wa.me/${noWa}?text=${encodeURIComponent(pesan)}`, '_blank');

  try {
    await apiCall('updateStatusWA', { idSetoran });
    rec.Status_WA = 'Terkirim';
    renderRiwayatTable();
    showToast('WhatsApp dibuka & status ditandai Terkirim.', 'success');
  } catch (e) {
    console.warn(e);
  }
}

function getStudentProgress(siswaObj) {
  const mySetoran = state.setoran.filter(r => r.ID_Siswa === siswaObj.ID_Siswa);
  const lulusZiyadah = mySetoran.filter(r => r.Jenis_Setoran === 'Ziyadah' && r.Status_Kelulusan === 'Lulus');
  const totalAyat = lulusZiyadah.reduce((acc, r) => acc + (Number(r.Jumlah_Ayat) || 0), 0);

  const targetAyatJuz = state.masterAlQuran
    .filter(m => Number(m.juz) === Number(siswaObj.Target_Juz))
    .reduce((acc, m) => acc + Number(m.total), 0) || 564;

  const pct = Math.min(100, Math.round((totalAyat / targetAyatJuz) * 1000) / 10);
  const lastLulus = mySetoran.find(r => r.Status_Kelulusan === 'Lulus');
  const avg = mySetoran.length > 0
    ? (mySetoran.reduce((acc, r) => acc + ((Number(r.Nilai_Kelancaran) + Number(r.Nilai_Tajwid) + Number(r.Nilai_Makhraj)) / 3), 0) / mySetoran.length).toFixed(1)
    : '0.0';

  return {
    totalSetor: mySetoran.length,
    totalAyat,
    pct,
    lastText: lastLulus ? `${lastLulus.Nama_Surat} : ${lastLulus.Ayat_Akhir}` : '-',
    avg,
    history: mySetoran
  };
}

function renderProgresTable() {
  const tbody = document.getElementById('tbody-progres');
  tbody.innerHTML = state.siswa.map(s => {
    const p = getStudentProgress(s);
    return `
      <tr>
        <td><code>${escapeHtml(s.ID_Siswa)}</code></td>
        <td><strong>${escapeHtml(s.Nama_Siswa)}</strong></td>
        <td>${escapeHtml(s.Kelas_Halaqah)}</td>
        <td>Juz ${s.Target_Juz}</td>
        <td><strong>${p.totalAyat}</strong> ayat</td>
        <td>${escapeHtml(p.lastText)}</td>
        <td style="min-width:140px;">
          <div style="font-size:0.78rem; font-weight:800; color:var(--emerald-800);">${p.pct}%</div>
          <div class="progress-track"><div class="progress-fill" style="width:${p.pct}%"></div></div>
        </td>
        <td><strong>${p.avg}</strong></td>
        <td>
          <button type="button" class="btn btn-outline" style="padding:6px 10px; font-size:0.76rem;" onclick="openRaporModal('${escapeHtml(s.ID_Siswa)}')">
            Cetak Rapor
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function renderBelumSetorTable() {
  const today = getTodayISO();
  const sudahIds = new Set(
    state.setoran.filter(r => String(r.Tanggal).slice(0, 10) === today && r.Status_Setor === 'Sudah Setor').map(r => r.ID_Siswa)
  );
  const belum = state.siswa.filter(s => !sudahIds.has(s.ID_Siswa));
  const tbody = document.getElementById('tbody-belum-setor');

  if (belum.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:28px; color:var(--emerald-700); font-weight:700;">Alhamdulillah! Seluruh santri sudah menyetor hafalan hari ini.</td></tr>`;
    return;
  }

  tbody.innerHTML = belum.map(s => `
    <tr>
      <td><code>${escapeHtml(s.ID_Siswa)}</code></td>
      <td><strong>${escapeHtml(s.Nama_Siswa)}</strong></td>
      <td>${escapeHtml(s.Kelas_Halaqah)}</td>
      <td>Juz ${s.Target_Juz}</td>
      <td>
        <button type="button" class="btn btn-primary" style="padding:6px 12px; font-size:0.78rem;" onclick="quickSelectSiswa('${escapeHtml(s.ID_Siswa)}')">
          Catat Setoran
        </button>
      </td>
    </tr>
  `).join('');
}

function quickSelectSiswa(idSiswa) {
  document.getElementById('input-siswa').value = idSiswa;
  switchDashboardTab('input');
}

async function handleTambahSiswa(e) {
  e.preventDefault();
  const siswa = {
    ID_Siswa: document.getElementById('new-id-siswa').value.trim(),
    Nama_Siswa: document.getElementById('new-nama-siswa').value.trim(),
    Kelas_Halaqah: document.getElementById('new-kelas').value.trim(),
    ID_Guru: state.user.data.ID_Guru,
    Target_Juz: Number(document.getElementById('new-target-juz').value),
    No_WA_Ortu: document.getElementById('new-wa-ortu').value.trim(),
    Kode_Akses: document.getElementById('new-kode-akses').value.trim(),
    Status_Aktif: 'Aktif'
  };
  try {
    await apiCall('tambahSiswa', { siswa });
    await refreshAllData();
    e.target.reset();
    showToast(`Santri ${siswa.Nama_Siswa} berhasil ditambahkan!`, 'success');
  } catch (err) {
    showToast('Gagal menambah santri: ' + err.message, 'error');
  }
}

// =========================================================================
// PORTAL ORANG TUA & CETAK KARTU KENDALI (RAPOR)
// =========================================================================
function renderOrtuPortal() {
  const s = state.user.data;
  const p = getStudentProgress(s);

  document.getElementById('ortu-summary-card').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
      <div>
        <div class="badge badge-lulus" style="margin-bottom:6px;">${escapeHtml(s.Kelas_Halaqah)} • Target Juz ${s.Target_Juz}</div>
        <h2 style="font-size:1.4rem; font-weight:800; color:var(--emerald-950);">${escapeHtml(s.Nama_Siswa)}</h2>
        <p style="font-size:0.86rem; color:var(--slate-500);">ID Siswa: <strong>${escapeHtml(s.ID_Siswa)}</strong> • Capaian Terakhir: <strong>${escapeHtml(p.lastText)}</strong></p>
      </div>
      <div style="min-width:220px;">
        <div style="display:flex; justify-content:space-between; font-size:0.84rem; font-weight:800;">
          <span>Progres Target Juz ${s.Target_Juz}</span>
          <span style="color:var(--emerald-700);">${p.pct}% (${p.totalAyat} ayat)</span>
        </div>
        <div class="progress-track" style="height:12px;"><div class="progress-fill" style="width:${p.pct}%"></div></div>
        <div style="font-size:0.78rem; color:var(--slate-500); margin-top:6px;">Rata-rata Nilai: <strong>${p.avg}</strong> dari ${p.totalSetor} kali setoran</div>
      </div>
    </div>
  `;

  const tbody = document.getElementById('tbody-ortu-riwayat');
  if (p.history.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:24px; color:var(--slate-500);">Belum ada catatan setoran.</td></tr>`;
    return;
  }
  tbody.innerHTML = p.history.map(r => `
    <tr>
      <td>${escapeHtml(String(r.Tanggal).slice(0, 10))}</td>
      <td><span class="badge ${r.Jenis_Setoran === 'Ziyadah' ? 'badge-ziyadah' : 'badge-murajaah'}">${escapeHtml(r.Jenis_Setoran)}</span></td>
      <td>Juz ${r.Juz} — <strong>${escapeHtml(r.Nama_Surat)}</strong></td>
      <td>Ayat ${r.Ayat_Awal}–${r.Ayat_Akhir}</td>
      <td>${r.Nilai_Kelancaran} / ${r.Nilai_Tajwid} / ${r.Nilai_Makhraj}</td>
      <td><span class="badge ${r.Status_Kelulusan === 'Lulus' ? 'badge-lulus' : 'badge-ulang'}">${escapeHtml(r.Status_Kelulusan)}</span></td>
      <td>${escapeHtml(r.Catatan_Guru)}</td>
    </tr>
  `).join('');
}

function openCurrentOrtuRapor() {
  if (state.user && state.user.role === 'Ortu') {
    openRaporModal(state.user.data.ID_Siswa);
  }
}

function openRaporModal(idSiswa) {
  const s = state.siswa.find(x => x.ID_Siswa === idSiswa);
  if (!s) return;
  const p = getStudentProgress(s);
  const logoSrc = localStorage.getItem(STORAGE_KEYS.LOGO) || APP_CONFIG.DEFAULT_LOGO_URL;
  const logoHtml = `<img src="${logoSrc}" alt="Logo Sekolah" style="width:68px;height:68px;object-fit:contain;" />`;

  document.getElementById('printable-rapor-area').innerHTML = `
    <div class="rapor-header">
      ${logoHtml}
      <div>
        <div style="font-size:0.78rem; font-weight:700; color:var(--emerald-700); letter-spacing:1px;">KARTU KENDALI &amp; LAPORAN HAFALAN TAHFIDZ AL-QUR'AN</div>
        <h2 style="font-size:1.3rem; font-weight:800; color:var(--emerald-950);">${APP_CONFIG.SCHOOL_NAME}</h2>
        <div style="font-size:0.8rem; color:var(--slate-500);">${APP_CONFIG.SCHOOL_SUBTITLE} • ${APP_CONFIG.ACADEMIC_YEAR}</div>
      </div>
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; background:#f8fafc; padding:14px; border-radius:12px; border:1px solid #e2e8f0; font-size:0.85rem; margin-bottom:16px;">
      <div>Nama Santri : <strong>${escapeHtml(s.Nama_Siswa)}</strong></div>
      <div>ID / NISN : <strong>${escapeHtml(s.ID_Siswa)}</strong></div>
      <div>Kelas / Halaqah : <strong>${escapeHtml(s.Kelas_Halaqah)}</strong></div>
      <div>Target Hafalan : <strong>Juz ${s.Target_Juz} (${p.pct}% selesai)</strong></div>
      <div>Total Ayat Lulus : <strong>${p.totalAyat} Ayat</strong></div>
      <div>Rata-Rata Nilai : <strong>${p.avg}</strong></div>
    </div>

    <table style="border:1px solid #cbd5e1;">
      <thead>
        <tr>
          <th>Tanggal</th>
          <th>Jenis</th>
          <th>Juz / Surat</th>
          <th>Ayat</th>
          <th>K / T / M</th>
          <th>Status</th>
          <th>Catatan</th>
        </tr>
      </thead>
      <tbody>
        ${p.history.length ? p.history.map(r => `
          <tr>
            <td>${escapeHtml(String(r.Tanggal).slice(0, 10))}</td>
            <td>${escapeHtml(r.Jenis_Setoran)}</td>
            <td>Juz ${r.Juz} • ${escapeHtml(r.Nama_Surat)}</td>
            <td>${r.Ayat_Awal}–${r.Ayat_Akhir}</td>
            <td>${r.Nilai_Kelancaran}/${r.Nilai_Tajwid}/${r.Nilai_Makhraj}</td>
            <td><strong>${escapeHtml(r.Status_Kelulusan)}</strong></td>
            <td>${escapeHtml(r.Catatan_Guru)}</td>
          </tr>
        `).join('') : '<tr><td colspan="7" style="text-align:center;">Belum ada riwayat setoran.</td></tr>'}
      </tbody>
    </table>

    <div style="margin-top:28px; display:flex; justify-content:space-between; font-size:0.82rem; padding:0 16px;">
      <div style="text-align:center;">
        <div>Mengetahui,<br/>Orang Tua / Wali Murid</div>
        <div style="margin-top:52px; border-top:1px solid #334155; padding-top:4px;">( ................................ )</div>
      </div>
      <div style="text-align:center;">
        <div>Sukoharjo, ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}<br/>Pembimbing Tahfidz</div>
        <div style="margin-top:52px; border-top:1px solid #334155; padding-top:4px;">( ................................ )</div>
      </div>
    </div>
  `;
  document.getElementById('modal-rapor').classList.remove('hidden');
}

function closeRaporModal() {
  document.getElementById('modal-rapor').classList.add('hidden');
}

// Inisialisasi saat halaman siap
window.addEventListener('DOMContentLoaded', () => {
  applyBranding();
  populateJuzDropdowns();
  populateSuratByJuz();
});
