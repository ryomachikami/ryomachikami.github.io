(function(){
  // Footer year
  var y = new Date().getFullYear();
  document.querySelectorAll(".year").forEach(function(el){ el.textContent = y; });
  // Works filter + List/Tile view toggle
  var buttons = document.querySelectorAll(".filters button[data-filter]");
  var cards = document.querySelectorAll(".card");
  var viewBtns = document.querySelectorAll(".view-toggle button[data-view]");
  var worksMain = document.querySelector(".works-main");
  var savedFilter = "all";
  function updateParallax(){
    if (window.__parallaxUpdate) window.__parallaxUpdate();
  }
  function applyFilter(f){
    buttons.forEach(function(b){
      var on = b.getAttribute("data-filter") === f;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    cards.forEach(function(c){
      var tags = (c.getAttribute("data-tags") || "").split(" ");
      c.hidden = !(f === "all" || tags.indexOf(f) !== -1);
    });
    updateParallax();
  }
  function setView(v, save){
    if (!worksMain) return;
    worksMain.classList.toggle("is-tile", v === "tile");
    viewBtns.forEach(function(b){
      var on = b.getAttribute("data-view") === v;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (save !== false) { try { localStorage.setItem("portfolio-view", v); } catch(e) {} }
    updateParallax();
  }
  buttons.forEach(function(btn){
    btn.addEventListener("click", function(){
      savedFilter = btn.getAttribute("data-filter");
      applyFilter(savedFilter);
    });
  });
  viewBtns.forEach(function(b){
    b.addEventListener("click", function(){ setView(b.getAttribute("data-view")); });
  });
  // On mobile the filter/view controls are hidden, so never leave the list
  // stuck in Tile or filtered state there; restore both back on PC widths.
  var mqDesktop = window.matchMedia("(min-width:761px)");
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
  // Lightbox (accessible modal, v41): close button, Escape, focus
  // return, scroll lock, Tab stays on the close button.
  var lb = document.querySelector(".lightbox");
  if (lb) {
    var lbImg = lb.querySelector("img");
    var lbClose = lb.querySelector(".lightbox-close");
    var lbReturn = null, lbScrollY = 0;
    function lbOpen(img){
      lbReturn = img; lbScrollY = window.scrollY;
      lbImg.src = img.src; lbImg.alt = img.alt; lb.hidden = false;
      document.body.style.overflow = "hidden";
      if (lbClose) lbClose.focus({preventScroll:true});
    }
    function lbShut(){
      if (lb.hidden) return;
      lb.hidden = true; lbImg.removeAttribute("src");
      document.body.style.overflow = "";
      window.scrollTo({top:lbScrollY,behavior:"instant"});
      if (lbReturn) lbReturn.focus({preventScroll:true});
    }
    document.querySelectorAll(".gallery img").forEach(function(img){
      img.addEventListener("click", function(){ lbOpen(img); });
      img.addEventListener("keydown", function(e){
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lbOpen(img); }
      });
    });
    lb.addEventListener("click", function(e){ if (e.target === lb || e.target === lbImg) lbShut(); });
    if (lbClose) lbClose.addEventListener("click", lbShut);
    document.addEventListener("keydown", function(e){
      if (lb.hidden) return;
      if (e.key === "Escape") lbShut();
      else if (e.key === "Tab") { e.preventDefault(); if (lbClose) lbClose.focus({preventScroll:true}); }
    });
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
  // Shake the phone and the leaves fall (mobile home only).
  // Like shaking a tree: the gesture and the phenomenon match.
  if (window.matchMedia("(max-width:760px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      typeof DeviceMotionEvent !== "undefined") {
    var lastShake = 0, px = null, py = null, pz = null;
    function onMotion(e) {
      var a = e.acceleration;
      if (!a || a.x === null) a = e.accelerationIncludingGravity;
      if (!a || a.x === null) return;
      if (px !== null) {
        var delta = Math.abs(a.x - px) + Math.abs(a.y - py) + Math.abs(a.z - pz);
        var now = Date.now();
        if (delta > 32 && now - lastShake > 3500) { lastShake = now; fall(); }
      }
      px = a.x; py = a.y; pz = a.z;
    }
    function listen() { window.addEventListener("devicemotion", onMotion); }
    if (typeof DeviceMotionEvent.requestPermission === "function") {
      // iOS: permission must come from a user gesture, and pointerdown
      // does not reliably count as one — ask from click instead.
      // Ask on a tap that is not a language link, so navigation is
      // never blocked. If the request fails or is denied, a later tap
      // may retry, but rapid taps must not stack dialogs.
      var asking = false, granted = false, lastAsk = 0;
      document.addEventListener("click", function (e) {
        if (granted || asking || e.target.closest("a")) return;
        var now = Date.now();
        if (now - lastAsk < 2000) return;
        lastAsk = now;
        asking = true;
        DeviceMotionEvent.requestPermission().then(function (state) {
          asking = false;
          if (state === "granted") { granted = true; listen(); }
        }).catch(function () {
          asking = false; /* denied: next tap may retry; 5-tap egg still works */
        });
      });
    } else {
      listen();
    }
  }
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
  window.__parallaxUpdate = function(){ requestAnimationFrame(update); };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();
// Mobile hamburger menu (full-screen overlay; focus trap + inert
// background, v41). Focus moves into the menu only when opened by
// keyboard, so tap-open shows no focus rectangle on iOS.
(function(){
  var btn=document.querySelector(".menu-toggle");
  var header=document.querySelector(".site-header");
  if(!btn||!header)return;
  var scrollY=0;
  function background(){ return document.querySelectorAll("main, footer"); }
  function setOpen(open, viaKeyboard){
    var was=header.classList.contains("menu-open");
    if(open===was)return;
    header.classList.toggle("menu-open",open);
    btn.setAttribute("aria-expanded",open?"true":"false");
    background().forEach(function(el){ if(open){el.setAttribute("inert","");}else{el.removeAttribute("inert");} });
    if(open){
      scrollY=window.scrollY;
      document.body.classList.add("menu-locked");
      document.body.style.top=(-scrollY)+"px";
      document.body.style.position="fixed";
      document.body.style.left="0";document.body.style.right="0";
      if(viaKeyboard){
        var first=header.querySelector("nav a");
        if(first)first.focus({preventScroll:true});
      }
    }else{
      document.body.classList.remove("menu-locked");
      document.body.style.position="";document.body.style.top="";
      document.body.style.left="";document.body.style.right="";
      window.scrollTo({top:scrollY,behavior:"instant"});
      btn.focus({preventScroll:true});
    }
  }
  btn.addEventListener("click",function(e){setOpen(!header.classList.contains("menu-open"), e.detail===0);});
  document.addEventListener("keydown",function(e){
    if(!header.classList.contains("menu-open"))return;
    if(e.key==="Escape")setOpen(false);
    else if(e.key==="Tab"){
      var items=Array.prototype.slice.call(header.querySelectorAll("nav a, .menu-toggle, .logo"));
      if(!items.length)return;
      var first=items[0], last=items[items.length-1];
      if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus({preventScroll:true});}
      else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus({preventScroll:true});}
    }
  });
  var mqMenu=window.matchMedia("(min-width:761px)");
  function onMq(){ if(mqMenu.matches)setOpen(false); }
  if(mqMenu.addEventListener)mqMenu.addEventListener("change",onMq);
  window.addEventListener("pageshow",function(){setOpen(false);});
  window.addEventListener("popstate",function(){setOpen(false);});
})();
// Body text: if the last line of a paragraph holds only a few characters,
// tighten letter-spacing slightly (max -0.02em) to pull it back onto the previous line.
(function(){
  var els=document.querySelectorAll(".work .desc,.about-text,.contact-text");
  if(!els.length)return;
  var MAX_TIGHTEN=0.02, STEP=0.005;
  function linesOf(el){
    var range=document.createRange();
    range.selectNodeContents(el);
    var rects=range.getClientRects(), lines=[];
    for(var i=0;i<rects.length;i++){
      if(rects[i].width===0)continue;
      var found=null;
      for(var j=0;j<lines.length;j++){ if(Math.abs(lines[j].top-rects[i].top)<2){found=lines[j];break;} }
      if(found){ found.width=Math.max(found.width,rects[i].right-lines[j].left); }
      else lines.push({top:rects[i].top,left:rects[i].left,width:rects[i].width});
    }
    return lines;
  }
  function adjust(el){
    el.style.letterSpacing="";
    var cs=getComputedStyle(el);
    var fontSize=parseFloat(cs.fontSize);
    var base=cs.letterSpacing==="normal"?0:parseFloat(cs.letterSpacing);
    var lines=linesOf(el);
    if(lines.length<2)return;
    var last=lines[lines.length-1];
    /* only when the final line is a few characters (<= ~4 full-width chars) */
    if(last.width>fontSize*4)return;
    var target=lines.length-1;
    for(var t=STEP;t<=MAX_TIGHTEN+1e-9;t+=STEP){
      el.style.letterSpacing=(base/fontSize-t).toFixed(4)+"em";
      if(linesOf(el).length<=target)return; /* pulled back: keep */
    }
    el.style.letterSpacing=""; /* could not pull back: restore */
  }
  function run(){ els.forEach(adjust); }
  var timer=null;
  window.addEventListener("resize",function(){
    clearTimeout(timer); timer=setTimeout(run,120);
  });
  run();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(run);
})();

// Work detail gallery (v41): initialised once, mode follows the
// breakpoint. Mobile (<=760px): horizontal slider, dots, keyboard.
// PC (>=761px): vertical stack, every image click/keyboard enlarges
// (lightbox); no slider, no click zones. Crossing the breakpoint
// without reload resets slider state and carousel semantics.
(function(){
  var gallery=document.querySelector(".work .gallery");
  if(!gallery)return;
  var track=gallery.querySelector(".g-track");
  var items=Array.prototype.slice.call(track.querySelectorAll(".g-item"));
  if(items.length<2)return;
  var dotsBox=gallery.querySelector(".g-dots");
  var mqPC=window.matchMedia("(min-width:1101px)");
  var reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  var lang=(document.documentElement.lang||"en").slice(0,2);
  var imgWord={en:"Image",ja:"画像",it:"Immagine"}[lang]||"Image";
  var dots=items.map(function(_,i){
    var b=document.createElement("button");
    b.type="button"; b.setAttribute("aria-label",imgWord+" "+(i+1));
    b.addEventListener("click",function(){ go(i); });
    dotsBox.appendChild(b); return b;
  });
  function step(){ return items[0].offsetWidth || track.clientWidth; }
  function index(){
    var best=0, bestDist=Infinity;
    items.forEach(function(it,i){
      var d=Math.abs(it.offsetLeft-track.scrollLeft);
      if(d<bestDist){bestDist=d;best=i;}
    });
    return best;
  }
  function go(i){
    if(mqPC.matches)return;
    i=Math.max(0,Math.min(items.length-1,i));
    track.scrollTo({left:items[i].offsetLeft,behavior:reduced.matches?"auto":"smooth"});
  }
  function sync(){
    var i=index();
    dots.forEach(function(d,j){
      d.classList.toggle("active",j===i);
      if(j===i)d.setAttribute("aria-current","true");else d.removeAttribute("aria-current");
    });
  }
  function applyMode(){
    if(mqPC.matches){
      gallery.removeAttribute("aria-roledescription");
      gallery.removeAttribute("tabindex");
      track.scrollLeft=0;
      track.classList.remove("dragging");
      delete gallery.dataset.zone;
      dragging=false; moved=0;
    }else{
      gallery.setAttribute("aria-roledescription","carousel");
      gallery.setAttribute("tabindex","0");
      sync();
    }
  }
  gallery.addEventListener("keydown",function(e){
    if(mqPC.matches)return;
    if(e.key==="ArrowRight"){ e.preventDefault(); go(index()+1); }
    else if(e.key==="ArrowLeft"){ e.preventDefault(); go(index()-1); }
  });
  var ticking=false;
  track.addEventListener("scroll",function(){
    if(ticking||mqPC.matches)return; ticking=true;
    requestAnimationFrame(function(){ ticking=false; sync(); });
  },{passive:true});
  window.addEventListener("resize",function(){ if(!mqPC.matches)sync(); });
  if(mqPC.addEventListener)mqPC.addEventListener("change",applyMode);
  // Pointer drag for mouse; touch keeps native swipe scrolling.
  var dragging=false,startX=0,startScroll=0,moved=0;
  track.addEventListener("pointerdown",function(e){
    if(mqPC.matches||e.pointerType!=="mouse")return;
    dragging=true; moved=0; startX=e.clientX; startScroll=track.scrollLeft;
    track.classList.add("dragging");
  });
  window.addEventListener("pointermove",function(e){
    if(!dragging)return;
    moved=e.clientX-startX;
    track.scrollLeft=startScroll-moved;
  });
  window.addEventListener("pointerup",function(){
    if(!dragging)return;
    dragging=false; track.classList.remove("dragging");
    go(index()); /* settle onto the nearest slide */
  });
  // A drag must not trigger the lightbox click.
  track.addEventListener("click",function(e){
    if(Math.abs(moved)>6){ e.stopPropagation(); e.preventDefault(); moved=0; }
  },true);
  applyMode();
})();


// PC detail right column sticky (v169): if taller than the viewport,
// stick at its bottom end so the spec tail stays reachable.
(function(){
  var col=document.querySelector(".work .work-cols");
  if(!col)return;
  var mq=window.matchMedia("(min-width:761px)");
  function run(){
    if(!mq.matches){col.style.top="";return;}
    var main=document.querySelector("main.work");var off=main?parseFloat(getComputedStyle(main).paddingTop)||0:0;col.style.top=Math.min(off,window.innerHeight-col.offsetHeight)+"px";
  }
  window.addEventListener("resize",run);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(run);
  run();
})();

// Works list (PC) strong snap assist (v43, owner request 2026-12-23):
// CSS proximity alone felt weak; after scrolling stops, pull to the
// nearest work's image top (just below header+filters) when within
// 45% of the viewport. Reduced-motion and Tile/mobile excluded.
(function(){
  var main=document.querySelector(".works-main");
  if(!main)return;
  var mq=window.matchMedia("(min-width:761px)");
  var rm=window.matchMedia("(prefers-reduced-motion: reduce)");
  var timer=null,animating=false;
  function snap(){
    if(!mq.matches||rm.matches||main.classList.contains("is-tile"))return;
    var cards=main.querySelectorAll(".card:not([hidden])");
    var margin=parseFloat(getComputedStyle(cards[0]).scrollMarginTop)||129;
    var y=window.scrollY,best=null,bestDist=Infinity;
    cards.forEach(function(c){
      var target=Math.max(0,c.offsetTop-margin);
      var d=Math.abs(target-y);
      if(d<bestDist){bestDist=d;best=target;}
    });
    if(best!==null&&bestDist>2&&bestDist<window.innerHeight*0.45){
      animating=true;
      window.scrollTo({top:best,behavior:"smooth"});
      setTimeout(function(){animating=false;},700);
    }
  }
  window.addEventListener("scroll",function(){
    if(animating)return;
    clearTimeout(timer);
    timer=setTimeout(snap,140);
  },{passive:true});
})();
