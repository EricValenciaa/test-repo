const pilihMenu = document.getElementById("menu");
const inputJumlah = document.getElementById("jumlah");
const tombolTambah = document.getElementById("tombol-tambah");
const daftarPesanan = document.getElementById("daftar-pesanan");
const teksTotal = document.getElementById("total");

function formatRupiah(angka) {
  return angka.toLocaleString("id-ID");
}

let total = 0;

tombolTambah.addEventListener("click", function () {
  const namaMenu = pilihMenu.options[pilihMenu.selectedIndex].text;
  const harga = Number(pilihMenu.value);
  const jumlah = Number(inputJumlah.value);
  const subtotal = harga * jumlah;

  const item = document.createElement("li");

  const teksItem = document.createElement("span");
  teksItem.textContent =
    namaMenu + " x" + jumlah + " = Rp " + formatRupiah(subtotal);

  const tombolHapus = document.createElement("button");
  tombolHapus.type = "button";
  tombolHapus.textContent = "Hapus";

  tombolHapus.addEventListener("click", function () {
    total = total - subtotal;
    teksTotal.textContent = formatRupiah(total);
    item.remove();
  });

  item.appendChild(teksItem);
  item.appendChild(tombolHapus);
  daftarPesanan.appendChild(item);

  total = total + subtotal;
  teksTotal.textContent = formatRupiah(total);
});
