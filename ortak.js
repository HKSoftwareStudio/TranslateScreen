/* Sayfaların ortak parçaları. Metin değiştirmek için bu dosyaya değil ayarlar.js'e bakın. */
if (location.search.includes("onizleme")) {
  try { const t = localStorage.getItem("ts_onizleme"); if (t) window.AYAR = JSON.parse(t); } catch (e) {}
}
const A = window.AYAR;
const k = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
for (const [ad, deger] of Object.entries(A.renkler)) document.documentElement.style.setProperty("--" + ad, deger);
const guvenliLink = u => /^https:\/\//i.test(u || "") ? u : "";
function dugme(yazi, link, sinif = "") {
  const u = guvenliLink(link);
  return u ? `<a class="btn ${sinif}" href="${k(u)}">${k(yazi)}</a>`
           : `<span class="btn pasif ${sinif}">${k(yazi)} · ${k(A.genel.yakindaYazisi)}</span>`;
}
const marka = () => `<a class="marka" href="index.html"><img src="${k(A.genel.logo)}" alt="">${k(A.genel.uygulamaAdi)}</a>`;
/* Basit, genel simgeler. Instagram'ın resmi logosunu kullanmak için dosyayı klasöre koyup
   ayarlar.js > genel.instagramLogo alanına adını yazın. */
const simge = ic => `<svg class="simge" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ic}</svg>`;
const postaSimgesi = () => simge('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>');
const instaSimgesi = () => A.genel.instagramLogo ? `<img class="simge" src="${k(A.genel.instagramLogo)}" alt="">`
  : simge('<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/>');
const altBilgi = () => `<footer><div class="kap">${A.altNot?.goster ? `<p class="altNot"><b>${k(A.altNot.baslik)}</b> ${k(A.altNot.metin)}</p>` : ""}${Object.entries(window.YASAL || {}).map(([id, y]) =>
  `<a href="yasal.html?s=${id}">${k(y.baslik)}</a>`).join("")}<p>© ${new Date().getFullYear()} ${k(A.genel.gelistirici)} · <a href="mailto:${k(A.genel.eposta)}">${k(A.genel.eposta)}</a></p></div></footer>`;

/* Ziyaretçi istatistiği: Cloudflare Web Analytics (çerezsiz). Kod boşsa hiçbir şey yüklenmez. */
if (/^[a-f0-9]{32}$/i.test(A.analiz?.cloudflareKodu || "")) {
  const b = document.createElement("script"); b.defer = true; b.src = "https://static.cloudflareinsights.com/beacon.min.js";
  b.dataset.cfBeacon = JSON.stringify({ token: A.analiz.cloudflareKodu }); document.head.append(b);
}

    /* Sitenin adresi (ayarlar.js > genel.siteUrl): arama motorları ve paylaşım önizlemesi için. Gizli sayfada eklenmez. */
    if (/^https:\/\//i.test(A.genel.siteUrl || "") && !document.querySelector('meta[name="robots"]')) {
      const adres = A.genel.siteUrl.replace(/\/?$/, "/") + (location.pathname.split("/").pop() === "index.html" ? "" : location.pathname.split("/").pop());
      const ekle = (ad, deger, oz = "name") => { const m = document.createElement("meta"); m.setAttribute(oz, ad); m.content = deger; document.head.append(m); };
      const l = document.createElement("link"); l.rel = "canonical"; l.href = adres; document.head.append(l);
      ekle("og:url", adres, "property"); ekle("og:title", A.genel.uygulamaAdi, "property"); ekle("og:type", "website", "property");
    }
    