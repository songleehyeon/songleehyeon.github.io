// 커서를 따라다니는 네모, 카드 안의 빛, 글자 단위 호버
(function () {
  var fine = window.matchMedia("(pointer: fine)").matches;
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 큰 제목을 글자 단위로 쪼갠다 (읽기 도구에는 원문 그대로 전달)
  var role = document.querySelector(".about-role");
  if (role && !calm) {
    var text = role.textContent;
    role.setAttribute("aria-label", text);
    role.textContent = "";
    text.split(" ").forEach(function (word, i, all) {
      var w = document.createElement("span");
      w.style.whiteSpace = "nowrap";
      w.setAttribute("aria-hidden", "true");
      word.split("").forEach(function (c) {
        var s = document.createElement("span");
        s.className = "ch";
        s.textContent = c;
        w.appendChild(s);
      });
      role.appendChild(w);
      if (i < all.length - 1) role.appendChild(document.createTextNode(" "));
    });
  }

  // 카드 안에서 커서 위치를 CSS 변수로 넘긴다
  document.querySelectorAll(".entry, #research > .proj, #projects > .proj").forEach(function (el) {
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px");
      el.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  // 페이지 전체에서 커서를 따라다니는 망점 조명 (기기 설정과 무관하게 항상 만든다)
  var glow = document.createElement("div");
  glow.className = "glow";
  glow.setAttribute("aria-hidden", "true");
  document.body.appendChild(glow);
  window.addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch") return;
    glow.style.setProperty("--gx", e.clientX + "px");
    glow.style.setProperty("--gy", e.clientY + "px");
    glow.classList.add("on");
  });
  document.documentElement.addEventListener("pointerleave", function () { glow.classList.remove("on"); });

  if (!fine || calm) return;
  var cur = document.createElement("div");
  cur.className = "cur";
  document.body.appendChild(cur);
  var x = 0, y = 0, tx = 0, ty = 0;
  window.addEventListener("pointermove", function (e) {
    tx = e.clientX; ty = e.clientY;
    cur.classList.add("on");
    var hot = e.target.closest && e.target.closest("a, .tags span, .avatar");
    cur.classList.toggle("big", !!hot);
  });
  document.documentElement.addEventListener("pointerleave", function () { cur.classList.remove("on"); });
  (function tick() {
    x += (tx - x) * 0.22; y += (ty - y) * 0.22;
    cur.style.transform = "translate(" + x + "px," + y + "px)";
    requestAnimationFrame(tick);
  })();
})();
