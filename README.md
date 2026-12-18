# Buya Hawariy — Landing Page Bundling Ayat Reels & DoaReels

Website resmi **Buya Hawariy** (`https://buyahawariy.my.id/`) untuk mempromosikan program bundling **Ayat Reels** (`https://ayatreels.biz.id/`) dan **DoaReels** (`https://doareels.biz.id/`).

## Ubah Harga / Nomor WhatsApp

Semua pengaturan utama (nomor WhatsApp, harga promo bundling, harga normal, teks pesan WhatsApp, dan tautan aplikasi) berada di file `config.js`.

## Struktur File

- `index.html` — Halaman utama landing page (dark/light mode, simulasi interaktif Ayat Reels & DoaReels, galeri hasil, perbandingan, paket bundling, FAQ).
- `styles.css` — Desain sistem responsif yang memadukan estetika Ayat Reels (teal gelap & emas) dan DoaReels (gradasi senja).
- `app.js` — Interaksi tab showcase, simulasi kata menyala, modal video YouTube Shorts, dan tombol profil WhatsApp.
- `config.js` — Konfigurasi harga, nomor WhatsApp, dan tautan aplikasi.
- `assets/img/` — Aset visual ringan dari Ayat Reels & DoaReels.
- `.github/workflows/deploy.yml` — Workflow otomatis deploy ke Cloudflare Pages (`hawariy28`).

## Deploy ke Cloudflare Pages (`hawariy28`)

Setiap perubahan bisa dideploy manual via Wrangler:

```bash
npx wrangler pages deploy . --project-name=hawariy28 --branch=main
```

Atau aktifkan auto-deploy dari GitHub Actions dengan menambahkan repository secrets di GitHub:
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`
