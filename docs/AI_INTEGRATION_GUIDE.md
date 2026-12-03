# OctoAdmin V5 — AI Otomatik Entegrasyon Rehberi (`site.zip` → Tam Yönetilebilir CMS)

Bu belge, bir AI kodlama asistanının kendisine verilen herhangi bir **`site.zip`** (veya mevcut web sitesi klasörü) projesini **OctoAdmin V5** ile sıfırdan, hatasız ve tam yönetilebilir hale getirmesi için adım adım standart protokoldür.

---

## 1. Giriş ve Kurulum (Otomatik)

1. `site.zip` dosyasını proje köküne aç:
   ```bash
   unzip -q site.zip -d ./site
   ```
2. **OctoAdmin V5**'i tek komutla entegre et:
   ```bash
   bash "/Users/ali_new/Desktop/OctoAdmin V5/scripts/integrate.sh" ./site
   ```
   Bu adım `site/admin/` klasörünü oluşturur, 64 karakterlik rastgele `JWT_SECRET` ile `.env` üretir ve bağımlılıkları kurar.

---

## 2. Site Analizi (Otomatik Keşif)

AI asistanı açılan `site/` klasörünü tarayarak şu envanteri çıkarır:
1. **Teknoloji tespiti:** React/Vite (`package.json`), Next.js, Vue veya statik HTML/CSS/JS.
2. **Düzenlenebilir Alan Haritası:**
   - **Marka & Genel:** Logo (açık/koyu), favicon, site başlığı, meta/SEO etiketleri.
   - **Navigasyon & Footer:** Menü linkleri, footer açıklaması, adres/iletişim, sosyal medya ikonları, alt bağlantılar.
   - **Ana Sayfa Bölümleri:** Hero (başlık, alt başlık, CTA butonları, arka plan görseli/videosu), özellik/avantaj kartları (ikon + başlık + açıklama + etiket), hizmetler, ürünler/katalog, süreç adımları, SSS, referanslar.
   - **Formlar & Modallar:** İletişim formu, teklif/RFQ formu, başvuru modalları → backend `/api/...` uçlarına bağlanır ve gelen kayıtlar **Inbox** sekmesinde listelenir.
   - **Görseller:** Tüm görsellerin `/uploads/...` veya optimize edilmiş CDN URL'leriyle yönetilebilir olması + `loading="lazy" decoding="async"` eklenmesi.

---

## 3. Frontend ↔ OctoAdmin V5 Bağlantısı

### React / Vite / Next.js Projeleri İçin
1. Bir `SiteContentContext` oluştur ve sayfa açılışında sitenin dinamik API uçlarını (ör. `/api/site/content` ve `/api/site/strings` — proje adına göre otomatik adlandırılır) çek:
   - `GET /api/site/content` → JSON içerik ağacı (kartlar, görseller, linkler, sosyal medya, iletişim, ürünler, hizmetler)
   - `GET /api/site/strings` → Çok dilli metin anahtarları (sitenin desteklediği tüm diller)
2. **Kural:** Her zaman statik varsayılan (fallback) değerleri koru; CMS'ten gelen değer varsa onu göster (`cmsValue ?? defaultValue`). Böylece backend boşken bile site %100 eksiksiz görünür.
3. **Vite Dev Proxy (`vite.config.ts`):**
   ```ts
   server: {
     proxy: {
       '/api': 'http://localhost:4320',
       '/uploads': 'http://localhost:4320',
       '/octo-admin': 'http://localhost:4320',
     },
   }
   ```

### Statik HTML Siteleri İçin
- Sayfa sonuna küçük bir `<script>` ekle: `data-cms="hero.title"`, `data-cms-img="hero.bg"`, `data-cms-href="footer.link1"` attribute'larına sahip elemanları `fetch('/api/site/content')` sonucuyla otomatik doldur.

---

## 4. Admin Paneli Özelleştirme — %100 Eksiksiz Yönetim Kuralı

**Altın Kural (Sıfır Hardcoded İçerik):** Sitede kullanıcının gördüğü **hiçbir** metin, buton, rozet, link, kart, görsel veya modal alanı sabit (hardcoded) bırakılmamalıdır. AI asistanı şu kapsama %100 ulaşana kadar entegrasyonu tamamlanmış saymaz:

- **Her Sayfa & Her Bölüm:** Ana sayfa, Hakkımızda, Hizmetler, Ürünler/Katalog, Süreç/Nasıl Çalışır, Blog/Makaleler, İletişim, SSS — tamamının başlık, alt başlık, açıklama ve CTA buton metinleri panelden düzenlenebilir olmalı.
- **Tüm Linkler & Menüler:** Header menüsü, footer "Ana Bölümler" linkleri, alt bilgi rozetleri, sosyal medya linkleri — hem görünen adları (çok dilli) hem hedef sayfa/URL'leri panelden eklenip/silinip düzenlenebilmeli.
- **Tüm Kartlar & Listeler:** Avantaj kartları (ikon + başlık + açıklama + yeşil/vurgu etiket), hizmet maddeleri, ürün kataloğu, ekip üyeleri, süreç adımları — tamamı **Ekle (`+`) / Sil (`Trash2`) / Düzenle** destekli olmalı.
- **Tüm Görseller & Medya:** Hero, kart arka planları, kategori/ürün fotoğrafları, logolar, favicon — hepsi panelden dosya yükleme (`/api/site/upload`) veya URL ile değiştirilebilmeli.
- **Tüm Formlar & Modallar:** İletişim, teklif, başvuru modallarının başlıkları, alan etiketleri, onay mesajları panelden düzenlenebilmeli ve gelen başvurular **Inbox** sekmesine düşmeli.
- **SEO & Çoklu Dil:** Her sayfanın `title`, `description`, `og:image` etiketleri ve sitenin desteklediği tüm diller panelden tek tıkla yönetilebilmeli.
- **Marka Bağımsızlık:** Hiçbir eski proje adı/markası bırakılmamalı; panel başlığı, API uçları (`/api/site/*` veya hedef proje slug'ı), veritabanı tabloları ve CMS sekmeleri tamamen `site.zip` içindeki hedef markaya göre otomatik adlandırılmalıdır.
- **Doğrulama:** Entegrasyon sonunda AI, frontend kodunda kullanıcıya görünen sabit metin/link kalmadığını tarayarak teyit eder ve tüm değişiklikleri `PUT /api/site/content` + `PUT /api/site/strings` üzerinden kaydedip canlıda test eder.

---

## 5. Güvenlik ve Üretim Kontrol Listesi (Zorunlu)

OctoAdmin V5 içindeki [security.ts](file:///Users/ali_new/Desktop/OctoAdmin%20V5/src/middleware/security.ts) katmanının aktif olduğunu doğrula:
- [x] **Helmet** (`X-Content-Type-Options: nosniff`, `X-Frame-Options`, `Referrer-Policy`, `X-Powered-By` gizli)
- [x] **Brute-Force Koruması** (5 hatalı giriş → 15 dk kilit + artan gecikme)
- [x] **XSS Sanitizer (`xss`)** + frontend `javascript:` protokol engeli
- [x] **SQL Injection WAF** + `better-sqlite3` parametreli sorgular
- [x] **Varsayılan `admin/admin` şifresini** ilk kurulumda güçlü bir şifreyle değiştir (`PATCH /api/admin-users/admin-root`)

---

## 6. Build, QA Testi ve Deploy

1. **Hem Frontend hem Admin'i derle:**
   ```bash
   npm run build
   (cd admin && npm run build)
   ```
2. **Playwright QA Kontrolü:**
   - Tüm sayfaların 0 JS/konsol hatasıyla açıldığını,
   - Kırık görsel olmadığını,
   - Admin panelinden yapılan bir değişikliğin siteye anında yansıdığını,
   - Güvenlik başlıklarının ve `401`/`400` korumalarının çalıştığını doğrula.
3. **Docker / Nginx:**
   - `/api`, `/uploads`, `/octo-admin` yollarını backend portuna (`4320`) proxy et.
