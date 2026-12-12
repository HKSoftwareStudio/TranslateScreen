/* Sitedeki altyazı görünümü denemesi. Seçenekler uygulamadaki "Altyazı Görünümü" sayfasıyla aynıdır. */
(() => {
  const kutu = document.getElementById("cevrilen"), panel = document.getElementById("stilPaneli");
  if (!kutu || !panel) return;
  const VARSAYILAN = { font: "Segoe UI", boyut: 26, kalin: true, renk: "#ffffff", kenar: 0, kenarRengi: "#000000",
    arka: true, arkaRengi: "#000000", opaklik: 100, asil: false, asilRengi: "#bdbdbd", konum: "bolge" };
  const HAZIR = [["Görünüm 1", {}], ["Sarı yazı", { renk: "#ffd84a" }], ["Kutusuz", { arka: false, kenar: 3, boyut: 30 }],
    ["Mavi kutu", { arkaRengi: "#0b1b3a", renk: "#bfe3ff" }], ["Büyük yazı", { boyut: 40 }],
    ["Orijinalli", { boyut: 24, asil: true, asilRengi: "#9fb4d8" }]];
  const FONTLAR = ["Segoe UI", "Arial", "Calibri", "Verdana", "Tahoma", "Trebuchet MS", "Bahnschrift", "Consolas", "Georgia", "Arial Black", "Impact", "Comic Sans MS"];
  let s = { ...VARSAYILAN };

  const secim = (ad, y, liste) => `<label>${y}<select data-s="${ad}">${liste.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>`;
  const kaydirac = (ad, y, min, max, adim, birim) => `<label>${y} <b data-d="${ad}" data-b="${birim}"></b><input type="range" data-s="${ad}" min="${min}" max="${max}" step="${adim}"></label>`;
  const renk = (ad, y) => `<label class="yan">${y}<input type="color" data-s="${ad}"></label>`;
  const onay = (ad, y) => `<label class="yan">${y}<input type="checkbox" data-s="${ad}"></label>`;
  panel.innerHTML = `<div class="hazirlar">${HAZIR.map(([ad], i) => `<button type="button" data-h="${i}">${ad}</button>`).join("")}</div>
    ${secim("font", "Yazı tipi", FONTLAR.map(f => [f, f]))}
    ${kaydirac("boyut", "Yazı boyutu", 12, 72, 1, " pt")}
    ${onay("kalin", "Kalın yazı")}${renk("renk", "Yazı rengi")}
    ${kaydirac("kenar", "Kenarlık kalınlığı", 0, 4, 1, " px")}${renk("kenarRengi", "Kenarlık rengi")}
    ${onay("arka", "Arka plan kutusu")}${renk("arkaRengi", "Arka plan rengi")}
    ${kaydirac("opaklik", "Pencere opaklığı", 30, 100, 5, "%")}
    ${onay("asil", "Orijinal metni de göster")}${renk("asilRengi", "Orijinal metin rengi")}
    ${secim("konum", "Konum", [["bolge", "Bölge üstünde"], ["ust", "Ekran üstü"], ["alt", "Ekran altı"]])}
    <button type="button" class="btn ikinci" id="sifirla">Görünümü sıfırla</button>`;

  function uygula() {
    const yazi = document.getElementById("ceviriYazi"), asil = document.getElementById("ceviriAsil");
    // Kutu kapalıyken uygulama en az 2 piksel kenarlık uygular.
    const p = s.arka ? +s.kenar : Math.max(2, +s.kenar);
    const golge = [];
    if (p) for (let a = 0; a < 16; a++) golge.push(`${(Math.cos(a * Math.PI / 8) * p).toFixed(2)}px ${(Math.sin(a * Math.PI / 8) * p).toFixed(2)}px 0 ${s.kenarRengi}`);
    kutu.style.fontFamily = `"${s.font}", sans-serif`;
    kutu.style.background = s.arka ? s.arkaRengi : "transparent";
    kutu.style.opacity = s.opaklik / 100;
    kutu.style.textShadow = golge.join(",") || "none";
    kutu.style.setProperty("--boyut", s.boyut);
    yazi.style.color = s.renk; yazi.style.fontWeight = s.kalin ? 700 : 400;
    asil.style.color = s.asilRengi; asil.hidden = !s.asil;
    kutu.dataset.konum = s.konum;
    panel.querySelectorAll("[data-s]").forEach(g => { if (g.type === "checkbox") g.checked = s[g.dataset.s]; else g.value = s[g.dataset.s]; });
    panel.querySelectorAll("[data-d]").forEach(b => b.textContent = b.dataset.b === "%" ? "%" + s[b.dataset.d] : s[b.dataset.d] + b.dataset.b);
  }
  panel.addEventListener("input", e => {
    const g = e.target, ad = g.dataset.s;
    if (!ad) return;
    s[ad] = g.type === "checkbox" ? g.checked : g.type === "range" ? +g.value : g.value;
    uygula();
  });
  panel.addEventListener("click", e => {
    if (e.target.dataset.h !== undefined) s = { ...VARSAYILAN, ...HAZIR[e.target.dataset.h][1] };
    else if (e.target.id === "sifirla") s = { ...VARSAYILAN };
    else return;
    uygula();
  });
  uygula();
})();
