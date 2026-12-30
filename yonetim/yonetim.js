/* Site yönetimi: ayarlar.js ve yasal.js dosyalarını GitHub deposundan okur, formla düzenletir, kaydedince depoya yazar.
   GitHub Pages depoyu izlediği için site birkaç dakikada güncellenir. Sunucu yok; erişim anahtarı yalnızca bu tarayıcıda saklanır. */
(function () {
  const LS = "ts_yonetim", $ = id => document.getElementById(id);
  const AD = {
    genel: "Genel bilgiler", renkler: "Renkler", bolumler: "Bölümleri göster / gizle", menu: "Üst menü", giris: "Giriş alanı", demo: "Örnek ekran",
    adimlar: "Adımlar", ozellikler: "Özellikler", motorlar: "Motorlar", gizlilik: "Gizlilik", konsol: "Konsol", planlar: "Planlar ve fiyatlar", sss: "SSS",
    hakkinda: "Hakkında", destek: "Destek / İletişim", kapanis: "Kapanış", kullanim: "Kullanım alanları", galeri: "Galeri", altNot: "En alttaki uyarı",
    kilavuz: "Nasıl kullanılır", dublaj: "Dublaj", magaza: "Microsoft Store", lisans: "Lisans sunucusu", analiz: "İstatistik", yasal: "Yasal metinler",
    uygulamaAdi: "Uygulama adı", gelistirici: "Geliştirici", eposta: "E-posta", logo: "Logo", magazaLinki: "Microsoft Store linki (https://...)", indirButonu: "İndir düğmesi yazısı",
    yakindaYazisi: "Link yokken düğmede yazan", instagram: "Instagram kullanıcı adı", instagramLogo: "Instagram logosu", temaSahneyeGore: "Renkler sahneye göre değişsin",
    arkaPlan: "Arka plan", kenar: "Kenar / üst çubuk", kart: "Kart", cerceve: "Çerçeve", yazi: "Yazı", yaziSoluk: "Soluk yazı", vurgu: "Vurgu", vurgu2: "İkinci vurgu", buton: "Düğme",
    baslik: "Başlık", baslikVurgu: "Renkli başlık kısmı", metin: "Metin", ikinciButon: "İkinci düğme", etiketler: "Etiketler", liste: "Liste", sahneler: "Sahneler", resim: "Resim",
    konusan: "Konuşan", asil: "Orijinal metin", ceviri: "Çeviri", tema: "Sahne renkleri", acik: "Çeviri açıkken yazı", kapali: "Çeviri kapalıyken yazı", not: "Not", rozet: "Rozet",
    satisSekli: "Satış şekli (magaza, web, sunucu)", magazaNotu: "Store notu", webNotu: "Web notu", paketler: "Paketler", maddeler: "Maddeler", goster: "Göster", ad: "Ad", fiyat: "Fiyat",
    donem: "Dönem", eskiFiyat: "Eski (üstü çizili) fiyat", link: "Link (https://...)", oneCikan: "Öne çıkar", aciklama: "Açıklama", odemeLinki: "Ödeme linki", magazaUrunKimligi: "Store ürün kimliği",
    intro: "Açılış videosu", nasil: "Nasıl çalışır", uygulama: "Uygulamayı tanıyın (tur penceresi)", web: "Web planları",
    id: "Kimlik", grup: "Grup", paket: "Hangi paketten itibaren", sunucuAdresi: "Sunucu adresi", urunKodu: "Ürün kodu", odemeYolu: "Ödeme isteği yolu", soru: "Soru", cevap: "Cevap",
    taslak: "Taslak uyarısı göster", cloudflareKodu: "Cloudflare Web Analytics kodu (boşsa kapalı)", buton_: "", yenilikler: "Yenilikler (sürüm notları)", surum: "Sürüm no", tur: "Güncelleme türü (Major / Minor / Patch / Yayın)", store: "Microsoft Store'da yayınlandı",
    yakinda: "Yakında gelecek sürüm", ilkKac: "Başta kaç sürüm görünsün", tumunuGoster: "'Tümünü göster' düğme yazısı", azGoster: "'Daha az göster' düğme yazısı", analiz: "İstatistik", siteUrl: "Sitenin adresi (GitHub Pages linkiniz)", basvuru: "Lisans başvuru sayfası (gizli)", altBaslik: "Alt başlık", youtubeLinki: "YouTube kanal linki", apiAdresi: "Başvuru sistemi adresi (Apps Script …/exec)", bagliDegilMesaji: "Sistem bağlı değilken yazı", instagramNotu: "Instagram ünlem notu", youtubeNotu: "YouTube ünlem notu", basariMesaji: "Başvuru sonrası görünen mesaj", yonetimAdresi: "Başvuru yönetim paneli adresi"
  };
  const RESIM = /^(logo|resim|instagramLogo)$/;
  /* Yazı yerine seçenek listesi çıkan alanlar: [değer, görünen ad] */
  const SECENEK = {
    satisSekli: [["magaza", "Microsoft Store (ödeme Store'da alınır)"], ["web", "Web (kendi ödeme linkiniz)"], ["sunucu", "Kendi lisans sunucum"]],
    tur: [["Major", "Major (büyük yenilik)"], ["Minor", "Minor (yeni özellik)"], ["Patch", "Patch (hata düzeltme)"], ["Yayın", "Yayın (ilk sürüm)"], ["Yakında", "Yakında"]]
  };
  /* Alan altında gri açıklama */
  const IPUCU = {
    yonetimAdresi: "Apps Script'te Erişim: Yalnızca ben olan dağıtımın adresi. Yazınca sol menüde \"Başvuruları yönet\" bağlantısı çıkar.",
    siteUrl: "Sitenizin yayın adresi. Arama motorları ve paylaşımlar için kullanılır.", apiAdresi: "Google Apps Script'te Erişim: Herkes olan dağıtımın /exec ile biten adresi.",
    cloudflareKodu: "Cloudflare Web Analytics sayfasındaki 32 karakterlik kod. Boşsa istatistik kapalıdır.", magazaLinki: "İndir düğmelerinin gideceği Microsoft Store adresi.",
    instagram: "Başında @ olmadan yazın.", satisSekli: "Planlar bölümündeki düğmelerin nereye gideceğini belirler.", oneCikan: "Kartı çerçeveyle öne çıkarır.",
    eskiFiyat: "Boş bırakırsanız üstü çizili fiyat görünmez.", rozet: "Kartın üstündeki küçük etiket. Boş bırakılabilir.", temaSahneyeGore: "Açıkken siteyi örnek ekranın renkleri değiştirir.",
    store: "Açıkken sürüm kartında Microsoft Store rozeti görünür.", goster: "Kapatırsanız bu öğe sitede görünmez.", youtubeLinki: "Boşsa başvuru sayfasında YouTube düğmesi çıkmaz.",
    logo: "Sol üstte ve sekmede görünen resim. Yükle düğmesiyle değiştirebilirsiniz.", taslak: "Yasal metin taslaksa sayfada uyarı çıkar. Metinleri kesinleştirince kapatın."
  };
  const el = (t, o = {}, ...c) => { const e = Object.assign(document.createElement(t), o); e.append(...c); return e; };
  const kopya = x => JSON.parse(JSON.stringify(x));
  let cfg = null, veri = null, kirli = { ayar: false, yasal: false }, sekme = null;

  /* ---------- GitHub ---------- */
  const yol = d => (cfg.klasor ? cfg.klasor.replace(/^\/|\/$/g, "") + "/" : "") + d;
  const api = async (dosya, secenek = {}) => {
    const u = `https://api.github.com/repos/${cfg.sahip}/${cfg.depo}/contents/${yol(dosya).split("/").map(encodeURIComponent).join("/")}`;
    const r = await fetch(secenek.method === "PUT" ? u : `${u}?ref=${encodeURIComponent(cfg.dal)}`, { ...secenek, headers: { Authorization: "Bearer " + cfg.token, Accept: "application/vnd.github+json", "Content-Type": "application/json" } });
    if (!r.ok) { const e = new Error(({ 401: "Erişim anahtarı geçersiz.", 403: "Bu anahtarın yazma izni yok.", 404: "Dosya veya depo bulunamadı (ad, dal ve klasörü kontrol edin).", 409: "Dosya siz düzenlerken başka yerden değişmiş. Sayfayı yenileyin." })[r.status] || "GitHub hatası " + r.status); e.durum = r.status; throw e; }
    return r.json();
  };
  const b64ToText = b => new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\n/g, "")), c => c.charCodeAt(0)));
  const textToB64 = t => { let s = ""; new TextEncoder().encode(t).forEach(b => s += String.fromCharCode(b)); return btoa(s); };
  const bufToB64 = buf => { let s = ""; new Uint8Array(buf).forEach(b => s += String.fromCharCode(b)); return btoa(s); };

  async function dosyaOku(ad, degisken) {
    const j = await api(ad), metin = b64ToText(j.content);
    const w = {}; new Function("window", metin)(w);
    if (!w[degisken]) throw new Error(ad + " içinde " + degisken + " bulunamadı.");
    return { sha: j.sha, metin, nesne: w[degisken], degisken };
  }
  const dosyaMetni = (d) => d.metin.slice(0, d.metin.indexOf("window." + d.degisken)) + "window." + d.degisken + " = " + JSON.stringify(d.nesne, null, 2) + ";\n";

  /* ---------- Arayüz ---------- */
  const ana = $("ana");
  const mesaj = (t, tur = "ok") => { const m = el("div", { className: "mesaj " + tur, textContent: t }); ana.prepend(m); if (tur === "ok") setTimeout(() => m.remove(), 8000); };

  function girisEkrani(hata) {
    ana.replaceChildren();
    const f = el("form", { className: "kart" });
    const a = (ad, etiket, deger, tip = "text", ip = "") => { const g = el("input", { type: tip, value: deger || "", name: ad, autocomplete: "off" }); f.append(el("label", { className: "alan" }, el("span", { textContent: etiket }), el("div", {}, g, ...(ip ? [el("small", { textContent: ip })] : [])))); return g; };
    f.append(el("h2", { textContent: "GitHub bağlantısı" }), el("p", { innerHTML: "Site dosyalarınızın bulunduğu GitHub deposunu girin. Adımlar için <b>YONETIM-KURULUM.md</b> dosyasına bakın." }));
    const g = { sahip: a("sahip", "GitHub kullanıcı adı", cfg?.sahip), depo: a("depo", "Depo adı", cfg?.depo), dal: a("dal", "Dal", cfg?.dal || "main"),
      klasor: a("klasor", "Site klasörü", cfg?.klasor, "text", "Dosyalar deponun en üstündeyse boş bırakın."),
      token: a("token", "Erişim anahtarı (token)", cfg?.token, "password", "Yalnızca bu tarayıcıda saklanır. Yalnızca bu depoya, 'Contents: Read and write' izniyle oluşturun.") };
    if (hata) f.prepend(el("div", { className: "mesaj hata", textContent: hata }));
    f.append(el("button", { type: "submit", textContent: "Bağlan" }));
    f.onsubmit = async e => {
      e.preventDefault(); cfg = Object.fromEntries(Object.entries(g).map(([k, v]) => [k, v.value.trim()]));
      f.querySelector("button").disabled = true; await baslat();
    };
    ana.append(f);
  }

  async function baslat() {
    $("durum").textContent = "Yükleniyor…";
    try {
      const [ayar, yasal] = await Promise.all([dosyaOku("ayarlar.js", "AYAR"), dosyaOku("yasal.js", "YASAL")]);
      veri = { ayar, yasal }; localStorage.setItem(LS, JSON.stringify(cfg)); kirli = { ayar: false, yasal: false };
      $("cikis").hidden = false; $("durum").textContent = `${cfg.sahip}/${cfg.depo}`; ciz();
    } catch (e) { $("durum").textContent = ""; girisEkrani(e.message); }
  }

  /* ---------- Form ---------- */
  const isle = kaynak => { kirli[kaynak] = true; $("kaydet").disabled = false; $("kaydet").textContent = "Kaydet ve yayınla"; };

  function satir(ust, a, etiket, kaynak) {
    const v = ust[a]; let g, kutu;
    const sec = typeof a === "string" && typeof v === "string" ? SECENEK[a] : null;
    if (sec) {
      g = el("select"); (sec.some(([d]) => d === v) ? sec : [...sec, [v, v]]).forEach(([d, t]) => g.append(el("option", { value: d, textContent: t, selected: d === v })));
    } else if (typeof v === "boolean") g = el("input", { type: "checkbox", checked: v });
    else if (typeof v === "number") g = el("input", { type: "number", value: v });
    else if (/^#[0-9a-f]{6}$/i.test(v)) g = el("input", { type: "color", value: v });
    else if (String(v).length > 70 || String(v).includes("\n")) g = el("textarea", { rows: 3, value: v });
    else g = el("input", { type: "text", value: v });
    g.oninput = g.onchange = () => { ust[a] = g.type === "checkbox" ? g.checked : g.type === "number" ? Number(g.value) : g.value; isle(kaynak); };
    kutu = g;
    if (g.type === "checkbox") {
      const yazi = el("span", { className: "durumYazi", textContent: g.checked ? "Açık" : "Kapalı" });
      g.addEventListener("change", () => { yazi.textContent = g.checked ? "Açık" : "Kapalı"; });
      kutu = el("label", { className: "anahtar" }, g, el("i"), yazi);
    } else if (g.type === "color") {
      const t = el("input", { type: "text", value: v, maxLength: 7, className: "hex" });
      g.addEventListener("input", () => { t.value = g.value; });
      t.oninput = () => { if (/^#[0-9a-f]{6}$/i.test(t.value)) { g.value = t.value; ust[a] = t.value; isle(kaynak); } };
      kutu = el("div", { className: "renk" }, g, t);
    }
    if (typeof a === "string" && RESIM.test(a) && g.type === "text") {
      const on = el("img", { alt: "" }), dosya = el("input", { type: "file", accept: "image/*", hidden: true });
      const goster = () => { on.src = /^https?:/.test(g.value) ? g.value : "../" + g.value; on.hidden = !g.value; };
      g.addEventListener("input", goster); goster();
      dosya.onchange = async () => {
        const f = dosya.files[0]; if (!f) return;
        if (f.size > 2e6) return mesaj("Resim 2 MB'dan büyük; önce küçültün.", "hata");
        try {
          const ad = "yuklenen/" + Date.now() + "-" + f.name.replace(/[^A-Za-z0-9._-]/g, "_");
          await api(ad, { method: "PUT", body: JSON.stringify({ message: "Panelden resim yüklendi", branch: cfg.dal, content: bufToB64(await f.arrayBuffer()) }) });
          g.value = ad; g.dispatchEvent(new Event("input")); mesaj("Resim yüklendi.");
        } catch (e) { mesaj(e.message, "hata"); }
      };
      kutu = el("div", { className: "resim" }, g, on, el("button", { type: "button", className: "ikinci", textContent: "Yükle", onclick: () => dosya.click() }), dosya);
    }
    if (typeof a === "string" && IPUCU[a]) kutu = el("div", {}, kutu, el("small", { className: "ipucu", textContent: IPUCU[a] }));
    return el("label", { className: "alan" }, el("span", { textContent: etiket }), kutu);
  }

  function ad(b, i) { return "#" + (i + 1) + (b && typeof b === "object" ? (b.ad || b.baslik || b.soru || b.konusan ? " · " + (b.ad || b.baslik || b.soru || b.konusan) : "") : ""); }

  function dugum(ust, a, etiket, kaynak, kap, acik) {
    const v = ust[a];
    if (v === null || typeof v !== "object") return kap.append(satir(ust, a, etiket, kaynak));
    const d = el("details", { open: !!acik }, el("summary", { textContent: etiket })), ic = el("div"); d.append(ic); kap.append(d);
    if (!Array.isArray(v)) { Object.keys(v).forEach(n => dugum(v, n, AD[n] || n, kaynak, ic)); return; }
    const ciz = () => {
      ic.replaceChildren();
      v.forEach((x, i) => {
        const hedef = el("div"); ic.append(hedef);
        const alt = { [i]: x };
        if (x !== null && typeof x === "object" && Array.isArray(x) && x.every(s => typeof s === "string")) {
          const f = el("details", {}, el("summary", { textContent: "#" + (i + 1) + " · " + x[0] }), el("div")); hedef.append(f);
          x.forEach((_, j) => f.lastChild.append(satir(x, j, j === 0 ? "Başlık" : "Metin", kaynak)));
        } else dugum(v, i, ad(x, i), kaynak, hedef);
        const arac = el("div", { className: "arac" }); const b = (t, fn, c = "ikinci") => arac.append(el("button", { type: "button", className: c, textContent: t, onclick: () => { if (fn() === false) return; isle(kaynak); ciz(); } }));
        if (i > 0) b("↑ Yukarı", () => v.splice(i - 1, 0, v.splice(i, 1)[0]));
        if (i < v.length - 1) b("↓ Aşağı", () => v.splice(i + 1, 0, v.splice(i, 1)[0]));
        if (v.length > 1) b("Sil", () => confirm("Bu satır silinsin mi?") ? void v.splice(i, 1) : false, "tehlike");
        hedef.append(arac);
      });
      const bos = (x, a) => typeof x === "string" ? (a === "tur" ? x : "") : typeof x === "boolean" ? false : Array.isArray(x) ? x.map(y => bos(y)) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([n, y]) => [n, bos(y, n)])) : x;
      ic.append(el("button", { type: "button", className: "ikinci", textContent: "+ Yeni kayıt (en üste, boş)", onclick: () => { if (!v.length) return; v.unshift(bos(v[0])); isle(kaynak); ciz(); } }), " ");
      ic.append(el("button", { type: "button", className: "ikinci", textContent: "+ Ekle (sonuncuyu kopyalar)", onclick: () => { v.push(kopya(v.length ? v[v.length - 1] : "")); isle(kaynak); ciz(); } }));
    };
    ciz();
  }

  /* Sol menü grupları. Listede olmayan bölümler "Diğer" altında görünür. */
  const GRUP = [
    ["Genel", ["genel", "renkler", "menu", "bolumler", "altNot", "analiz"]],
    ["Ana sayfa içerikleri", ["giris", "demo", "adimlar", "kilavuz", "kullanim", "galeri", "ozellikler", "motorlar", "dublaj", "gizlilik", "konsol", "hakkinda", "kapanis"]],
    ["Satış ve sürümler", ["planlar", "magaza", "lisans", "yenilikler"]],
    ["Destek", ["sss", "destek"]],
    ["Gizli başvuru sayfası", ["basvuru"]],
    ["Yasal", ["yasal"]]
  ];
  const acikGrup = new Set(["Genel"]);

  function ciz() {
    document.body.classList.add("panel"); ana.replaceChildren();
    const S = {};
    Object.keys(veri.ayar.nesne).forEach(k => { S[k] = { id: k, ad: AD[k] || k, nesne: veri.ayar.nesne, kaynak: "ayar" }; });
    S.yasal = { id: "yasal", ad: AD.yasal, nesne: { yasal: veri.yasal.nesne }, kaynak: "yasal" };
    const kutu = el("div", { className: "icerik" }), yan = el("nav", { className: "yan" }), baslik = el("h1", { className: "sayfaBasligi" });
    const goster = s => {
      sekme = s.id; baslik.textContent = s.ad; kutu.replaceChildren();
      yan.querySelectorAll("button[data-id]").forEach(b => b.classList.toggle("secili", b.dataset.id === s.id));
      const sec = yan.querySelector(`button[data-id="${s.id}"]`); if (sec) { const g = sec.closest("details"); if (g) g.open = true; }
      yan.classList.remove("acik");
      if (s.id === "yasal") kutu.append(el("p", { innerHTML: "<small>Bunlar taslaktır. [KÖŞELİ] alanları doldurun, hukukçuya kontrol ettirin, sonra \"Taslak uyarısı göster\" kutusunu kapatın.</small>" }));
      const v = s.id === "yasal" ? veri.yasal.nesne : s.nesne[s.id];
      if (v !== null && typeof v === "object" && !Array.isArray(v)) Object.keys(v).forEach(n => dugum(v, n, (s.id === "yasal" ? v[n].baslik : AD[n]) || n, s.kaynak, kutu, false));
      else dugum(s.nesne, s.id, s.ad, s.kaynak, kutu, true);
      scrollTo({ top: 0 });
    };
    const ya = veri.ayar.nesne.basvuru && veri.ayar.nesne.basvuru.yonetimAdresi;
    if (/^https:\/\//.test(ya || "")) yan.append(el("a", { className: "yanLink", href: ya, target: "_blank", rel: "noopener", textContent: "Başvuruları yönet ↗" }));
    const ara = el("input", { type: "text", placeholder: "Menüde ara…", className: "ara" });
    yan.append(ara);
    const bilinen = new Set(GRUP.flatMap(g => g[1])), diger = Object.keys(S).filter(k => !bilinen.has(k));
    const gruplar = GRUP.map(([ad, idler]) => [ad, idler.filter(i => S[i])]); if (diger.length) gruplar.push(["Diğer", diger]);
    const grupKutulari = [];
    gruplar.forEach(([gad, idler]) => {
      if (!idler.length) return;
      const d = el("details", { className: "grup", open: acikGrup.has(gad) }, el("summary", { textContent: gad })), liste = el("div");
      idler.forEach(id => { const b = el("button", { type: "button", textContent: S[id].ad, onclick: () => goster(S[id]) }); b.dataset.id = id; liste.append(b); });
      d.append(liste); d.addEventListener("toggle", () => { d.open ? acikGrup.add(gad) : acikGrup.delete(gad); }); yan.append(d); grupKutulari.push(d);
    });
    ara.oninput = () => {
      const q = ara.value.trim().toLocaleLowerCase("tr");
      grupKutulari.forEach(d => { let var_ = false; d.querySelectorAll("button").forEach(b => { const e = !q || b.textContent.toLocaleLowerCase("tr").includes(q); b.hidden = !e; var_ = var_ || e; }); d.hidden = !var_; if (q && var_) d.open = true; });
    };
    const alt = el("div", { className: "alt" },
      el("button", { id: "kaydet", type: "button", textContent: "Kaydet ve yayınla", disabled: true, onclick: kaydet }),
      el("button", { type: "button", className: "ikinci", textContent: "Önizle", onclick: () => { try { localStorage.setItem("ts_onizleme", JSON.stringify(veri.ayar.nesne)); window.open("../index.html?onizleme"); } catch (e) { mesaj("Önizleme açılamadı.", "hata"); } } }),
      el("button", { type: "button", className: "ikinci", textContent: "Yenile (kaydedilmemişleri at)", onclick: () => { if (!kirli.ayar && !kirli.yasal || confirm("Kaydedilmemiş değişiklikler silinecek.")) baslat(); } }),
      el("small", { textContent: "Kayıttan sonra site birkaç dakikada güncellenir." }));
    const ust = el("div", { className: "ustSerit" }, el("button", { type: "button", className: "ikinci menuDugme", textContent: "☰ Menü", onclick: () => yan.classList.toggle("acik") }), baslik);
    ana.append(el("div", { className: "duzen" }, yan, el("div", { className: "sag" }, ust, kutu, alt)));
    goster(S[sekme] || S.genel);
  }

  async function kaydet() {
    const b = $("kaydet"); b.disabled = true; b.textContent = "Kaydediliyor…";
    try {
      for (const [anahtar, dosya] of [["ayar", "ayarlar.js"], ["yasal", "yasal.js"]]) {
        if (!kirli[anahtar]) continue;
        const d = veri[anahtar];
        const r = await api(dosya, { method: "PUT", body: JSON.stringify({ message: "Panelden güncelleme: " + dosya, branch: cfg.dal, sha: d.sha, content: textToB64(dosyaMetni(d)) }) });
        d.sha = r.content.sha; d.metin = dosyaMetni(d); kirli[anahtar] = false;
      }
      b.textContent = "Kaydedildi"; mesaj("Kaydedildi. Site birkaç dakika içinde güncellenir.");
    } catch (e) { b.disabled = false; b.textContent = "Kaydet ve yayınla"; mesaj(e.message + (e.durum === 409 ? "" : " Değişiklikleriniz sayfada duruyor, tekrar deneyebilirsiniz."), "hata"); }
  }

  $("cikis").onclick = () => { localStorage.removeItem(LS); location.reload(); };
  window.addEventListener("beforeunload", e => { if (kirli.ayar || kirli.yasal) { e.preventDefault(); e.returnValue = ""; } });
  try { cfg = JSON.parse(localStorage.getItem(LS) || "null"); } catch (e) {}
  cfg && cfg.token ? baslat() : girisEkrani();
})();
