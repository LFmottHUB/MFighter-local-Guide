(() => {
  "use strict";

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector("#nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.addEventListener("click", event => {
      if (event.target.matches("a")) {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const toast = document.querySelector(".toast");
  let toastTimer;

  const showToast = message => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1700);
  };

  document.querySelectorAll(".copy-button").forEach(button => {
    button.addEventListener("click", async () => {
      const code = button.closest(".code-block")?.querySelector("code")?.innerText;
      if (!code) return;

      try {
        await navigator.clipboard.writeText(code);
        button.textContent = "Copiado";
        showToast("Comando copiado");
        setTimeout(() => button.textContent = "Copiar", 1500);
      } catch {
        const area = document.createElement("textarea");
        area.value = code;
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
        showToast("Comando copiado");
      }
    });
  });

  document.querySelectorAll("[data-checklist]").forEach(list => {
    const key = `mf-local-guide:${list.dataset.checklist}`;
    const boxes = [...list.querySelectorAll('input[type="checkbox"]')];

    try {
      const saved = JSON.parse(localStorage.getItem(key) || "[]");
      boxes.forEach((box, index) => box.checked = Boolean(saved[index]));
    } catch {
      localStorage.removeItem(key);
    }

    const save = () => {
      try {
        localStorage.setItem(key, JSON.stringify(boxes.map(box => box.checked)));
      } catch {
        // The guide still works if storage is disabled.
      }
    };

    boxes.forEach(box => box.addEventListener("change", save));

    list.querySelector(".reset-checklist")?.addEventListener("click", () => {
      boxes.forEach(box => box.checked = false);
      save();
      showToast("Lista restablecida");
    });
  });

  const filterButtons = document.querySelectorAll(".filter-button");
  const sourceCards = document.querySelectorAll(".source-card");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => item.classList.toggle("active", item === button));
      sourceCards.forEach(card => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });

  const headings = [...document.querySelectorAll(".step[id]")];
  const stepLinks = [...document.querySelectorAll(".step-nav a")];

  if ("IntersectionObserver" in window && headings.length) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;

      stepLinks.forEach(link => {
        const active = link.getAttribute("href") === `#${visible.target.id}`;
        link.style.background = active ? "rgba(255,255,255,.12)" : "";
        link.style.color = active ? "#fff" : "";
      });
    }, { rootMargin: "-20% 0px -65% 0px", threshold: [0.1, 0.4, 0.8] });

    headings.forEach(heading => observer.observe(heading));
  }
})();
