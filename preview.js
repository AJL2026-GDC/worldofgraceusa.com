// Preview behaviour: menu, selectable options and forms that explain they are not live yet.
{
  const msg = document.body.dataset.msg;
  const burger = document.querySelector(".burger"), nav = document.getElementById("snav");
  if (burger && nav) burger.addEventListener("click", () => {
    const o = !nav.classList.contains("open");
    nav.classList.toggle("open", o);
    burger.setAttribute("aria-expanded", o);
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".opts button,.seg button,.amts button,.opt");
    if (b) {
      const group = b.parentElement;
      group.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      const next = document.querySelector(".nav2 .btn:not(.line)");
      if (next) next.disabled = false;
      return;
    }
    const btn = e.target.closest(".nav2 .btn:not(.line), form button[type=submit]");
    if (btn) {
      e.preventDefault();
      const host = btn.closest("form") || btn.closest(".card");
      let n = host.querySelector(".preview-note");
      if (!n) {
        n = document.createElement("div");
        n.className = "okmsg preview-note";
        n.setAttribute("role", "status");
        n.textContent = msg;
        btn.insertAdjacentElement("afterend", n);
      }
    }
  });
  document.addEventListener("submit", (e) => e.preventDefault());
}
