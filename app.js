(function () {
  const cfg = window.SITE_CONFIG || {};
  const waNum = String(cfg.waNumber || "6282321614708").replace(/\D/g, "");
  const bundle = cfg.bundle || { promoPrice: 49000, normalPrice: 98000, waMessage: "" };

  const formatRupiah = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");
  const waLink = (text) => `https://wa.me/${waNum}?text=${encodeURIComponent(text)}`;

  // 1. Tema gelap/terang
  const themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("bh-theme", next);
      } catch {}
    });
  }

  // 2. Hidrasi harga & link WA dari config.js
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

    const msg =
      bundle.waMessage ||
      `Assalamu'alaikum Buya Hawariy, saya (${selectedRole}) mau ambil Paket Bundling Pro Ayat Reels + DoaReels seharga ${promoTxt} sekali bayar.`;
    const roleSuffix = selectedRole ? ` Profil saya: ${selectedRole}.` : "";
    const href = waLink(msg.includes("Profil saya:") ? msg : msg + roleSuffix);
    document.querySelectorAll("[data-wa-bundle]").forEach((el) => {
      el.href = href;
    });
  };

  document.querySelectorAll("[data-wa-consult]").forEach((el) => {
    el.href = waLink(cfg.consultWaMessage || "Assalamu'alaikum Buya Hawariy, saya ingin konsultasi tentang Ayat Reels dan DoaReels.");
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

  // 3. Simulasi Dual-Phone Showcase di Hero (Ayat Reels vs DoaReels)
  const screen = document.getElementById("heroScreen");
  const ayatPane = document.getElementById("simAyat");
  const doaPane = document.getElementById("simDoa");
  const doaThemes = document.getElementById("doaThemes");
  const tabBtns = document.querySelectorAll("[data-stage-tab]");

  const switchStage = (mode) => {
    const isDoa = mode === "doa";
    tabBtns.forEach((b) => {
      const active = b.dataset.stageTab === mode;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (screen) screen.classList.toggle("is-doa", isDoa);
    if (ayatPane) ayatPane.hidden = isDoa;
    if (doaPane) doaPane.hidden = !isDoa;
    if (doaThemes) doaThemes.hidden = !isDoa;
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchStage(btn.dataset.stageTab));
  });

  // Animasi kata menyala di simulasi Ayat Reels
  const words = document.querySelectorAll("#simAr span");
  if (words.length) {
    let idx = 0;
    setInterval(() => {
      words.forEach((w, i) => w.classList.toggle("lit", i <= idx));
      idx = (idx + 1) % words.length;
    }, 750);
  }

  // Switcher tema DoaReels (menggunakan gambar poster asli DoaReels)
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

  // 4. Modal YouTube Shorts (Contoh Nyata Ayat Reels)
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
