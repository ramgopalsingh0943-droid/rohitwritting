/**
 * ============================================================
 * ROHITWRITTING — FEMALE HANDWRITING WORK DESK CONFIG
 * ============================================================
 * Meta Pixel ID add karne ke liye neeche metaPixelId me apna
 * Pixel ID daalein (e.g. "123456789012345"). Blank chhodne par
 * pixel load nahi hoga.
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

  // Optional Meta Pixel loader & Lead tracker
  function initMetaPixel(pixelId) {
    if (!pixelId) return;
    if (window.fbq) return;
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

  // Mobile Menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileMenu.hasAttribute("hidden");
      if (isOpen) {
        mobileMenu.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      } else {
        mobileMenu.removeAttribute("hidden");
        menuToggle.setAttribute("aria-expanded", "true");
      }
    });

    mobileMenu.querySelectorAll("a").forEach((anchor) => {
      anchor.addEventListener("click", () => {
        mobileMenu.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Work-type Cards -> pre-select work in Quick Candidate Intro form
  const workSelect = document.getElementById("workSelect");
  const profileSelect = document.getElementById("profileSelect");
  const cityInput = document.getElementById("cityInput");
  const summaryPlan = document.getElementById("summaryPlan");
  const quickBriefForm = document.getElementById("quickBriefForm");
  const leadToast = document.getElementById("leadToast");

  const workCards = document.querySelectorAll(".platform-card");
  workCards.forEach((card) => {
    card.addEventListener("click", () => {
      const chosen = card.getAttribute("data-work");
      if (!chosen || !workSelect) return;

      workCards.forEach((c) => c.classList.remove("is-selected"));
      card.classList.add("is-selected");

      workSelect.value = chosen;
      if (quickBriefForm) {
        quickBriefForm.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  });

  function updateSummaryPlan() {
    if (!profileSelect || !summaryPlan) return;
    summaryPlan.textContent = profileSelect.value || "Female Candidate";
  }

  if (profileSelect) {
    profileSelect.addEventListener("change", updateSummaryPlan);
    updateSummaryPlan();
  }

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

  // Quick Candidate Intro -> Copy intro + Track Lead + Open Telegram
  if (quickBriefForm) {
    quickBriefForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const work = workSelect ? workSelect.value : "Notebook & Register Writing";
      const profile = profileSelect ? profileSelect.value : "Female Candidate";
      const city = cityInput ? cityInput.value.trim() : "";

      const introLines = [
        `Hi ${SITE_CONFIG.brandName},`,
        `Main female candidate hu aur handwriting work ke liye apply karna chahti hu:`,
        `• Profile: ${profile}`,
        `• Preferred Work: ${work}`,
        city ? `• Name / City / Language: ${city}` : `• Language: English / Hindi`,
        `Please sample format aur joining details share karein.`
      ];

      await copyTextSilently(introLines.join("\n"));
      trackTelegramLead("candidate-intro-form", { content_category: work });

      if (leadToast) {
        leadToast.removeAttribute("hidden");
      }

      window.open(SITE_CONFIG.telegramUrl, "_blank", "noopener,noreferrer");
    });
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        const otherBtn = other.querySelector(".faq-trigger");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });

      if (willOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
})();
