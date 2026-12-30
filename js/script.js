/**
 * Developer Portfolio — Main Script (Vanilla ES6+)
 * Handles theme switching, mobile navigation, typing effect, scroll spy,
 * animated nav indicator, scroll reveals, project filtering, mailto form, and utilities.
 */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Theme Toggle (Default: Dark) ---------- */
  function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle");
    const root = document.documentElement;
    if (!toggleBtn) return;

    const savedTheme = localStorage.getItem("portfolio-theme");
    const initialTheme = savedTheme === "light" ? "light" : "dark";
    applyTheme(initialTheme);

    toggleBtn.addEventListener("click", () => {
      const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      localStorage.setItem("portfolio-theme", nextTheme);
    });

    function applyTheme(theme) {
      root.setAttribute("data-theme", theme);
      toggleBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
  }

  /* ---------- 2. Mobile Navigation Toggle ---------- */
  function initMobileNav() {
    const hamburger = document.getElementById("hamburger-btn");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    if (!hamburger || !navMenu) return;

    const closeMenu = () => {
      hamburger.classList.remove("is-open");
      navMenu.classList.remove("is-open");
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.setAttribute("aria-label", "Open navigation menu");
    };

    hamburger.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      hamburger.classList.toggle("is-open", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
      hamburger.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navLinks.forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        closeMenu();
        hamburger.focus();
      }
    });
  }

  /* ---------- 3. Hero Typing Animation ---------- */
  function initTypingEffect() {
    const target = document.getElementById("typing-text");
    if (!target) return;

    const phrases = ["Developer", "Problem Solver", "UI Engineer", "Web Enthusiast"];
    if (prefersReducedMotion) {
      target.textContent = phrases[0];
      return;
    }

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;

    const tick = () => {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        charIndex--;
        target.textContent = currentPhrase.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(tick, 350);
          return;
        }
        setTimeout(tick, 45);
      } else {
        charIndex++;
        target.textContent = currentPhrase.slice(0, charIndex);
        if (charIndex === currentPhrase.length) {
          isDeleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 85);
      }
    };

    setTimeout(tick, 1800);
  }

  /* ---------- 4. Scroll Spy & Animated Nav Indicator ---------- */
  function initScrollSpyAndIndicator() {
    const header = document.querySelector(".site-header");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const indicator = document.querySelector(".nav-indicator");
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    if (!navLinks.length || !sections.length) return;

    const moveIndicator = (activeLink) => {
      if (!indicator || !navMenu || !activeLink) return;
      const menuRect = navMenu.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      if (linkRect.width === 0) return;

      indicator.style.width = `${linkRect.width}px`;
      indicator.style.transform = `translateX(${linkRect.left - menuRect.left}px)`;
      indicator.style.opacity = "1";
    };

    const setActiveLink = (id) => {
      let matched = null;
      navLinks.forEach((link) => {
        const isMatch = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("active", isMatch);
        if (isMatch) matched = link;
      });
      if (matched) moveIndicator(matched);
    };

    // Initial indicator placement
    const initialActive = document.querySelector(".nav-link.active") || navLinks[0];
    requestAnimationFrame(() => moveIndicator(initialActive));

    window.addEventListener("resize", () => {
      const currentActive = document.querySelector(".nav-link.active");
      if (currentActive) moveIndicator(currentActive);
    });

    // Update header shadow & active section on scroll
    const updateOnScroll = () => {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 16);
      }

      const scrollPos = window.scrollY + (header ? header.offsetHeight : 74) + 80;
      let currentSectionId = sections[0].id;

      for (const section of sections) {
        if (scrollPos >= section.offsetTop) {
          currentSectionId = section.id;
        }
      }

      setActiveLink(currentSectionId);
    };

    window.addEventListener("scroll", updateOnScroll, { passive: true });
    updateOnScroll();
  }

  /* ---------- 5. Scroll Reveal & Animated Skill Bars ---------- */
  function initScrollRevealAndSkills() {
    // Set CSS custom property for each skill bar
    document.querySelectorAll(".skill-bar").forEach((bar) => {
      const level = Number.parseInt(bar.dataset.level || "0", 10);
      const clamped = Math.max(0, Math.min(100, Number.isNaN(level) ? 0 : level));
      bar.style.setProperty("--skill-level", `${clamped}%`);
    });

    const revealItems = document.querySelectorAll(".reveal");
    if (!revealItems.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));
  }

  /* ---------- 6. Project Category Filter ---------- */
  function initProjectFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    if (!filterButtons.length || !projectCards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter || "all";

        filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

        projectCards.forEach((card) => {
          const category = card.dataset.category || "";
          const show = filter === "all" || category === filter;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  /* ---------- 7. Contact Form (Static mailto:) ---------- */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    const emailLink = document.getElementById("contact-email-link");
    if (!form || !status) return;

    const recipientEmail = emailLink
      ? emailLink.textContent.trim()
      : "joju.thumbi@example.com";

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const subject = form.elements.subject.value.trim();
      const message = form.elements.message.value.trim();

      if (!name || !email || !subject || !message) {
        status.textContent = "Please fill in all fields before opening your email client.";
        status.className = "form-status is-error";
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        status.textContent = "Please enter a valid email address.";
        status.className = "form-status is-error";
        return;
      }

      const bodyText = `Hi Joju,\n\nName: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoHref = `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(bodyText)}`;

      status.textContent = "Opening your default email client...";
      status.className = "form-status is-success";
      window.location.href = mailtoHref;
    });
  }

  /* ---------- 8. Copy Email Utility ---------- */
  function initCopyEmail() {
    const copyBtn = document.getElementById("copy-email-btn");
    const emailLink = document.getElementById("contact-email-link");
    if (!copyBtn || !emailLink) return;

    copyBtn.addEventListener("click", async () => {
      const email = emailLink.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied!";
      } catch {
        copyBtn.textContent = email;
      }
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 2000);
    });
  }

  /* ---------- 9. Back-to-Top Button ---------- */
  function initBackToTop() {
    const btn = document.getElementById("back-to-top");
    if (!btn) return;

    const toggleVisibility = () => {
      btn.classList.toggle("is-visible", window.scrollY > 420);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();

    btn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  }

  /* ---------- 10. Dynamic Copyright Year ---------- */
  function initCurrentYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ---------- Initialize All Modules ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initMobileNav();
    initTypingEffect();
    initScrollSpyAndIndicator();
    initScrollRevealAndSkills();
    initProjectFilters();
    initContactForm();
    initCopyEmail();
    initBackToTop();
    initCurrentYear();
  });
})();
