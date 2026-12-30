# Yönetim paneli kurulumu (GitHub Pages)

Panel adresi: `https://KULLANICI.github.io/DEPO/yonetim/`

## 1) Siteyi GitHub'a yükleyin (bir kez)
1. Depoda (ör. `TranslateScreen`) bu klasörün içindekileri deponun en üstüne yükleyin.
   `BENI-OKU.txt`, `YONETIM-KURULUM.md` ve `duzenle.html` yüklenmese de olur.
2. Settings > Pages > Branch: `main`, klasör `/ (root)`. Depo herkese açık (public) olmalıdır.

## 2) Erişim anahtarı (token) oluşturun (bir kez)
GitHub > Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate.
- Repository access: **Only select repositories** > yalnızca site deposu
- Permissions > Repository permissions > **Contents: Read and write**
Anahtarı kimseyle paylaşmayın, sohbete yazmayın.

## 3) Panele girin
`/yonetim/` > kullanıcı adı, depo adı, dal (`main`), anahtar > Bağlan.
Değiştirin > **Önizle** > **Kaydet ve yayınla**. Site birkaç dakikada güncellenir.

## Yeni sürüm notu eklemek
Panel > **Yenilikler (sürüm notları)** > Liste > **+ Yeni kayıt (en üste, boş)**.
Sürüm no, güncelleme türü (Major / Minor / Patch / Yayın), başlık ve açıklamayı yazın.
Store'a yüklenen sürümde "Microsoft Store'da yayınlandı" kutusunu işaretleyin.
Başta görünen sürüm sayısını "Başta kaç sürüm görünsün" alanından ayarlayın.

## Fiyatlar
Panel > **Planlar ve fiyatlar** > Store planları (Aylık, Yıllık). Gerçek fiyat Partner Center'dadır; ikisi aynı olmalıdır.

## İstatistik (isteğe bağlı, çerezsiz)
Cloudflare > Web Analytics > site ekle > 32 karakterlik kodu panel > **İstatistik** sekmesine yapıştırın.
