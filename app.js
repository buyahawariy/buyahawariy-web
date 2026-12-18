(function () {
  const cfg = window.SITE_CONFIG || {};
  const waNum = String(cfg.waNumber || "6282321614708").replace(/\D/g, "");
  const bundle = cfg.bundle || { promoPrice: 49000, normalPrice: 98000, waMessage: "" };

  const formatRupiah = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");
  const waLink = (text) => `https://wa.me/${waNum}?text=${encodeURIComponent(text)}`;

  // 1. Hidrasi harga & link WhatsApp
  let selectedRole = "Konten Kreator";
  const updateBundleLinks = () => {
    const promoTxt = formatRupiah(bundle.promoPrice);
    const normalTxt = formatRupiah(bundle.normalPrice);
    document.querySelectorAll("[data-bundle-promo]").forEach((el) => (el.textContent = promoTxt));
    document.querySelectorAll("[data-bundle-normal]").forEach((el) => (el.textContent = normalTxt));

    const baseMsg =
      bundle.waMessage ||
      `Assalamu'alaikum Buya Hawariy, saya mau ambil Paket Bundling Pro (Ayat Reels + DoaReels) harga ${promoTxt} sekali bayar.`;
    const href = waLink(`${baseMsg} Profil saya: ${selectedRole}.`);
    document.querySelectorAll("[data-wa-bundle]").forEach((el) => (el.href = href));
  };

  document.querySelectorAll("[data-wa-consult]").forEach((el) => {
    el.href = waLink(
      cfg.consultWaMessage || "Assalamu'alaikum Buya Hawariy, saya ingin konsultasi tentang bundling Ayat Reels + DoaReels."
    );
  });

  if (cfg.apps?.ayatreels?.url) {
    document.querySelectorAll("[data-link-ayat]").forEach((el) => (el.href = cfg.apps.ayatreels.url));
  }
  if (cfg.apps?.doareels?.url) {
    document.querySelectorAll("[data-link-doa]").forEach((el) => (el.href = cfg.apps.doareels.url));
  }

  document.querySelectorAll("[data-role]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-role]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      selectedRole = btn.dataset.role || "Konten Kreator";
      updateBundleLinks();
    });
  });

  updateBundleLinks();

  // 2. Showcase 3 Mode Konten di Hero
  const deckTitle = document.getElementById("deckTitle");
  const deckDesc = document.getElementById("deckDesc");
  const doaQuick = document.getElementById("doaQuick");
  const panes = {
    ayat: document.getElementById("paneAyat"),
    doa: document.getElementById("paneDoa"),
    carousel: document.getElementById("paneCarousel"),
  };

  const deckCopy = {
    ayat: {
      title: "Murotal + Kata Menyala",
      desc: "Pilih surah, ayat & qari. Teks Arab dan terjemahan Kemenag otomatis sinkron.",
    },
    doa: {
      title: "Video Doa Personal",
      desc: "210 doa siap pakai, bisa tulis nama orang tersayang, kualitas 1080p tanpa watermark.",
    },
    carousel: {
      title: "Carousel Ayat PNG",
      desc: "Ekspor hingga 20 ayat jadi gambar 1080×1920 untuk feed Instagram sekali klik.",
    },
  };

  document.querySelectorAll("[data-deck-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.deckMode;
      const meta = deckCopy[mode];
      if (!meta) return;

      document.querySelectorAll("[data-deck-mode]").forEach((b) => {
        const active = b.dataset.deckMode === mode;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });

      Object.entries(panes).forEach(([k, el]) => {
        if (el) el.hidden = k !== mode;
      });
      if (deckTitle) deckTitle.textContent = meta.title;
      if (deckDesc) deckDesc.textContent = meta.desc;
      if (doaQuick) doaQuick.hidden = mode !== "doa";
    });
  });

  // Animasi kata menyala
  const words = document.querySelectorAll("#simAr span");
  if (words.length) {
    let idx = 0;
    setInterval(() => {
      words.forEach((w, i) => w.classList.toggle("lit", i <= idx));
      idx = (idx + 1) % words.length;
    }, 700);
  }

  // Switcher tema DoaReels
  const doaImg = document.getElementById("doaImg");
  const doaMap = {
    puasa: { src: "assets/img/v-puasa.webp", alt: "Contoh video doa buka puasa" },
    pagi: { src: "assets/img/v-pagi.webp", alt: "Contoh video doa bangun tidur" },
    ortu: { src: "assets/img/v-ortu.webp", alt: "Contoh video doa untuk ayah dan ibu" },
    hujan: { src: "assets/img/v-hujan.webp", alt: "Contoh video doa ketika turun hujan" },
  };
  document.querySelectorAll("[data-doa-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.doaTheme;
      if (!doaMap[key] || !doaImg) return;
      document.querySelectorAll("[data-doa-theme]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      doaImg.src = doaMap[key].src;
      doaImg.alt = doaMap[key].alt;
    });
  });

  // 3. Modal Video YouTube Shorts
  const modal = document.getElementById("ytModal");
  const frame = document.getElementById("ytFrame");
  const closeModal = () => {
    if (!modal || !frame) return;
    modal.hidden = true;
    frame.src = "";
  };

  document.querySelectorAll("[data-yt-id]").forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.dataset.ytId;
      if (!id || !modal || !frame) return;
      frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&playsinline=1&rel=0`;
      modal.hidden = false;
    });
  });

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest("[data-modal-close]")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  // 4. Pop-up Promo Bundling (otomatis 1x sehari setelah 2.8 detik, atau dibuka dari topbar)
  const promoDlg = document.getElementById("promoDialog");
  const openPromoBtn = document.getElementById("openPromoBtn");
  const PROMO_KEY = "bh-promo-seen";
  const today = new Date().toDateString();

  const openPromo = () => {
    if (!promoDlg || typeof promoDlg.showModal !== "function" || promoDlg.open) return;
    promoDlg.showModal();
  };

  if (promoDlg) {
    promoDlg.addEventListener("click", (e) => {
      if (e.target === promoDlg || e.target.closest("[data-promo-close]")) {
        promoDlg.close();
      }
    });

    if (openPromoBtn) {
      openPromoBtn.addEventListener("click", openPromo);
    }

    let seenToday = false;
    try {
      seenToday = localStorage.getItem(PROMO_KEY) === today;
    } catch {}

    if (!seenToday) {
      setTimeout(() => {
        if (modal && !modal.hidden) return;
        openPromo();
        try {
          localStorage.setItem(PROMO_KEY, today);
        } catch {}
      }, 2800);
    }
  }
})();
