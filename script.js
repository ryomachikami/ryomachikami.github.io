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
  var SVG = '<svg viewBox="0 0 100 104" width="100%" height="100%" aria-hidden="true">'
  + '<path d="M50 74 C38 70 24 63 16 51 C7 38 5 23 12 14 C19 5 34 4 44 11 C47 13 49 16 50 19 C51 16 53 13 56 11 C66 4 81 5 88 14 C95 23 93 38 84 51 C76 63 62 70 50 74 Z" fill="#d9a441"/>'
  + '<g stroke="#b9822e" stroke-width="1.1" opacity="0.4">'
  + '<path d="M50 71 C40 55 28 38 17 24" fill="none"/>'
  + '<path d="M50 71 C44 52 37 32 30 15" fill="none"/>'
  + '<path d="M50 71 C49 55 48 38 46 20" fill="none"/>'
  + '<path d="M50 71 C51 55 52 38 54 20" fill="none"/>'
  + '<path d="M50 71 C56 52 63 32 70 15" fill="none"/>'
  + '<path d="M50 71 C60 55 72 38 83 24" fill="none"/>'
  + '</g>'
  + '<path d="M50 73 C50 84 50 94 50 102" stroke="#b9822e" stroke-width="3" fill="none"/>'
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
