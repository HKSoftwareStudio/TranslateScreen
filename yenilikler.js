/* Yenilikler (sürüm geçmişi) sayfası. İçerik ayarlar.js > yenilikler bölümünden gelir. */
const YN = A.yenilikler || { liste: [] };
const surumKart = (x, ek = "") => `<li class="surum ${ek}${x.store ? " store" : ""}"><div class="kart"><div class="sbas"><b>${/^\d/.test(x.surum) ? "v" : ""}${k(x.surum)}</b>${x.tur ? `<span class="hap">${k(x.tur)}</span>` : ""}${x.store ? `<span class="rozet">Microsoft Store</span>` : ""}</div><h3>${k(x.baslik)}</h3><p>${k(x.metin)}</p></div></li>`;
const surumler = () => { const n = 1e9, y = YN.yakinda;
  return `<h2>${k(YN.baslik)}</h2>${YN.not ? `<p>${k(YN.not)}</p>` : ""}<ol class="surumler">${y && y.goster ? surumKart({ ...y, tur: "Yakında" }, "yakinda ") : ""}${(YN.liste || []).map((x, i) => surumKart(x, i >= n ? "fazla gizli" : "")).join("")}</ol>${(YN.liste || []).length > n ? `<div class="sira"><button type="button" class="btn ikinci" id="surumDugme">${k(YN.tumunuGoster)}</button></div>` : ""}`; };
document.title = `${YN.baslik} · ${A.genel.uygulamaAdi}`;
document.body.innerHTML = `<header><div class="kap">${marka()}<a href="index.html">Ana sayfa</a></div></header><main><section><div class="kap">${surumler()}</div></section></main>${altBilgi()}`;
