const pilihMenu = document.getElementById("menu");
const inputJumlah = document.getElementById("jumlah");
const tombolTambah = document.getElementById("tombol-tambah");
const daftarPesanan = document.getElementById("daftar-pesanan");
const teksTotal = document.getElementById("total");

let total = 0;

tombolTambah.addEventListener("click", function () {
  const namaMenu = pilihMenu.options[pilihMenu.selectedIndex].text;
  const harga = Number(pilihMenu.value);
  const jumlah = Number(inputJumlah.value);
  const subtotal = harga * jumlah;

  const item = document.createElement("li");
  item.textContent = namaMenu + " x" + jumlah + " = Rp " + subtotal;
  daftarPesanan.appendChild(item);

  total = total + subtotal;
  teksTotal.textContent = total;
});
