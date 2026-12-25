# Yönetim paneli ve istatistik kurulumu (Cloudflare Pages)

Bu klasör, Cloudflare Pages'te yayınlanacak sitedir. Panel: `https://SİTENİZ/yonetim/`

## 1) Siteyi GitHub'a koyun (bir kez)
1. github.com'da ücretsiz hesap açın, **özel (private)** bir depo oluşturun (ör. `translate-screen-site`).
2. Bu klasörün içindekileri depoya yükleyin (GitHub > Add file > Upload files).
   `BENI-OKU.txt`, `LISANS.md`, `YONETIM-KURULUM.md` ve `duzenle.html` yüklenmese de olur.

## 2) Cloudflare Pages'i depoya bağlayın (bir kez)
Cloudflare > Workers & Pages > Create > Pages > Connect to Git > depoyu seçin.
Build command: boş. Build output directory: `/` (boş bırakılabilir). Kaydedin.
Adres: `proje-adi.pages.dev`. Depoya her değişiklik yazıldığında site kendini günceller.

## 3) Erişim anahtarı (token) oluşturun (bir kez)
GitHub > Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate.
- Repository access: **Only select repositories** > yalnızca site deposu
- Permissions > Repository permissions > **Contents: Read and write**
- Süre: istediğiniz kadar (ör. 1 yıl)
Anahtarı kopyalayın. Kimseyle paylaşmayın.

## 4) Panele girin
`https://SİTENİZ/yonetim/` > GitHub kullanıcı adı, depo adı, dal (`main`), anahtar > Bağlan.
Değiştirin > **Önizle** ile bakın > **Kaydet ve yayınla**. Site birkaç dakikada güncellenir.
Anahtar yalnızca o tarayıcıda saklanır; bilgisayarı başkası kullanıyorsa "Çıkış" yapın.

## 5) Paneli koruyun (önerilir)
Panel anahtarsız işe yaramaz, ama yine de gizleyin:
Cloudflare > Zero Trust > Access > Applications > Add > Self-hosted > adres: `SİTENİZ/yonetim/*`
> Policy: yalnızca sizin e-postanız. (50 kişiye kadar ücretsiz.)

## 6) Ziyaretçi istatistiği (ücretsiz, çerezsiz)
Cloudflare > Analytics & Logs > **Web Analytics** > Add a site > ana adres.
"JS snippet" içindeki `"token": "...."` değerini (32 karakter) kopyalayın.
Panel > **İstatistik** sekmesi > koda yapıştırın > Kaydet. Sonuçlar aynı yerde görünür:
ziyaretçi, sayfa görüntüleme, ülke, sayfa, yönlendiren site, cihaz, tarayıcı.
Pages projenizde **Metrics > Enable Web Analytics** düğmesi de aynı işi yapar.
Not: Ziyaretçi sayısı dışında "Store düğmesine kaç kişi tıkladı" gibi olayları saymaz.

## Yayınlamadan önce
- Store linkini girin, yasal metinlerdeki [KÖŞELİ] alanları doldurun ve hukukçuya kontrol ettirin.
- Yasal metinlerde Cloudflare Web Analytics ifadesini resmi belgesinden doğrulayın.
