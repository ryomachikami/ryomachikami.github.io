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

