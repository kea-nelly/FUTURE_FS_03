function showPage(id) {
  document.querySelectorAll(".page").forEach((p) => {
    p.hidden = p.id !== id;
  });
  document.querySelectorAll("[data-nav]").forEach((a) => {
    a.classList.toggle("active", a.dataset.nav === id);
  });
  document.body.classList.remove("mobile-open");
  window.scrollTo({ top: 0, behavior: "instant" });
  if (history.replaceState) history.replaceState(null, "", "#" + id);
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-nav]");
  if (a) {
    e.preventDefault();
    showPage(a.dataset.nav);
  }
});
const initial = (location.hash || "#home").slice(1);
showPage(
  ["home", "menu", "story", "visit", "pitch"].includes(initial)
    ? initial
    : "home",
);

function typeText(element, speed = 65) {
  const text = element.getAttribute("data-text");
  element.textContent = "";
  let i = 0;

  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }

  typing();
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;

        // prevent retyping
        if (!el.classList.contains("typed")) {
          el.classList.add("typed");
          typeText(el);
        }
      }
    });
  },
  {
    threshold: 0.6, // triggers when 60% visible (feels natural)
  },
);

// Apply ONLY to h2
document.querySelectorAll("h2").forEach((el) => {
  el.setAttribute("data-text", el.textContent);
  observer.observe(el);
});
