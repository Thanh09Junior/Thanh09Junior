/* Progressive enhancement for V.T.Thanh Assistant portfolio */
(function () {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js-ready");

  // 1. Theme toggle with prefers-color-scheme fallback
  const themeBtn = document.getElementById("theme-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const STORAGE_KEY = "vtta-theme";

  function systemPrefersDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#1C1E13" : "#F4F1E4");
    }
    if (themeBtn) {
      const nextLabel = theme === "dark" ? "Light theme" : "Dark theme";
      themeBtn.textContent = nextLabel;
      themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  const savedTheme = (() => {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  })();

  const initialTheme = savedTheme === "dark" || savedTheme === "light"
    ? savedTheme
    : (systemPrefersDark() ? "dark" : "light");
  applyTheme(initialTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage restriction
      }
    });
  }

  // 2. Operating Mode Tabs (keyboard + click)
  const tabs = Array.from(document.querySelectorAll('[role="tab"][data-mode-target]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"][data-mode-panel]'));

  function selectMode(targetId) {
    tabs.forEach((tab) => {
      const active = tab.getAttribute("data-mode-target") === targetId;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => {
      const match = panel.getAttribute("data-mode-panel") === targetId;
      panel.hidden = !match;
    });
  }

  if (tabs.length && panels.length) {
    selectMode(tabs[0].getAttribute("data-mode-target"));

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        selectMode(tab.getAttribute("data-mode-target"));
      });
      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (index + delta + tabs.length) % tabs.length;
        tabs[nextIndex].focus();
        selectMode(tabs[nextIndex].getAttribute("data-mode-target"));
      });
    });
  }

  // 3. Copy slash commands
  const copyBtn = document.getElementById("copy-commands");
  const copyStatus = document.getElementById("copy-status");
  const cmdSource = document.getElementById("quickstart-commands");

  if (copyBtn && cmdSource && navigator.clipboard) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(cmdSource.textContent.trim());
        if (copyStatus) copyStatus.textContent = "Copied commands";
      } catch {
        if (copyStatus) copyStatus.textContent = "Copy manually from block";
      }
    });
  } else if (copyBtn) {
    copyBtn.hidden = true;
  }

  // 4. Scroll-spy on sticky rail links
  const navLinks = Array.from(document.querySelectorAll(".rail-nav a[href^='#']"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      if (link.getAttribute("href") === id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (!visible) return;
        setActiveNav("#" + visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));

    window.addEventListener(
      "scroll",
      () => {
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
          setActiveNav("#" + sections[sections.length - 1].id);
        }
      },
      { passive: true }
    );
  }
})();
