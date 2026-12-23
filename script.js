/**
 * ============================================================
 * ROHITWRITTING — FEMALE HANDWRITING WORK DESK CONFIG
 * ============================================================
 */
const SITE_CONFIG = {
  brandName: "rohitwritting",
  telegramUrl: "https://t.me/+3CCDixXOkgI4M2I1",
  metaPixelId: "1874967913853896"
};

(function initLandingPage() {
  // Sync brand name & Telegram links from SITE_CONFIG
  document.querySelectorAll("[data-brand-name]").forEach((el) => {
    el.textContent = SITE_CONFIG.brandName;
  });

  document.querySelectorAll("[data-tg-link]").forEach((link) => {
    link.setAttribute("href", SITE_CONFIG.telegramUrl);
  });

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Optional Meta Pixel loader (skips if already initialized in <head>)
  function initMetaPixel(pixelId) {
    if (!pixelId || window.fbq) return;
    const f = window;
    const b = document;
    const n = (f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    });
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    const t = b.createElement("script");
    t.async = true;
    t.src = "https://connect.facebook.net/en_US/fbevents.js";
    const s = b.getElementsByTagName("script")[0];
    if (s && s.parentNode) s.parentNode.insertBefore(t, s);
    window.fbq("init", pixelId);
    window.fbq("track", "PageView");
  }

  function trackTelegramLead(sourceLabel, extraData) {
    if (typeof window.fbq === "function") {
      window.fbq("track", "Lead", {
        content_name: sourceLabel || "Telegram CTA",
        ...(extraData || {})
      });
    }
  }

  initMetaPixel(SITE_CONFIG.metaPixelId);

  // Track every Telegram CTA click
  document.querySelectorAll("[data-tg-link]").forEach((link) => {
    link.addEventListener("click", () => {
      const source = link.getAttribute("data-tg-cta") || "telegram-link";
      trackTelegramLead(source);
    });
  });

  // Quick Apply -> Copy intro + Track Lead + Open Telegram
  const workSelect = document.getElementById("workSelect");
  const profileSelect = document.getElementById("profileSelect");
  const quickBriefForm = document.getElementById("quickBriefForm");
  const leadToast = document.getElementById("leadToast");

  async function copyTextSilently(text) {
    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
      return false;
    }
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  if (quickBriefForm) {
    quickBriefForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const work = workSelect ? workSelect.value : "Notebook Writing";
      const profile = profileSelect ? profileSelect.value : "Female Candidate";

      const introLines = [
        `Hi ${SITE_CONFIG.brandName},`,
        `Main female candidate hu aur handwriting work ke liye apply karna chahti hu:`,
        `• Profile: ${profile}`,
        `• Preferred Work: ${work}`,
        `Please sample format aur joining details share karein.`
      ];

      await copyTextSilently(introLines.join("\n"));
      trackTelegramLead("quick-apply-form", { content_category: work });

      if (leadToast) {
        leadToast.removeAttribute("hidden");
      }

      window.open(SITE_CONFIG.telegramUrl, "_blank", "noopener,noreferrer");
    });
  }
})();
