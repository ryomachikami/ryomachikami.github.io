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
  var SVG = '<svg viewBox="0 0 160 132" width="100%" height="100%" aria-hidden="true">'
  + '<path d="M80 58 C58 50 30 40 14 28 C9 24 9 16 14 12 L30 8 Q38 10 46 8 L60 7 Q68 8 74 9 C76 14 78 24 80 36 C82 24 84 14 86 9 Q92 8 100 7 L114 8 Q122 10 130 8 L146 12 C151 16 151 24 146 28 C130 40 102 50 80 58 Z" fill="#d9a441"/>'
  + '<g stroke="#b9822e" stroke-width="1" opacity="0.35">'
  + '<path d="M80 55 C64 42 44 28 24 18" fill="none"/>'
  + '<path d="M80 55 C70 40 56 22 40 11" fill="none"/>'
  + '<path d="M80 55 C75 40 68 24 60 13" fill="none"/>'
  + '<path d="M80 55 C85 40 92 24 100 13" fill="none"/>'
  + '<path d="M80 55 C90 40 104 22 120 11" fill="none"/>'
  + '<path d="M80 55 C96 42 116 28 136 18" fill="none"/>'
  + '</g>'
  + '<path d="M80 57 C79 78 81 102 76 128" stroke="#c08c2e" stroke-width="3" fill="none" stroke-linecap="round"/>'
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
        var size = 30 + Math.random() * 18;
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
