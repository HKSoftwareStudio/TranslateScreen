/* "Uygulamayı tanıyın" penceresindeki sayfalar ve açıklama noktaları.
   Her nokta: [soldan px, üstten px, başlık, açıklama] — ölçüler uygulama/*.webp resmine göredir (genişlik 1189). */
window.TURLAR = [
 { id: "canli", ad: "Canlı Çeviri", y: 1173, noktalar: [
  [976,133,160,44,"Başlat","Seçtiğiniz bölgenin canlı çevirisini başlatır."],
  [60,317,532,32,"Diller","Okunacak ve çevrilecek dil. OPUS-MT seçiliyken İngilizce → Türkçe olarak kilitlidir."],
  [608,317,258,32,"Çeviri motoru","Çevrimdışı OPUS-MT ya da kendi anahtarınızla çevrimiçi motorlar."],
  [882,317,258,32,"Kısayol","Oyundan çıkmadan çeviriyi başlatıp durdurur."],
  [60,469,622,32,"Altyazı konumu","Bölge üstünde, ekran üstü, ekran altı ya da yalnız panel."],
  [738,469,402,32,"Monitör seç","Çevrilecek ekranı seçersiniz; birden fazla monitör algılanır."],
  [738,553,112,32,"Bölge seç","Yazının çıktığı alanı fareyle işaretlersiniz."],
  [40,655,1120,493,"Canlı akış","Çeviriler burada listelenir; tıklayınca kopyalanır."] ] },
 { id: "gorunum", ad: "Altyazı Görünümü", y: 1835, noktalar: [
  [60,96,1080,160,"Önizleme","Ayarlarınızın sonucunu anında görürsünüz."],
  [961,52,179,32,"Ekranda dene","Altyazıyı 3 saniyeliğine gerçek ekranda gösterir."],
  [60,412,512,580,"Hazır ayarlar","Altı hazır görünümden birini tek tıkla uygulayın."],
  [628,395,512,66,"Yazı boyutu","Altyazıyı büyütüp küçültün."],
  [1031,585,109,32,"Yazı rengi","İstediğiniz rengi seçin."],
  [1100,953,40,20,"Arka plan kutusu","Orijinal yazının üstünü kapatır."],
  [628,1480,512,148,"Konum","Altyazının ekran kenarından uzaklığını ayarlar."] ] },
 { id: "motorlar", ad: "Çeviri Motorları", y: 1173, noktalar: [
  [850,170,290,32,"Aktif motor","Kullanılacak çeviri motorunu seçin."],
  [60,576,152,32,"Bağlantıyı dene","Seçili motorun çalışıp çalışmadığını kontrol eder."],
  [40,644,1120,236,"API anahtarı","ChatGPT, Gemini ve DeepL için kendi anahtarınız gerekir."] ] },
 { id: "yakalama", ad: "Metin Yakalama", y: 1840, noktalar: [
  [784,232,112,32,"Bölge seç","Çevrilecek alanı yeniden çizin."],
  [60,449,1080,291,"Hazır ayarlar","Aksiyon oyunu, film, hareketli arka plan gibi durumlar için."],
  [60,972,1080,44,"Tarama hızı","Saniyede kaç kez bakılacağını belirler."],
  [60,1061,1080,44,"Durulma süresi","Yazının yarım okunmasını önler."],
  [60,1239,1080,44,"Aynı metin eşiği","Aynı satırın tekrar tekrar çevrilmesini engeller."] ] },
 { id: "performans", ad: "Performans", y: 1232, noktalar: [
  [60,174,1080,112,"Hızlı ayarlar","Yazı boyutu ve tarama hızını buradan da değiştirin."],
  [40,325,552,105,"Süreler","Okuma ve çeviri sürelerini canlı izleyin."],
  [324,446,552,105,"Kaynak kullanımı","İşlemci ve bellek kullanımı."],
  [40,567,1120,344,"Gecikme grafiği","Son 120 ölçüm."],
  [40,927,1120,216,"Motor karşılaştırması","Motorları hız ve güvenilirliğe göre karşılaştırır."] ] },
 { id: "gecmis", ad: "Çeviri Geçmişi", y: 1173, noktalar: [
  [60,136,838,32,"Arama","Geçmiş çevirilerde arayın."],
  [60,186,156,20,"Geçmişi kaydet","İstemezseniz kapatabilirsiniz."],
  [820,180,155,32,"CSV dışa aktar","Geçmişi dosya olarak alın."],
  [998,180,140,32,"Geçmişi temizle","Tüm kayıtları siler."] ] },
 { id: "ayarlar", ad: "Ayarlar", y: 1391, noktalar: [
  [920,179,220,32,"Tema","Uygulamanın renk düzenini değiştirin."],
  [1100,563,40,20,"Ekran kaydında gizle","Altyazıyı kayıt ve paylaşım araçlarından gizler."],
  [1100,725,40,20,"Oyun içi mini pencere","Kısayolla açılan küçük kontrol paneli."],
  [960,997,180,32,"Uygulama dili","Türkçe veya İngilizce."],
  [986,1143,154,32,"Destek","Destek e-postası hazırlar."] ] }
];
