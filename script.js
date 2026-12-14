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
  var buttons = document.querySelectorAll(".filters button[data-filter]");
  var cards = document.querySelectorAll(".card");
  buttons.forEach(function(btn){
    btn.addEventListener("click", function(){
      buttons.forEach(function(b){ b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      cards.forEach(function(c){
        var tags = (c.getAttribute("data-tags") || "").split(" ");
        c.hidden = !(f === "all" || tags.indexOf(f) !== -1);
        c.classList.remove("card--centered");
      });
    });
  });
  // Works List/Tile view toggle
  var viewBtns = document.querySelectorAll(".view-toggle button[data-view]");
  var worksMain = document.querySelector(".works-main");
  function setView(v, save){
    if (!worksMain) return;
    worksMain.classList.toggle("is-tile", v === "tile");
    viewBtns.forEach(function(b){ b.classList.toggle("active", b.getAttribute("data-view") === v); });
    if (save !== false) { try { localStorage.setItem("portfolio-view", v); } catch(e) {} }
  }
  viewBtns.forEach(function(b){
    b.addEventListener("click", function(){ setView(b.getAttribute("data-view")); });
  });
  // On mobile the filter/view controls are hidden, so never leave the list
  // stuck in Tile or filtered state there; restore both back on PC widths.
  var mqDesktop = window.matchMedia("(min-width:761px)");
  var savedFilter = "all";
  function applyFilter(f){
    buttons.forEach(function(b){ b.classList.toggle("active", b.getAttribute("data-filter") === f); });
    cards.forEach(function(c){
      var tags = (c.getAttribute("data-tags") || "").split(" ");
      c.hidden = !(f === "all" || tags.indexOf(f) !== -1);
    });
  }
  buttons.forEach(function(btn){
    btn.addEventListener("click", function(){ savedFilter = btn.getAttribute("data-filter"); });
  });
  function applyResponsiveState(){
    if (!worksMain) return;
    if (mqDesktop.matches) {
      var v = "list";
      try { v = localStorage.getItem("portfolio-view") || "list"; } catch(e) {}
      setView(v, false);
      applyFilter(savedFilter);
    } else {
      setView("list", false);
      applyFilter("all");
    }
  }
  applyResponsiveState();
  if (mqDesktop.addEventListener) mqDesktop.addEventListener("change", applyResponsiveState);
  // Lightbox
  var lb = document.querySelector(".lightbox");
  if (lb) {
    var lbImg = lb.querySelector("img");
    document.querySelectorAll(".gallery img").forEach(function(img){
      img.addEventListener("click", function(){ lbImg.src = img.src; lbImg.alt = img.alt; lb.hidden = false; });
    });
    lb.addEventListener("click", function(){ lb.hidden = true; lbImg.removeAttribute("src"); });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape") { lb.hidden = true; lbImg.removeAttribute("src"); } });
  }
})();

// Easter egg: tap the name 5 times and ginkgo leaves fall.
// Leaf outline traced from the reference photo the owner provided.
(function () {
  var title = document.querySelector(".home-name");
  if (!title) return;
  var PATH = "M66.2 1.3 L57.7 0.3 L56.0 1.4 L54.5 4.3 L52.4 19.8 L51.4 19.8 L49.4 11.2 L49.0 6.4 L48.2 4.3 L45.5 0.1 L41.8 0.0 L37.3 1.3 L33.8 1.4 L29.8 3.9 L25.8 4.2 L20.8 8.1 L20.1 9.2 L17.1 10.6 L16.2 11.7 L15.6 14.1 L13.8 17.1 L10.1 19.4 L8.5 21.3 L6.7 25.0 L5.0 26.9 L4.6 30.1 L2.6 31.1 L1.8 35.6 L1.1 36.0 L0.1 44.1 L0.7 45.5 L3.3 47.4 L8.4 48.7 L14.8 49.4 L33.2 54.4 L37.6 56.9 L46.3 63.9 L49.3 68.2 L50.9 73.3 L49.4 89.6 L44.8 108.0 L41.4 115.2 L41.8 116.7 L43.8 115.9 L44.4 115.1 L46.8 108.5 L50.9 88.6 L53.4 68.3 L55.2 63.9 L60.4 57.9 L64.5 55.7 L81.5 50.6 L94.9 48.3 L96.8 47.6 L99.9 43.9 L99.6 41.5 L97.8 37.1 L98.6 32.2 L97.6 28.4 L95.7 26.3 L93.3 25.6 L92.1 24.6 L89.8 19.1 L86.3 13.8 L77.0 7.5 L75.3 6.8 L73.5 7.0 L72.1 4.5 L69.4 3.9 Z";
  var COLORS = ["#d9a441", "#c9852f", "#e3b959", "#b97a24", "#dfa13c"];
  var taps = 0, timer = null, running = false;
  function leafSVG(color) {
    return '<svg viewBox="0 0 100 116.8" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="' + PATH + '" fill="' + color + '"/></svg>';
  }
  function fall() {
    if (running) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    running = true;
    var layer = document.createElement("div");
    layer.className = "ginkgo-layer";
    document.body.appendChild(layer);
    var total = 26;
    for (var i = 0; i < total; i++) {
      (function (i) {
        var leaf = document.createElement("div");
        leaf.className = "ginkgo-leaf";
        var size = 22 + Math.random() * 34;
        leaf.style.width = size + "px";
        leaf.style.height = size * 1.168 + "px";
        leaf.style.left = Math.random() * 96 + "vw";
        leaf.style.setProperty("--drift", (Math.random() * 160 - 80).toFixed(0) + "px");
        leaf.style.setProperty("--spin", (Math.random() * 560 - 280).toFixed(0) + "deg");
        var dur = 5.5 + Math.random() * 4.5;
        leaf.style.animationDuration = dur + "s";
        leaf.style.animationDelay = (Math.random() * 2.2) + "s";
        leaf.innerHTML = leafSVG(COLORS[i % COLORS.length]);
        layer.appendChild(leaf);
      })(i);
    }
    setTimeout(function () { layer.remove(); running = false; }, 12500);
  }
  title.addEventListener("click", function () {
    taps++;
    clearTimeout(timer);
    timer = setTimeout(function () { taps = 0; }, 1600);
    if (taps >= 5) { taps = 0; fall(); }
  });
})();

/* Works parallax: images drift slightly slower than scroll */
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var imgs = Array.prototype.slice.call(document.querySelectorAll(".works-main .card-media img, .g-item-main img"));
  if (!imgs.length) return;
  var ticking = false;
  function update() {
    ticking = false;
    var vh = window.innerHeight;
    imgs.forEach(function (img) {
      var r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); /* -1..1 */
      var amp = Math.min(18, r.height * 0.035); /* stay within scale(1.07) headroom: no edge gap */
      img.style.transform = "scale(1.07) translateY(" + (p * -amp).toFixed(1) + "px)";
    });
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();
// Mobile hamburger menu (full-screen overlay)
(function(){
  var btn=document.querySelector(".menu-toggle");
  var header=document.querySelector(".site-header");
  if(!btn||!header)return;
  var nav=header.querySelector("nav");
  var scrollY=0;
  function setOpen(open){
    var was=header.classList.contains("menu-open");
    if(open===was)return;
    header.classList.toggle("menu-open",open);
    btn.setAttribute("aria-expanded",open?"true":"false");
    if(open){
      scrollY=window.scrollY;
      document.body.classList.add("menu-locked");
      document.body.style.top=(-scrollY)+"px";
      document.body.style.position="fixed";
      document.body.style.left="0";document.body.style.right="0";
      var first=nav&&nav.querySelector("a");
      if(first)first.focus({preventScroll:true});
    }else{
      document.body.classList.remove("menu-locked");
      document.body.style.position="";document.body.style.top="";
      document.body.style.left="";document.body.style.right="";
      window.scrollTo(0,scrollY);
      btn.focus({preventScroll:true});
    }
  }
  btn.addEventListener("click",function(){setOpen(!header.classList.contains("menu-open"));});
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape")setOpen(false);
  });
  window.addEventListener("resize",function(){
    if(window.innerWidth>760)setOpen(false);
  });
  window.addEventListener("pageshow",function(){setOpen(false);});
  window.addEventListener("popstate",function(){setOpen(false);});
})();
