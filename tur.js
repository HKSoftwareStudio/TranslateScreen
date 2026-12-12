/* Videodan alınan gerçek ekran görüntüleriyle kaydırılabilir uygulama penceresi. */
(() => {
  const yer = document.getElementById("turAlani");
  if (!yer || !window.TURLAR) return;
  const W = 1189, MH = 1173, MW = 239;
  yer.innerHTML = `<div class="sekmeler">${TURLAR.map((t, i) => `<button type="button" data-sayfa="${i}">${k(t.ad)}</button>`).join("")}</div>
    <div class="turDuzen"><div class="pencere"><img src="uygulama/ust.webp" alt="" class="ustcubuk">
      <div class="govde"><div class="menu"><div class="menuic"><img id="menuResim" alt="">${TURLAR.map((t, i) =>
        `<button type="button" data-sayfa="${i}" aria-label="${k(t.ad)}" title="${k(t.ad)}" style="top:${(83.5 + 40 * i) / MH * 100}%"></button>`).join("")}</div></div>
      <div class="icerik" tabindex="0"><div class="tuval"></div></div></div></div>
    <div><div class="ipucu">👆 Turuncu çerçevelere veya listeye tıklayın</div><div class="aciklama" aria-live="polite"></div></div></div>
    <div class="mini"><div><h3>Yuvarlak buton ve mini pencere</h3><p>Oyundayken ekranda duran yuvarlak butonu istediğiniz yere sürükleyin. Tıklayınca mini pencere açılır; monitör ve motor seçer, performansı izlersiniz.</p><p class="ipucu" style="margin-top:12px">👆 Yandaki butonu sürükleyin veya tıklayın</p></div>
      <div class="masa"><button type="button" class="balon" aria-label="Mini pencereyi aç veya kapat"><img src="uygulama/balon.webp" alt=""></button>
      <div class="panel"><img src="uygulama/mini.webp" alt="Oyun içi mini pencere"><button type="button" aria-label="Küçült" title="Küçült"></button></div></div></div>`;
  const icerik = yer.querySelector(".icerik"), tuval = yer.querySelector(".tuval"), liste = yer.querySelector(".aciklama");
  let t;
  function sec(n, kaydir) {
    const p = t.noktalar[n];
    yer.querySelectorAll("[data-n]").forEach(e => e.classList.toggle("secili", +e.dataset.n === n));
    if (kaydir) icerik.scrollTo({ top: (p[1] + Math.min(p[3], 300) / 2) / t.y * tuval.offsetHeight - icerik.clientHeight / 2, behavior: "smooth" });
    else {
      const m = liste.querySelector(`[data-n="${n}"]`);
      liste.scrollTo({ top: m.offsetTop - liste.offsetTop - 40, behavior: "smooth" });
    }
  }
  function ac(i) {
    t = TURLAR[i];
    document.getElementById("menuResim").src = `uygulama/menu-${t.id}.webp`;
    tuval.innerHTML = `<img src="uygulama/${t.id}.webp" width="${W}" height="${t.y}" alt="${k(t.ad)} ekranı">` +
      t.noktalar.map(([x, y, g, h, ad], n) => `<button type="button" class="alan" data-n="${n}" aria-label="${n + 1}: ${k(ad)}" title="${k(ad)}" style="left:${x / W * 100}%;top:${y / t.y * 100}%;width:${g / W * 100}%;height:${h / t.y * 100}%"><i>${n + 1}</i></button>`).join("");
    liste.innerHTML = t.noktalar.map((p, n) => `<button type="button" data-n="${n}"><i>${n + 1}</i><span><b>${k(p[4])}</b>${k(p[5])}</span></button>`).join("");
    yer.querySelectorAll("[data-sayfa]").forEach(b => b.classList.toggle("secili", +b.dataset.sayfa === i));
    icerik.scrollTop = 0;
  }
  yer.addEventListener("click", e => {
    const s = e.target.closest("[data-sayfa]"), n = e.target.closest("[data-n]");
    if (s) ac(+s.dataset.sayfa);
    else if (n) sec(+n.dataset.n, !n.classList.contains("alan"));
  });

  // Yuvarlak buton: sürüklenir; tıklanınca mini pencere açılıp kapanır.
  const masa = yer.querySelector(".masa"), balon = yer.querySelector(".balon"), panel = yer.querySelector(".panel");
  let bas = null, tasindi = false;
  const sinirla = (v, enFazla) => Math.max(0, Math.min(v, enFazla));
  balon.addEventListener("pointerdown", e => { bas = [e.clientX - balon.offsetLeft, e.clientY - balon.offsetTop, e.clientX, e.clientY]; tasindi = false; balon.setPointerCapture(e.pointerId); });
  balon.addEventListener("pointermove", e => {
    if (!bas) return;
    if (Math.hypot(e.clientX - bas[2], e.clientY - bas[3]) > 4) tasindi = true;
    if (!tasindi) return;
    balon.style.left = sinirla(e.clientX - bas[0], masa.clientWidth - balon.offsetWidth) + "px";
    balon.style.top = sinirla(e.clientY - bas[1], masa.clientHeight - balon.offsetHeight) + "px";
    panel.hidden = true;
  });
  balon.addEventListener("pointerup", () => { bas = null; });
  balon.addEventListener("pointercancel", () => { bas = null; });
  balon.addEventListener("click", () => {
    if (tasindi) { tasindi = false; return; }
    panel.hidden = !panel.hidden;
    if (panel.hidden) return;
    const sag = balon.offsetLeft + balon.offsetWidth + 16;
    panel.style.left = sinirla(sag + panel.offsetWidth <= masa.clientWidth ? sag : balon.offsetLeft - panel.offsetWidth - 16, masa.clientWidth - panel.offsetWidth) + "px";
    panel.style.top = sinirla(balon.offsetTop, masa.clientHeight - panel.offsetHeight) + "px";
  });
  panel.querySelector("button").onclick = () => { panel.hidden = true; };
  ac(0);
})();
