let keranjang = JSON.parse(localStorage.getItem("keranjang")) || [];

function tambahKeranjang(nama, harga, level) {
  keranjang.push({ nama, harga, level });
  localStorage.setItem("keranjang", JSON.stringify(keranjang));
  alert("Produk ditambahkan ke keranjang");
}

function hapusItem(index) {
  keranjang.splice(index, 1);
  localStorage.setItem("keranjang", JSON.stringify(keranjang));
  tampilKeranjang();
}

function tampilKeranjang() {
  let list = document.getElementById("listKeranjang");
  let total = 0;
  list.innerHTML = "";

  keranjang.forEach((item, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      ${item.nama} (${item.level}) - Rp ${item.harga}
      <button onclick="hapusItem(${index})">❌</button>
    `;
    list.appendChild(li);
    total += item.harga;
  });

  document.getElementById("total").textContent =
    "Total: Rp " + total;
}

function pesanWhatsApp() {
  if (keranjang.length === 0) {
    alert("Keranjang masih kosong");
    return;
  }

  let total = 0;
  let pesan = "Halo Dik Store, saya ingin pesan:%0A%0A";

  keranjang.forEach((item, i) => {
    pesan += `${i + 1}. ${item.nama} (${item.level}) - Rp ${item.harga}%0A`;
    total += item.harga;
  });

  pesan += `%0ATotal: Rp ${total}`;

  let nomorWA = "6283178015440"; // GANTI nomor kamu
  let link = `https://wa.me/${nomorWA}?text=${pesan}`;

  window.open(link, "_blank");
}

if (document.getElementById("listKeranjang")) {
  tampilKeranjang();
}
