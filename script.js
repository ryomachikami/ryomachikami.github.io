(function(){
  // Footer year
  var y = new Date().getFullYear();
  document.querySelectorAll(".year").forEach(function(el){ el.textContent = y; });
  // Remember language choice (switcher itself is plain links to per-language URLs)
  document.querySelectorAll(".lang-switch a").forEach(function(a){
    a.addEventListener("click", function(){
      try { localStorage.setItem("portfolio-lang", a.getAttribute("data-lang")); } catch(e) {}
    });
  });
  // Works filter
  var buttons = document.querySelectorAll(".filters button");
  var cards = document.querySelectorAll(".card");
  buttons.forEach(function(btn){
    btn.addEventListener("click", function(){
      buttons.forEach(function(b){ b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      cards.forEach(function(c){
        var tags = (c.getAttribute("data-tags") || "").split(" ");
        c.hidden = !(f === "all" || tags.indexOf(f) !== -1);
      });
    });
  });
  // Lightbox
  var lb = document.querySelector(".lightbox");
  if (lb) {
    var lbImg = lb.querySelector("img");
    document.querySelectorAll(".gallery img").forEach(function(img){
      img.addEventListener("click", function(){ lbImg.src = img.src; lbImg.alt = img.alt; lb.hidden = false; });
    });
    lb.addEventListener("click", function(){ lb.hidden = true; lbImg.src = ""; });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape") { lb.hidden = true; lbImg.src = ""; } });
  }
})();

// Easter egg: tap the name on Home five times and ginkgo leaves fall.
(function(){
  var name = document.querySelector(".home-name");
  if (!name) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var count = 0, timer = null;
  var SVG = '<svg viewBox="0 0 120 110" width="100%" height="100%" aria-hidden="true">'
  + '<path d="M60 52 C42 45 20 37 9 27 C4 22 5 15 12 11 C20 6 32 6 42 9 C48 11 53 14 57 18 C58 19 59 21 60 23 C61 21 62 19 63 18 C67 14 72 11 78 9 C88 6 100 6 108 11 C115 15 116 22 111 27 C100 37 78 45 60 52 Z" fill="#d9a441"/>'
  + '<g stroke="#b9822e" stroke-width="1" opacity="0.38">'
  + '<path d="M60 50 C48 38 34 26 20 18" fill="none"/>'
  + '<path d="M60 50 C53 36 44 22 34 12" fill="none"/>'
  + '<path d="M60 50 C57 36 54 24 50 14" fill="none"/>'
  + '<path d="M60 50 C63 36 66 24 70 14" fill="none"/>'
  + '<path d="M60 50 C67 36 76 22 86 12" fill="none"/>'
  + '<path d="M60 50 C72 38 86 26 100 18" fill="none"/>'
  + '</g>'
  + '<path d="M60 51 C59 68 61 88 57 106" stroke="#c08c2e" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
  + '</svg>';
  name.style.cursor = "default";
  name.addEventListener("click", function(){
    count++;
    clearTimeout(timer);
    timer = setTimeout(function(){ count = 0; }, 1600);
    if (count < 5) return;
    count = 0;
    for (var i = 0; i < 7; i++) {
      (function(i){
        var leaf = document.createElement("div");
        leaf.className = "ginkgo-leaf";
        var size = 18 + Math.random() * 16;
        leaf.style.width = size + "px";
        leaf.style.height = size + "px";
        leaf.style.left = (8 + Math.random() * 84) + "vw";
        leaf.style.animationDuration = (3.4 + Math.random() * 2.2) + "s";
        leaf.style.animationDelay = (i * 0.22) + "s";
        leaf.innerHTML = SVG;
        document.body.appendChild(leaf);
        setTimeout(function(){ leaf.remove(); }, 8000);
      })(i);
    }
  });
})();
