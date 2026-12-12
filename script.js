/**
 * RSR Creative Studio — Main Script (Version 1.0)
 * Vanilla JavaScript · Zero external dependencies
 *
 * Responsibilities:
 * 1. Read window.RSR_CONFIG and safely hydrate contact details, social links,
 *    WhatsApp enquiry links, brand logo, and Google Forms application CTAs.
 * 2. Gracefully disable/protect any unconfigured link so no broken or fake
 *    form or payment URL is ever opened.
 * 3. Manage mobile navigation drawer, accessible legal draft modals, and
 *    subtle scroll reveal animations.
 */

(function () {
  "use strict";

  const config = window.RSR_CONFIG || {};

  /**
   * Checks whether a config value has been genuinely provided (not empty or [INSERT ...]).
   */
  function isConfigured(value) {
    if (typeof value !== "string") return false;
    const trimmed = value.trim();
    if (!trimmed) return false;
    if (/^\[INSERT\b/i.test(trimmed)) return false;
    return true;
  }

  /**
   * Validates that a URL uses https:// (safe for external links & Razorpay checkout).
   */
  function isSafeHttpsUrl(url) {
    if (!isConfigured(url)) return false;
    try {
      const parsed = new URL(url.trim());
      return parsed.protocol === "https:";
    } catch (_err) {
      return false;
    }
  }

  /**
   * Sanitizes a WhatsApp number to digits only (country code + subscriber number).
   */
  function sanitizeWhatsappDigits(raw) {
    if (!isConfigured(raw)) return "";
    return raw.replace(/\D/g, "");
  }

  /**
   * Builds an official wa.me URL with a URL-encoded pre-filled message.
   */
  function buildWhatsappUrl(digits, message) {
    const base = "https://wa.me/" + encodeURIComponent(digits);
    if (!message) return base;
    return base + "?text=" + encodeURIComponent(message);
  }

  /**
   * Hydrates optional custom brand logo if configured.
   */
  function initBrandLogo() {
    const logoPath = config.brandLogoPath;
    if (!isConfigured(logoPath)) return;

    const src = logoPath.trim();

    // Header primary logo (replaces fallback monogram + duplicate text cleanly)
    const monogram = document.getElementById("brand-monogram");
    const brandText = document.getElementById("brand-text");
    if (monogram && monogram.parentNode) {
      const logoImg = document.createElement("img");
      logoImg.id = "brand-logo-img";
      logoImg.className = "brand-logo-img";
      logoImg.alt = "RSR Creative Studio";
      logoImg.src = src;
      logoImg.decoding = "async";
      monogram.parentNode.insertBefore(logoImg, monogram);
      monogram.hidden = true;
      if (brandText) brandText.hidden = true;
    }

    // Footer primary logo
    const footerBrand = document.getElementById("footer-brand");
    const footerHeading = document.getElementById("footer-brand-heading");
    if (footerBrand && footerHeading) {
      const footerImg = document.createElement("img");
      footerImg.id = "footer-logo-img";
      footerImg.className = "footer-logo-img";
      footerImg.alt = "RSR Creative Studio";
      footerImg.src = src;
      footerImg.decoding = "async";
      footerBrand.insertBefore(footerImg, footerHeading);
      footerHeading.hidden = true;
    }
  }

  /**
   * Hydrates the Lite and Pro Google Form application/enquiry CTA buttons.
   * Never navigates to a placeholder or invented form URL.
   * Online Razorpay checkout remains inactive until explicitly enabled later.
   */
  function initApplicationFormButtons() {
    const forms = [
      {
        el: document.getElementById("lite-apply-btn"),
        note: document.getElementById("lite-apply-status"),
        url: config.liteApplicationFormUrl,
        activeMessage:
          "Opens the official RSR Lite application form in a new tab. Submitting an application is an enquiry and does not confirm an order or create an automatic subscription.",
        disabledClickMessage:
          "The online RSR Lite application form is being finalised. Please contact us via WhatsApp (+91 98159 63771) or email (thersrstudio@gmail.com) to apply."
      },
      {
        el: document.getElementById("visiting-card-lite-btn"),
        note: document.getElementById("visiting-card-lite-status"),
        url: config.liteApplicationFormUrl,
        activeMessage:
          "Opens the official RSR Lite application form in a new tab. Submitting an application is an enquiry and does not confirm an order or create an automatic subscription.",
        disabledClickMessage:
          "The online RSR Lite application form is being finalised. Please contact us via WhatsApp (+91 98159 63771) or email (thersrstudio@gmail.com) to apply."
      },
      {
        el: document.getElementById("pro-apply-btn"),
        note: document.getElementById("pro-apply-status"),
        url: config.proCampaignEnquiryFormUrl,
        activeMessage:
          "Opens the official Pro Campaign enquiry form in a new tab. Pro Campaigns are project-based, and submitting an enquiry does not confirm a project or create a payment obligation.",
        disabledClickMessage:
          "The online Pro Campaign enquiry form is being finalised. Please contact us via WhatsApp (+91 98159 63771) or email (thersrstudio@gmail.com) to discuss your campaign."
      }
    ];

    forms.forEach(function (item) {
      if (!item.el) return;

      if (isSafeHttpsUrl(item.url)) {
        item.el.href = item.url.trim();
        item.el.target = "_blank";
        item.el.rel = "noopener noreferrer";
        item.el.classList.remove("btn--disabled");
        item.el.removeAttribute("aria-disabled");
        item.el.removeAttribute("role");
        if (item.note) {
          item.note.textContent = item.activeMessage;
          item.note.classList.remove("payment-status-note--warn");
        }
      } else {
        item.el.removeAttribute("href");
        item.el.setAttribute("role", "button");
        item.el.setAttribute("aria-disabled", "true");
        item.el.classList.add("btn--disabled");
        item.el.addEventListener("click", function (event) {
          event.preventDefault();
          if (item.note) {
            item.note.textContent = item.disabledClickMessage;
            item.note.classList.add("payment-status-note--warn");
          }
        });
      }
    });
  }

  /**
   * Hydrates WhatsApp enquiry button (Contact Section).
   */
  function initWhatsappButtons() {
    const digits = sanitizeWhatsappDigits(config.whatsappNumber);
    const hasWhatsapp = digits.length >= 8;

    const buttons = [
      {
        el: document.getElementById("contact-whatsapp-btn"),
        note: document.getElementById("contact-whatsapp-status"),
        message:
          config.generalEnquiryMessage ||
          "Hello RSR Creative Studio, I would like to enquire about your creative marketing services."
      }
    ];

    buttons.forEach(function (item) {
      if (!item.el) return;
      if (hasWhatsapp) {
        item.el.href = buildWhatsappUrl(digits, item.message);
        item.el.target = "_blank";
        item.el.rel = "noopener noreferrer";
        item.el.classList.remove("btn--disabled");
        item.el.removeAttribute("aria-disabled");
        if (item.note) {
          item.note.hidden = true;
        }
      } else {
        item.el.removeAttribute("href");
        item.el.setAttribute("role", "button");
        item.el.setAttribute("aria-disabled", "true");
        item.el.classList.add("btn--disabled");
        item.el.addEventListener("click", function (event) {
          event.preventDefault();
          if (item.note) {
            item.note.hidden = false;
            item.note.textContent =
              "WhatsApp enquiry is currently unavailable. Please email thersrstudio@gmail.com.";
          }
        });
      }
    });
  }

  /**
   * Hydrates Contact section details (Email, WhatsApp, Instagram, YouTube).
   * Displays clean placeholders without active links until configured.
   */
  function initContactDetails() {
    // Business Email
    const emailSlot = document.getElementById("contact-email-value");
    if (emailSlot) {
      if (isConfigured(config.businessEmail)) {
        const email = config.businessEmail.trim();
        const link = document.createElement("a");
        link.className = "contact-value";
        link.href = "mailto:" + email;
        link.textContent = email;
        emailSlot.replaceWith(link);
      }
    }

    // WhatsApp Number
    const waSlot = document.getElementById("contact-whatsapp-value");
    const digits = sanitizeWhatsappDigits(config.whatsappNumber);
    if (waSlot && digits.length >= 8) {
      const label = isConfigured(config.whatsappDisplay)
        ? config.whatsappDisplay.trim()
        : "+" + digits;
      const link = document.createElement("a");
      link.className = "contact-value";
      link.href = buildWhatsappUrl(
        digits,
        config.generalEnquiryMessage ||
          "Hello RSR Creative Studio, I would like to enquire about your services."
      );
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = label;
      waSlot.replaceWith(link);
    }

    // Instagram — hide gracefully when URL is blank
    const igItem = document.getElementById("contact-instagram-item");
    const igSlot = document.getElementById("contact-instagram-value");
    if (igSlot && isSafeHttpsUrl(config.instagramUrl)) {
      const link = document.createElement("a");
      link.className = "contact-value";
      link.href = config.instagramUrl.trim();
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = config.instagramUrl.trim().replace(/^https?:\/\//i, "");
      igSlot.replaceWith(link);
      if (igItem) igItem.hidden = false;
    } else if (igItem) {
      igItem.hidden = true;
    }

    // YouTube — hide gracefully when URL is blank
    const ytItem = document.getElementById("contact-youtube-item");
    const ytSlot = document.getElementById("contact-youtube-value");
    if (ytSlot && isSafeHttpsUrl(config.youtubeUrl)) {
      const link = document.createElement("a");
      link.className = "contact-value";
      link.href = config.youtubeUrl.trim();
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = config.youtubeUrl.trim().replace(/^https?:\/\//i, "");
      ytSlot.replaceWith(link);
      if (ytItem) ytItem.hidden = false;
    } else if (ytItem) {
      ytItem.hidden = true;
    }
  }

  /**
   * Mobile navigation drawer toggle.
   */
  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function closeDrawer() {
      drawer.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      const isOpen = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
        toggle.focus();
      }
    });
  }

  /**
   * Accessible Privacy Policy & Terms and Conditions draft modals.
   */
  function initLegalModals() {
    const triggers = document.querySelectorAll("[data-modal-target]");
    let lastFocused = null;

    function closeAllModals() {
      document.querySelectorAll(".modal-backdrop.is-open").forEach(function (m) {
        m.classList.remove("is-open");
        m.setAttribute("aria-hidden", "true");
      });
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        const targetId = trigger.getAttribute("data-modal-target");
        const modal = document.getElementById(targetId);
        if (!modal) return;
        lastFocused = trigger;
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        const closeBtn = modal.querySelector(".modal-close");
        if (closeBtn) closeBtn.focus();
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach(function (backdrop) {
      backdrop.addEventListener("click", function (event) {
        if (event.target === backdrop) {
          closeAllModals();
        }
      });
      const closeBtn = backdrop.querySelector(".modal-close");
      if (closeBtn) {
        closeBtn.addEventListener("click", closeAllModals);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeAllModals();
      }
    });
  }

  /**
   * Subtle scroll reveal for cards and sections.
   */
  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      elements.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /**
   * Sets the current year in the footer copyright notice.
   */
  function initCopyrightYear() {
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initBrandLogo();
    initApplicationFormButtons();
    initWhatsappButtons();
    initContactDetails();
    initMobileMenu();
    initLegalModals();
    initScrollReveal();
    initCopyrightYear();
  });
})();
