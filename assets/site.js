// 설치 명령 복사 단추
document.querySelectorAll("[data-copy]").forEach(function (btn) {
  var label = btn.textContent;
  btn.addEventListener("click", function () {
    var text = document.getElementById(btn.dataset.copy).textContent;
    navigator.clipboard.writeText(text).then(function () {
      btn.textContent = btn.dataset.copied;
      btn.classList.add("copied");
      setTimeout(function () {
        btn.textContent = label;
        btn.classList.remove("copied");
      }, 1800);
    });
  });
});

// 직접 고른 언어 기억 (index.html 의 자동 전환이 읽는다)
document.querySelectorAll(".lang-toggle").forEach(function (link) {
  link.addEventListener("click", function () {
    try { localStorage.setItem("lang", link.hreflang); } catch (e) {}
  });
});

// 최신 릴리스 버전·날짜 (실패하면 HTML 에 적힌 값 그대로)
(function () {
  if (!document.querySelector("[data-release-date]")) return;
  fetch("https://api.github.com/repos/aman-soft-lab/markglass/releases/latest", {
    headers: { Accept: "application/vnd.github+json" }
  })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (rel) {
      if (!rel || !rel.tag_name || !rel.published_at) return;
      var lang = document.documentElement.lang || "ko";
      var d = new Date(rel.published_at);
      var text = d.toLocaleDateString(lang, { year: "numeric", month: "long", day: "numeric" });
      document.querySelectorAll("[data-release-ver]").forEach(function (el) { el.textContent = rel.tag_name; });
      document.querySelectorAll("[data-release-date]").forEach(function (el) {
        el.textContent = text;
        el.setAttribute("datetime", rel.published_at.slice(0, 10));
      });
      if (rel.html_url) document.querySelectorAll("[data-release-link]").forEach(function (el) { el.href = rel.html_url; });
    })
    .catch(function () {});
})();
