/**
 * Konfigurasi utama website Buya Hawariy.
 * Ubah nomor WhatsApp, harga bundling, atau tautan aplikasi di sini tanpa menyentuh HTML.
 */
window.SITE_CONFIG = {
  brandName: "Buya Hawariy",
  brandTagline: "Ekosistem Konten Dakwah Digital",
  domain: "https://buyahawariy.my.id",

  // Nomor WhatsApp tujuan order bundling & konsultasi (format internasional tanpa +)
  waNumber: "6282321614708",

  // Program Bundling Pro (Ayat Reels + DoaReels)
  bundle: {
    title: "Paket Bundling Pro (Ayat Reels + DoaReels)",
    promoPrice: 49000,
    normalPrice: 98000,
    badge: "Hemat 50% • Sekali Bayar",
    waMessage:
      "Assalamu'alaikum Buya Hawariy, saya mau ambil Program Bundling Pro (Ayat Reels + DoaReels) harga Rp 49.000 sekali bayar. Mohon info pembayarannya.",
  },

  // Tautan masing-masing aplikasi (untuk coba gratis / lihat detail)
  apps: {
    ayatreels: {
      name: "Ayat Reels",
      url: "https://ayatreels.biz.id/",
      trialLabel: "Coba Gratis Ayat Reels",
      waMessage:
        "Assalamu'alaikum Buya Hawariy, saya tertarik dengan Ayat Reels dan ingin bertanya seputar fitur / akses Pro.",
    },
    doareels: {
      name: "DoaReels",
      url: "https://doareels.biz.id/",
      trialLabel: "Coba Gratis DoaReels",
      waMessage:
        "Assalamu'alaikum Buya Hawariy, saya tertarik dengan DoaReels dan ingin bertanya seputar fitur / akses Pro.",
    },
  },

  // Pesan WhatsApp untuk konsultasi umum & floating button
  consultWaMessage:
    "Assalamu'alaikum Buya Hawariy, saya melihat website buyahawariy.my.id dan ingin konsultasi tentang paket bundling Ayat Reels + DoaReels.",
};
