# Hareket Kütüphanesi: kod tabanlı motion graphics yeteneği (agent skill)

Yapay zekâ ajanlarının (Claude Code, Codex, Cursor vb.) HTML/CSS/JS ile **deterministik, yayın kalitesinde** video animasyonları yapması için Türkçe kural seti ve hazır hareket fonksiyonları.

Kurallar, [prompt-motion.com](https://prompt-motion.com) galerisindeki 214 prompt ve skill okunarak damıtıldı. Promptlar ve videolar kendi yaratıcılarına aittir; tam metinleri burada yok, dizinde kaynak linkleri var.

## İçerik
| Dosya | Ne |
|---|---|
| `skills/hareket/SKILL.md` | Skill giriş noktası (ajan önce bunu okur) |
| `skills/hareket/references/HAREKET.md` | Kurallar: yasalar, yasaklar, zamanlama, fizik, geçiş kataloğu, tipografi, renk, ses, QA, 9:16, stil reçeteleri |
| `skills/hareket/scripts/hareket.js` | Tarayıcı kütüphanesi (`window.H`): yay, düşüş, harf girişi, smear, kalem çizgileri, renk taşması, daktilo, gren, kamera |
| `skills/hareket/references/dizin.json` | 244 örnek videonun dizini: ad, url, etiket, teknikler |
| `examples/demo.html`, `examples/render.mjs` | Çalışan örnek ve Playwright → ffmpeg renderer (`--blur` = hareket bulanıklığı) |

## Kurulum
**Claude Code ve skills uyumlu ajanlar:**
```
npx skills add <kullanici>/<repo>
```
ya da `skills/hareket` klasörünü `~/.claude/skills/` altına kopyalayın.

**Diğer yapay zekâlar (ChatGPT, Gemini vb.):** `SKILL.md` ve `references/HAREKET.md` içeriğini sohbete ekleyin ya da raw GitHub linkini verin: "Bu kurallara göre video yap."

**Demo:**
```
npm i playwright   # Chromium kurulu olmalı
node examples/render.mjs examples/demo.html demo.mp4 --blur
```

## Lisans
Kod ve metinler MIT. Örnek videolar/promptlar için dizindeki kaynak sayfalara bakın.

## Sayı ve grafikler (Remotion)
`examples/remotion/index.jsx`: **Sayac** (halka + yaylı sayaç), **Cubuk** (sıralı büyüyen çubuklar), **Zaman** (zaman çizelgesi). Şeffaf PNG kare dizisi olarak render edilip herhangi bir HTML sahnesine gömülür:
```
npm i remotion @remotion/bundler @remotion/renderer react react-dom @fontsource/anton @fontsource/inter @fontsource/jetbrains-mono
node examples/remotion/render.mjs Sayac '{"deger":30,"birim":"GÜN","ust":"İTİRAZ SÜRESİ"}' cikti/sayac
```
Kural: yalnızca senaryodaki gerçek rakamlar; uydurma veri yok. Remotion zor gelirse HyperFrames.
