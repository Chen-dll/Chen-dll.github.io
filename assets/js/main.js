/**
 * 极简学术主页轻量交互脚本（Jon Barron × Zipeng Fu 范式）
 * 仅负责：配置同步、邮箱一键复制、双盲说明抽屉开关与录用态平滑切换。
 */
(function () {
  "use strict";

  const cfg = window.SITE_CONFIG || {};

  function initProfile() {
    const p = cfg.profile || {};
    const photo = document.getElementById("profile-photo");
    if (photo && p.photo) photo.src = p.photo;

    const emailLink = document.getElementById("btn-email");
    const copyBtn = document.getElementById("btn-copy-email");
    const toast = document.getElementById("copy-feedback");
    if (emailLink && p.email) emailLink.href = "mailto:" + p.email;
    if (copyBtn && p.email) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(p.email).then(function () {
            if (toast) {
              toast.textContent = "Copied!";
              setTimeout(function () { toast.textContent = ""; }, 2200);
            }
          });
        }
      });
    }

    const bind = function (id, url, sepId) {
      const el = document.getElementById(id);
      const sep = sepId ? document.getElementById(sepId) : null;
      if (!el) return;
      if (url && url.trim()) {
        el.href = url.trim();
        el.hidden = false;
        if (sep) sep.hidden = false;
      } else {
        el.hidden = true;
        if (sep) sep.hidden = true;
      }
    };

    bind("btn-cv-en", p.cvEnUrl);
    bind("btn-cv-zh", p.cvZhUrl);
    bind("btn-github", p.githubUrl);
    bind("btn-scholar", p.scholarUrl, "scholar-sep");

    const adv = document.getElementById("btn-advisor-email");
    if (adv && p.email) {
      adv.href =
        "mailto:" +
        p.email +
        "?subject=" +
        encodeURIComponent("Prospective Graduate Advisor Inquiry - Si-Xiang Chen (GDUT)");
    }
  }

  function initPublicationCompliance() {
    const pub = cfg.publication1 || {};
    const isBlind = pub.doubleBlindSafeMode !== false;
    const toggle = document.getElementById("btn-blind-policy");
    const drawer = document.getElementById("blind-policy-drawer");
    if (toggle && drawer) {
      toggle.addEventListener("click", function () {
        drawer.hidden = !drawer.hidden;
        toggle.setAttribute("aria-expanded", String(!drawer.hidden));
      });
    }

    const blindBox = document.getElementById("pub1-blind-actions");
    const accBox = document.getElementById("pub1-accepted-actions");
    if (isBlind) {
      if (blindBox) blindBox.hidden = false;
      if (accBox) accBox.hidden = true;
    } else {
      const m = pub.acceptedMetadata || {};
      if (blindBox) blindBox.hidden = true;
      if (accBox) accBox.hidden = false;
      const setHtml = function (id, val) {
        const el = document.getElementById(id);
        if (el && val) el.innerHTML = val;
      };
      setHtml("pub1-title", m.title);
      setHtml("pub1-authors", m.authorsHtml);
      setHtml("pub1-venue", m.venueHtml);
      setHtml("pub1-summary", m.summary);
      if (m.pdfUrl) {
        const pdf = document.getElementById("pub1-pdf-link");
        if (pdf) { pdf.href = m.pdfUrl; pdf.hidden = false; }
      }
      if (m.codeUrl) {
        const code = document.getElementById("pub1-code-link");
        if (code) { code.href = m.codeUrl; code.hidden = false; }
      }
    }
  }

  function initMedia() {
    const h = cfg.humanoidProject || {};
    const rel = document.getElementById("btn-berkeley-release");
    if (rel && h.releaseUrl) rel.href = h.releaseUrl;
  }

  document.addEventListener("DOMContentLoaded", function () {
    initProfile();
    initPublicationCompliance();
    initMedia();
  });
})();
