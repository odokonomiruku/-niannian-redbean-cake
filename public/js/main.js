(() => {
  "use strict";
  document.documentElement.classList.add("js");
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
  const closeMenu = () => {
    nav?.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
    toggle?.setAttribute("aria-label", "開啟選單");
  };
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
  });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav?.classList.contains("open")) {
      closeMenu(); toggle?.focus();
    }
  });
  const elements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.08});
    elements.forEach(el => observer.observe(el));
  } else {
    elements.forEach(el => el.classList.add("visible"));
  }

  // The initial state comes from Flask. Keep it current while the page stays open.
  // Intl forces Asia/Taipei even if the viewer is overseas.
  const status = document.querySelector("#business-status");
  if (!status) return;
  const toMinutes = v => {
    const [hour, minute] = v.split(":").map(Number);
    return hour * 60 + minute;
  };
  const dayNumbers = {Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7};
  try {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: status.dataset.timezone, weekday: "short",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    });
    const days = status.dataset.days.split(",").map(Number);
    const updateStatus = () => {
      const parts = Object.fromEntries(formatter.formatToParts(new Date()).map(p => [p.type, p.value]));
      const minutes = Number(parts.hour) * 60 + Number(parts.minute);
      const open = days.includes(dayNumbers[parts.weekday]) &&
        minutes >= toMinutes(status.dataset.start) && minutes < toMinutes(status.dataset.end);
      const label = open ? "營業中" : "休息中";
      if (status.textContent.trim() !== label) status.textContent = label;
      status.classList.toggle("is-open", open);
      status.classList.toggle("is-closed", !open);
    };
    updateStatus();
    setInterval(updateStatus, 1000);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) updateStatus();
    });
  } catch {
    // Older browsers keep the initial server-calculated status.
  }
})();
