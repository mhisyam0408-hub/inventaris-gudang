// Data awal
let barang = [{ nama: "Kardus", stok: 100 }, { nama: "Lakban", stok: 50 }];
let transaksi = [];

const el = id => document.getElementById(id);

// Menampilkan data sesuai peran
function tampilkan() {
  const peran = el("peran").value;
  el("formTransaksi").hidden = peran !== "staf";
  el("formBarang").hidden = peran !== "manajer";

  el("barang").innerHTML = barang
    .map((b, i) => `<option value="${i}">${b.nama}</option>`).join("");

  el("tabelStok").innerHTML = "<tr><th>Nama</th><th>Stok</th></tr>" +
    barang.map(b => `<tr><td>${b.nama}</td><td>${b.stok}</td></tr>`).join("");

  el("tabelTransaksi").innerHTML =
    "<tr><th>Barang</th><th>Jenis</th><th>Jumlah</th><th>Status</th></tr>" +
    transaksi.map((t, i) => `<tr>
      <td>${barang[t.id].nama}</td><td>${t.jenis}</td><td>${t.jumlah}</td>
      <td>${t.status}
      ${peran === "supervisor" && t.status === "Menunggu"
        ? `<button onclick="setujui(${i})">Setujui</button>
           <button onclick="tolak(${i})">Tolak</button>` : ""}
      </td></tr>`).join("");
}

// Staf: kirim transaksi
function kirim() {
  const jumlah = Number(el("jumlah").value);
  if (!Number.isInteger(jumlah) || jumlah < 1) return alert("Isi jumlah dengan benar");
  transaksi.push({ id: Number(el("barang").value), jenis: el("jenis").value,
                   jumlah, status: "Menunggu" });
  el("jumlah").value = "";
  tampilkan();
}

// Supervisor: setujui atau tolak
function setujui(i) {
  const t = transaksi[i], b = barang[t.id];
  if (t.jenis === "Keluar" && t.jumlah > b.stok) return alert("Stok tidak cukup");
  b.stok += t.jenis === "Masuk" ? t.jumlah : -t.jumlah;
  t.status = "Disetujui";
  tampilkan();
}

function tolak(i) {
  transaksi[i].status = "Ditolak";
  tampilkan();
}

// Manajer: tambah barang
function tambahBarang() {
  const nama = el("nama").value.trim();
  const stok = Number(el("stokAwal").value);
  if (!nama || el("stokAwal").value === "" || stok < 0) return alert("Data belum benar");
  barang.push({ nama, stok });
  el("nama").value = el("stokAwal").value = "";
  tampilkan();
}

el("peran").onchange = tampilkan;
tampilkan();