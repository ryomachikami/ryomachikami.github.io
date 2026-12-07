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
  var SVG = '<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true"><path d="M50 92 C22 68 6 46 9 27 C12 9 31 3 50 15 C69 3 88 9 91 27 C94 46 78 68 50 92 Z" fill="#d9a441"/><path d="M50 92 L50 99" stroke="#b9822e" stroke-width="3"/></svg>';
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
