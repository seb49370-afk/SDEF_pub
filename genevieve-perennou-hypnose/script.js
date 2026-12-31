const pages = Array.from(document.querySelectorAll("[data-page]"));
const pageLinks = Array.from(document.querySelectorAll("[data-page-link]"));
const navTabs = document.getElementById("nav-tabs");
const menuToggle = document.querySelector(".menu-toggle");
const defaultTitle = document.title;

function closeMenu(returnFocus = false) {
  if (!navTabs || !menuToggle) return;
  navTabs.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  if (returnFocus) menuToggle.focus();
}

function pageIdFromLocation() {
  const rawId = window.location.hash.slice(1);
  if (!rawId) return null;
  try {
    const id = decodeURIComponent(rawId);
    return pages.some((page) => page.id === id) ? id : null;
  } catch {
    return null;
  }
}

function showPage(id, moveFocus = false) {
  const currentPage = pages.find((page) => page.id === id);
  if (!currentPage) return;

  pages.forEach((page) => {
    const isCurrent = page === currentPage;
    page.classList.toggle("active", isCurrent);
    page.hidden = !isCurrent;
  });

  pageLinks.forEach((link) => {
    if (!link.classList.contains("nav-tab")) return;
    const isCurrent = link.dataset.pageLink === id;
    link.classList.toggle("active", isCurrent);
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  document.title = id === "accueil"
    ? defaultTitle
    : `${currentPage.dataset.title} — Geneviève Perennou`;

  closeMenu();
  window.scrollTo(0, 0);

  if (moveFocus) {
    const heading = currentPage.querySelector("h1, h2");
    if (heading) heading.focus({ preventScroll: true });
  }
}

pageLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const id = link.dataset.pageLink;
    if (!pages.some((page) => page.id === id)) return;
    event.preventDefault();
    closeMenu();
    if (window.location.hash === `#${id}`) {
      showPage(id, true);
    } else {
      window.location.hash = id;
    }
  });
});

window.addEventListener("hashchange", () => {
  const id = pageIdFromLocation();
  if (id) showPage(id, true);
});

if (menuToggle && navTabs) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    navTabs.classList.toggle("open", !isOpen);
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navTabs.classList.contains("open")) {
      closeMenu(true);
    }
  });

  document.addEventListener("click", (event) => {
    if (navTabs.classList.contains("open") && !event.target.closest(".nav")) {
      closeMenu();
    }
  });

  const desktopQuery = window.matchMedia("(min-width: 1201px)");
  desktopQuery.addEventListener("change", (event) => {
    if (event.matches) closeMenu();
  });
}

document.querySelectorAll(".flip-toggle").forEach((button) => {
  const card = button.closest(".flip-card");
  const front = card ? card.querySelector(".flip-front") : null;
  const back = document.getElementById(button.getAttribute("aria-controls"));
  if (!card || !front || !back) return;

  front.setAttribute("aria-hidden", "false");
  back.setAttribute("aria-hidden", "true");

  button.addEventListener("click", () => {
    const isExpanded = button.getAttribute("aria-expanded") !== "true";
    card.classList.toggle("flipped", isExpanded);
    button.setAttribute("aria-expanded", String(isExpanded));
    button.setAttribute("aria-label", `${isExpanded ? "Masquer" : "Afficher"} les détails : ${card.dataset.title}`);
    front.setAttribute("aria-hidden", String(isExpanded));
    back.setAttribute("aria-hidden", String(!isExpanded));
  });
});

showPage(pageIdFromLocation() || "accueil");
