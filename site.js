const B = A.bolumler, P = A.planlar;
const kartlar = (l, numarali) => `<div class="izgara">${l.map((x, i) => `<div class="kart">${numarali ? `<div class="no">${i + 1}</div>` : ""}<h3>${k(x.baslik)}</h3><p>${k(x.metin)}</p></div>`).join("")}</div>`;
const bolum = (ad, ic, sinif = "") => B[ad] ? `<section id="${ad}" class="${sinif}"><div class="kap">${ic}</div></section>` : "";
/* Her gün (ziyaretçinin saatine göre gece yarısı) sıradaki sahne gösterilir. */
const sahneler = A.demo.sahneler.length ? A.demo.sahneler : [{ resim: "", konusan: "", asil: "", ceviri: "" }];
const simdi = new Date();
const bugun = Math.floor(Date.UTC(simdi.getFullYear(), simdi.getMonth(), simdi.getDate()) / 864e5) % sahneler.length;
const resimYolu = r => `url("${encodeURI(r || "")}")`;
const sahne = (etkin) => { const o = sahneler[bugun], id = ad => etkin ? `id="${ad}"` : ""; return `<div><div class="sahne" ${id("resim")} style="background-image:${k(resimYolu(o.resim))}"><div class="cevrilen" ${id("cevrilen")}>${etkin ? `<span id="ceviriYazi">${k(o.ceviri)}</span><span id="ceviriAsil" hidden>${k(o.asil)}</span>` : k(o.ceviri)}</div><div class="kutu"><small ${id("konusan")}>${k(o.konusan)}</small><div ${id("asil")}>${k(o.asil)}</div></div></div></div>`; };
const planlar = (P.satisSekli === "web" ? P.web : P.magaza).filter(p => p.goster).map(p => `
  <div class="kart plan ${p.oneCikan ? "one" : ""}">${p.rozet ? `<span class="rozet">${k(p.rozet)}</span>` : ""}
  <h3>${k(p.ad)}</h3><div class="eski">${k(p.eskiFiyat)}</div><div class="fiyat">${k(p.fiyat)} <small>${k(p.donem)}</small></div>
  <ul>${P.maddeler.map(m => `<li>${k(m)}</li>`).join("")}</ul>${dugme(p.buton, p.link || (P.satisSekli === "web" ? "" : A.genel.magazaLinki))}</div>`).join("");
const menuHedef = { kilavuz: "kilavuz", dublaj: "dublaj", nasil: "adimlar", ozellikler: "ozellikler", yenilikler: "yenilikler", planlar: "planlar", sss: "sss", destek: "destek" };

document.title = `${A.genel.uygulamaAdi} · ${A.giris.baslik} ${A.giris.baslikVurgu}`;
document.body.innerHTML = `
<header><div class="kap">${marka()}<nav>${Object.entries(A.menu).filter(([a]) => B[menuHedef[a]]).map(([a, y]) => `<a href="${a === "yenilikler" ? "yenilikler.html" : "#" + menuHedef[a]}"${a === "yenilikler" ? ' target="_blank" rel="noopener"' : ""}>${a === "destek" ? postaSimgesi() : ""}${k(y)}</a>`).join("")}</nav><div class="sosyal">${A.genel.instagram ? `<a href="https://www.instagram.com/${encodeURIComponent(A.genel.instagram)}" target="_blank" rel="noopener" title="@${k(A.genel.instagram)}">${instaSimgesi()}Instagram</a>` : ""}<a href="mailto:${k(A.genel.eposta)}" title="${k(A.genel.eposta)}">${postaSimgesi()}E-posta</a></div>${dugme("İndir", A.genel.magazaLinki)}</div></header>
<main>
${bolum("giris", `<div class="iki"><div><h1>${k(A.giris.baslik)}<span>${k(A.giris.baslikVurgu)}</span></h1><p style="margin-top:20px">${k(A.giris.metin)}</p>
  <div class="sira">${dugme(A.genel.indirButonu, A.genel.magazaLinki)}${B.planlar ? `<a class="btn ikinci" href="#planlar">${k(A.giris.ikinciButon)}</a>` : ""}</div>
  <div class="sira">${A.giris.etiketler.map(e => `<span class="hap">${k(e)}</span>`).join("")}</div></div><div id="vitrin">${sahne(false)}<div class="kucukler">${sahneler.map((o, i) => `<button type="button" data-vitrin="${i}" aria-label="Sahne ${i + 1}" style="background-image:${k(resimYolu(o.resim))}"></button>`).join("")}</div></div></div>`)}
${bolum("dublaj", `<span class="rozet">${k(A.dublaj?.rozet)}</span><h2 style="margin-top:14px">${k(A.dublaj?.baslik)}</h2><p>${k(A.dublaj?.metin)}</p><div class="dalga" aria-hidden="true">${Array.from({length:40},(_, n) => `<i style="animation-delay:-${(n*7%13)/10}s"></i>`).join("")}</div>${kartlar(A.dublaj?.liste || [])}${B.uygulama !== false ? `<div class="sira"><button type="button" class="btn" id="dublajGit">${k(A.dublaj?.buton)}</button></div>` : ""}`, "bant")}
${bolum("kullanim", `<h2>${k(A.kullanim?.baslik)}</h2>${kartlar(A.kullanim?.liste || [])}`)}
${bolum("adimlar", `<h2>${k(A.adimlar.baslik)}</h2>${kartlar(A.adimlar.liste, true)}`)}
${bolum("kilavuz", `<h2>${k(A.kilavuz?.baslik)}</h2><ol class="kilavuz">${(A.kilavuz?.liste || []).map(x => `<li><b>${k(x.baslik)}</b><span>${k(x.metin)}</span></li>`).join("")}</ol>`)}
${bolum("demo", `<h2>${k(A.demo.baslik)}</h2><p>${k(A.demo.not)}</p><div class="deneme"><div class="onizleme">${sahne(true)}<div class="sira" style="margin:14px 0"><button class="btn" id="ac"></button><button class="btn ikinci" id="sonraki">Sonraki örnek</button></div></div><div class="kart" id="stilPaneli"></div></div>`)}
${B.uygulama !== false ? `<section id="uygulama"><div class="kap"><h2>Uygulamayı tanıyın</h2><p>Pencereyi aşağı kaydırın, sol menüden sayfa değiştirin ve numaralara tıklayın.</p>${B.intro !== false ? `<div class="intro"><video id="intro" src="uygulama/intro.mp4" poster="uygulama/intro.webp" playsinline muted preload="metadata"></video><button type="button" class="btn" id="introSes">▶ Introyu sesli izle</button></div>` : ""}<div id="turAlani"></div></div></section>` : ""}
${bolum("galeri", `<h2>${k(A.galeri?.baslik)}</h2><p>${k(A.galeri?.metin)}</p><div class="galeri">${sahneler.map((o, i) => `<button type="button" data-vitrin="${i}" data-git="1"><span style="background-image:${k(resimYolu(o.resim))}"></span><b>${k(o.ceviri)}</b><small>${k(o.asil)}</small></button>`).join("")}</div>`)}
${bolum("ozellikler", `<h2>${k(A.ozellikler.baslik)}</h2>${kartlar(A.ozellikler.liste)}`)}
${bolum("motorlar", `<h2>${k(A.motorlar.baslik)}</h2>${kartlar(A.motorlar.liste)}`)}
${bolum("gizlilik", `<h2>${k(A.gizlilik.baslik)}</h2><p>${k(A.gizlilik.metin)}</p>`, "bant")}
${bolum("konsol", `<h2>${k(A.konsol.baslik)}</h2><p>${k(A.konsol.metin)}</p>`)}
${bolum("planlar", `<h2 style="text-align:center">${k(P.baslik)}</h2><div class="planlar">${planlar}</div>
  <p style="text-align:center;margin-top:22px">${k(P.satisSekli === "web" ? P.webNotu : P.magazaNotu)}<br><a href="yasal.html?s=abonelik">Abonelik koşulları</a> · <a href="yasal.html?s=iade">İptal ve iade</a></p>`)}
${bolum("sss", `<h2>${k(A.sss.baslik)}</h2>${A.sss.liste.map(q => `<details><summary>${k(q.soru)}</summary><p>${k(q.cevap)}</p></details>`).join("")}`)}
${bolum("hakkinda", `<h2>${k(A.hakkinda.baslik)}</h2><p>${k(A.hakkinda.metin)}</p>`)}
${bolum("destek", `<h2>${k(A.destek.baslik)}</h2><p>${k(A.destek.metin)}</p><div class="sira iletisim"><a href="mailto:${k(A.genel.eposta)}">${postaSimgesi()}${k(A.genel.eposta)}</a>${A.genel.instagram ? `<a href="https://www.instagram.com/${encodeURIComponent(A.genel.instagram)}" target="_blank" rel="noopener">${instaSimgesi()}@${k(A.genel.instagram)}</a>` : ""}</div>`)}
${bolum("kapanis", `<h2>${k(A.kapanis.baslik)}</h2><a class="btn" href="#planlar">${k(A.kapanis.buton)}</a>`, "bant")}
</main>${altBilgi()}`;

let sira = bugun, acik = true;
function ciz() {
  const o = sahneler[sira % sahneler.length];
  const el = id => document.getElementById(id);
  if (el("asil")) {
    el("resim").style.backgroundImage = resimYolu(o.resim); el("konusan").textContent = o.konusan;
    el("asil").textContent = o.asil; el("ceviriYazi").textContent = o.ceviri; el("ceviriAsil").textContent = o.asil; el("cevrilen").hidden = !acik;
  }
  if (el("ac")) el("ac").textContent = acik ? A.demo.acik : A.demo.kapali;
}
document.getElementById("ac")?.addEventListener("click", () => { acik = !acik; ciz(); });
document.getElementById("sonraki")?.addEventListener("click", () => { sira++; ciz(); vitrinAc(sira); dondur(); });
ciz();
/* Üstteki büyük ekran: sahneler kendiliğinden döner, küçük resimle seçilir. */
const vitrin = document.getElementById("vitrin");
let vSira = bugun, vSayac;
/* Sitenin renkleri ekrandaki sahneye uyar. */
function temaUygula(o) {
  if (A.genel.temaSahneyeGore === false) return;
  for (const [ad, deger] of Object.entries({ ...A.renkler, ...(o.tema || {}) })) document.documentElement.style.setProperty("--" + ad, deger);
}
function vitrinAc(i) {
  vSira = i % sahneler.length;
  temaUygula(sahneler[vSira]);
  if (!vitrin) return;
  const o = sahneler[vSira], el = vitrin.querySelector(".sahne");
  el.style.backgroundImage = resimYolu(o.resim);
  el.querySelector(".cevrilen").textContent = o.ceviri;
  el.querySelector("small").textContent = o.konusan;
  el.querySelector(".kutu div").textContent = o.asil;
  vitrin.querySelectorAll("[data-vitrin]").forEach((b, n) => b.classList.toggle("secili", n === vSira));
}
function dondur() { clearInterval(vSayac); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) vSayac = setInterval(() => { const r = vitrin?.getBoundingClientRect(); if (r && r.bottom > 80 && r.top < innerHeight) vitrinAc(vSira + 1); }, 12000); }
document.addEventListener("click", e => {
  const b = e.target.closest("[data-vitrin]");
  if (!b) return;
  vitrinAc(+b.dataset.vitrin); dondur();
  if (b.dataset.git) vitrin?.scrollIntoView({ behavior: "smooth", block: "center" });
});
vitrinAc(bugun); dondur();

/* Intro: görünür olunca sessiz oynar; düğmeye basınca baştan sesli oynar. */
const intro = document.getElementById("intro");
if (intro) {
  const g = new IntersectionObserver(x => { if (x[0].isIntersecting) { intro.play().catch(() => {}); g.disconnect(); } }, { threshold: .6 });
  g.observe(intro);
  document.getElementById("introSes").onclick = () => { intro.muted = false; intro.currentTime = 0; intro.play(); };
}

document.getElementById("dublajGit")?.addEventListener("click", () => {
  document.querySelector('.sekmeler [data-sayfa="3"]')?.click();
  document.getElementById("turAlani")?.scrollIntoView({ behavior: "smooth" });
});
for (const dosya of ["stiller.js", "turlar.js", "tur.js"]) { const betik = document.createElement("script"); betik.src = dosya; betik.async = false; document.body.append(betik); }
if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
