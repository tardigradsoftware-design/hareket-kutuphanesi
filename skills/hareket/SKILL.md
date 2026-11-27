---
name: hareket
description: Evrensel kod tabanlı motion graphics kütüphanesi (Türkçe). HTML/CSS/JS + Playwright + ffmpeg ile deterministik video animasyonu yaparken yükle: kinetik yazı, fizik (squash/stretch, düşüş), keçeli kalem çizimleri, renk taşması geçişleri, kamera, film greni, hareket bulanıklığı, ses senkronu ve kalite kontrol. prompt-motion.com'daki 214 prompttan damıtılmıştır.
---
# Hareket kütüphanesi

1. Kurallar: `references/HAREKET.md` — değişmez yasalar, yasaklar, zamanlama, fizik, geçiş kataloğu, tipografi, renk, ses, QA, 9:16 notları, stil reçeteleri. Video tasarlamadan önce oku.
2. Kod: `scripts/hareket.js` — sayfaya `<script>` olarak göm → `window.H`. Tüm fonksiyonlar zamanın saf fonksiyonu (seek-safe), rastgelelik tohumlu.
   `eo ei expo backOut kalanYol` · `yay yaylar` (kapalı form spring) · `dus` (squash'lı düşüş) · `harfGiris` · `smear` · `daire alt ok tik carpi` + `ciz` (kalem çizgisi) · `tasma` (renk taşması) · `daktilo` · `gren` · `kamera` · `tohum nz`.
3. Örnek: `examples/demo.html` + `examples/render.mjs` (Playwright → ffmpeg, `--blur` = 3 alt kare + tmix hareket bulanıklığı).
4. Benzer örnek aramak için: `references/dizin.json` (prompt-motion.com girişleri: ad, url, etiket, teknikler) → sayfayı oku.
