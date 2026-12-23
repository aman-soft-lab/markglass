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
