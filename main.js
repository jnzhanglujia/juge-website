/* 济南聚格信息技术有限公司官网 · 极简原生脚本
   仅用于：移动端菜单开关 + 按当前域名显示备案号。 */

(function () {
  "use strict";

  /* 移动端导航开关 */
  function initNav() {
    var btn = document.getElementById("navToggle");
    var nav = document.getElementById("siteNav");
    if (!btn || !nav) {
      return;
    }
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* 首页透明页头在滚离英雄区后改为实底，便于阅读导航 */
  function initHeader() {
    var header = document.getElementById("siteHeader");
    if (!header || !document.body.classList.contains("home")) {
      return;
    }
    function update() {
      if (window.scrollY > 80) {
        header.classList.add("is-solid");
      } else {
        header.classList.remove("is-solid");
      }
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* 备案号：仅在主机名为 jugeyun.cn / jugeyun.com（含 www）时显示 */
  function initBeian() {
    var host = (location.hostname || "").toLowerCase();
    var number = null;
    if (host === "jugeyun.cn" || host === "www.jugeyun.cn") {
      number = "鲁ICP备15033928号-1";
    } else if (host === "jugeyun.com" || host === "www.jugeyun.com") {
      number = "鲁ICP备15033928号-2";
    }
    if (!number) {
      return;
    }
    var slot = document.getElementById("beian");
    if (!slot) {
      return;
    }
    var link = document.createElement("a");
    link.href = "https://beian.miit.gov.cn/";
    link.rel = "noopener";
    link.textContent = number;
    slot.appendChild(link);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initNav();
      initHeader();
      initBeian();
    });
  } else {
    initNav();
    initHeader();
    initBeian();
  }
})();
