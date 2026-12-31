// Windows 방문자에게는 Windows 판을 앞에 (style.css 의 .is-win)
if (/Windows/i.test(navigator.userAgent)) document.documentElement.classList.add("is-win");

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

// 플랫폼별 최신 릴리스의 버전·날짜·파일 주소 (실패하면 HTML 에 적힌 값 그대로)
// 태그: macOS 는 v1.0.8, Windows 는 windows-v1.0.0 꼴
(function () {
  if (!document.querySelector("[data-release-date]")) return;
  var platforms = { mac: /^v(\d.*)$/, win: /^windows-v(\d.*)$/ };
  var lang = document.documentElement.lang || "ko";
  function each(sel, fn) { document.querySelectorAll(sel).forEach(fn); }

  fetch("https://api.github.com/repos/aman-soft-lab/markglass/releases?per_page=100", {
    headers: { Accept: "application/vnd.github+json" }
  })
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (list) {
      Object.keys(platforms).forEach(function (os) {
        var rel = list.filter(function (r) {
          return !r.draft && !r.prerelease && r.published_at && platforms[os].test(r.tag_name);
        }).sort(function (a, b) { return a.published_at < b.published_at ? 1 : -1; })[0];
        if (!rel) return;
        var text = new Date(rel.published_at).toLocaleDateString(lang, { year: "numeric", month: "long", day: "numeric" });
        each('[data-release-ver="' + os + '"]', function (el) { el.textContent = "v" + rel.tag_name.match(platforms[os])[1]; });
        each('[data-release-date="' + os + '"]', function (el) {
          el.textContent = text;
          el.setAttribute("datetime", rel.published_at);
        });
        each('[data-release-link="' + os + '"]', function (el) { el.href = rel.html_url; });
        (os === "mac" ? ["dmg"] : ["exe", "zip"]).forEach(function (ext) {
          var asset = rel.assets.filter(function (a) { return a.name.slice(-4) === "." + ext; })[0];
          if (asset) each('[data-release-asset="' + ext + '"]', function (el) { el.href = asset.browser_download_url; });
        });
      });
    })
    .catch(function () {});
})();
