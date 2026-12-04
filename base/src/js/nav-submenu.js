/**
 * nav-submenu.js
 *
 * Positionne tout panneau nav-dropdown-depth-N (N >= 2) à droite
 * de son panneau parent nav-dropdown-depth-(N-1).
 *
 * Priorité de placement horizontal :
 *   1. À droite du parent
 *   2. À gauche du parent
 *   3. Par-dessus le parent (superposition) avec offset
 *
 * Gère aussi :
 *   - le débordement vertical
 *   - la suppression de overflow sur les panneaux parents
 *     quand un enfant est ouvert (sinon depth-3+ est rogné)
 *
 * Ajoute également les boutons de scroll mobile de #subsite-navigation.
 *
 * Ce module s'exécute lui-même à l'import (effet de bord) : il est
 * partagé via @imiobe/plonetheme-smartweb-base et importé par chaque
 * thème, exactement comme le SCSS de base l'est via @import.
 */
(function () {
  console.log("nav-submenu.js chargé");
  const NAV_ID = "subsite-navigation";
  const SHOW_CLASS = "show-nav";
  const HAS_CHILD_CLASS = "has-open-child"; // classe CSS ajoutée au parent pour désactiver son overflow
  const MIN_DEPTH = 2;
  const MAX_DEPTH = 4;
  const MOBILE_BP = 768;
  const GAP = -2;
  const EDGE_MARGIN = 8;
  const OVERLAY_OFFSET = 24;

  const isMobile = () => window.innerWidth < MOBILE_BP;

  function getDepth(el) {
    for (let d = MIN_DEPTH; d <= MAX_DEPTH; d++) {
      if (el.classList.contains(`nav-item-depth-${d}`)) return d;
    }
    return null;
  }

  // Ajoute has-open-child sur tous les panneaux ancêtres pour lever leur overflow
  function unlockParentOverflow(item, depth) {
    for (let d = depth - 1; d >= 1; d--) {
      const ancestor = item.closest(`.nav-dropdown-depth-${d}`);
      if (ancestor) ancestor.classList.add(HAS_CHILD_CLASS);
    }
  }

  // Retire has-open-child sur les panneaux ancêtres
  // seulement si aucun autre enfant show-nav n'est encore ouvert dedans
  function relockParentOverflow(item, depth) {
    for (let d = depth - 1; d >= 1; d--) {
      const ancestor = item.closest(`.nav-dropdown-depth-${d}`);
      if (!ancestor) continue;
      // Y a-t-il encore un enfant ouvert dans ce panneau ?
      const stillOpen = ancestor.querySelector(
        `.nav-item-depth-${d + 1}.${SHOW_CLASS}`,
      );
      if (!stillOpen) ancestor.classList.remove(HAS_CHILD_CLASS);
    }
  }

  function positionDepth1Panel(item) {
    if (isMobile()) return;
    const panel = item.querySelector(":scope > .nav-dropdown-depth-1");
    if (!panel) return;

    panel.style.left = "";
    panel.style.right = "";
    panel.style.visibility = "hidden";
    panel.style.display = "block";

    const itemRect = item.getBoundingClientRect();
    const panelW = panel.offsetWidth;
    const vpW = window.innerWidth;

    panel.style.visibility = "";
    panel.style.display = "";

    if (itemRect.left + panelW > vpW - EDGE_MARGIN) {
      panel.style.left = "auto";
      panel.style.right = "0";
    }
  }

  function resetDepth1Panel(item) {
    const panel = item.querySelector(":scope > .nav-dropdown-depth-1");
    if (panel) {
      panel.style.left = "";
      panel.style.right = "";
    }
  }

  function positionPanel(item, depth) {
    if (isMobile()) return;

    const panel = item.querySelector(`:scope > .nav-dropdown-depth-${depth}`);
    if (!panel) return;

    const parentPanel = item.closest(`.nav-dropdown-depth-${depth - 1}`);
    if (!parentPanel) return;

    // Lever l'overflow des panneaux parents AVANT de mesurer
    unlockParentOverflow(item, depth);

    // Mesure temporaire pour obtenir les vraies dimensions
    panel.style.visibility = "hidden";
    panel.style.display = "block";

    const parentRect = parentPanel.getBoundingClientRect();
    const panelW = panel.offsetWidth;
    const vpW = window.innerWidth;

    panel.style.visibility = "";
    panel.style.display = "";

    // --- Axe horizontal ---
    let left;
    const spaceRight = vpW - parentRect.right - GAP - EDGE_MARGIN;
    const spaceLeft = parentRect.left - GAP - EDGE_MARGIN;

    if (panelW <= spaceRight) {
      left = parentPanel.offsetWidth + GAP;
    } else if (panelW <= spaceLeft) {
      left = -(panelW + GAP);
    } else {
      // Superposition par-dessus le parent
      left = OVERLAY_OFFSET;
      panel.style.zIndex =
        (parseInt(getComputedStyle(parentPanel).zIndex) || 10) + 1;
    }

    panel.style.left = `${left}px`;
  }

  function resetPanel(item, depth) {
    const panel = item.querySelector(`:scope > .nav-dropdown-depth-${depth}`);
    if (panel) {
      panel.style.left = "";
      panel.style.zIndex = "";
    }
    relockParentOverflow(item, depth);
  }

  function initPanelPositioning() {
    const nav = document.getElementById(NAV_ID);
    if (!nav) return;

    const observer = new MutationObserver((mutations) => {
      mutations.forEach(({ attributeName, target: item }) => {
        if (attributeName !== "class") return;

        if (item.classList.contains("nav-item-depth-1")) {
          if (item.classList.contains(SHOW_CLASS)) {
            positionDepth1Panel(item);
            nav.classList.add("activated");
          } else {
            resetDepth1Panel(item);
            if (!nav.querySelector(`.nav-item-depth-1.${SHOW_CLASS}`)) {
              nav.classList.remove("activated");
            }
          }
          return;
        }

        const depth = getDepth(item);
        if (!depth) return;

        if (item.classList.contains(SHOW_CLASS)) {
          positionPanel(item, depth);
        } else {
          resetPanel(item, depth);
        }
      });
    });

    // Observer depth-1
    nav.querySelectorAll(".nav-item-depth-1").forEach((item) => {
      observer.observe(item, { attributes: true });
      if (item.classList.contains(SHOW_CLASS)) positionDepth1Panel(item);
    });

    // Observer depth-2 à depth-N
    const selector = Array.from(
      { length: MAX_DEPTH - MIN_DEPTH + 1 },
      (_, i) => `.nav-item-depth-${MIN_DEPTH + i}`,
    ).join(", ");

    nav.querySelectorAll(selector).forEach((item) => {
      observer.observe(item, { attributes: true });
      const depth = getDepth(item);
      if (depth && item.classList.contains(SHOW_CLASS))
        positionPanel(item, depth);
    });

    window.addEventListener(
      "resize",
      () => {
        nav.querySelectorAll(".nav-item-depth-1").forEach((item) => {
          if (item.classList.contains(SHOW_CLASS)) positionDepth1Panel(item);
        });
        nav.querySelectorAll(selector).forEach((item) => {
          const depth = getDepth(item);
          if (depth && item.classList.contains(SHOW_CLASS))
            positionPanel(item, depth);
        });
      },
      { passive: true },
    );
  }

  // Boutons scroll subsite-navigation (mobile)
  function initScrollButtons() {
    const SCROLL_AMOUNT = 150;

    const nav = document.getElementById(NAV_ID);
    if (!nav) return;
    const ul = nav.querySelector(":scope > ul");
    if (!ul) return;

    const btnRight = document.createElement("button");
    btnRight.className =
      "sub-nav-scroll-btn sub-nav-scroll-btn--right is-hidden";
    btnRight.type = "button";
    btnRight.setAttribute("aria-label", "Défiler la navigation vers la droite");
    btnRight.setAttribute("aria-hidden", "true");
    nav.appendChild(btnRight);

    const btnLeft = document.createElement("button");
    btnLeft.className = "sub-nav-scroll-btn sub-nav-scroll-btn--left is-hidden";
    btnLeft.type = "button";
    btnLeft.setAttribute("aria-label", "Défiler la navigation vers la gauche");
    btnLeft.setAttribute("aria-hidden", "true");
    nav.appendChild(btnLeft);

    const updateVisibility = () => {
      if (window.innerWidth >= MOBILE_BP) {
        btnRight.classList.add("is-hidden");
        btnLeft.classList.add("is-hidden");
        return;
      }
      const overflows = ul.scrollWidth > ul.clientWidth;
      const atEnd = ul.scrollLeft + ul.clientWidth >= ul.scrollWidth - 2;
      const atStart = ul.scrollLeft <= 2;
      btnRight.classList.toggle("is-hidden", atEnd || !overflows);
      btnLeft.classList.toggle("is-hidden", atStart || !overflows);
    };

    btnRight.addEventListener("click", () => {
      ul.scrollBy({ left: SCROLL_AMOUNT, behavior: "smooth" });
    });

    btnLeft.addEventListener("click", () => {
      ul.scrollBy({ left: -SCROLL_AMOUNT, behavior: "smooth" });
    });

    ul.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });

    updateVisibility();
  }

  // Lien « Aller vers <portail> » (.to-portal) : en mobile, dernière entrée du
  // menu au lieu d'une barre au-dessus de l'en-tête (elle décalait le logo de
  // ~41 px et le faisait recouvrir les premières entrées).
  // L'original reste dans le DOM (bureau) ; le CSS affiche l'un ou l'autre selon
  // la largeur, jamais les deux.
  function moveToPortalIntoMenu() {
    const source = document.querySelector(".to-portal a");
    const list = document.getElementById("portal-globalnav");
    if (!source || !list || list.querySelector(".nav-item-to-portal")) return;

    const link = source.cloneNode(true);
    link.classList.add("nav-link");
    link.setAttribute("role", "menuitem");
    link.querySelector("i")?.setAttribute("aria-hidden", "true"); // flèche décorative

    const item = document.createElement("li");
    item.className = "nav-item nav-item-to-portal";
    item.setAttribute("role", "presentation");
    item.appendChild(link);
    list.appendChild(item);
  }

  // Menu mobile : démarre sous ce qui est réellement dessiné dans l'en-tête
  // (logo, loupe, burger, titre qui déborde), pas sous sa boîte. Mesuré à
  // l'ouverture du menu et au redimensionnement, publié dans --menu-mobile-top.
  const MENU_TOP_VAR = "--menu-mobile-top";
  const MENU_TOP_MARGIN = 16; // px sous le logo
  const MENU_TOP_TOLERANCE = 14; // chevauchement toléré au-delà du départ (6em)
  const mobileMenuQuery = window.matchMedia("(max-width: 991.98px)");

  // Rogné (« sr-only ») ou réduit à ~1px : lui ou un ancêtre dans l'en-tête
  function isVisuallyHidden(el, header) {
    for (let a = el; a && a !== header.parentElement; a = a.parentElement) {
      const cs = getComputedStyle(a);
      const r = a.getBoundingClientRect();
      if (
        (cs.clip && cs.clip !== "auto") ||
        (cs.clipPath && cs.clipPath !== "none") ||
        (r.width <= 2 && r.height <= 2) ||
        (cs.overflow === "hidden" && (r.width <= 2 || r.height <= 2))
      ) {
        return true;
      }
    }
    return false;
  }

  function updateMenuTop() {
    const root = document.documentElement;
    const header = document.getElementById("portal-header-top");
    const panel = document.getElementById("portal-globalnav-collapse");
    if (!header || !panel || !mobileMenuQuery.matches) {
      root.style.removeProperty(MENU_TOP_VAR);
      return;
    }
    const base = parseFloat(getComputedStyle(panel).fontSize) * 6; // 6em
    let bottom = 0;
    header.querySelectorAll("*").forEach((el) => {
      if (panel.contains(el)) return;
      const cs = getComputedStyle(el);
      if (
        cs.display === "none" ||
        cs.visibility === "hidden" ||
        +cs.opacity === 0
      )
        return;
      const r = el.getBoundingClientRect();
      if (r.width < 4 || r.height < 4 || isVisuallyHidden(el, header)) return;
      bottom = Math.max(bottom, r.bottom);
    });
    if (bottom > base + MENU_TOP_TOLERANCE) {
      root.style.setProperty(
        MENU_TOP_VAR,
        `${Math.ceil(bottom + MENU_TOP_MARGIN)}px`,
      );
    } else {
      root.style.removeProperty(MENU_TOP_VAR);
    }
  }

  function initMenuTop() {
    if (window.jQuery) {
      // même événement que index.js : jQuery, pas un événement natif
      window
        .jQuery("#portal-globalnav-collapse")
        .on("show.bs.collapse", updateMenuTop);
    }
    window.addEventListener("resize", updateMenuTop, { passive: true });
  }

  function init() {
    initPanelPositioning();
    initScrollButtons();
    moveToPortalIntoMenu();
    initMenuTop();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
