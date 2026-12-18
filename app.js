(function () {
  const cfg = window.SITE_CONFIG || {};
  const waNum = String(cfg.waNumber || "6282321614708").replace(/\D/g, "");
  const bundle = cfg.bundle || { promoPrice: 49000, normalPrice: 98000, waMessage: "" };

  const formatRupiah = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");
  const waLink = (text) => `https://wa.me/${waNum}?text=${encodeURIComponent(text)}`;

  // 1. Hidrasi harga & tautan WhatsApp / app
  let selectedRole = "Konten Kreator";
  const updateBundleLinks = () => {
    const promoTxt = formatRupiah(bundle.promoPrice);
    const normalTxt = formatRupiah(bundle.normalPrice);
    document.querySelectorAll("[data-bundle-promo]").forEach((el) => {
      el.textContent = promoTxt;
    });
    document.querySelectorAll("[data-bundle-normal]").forEach((el) => {
      el.textContent = normalTxt;
    });

    const baseMsg =
      bundle.waMessage ||
      `Assalamu'alaikum Buya Hawariy, saya mau ambil Paket Bundling Pro (Ayat Reels + DoaReels) harga ${promoTxt} sekali bayar.`;
    const href = waLink(`${baseMsg} Profil saya: ${selectedRole}.`);
    document.querySelectorAll("[data-wa-bundle]").forEach((el) => {
      el.href = href;
    });
  };

  document.querySelectorAll("[data-wa-consult]").forEach((el) => {
    el.href = waLink(
      cfg.consultWaMessage || "Assalamu'alaikum Buya Hawariy, saya ingin konsultasi tentang bundling Ayat Reels + DoaReels."
    );
  });

  if (cfg.apps?.ayatreels?.url) {
    document.querySelectorAll("[data-link-ayat]").forEach((el) => {
      el.href = cfg.apps.ayatreels.url;
    });
  }
  if (cfg.apps?.doareels?.url) {
    document.querySelectorAll("[data-link-doa]").forEach((el) => {
      el.href = cfg.apps.doareels.url;
    });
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

  // 2. Interactive Creator Deck di Hero (3 mode: Murotal, Doa, Carousel)
  const miniScreen = document.getElementById("miniScreen");
  const deckTitle = document.getElementById("deckTitle");
  const deckDesc = document.getElementById("deckDesc");
  const deckTag = document.getElementById("deckTag");
  const doaQuick = document.getElementById("doaQuick");
  const panes = {
    ayat: document.getElementById("paneAyat"),
    doa: document.getElementById("paneDoa"),
    carousel: document.getElementById("paneCarousel"),
  };

  const deckCopy = {
    ayat: {
      tag: "Ayat Reels • 2 Menit Jadi",
      title: "Video Murotal + Kata Menyala",
      desc: "Pilih surah, ayat, dan dari 37 qari. Teks Arab dan terjemahan Kemenag RI ikut bergerak otomatis.",
      cls: "",
    },
    doa: {
      tag: "DoaReels • 1 Menit Jadi",
      title: "Video Doa Personal & Ber-audio",
      desc: "Pilih dari 210 doa (buka puasa, sahur, doa orang tua), tulis nama penerima, langsung unduh 1080p.",
      cls: "is-doa",
    },
    carousel: {
      tag: "Ayat Reels Pro • Mode Gambar",
      title: "Poster & Carousel Ayat PNG",
      desc: "Ekspor hingga 20 ayat sekaligus jadi gambar 1080×1920 untuk feed Instagram & Story tanpa edit ulang.",
      cls: "is-carousel",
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
      if (miniScreen) miniScreen.className = "mini-screen" + (meta.cls ? " " + meta.cls : "");
      if (deckTitle) deckTitle.textContent = meta.title;
      if (deckDesc) deckDesc.textContent = meta.desc;
      if (deckTag) deckTag.textContent = meta.tag;
      if (doaQuick) doaQuick.hidden = mode !== "doa";
    });
  });

  // Animasi kata menyala di simulasi Ayat Reels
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
    puasa: { src: "assets/img/v-puasa.webp", alt: "Contoh video doa buka puasa di DoaReels" },
    pagi: { src: "assets/img/v-pagi.webp", alt: "Contoh video doa bangun tidur di DoaReels" },
    ortu: { src: "assets/img/v-ortu.webp", alt: "Contoh video doa untuk ayah dan ibu di DoaReels" },
    hujan: { src: "assets/img/v-hujan.webp", alt: "Contoh video doa ketika turun hujan di DoaReels" },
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

  // 3. Kalkulator Hemat Waktu Ramadhan
  const vidRange = document.getElementById("vidRange");
  const vidCount = document.getElementById("vidCount");
  const manualTime = document.getElementById("manualTime");
  const bundleTime = document.getElementById("bundleTime");

  const updateCalc = () => {
    if (!vidRange) return;
    const n = Number(vidRange.value || 7);
    if (vidCount) vidCount.textContent = `${n} video / minggu`;
    // Asumsi realistis edit manual: ~90 menit (1.5 jam) per video (cari ayat/harakat, download qari, potong audio, keyframe)
    const manualHours = ((n * 90) / 60).toFixed(1).replace(".0", "");
    // Pakai bundling: ~3 menit per video
    const bundleMins = n * 3;
    if (manualTime) manualTime.textContent = `± ${manualHours} jam`;
    if (bundleTime) {
      bundleTime.textContent = bundleMins >= 60 ? `± ${(bundleMins / 60).toFixed(1).replace(".0", "")} jam` : `± ${bundleMins} menit`;
    }
  };

  if (vidRange) {
    vidRange.addEventListener("input", updateCalc);
    updateCalc();
  }

  // 4. Modal Video YouTube Shorts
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
})();
