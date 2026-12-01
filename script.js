const root = document.documentElement;
const saved = localStorage.getItem("tema");
if (saved) root.dataset.theme = saved;

const toggle = document.getElementById("tema");
if (toggle) {
  toggle.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    localStorage.setItem("tema", next);
  });
}

const filters = document.querySelectorAll("[data-filter]");
const cards = document.querySelectorAll("[data-tags]");
filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    filters.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    cards.forEach((c) => {
      c.hidden = f !== "todos" && !c.dataset.tags.split(" ").includes(f);
    });
  });
});
