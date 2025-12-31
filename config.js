const CONFIG = {
  namaToko: "Dik Store",
  nomorWhatsApp: "6281234567890", // ganti pakai nomor kamu (tanpa +)
  mataUang: "Rp",

  pesanWhatsApp: function (keranjang, total) {
    let pesan = `Halo ${this.namaToko}, saya ingin pesan:%0A%0A`;

    keranjang.forEach((item, index) => {
      pesan += `${index + 1}. ${item.nama} (${item.level}) - ${this.mataUang} ${item.harga}%0A`;
    });

    pesan += `%0ATotal: ${this.mataUang} ${total}%0A%0ATerima kasih`;
    return pesan;
  }
};



