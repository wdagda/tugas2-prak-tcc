// Ganti ini jika backend berjalan di port/host berbeda
const API_URL = 'http://localhost:3000/api/catatan';

// ========================
// AMBIL & TAMPILKAN CATATAN
// ========================
async function ambilCatatan() {
  const container = document.getElementById('list-catatan');
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    if (data.length === 0) {
      container.innerHTML = '<p class="empty-state">📭 Belum ada catatan. Tambahkan catatan pertamamu!</p>';
      return;
    }

    container.innerHTML = data.map(catatan => `
      <div class="catatan-card">
        <h3>${escapeHtml(catatan.judul)}</h3>
        <p>${escapeHtml(catatan.isi)}</p>
        <small>🕐 ${formatTanggal(catatan.tanggal_dibuat)}</small>
        <div class="card-actions">
          <button class="btn-edit" onclick="mulaiEdit(${catatan.id}, '${escapeJs(catatan.judul)}', '${escapeJs(catatan.isi)}')">✏️ Edit</button>
          <button class="btn-hapus" onclick="hapusCatatan(${catatan.id})">🗑️ Hapus</button>
        </div>
      </div>
    `).join('');

  } catch (err) {
    container.innerHTML = '<p class="empty-state">❌ Gagal memuat catatan. Pastikan backend berjalan.</p>';
  }
}

// ========================
// TAMBAH / EDIT CATATAN
// ========================
async function simpanCatatan() {
  const id = document.getElementById('edit-id').value;
  const judul = document.getElementById('judul').value.trim();
  const isi = document.getElementById('isi').value.trim();

  if (!judul || !isi) {
    alert('⚠️ Judul dan isi tidak boleh kosong!');
    return;
  }

  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_URL}/${id}` : API_URL;

  try {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ judul, isi })
    });

    if (res.ok) {
      resetForm();
      ambilCatatan();
    } else {
      alert('❌ Gagal menyimpan catatan.');
    }
  } catch (err) {
    alert('❌ Tidak dapat terhubung ke server.');
  }
}

// ========================
// EDIT (isi form)
// ========================
function mulaiEdit(id, judul, isi) {
  document.getElementById('edit-id').value = id;
  document.getElementById('judul').value = judul;
  document.getElementById('isi').value = isi;
  document.getElementById('form-title').textContent = '✏️ Edit Catatan';
  document.getElementById('btn-batal').style.display = 'inline-block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function batalEdit() {
  resetForm();
}

function resetForm() {
  document.getElementById('edit-id').value = '';
  document.getElementById('judul').value = '';
  document.getElementById('isi').value = '';
  document.getElementById('form-title').textContent = 'Tambah Catatan Baru';
  document.getElementById('btn-batal').style.display = 'none';
}

// ========================
// HAPUS CATATAN
// ========================
async function hapusCatatan(id) {
  if (!confirm('🗑️ Yakin ingin menghapus catatan ini?')) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (res.ok) {
      ambilCatatan();
    } else {
      alert('❌ Gagal menghapus catatan.');
    }
  } catch (err) {
    alert('❌ Tidak dapat terhubung ke server.');
  }
}

// ========================
// HELPER
// ========================
function formatTanggal(iso) {
  const d = new Date(iso);
  return d.toLocaleString('id-ID', {
    day: '2-digit', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeJs(str) {
  return String(str).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n');
}

// Muat catatan saat halaman dibuka
ambilCatatan();