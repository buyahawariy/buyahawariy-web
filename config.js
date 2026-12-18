/**
 * Konfigurasi utama website Buya Hawariy.
 * Ubah nomor WhatsApp, harga bundling, atau tautan aplikasi di sini tanpa menyentuh HTML.
 */
window.SITE_CONFIG = {
  brandName: "Buya Hawariy",
  brandTagline: "Ekosistem Kreator Konten Dakwah",
  domain: "https://buyahawariy.my.id",

  // Nomor WhatsApp tujuan order bundling & konsultasi (format internasional tanpa +)
  waNumber: "6282321614708",

  // Program Bundling Pro (Ayat Reels + DoaReels)
  bundle: {
    title: "Bundling Pro Ramadhan (Ayat Reels + DoaReels)",
    promoPrice: 49000,
    normalPrice: 98000,
    badge: "Hemat 50% • Sekali Bayar",
    waMessage:
      "Assalamu'alaikum Buya Hawariy, saya mau ambil Paket Bundling Pro (Ayat Reels + DoaReels) harga Rp 49.000 sekali bayar untuk persiapan konten. Mohon info pembayarannya.",
  },

  // Tautan masing-masing aplikasi (untuk coba gratis / lihat detail)
  apps: {
    ayatreels: {
      name: "Ayat Reels",
      url: "https://ayatreels.biz.id/",
    },
    doareels: {
      name: "DoaReels",
      url: "https://doareels.biz.id/",
    },
  },

  // Pesan WhatsApp untuk konsultasi umum
  consultWaMessage:
    "Assalamu'alaikum Buya Hawariy, saya lihat web buyahawariy.my.id dan ingin tanya-tanya soal bundling Ayat Reels + DoaReels.",
};
