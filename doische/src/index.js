import "./scss/main.scss";
import "@imiobe/plonetheme-smartweb-base/src/js/nav-submenu";
$(document).ready(function () {
  $("#portal-globalnav-collapse").on("show.bs.collapse", function () {
    document.body.classList.add("open-nav-overflow");
    document.documentElement.classList.add("open-nav-overflow");
  });
  $("#portal-globalnav-collapse").on("hidden.bs.collapse", function () {
    document.body.classList.remove("open-nav-overflow");
    document.documentElement.classList.remove("open-nav-overflow");
  });

  // For custom slider
  // Tous les carrousels d'actualités et d'événements (pas seulement le premier de la page) :
  // 24px entre les cartes, comme la maquette.
  // watchSlidesProgress : Swiper marque les cartes affichées (.swiper-slide-visible),
  // ce qui permet de retirer l'ombre des cartes cachées (elle dépassait sur les bords).
  $(".sectionnews .swiper, .sectionevents .swiper").each(function () {
    if (this.swiper) {
      this.swiper.params.spaceBetween = 24;
      this.swiper.params.watchSlidesProgress = true;
      this.swiper.params.speed = 1000;
      this.swiper.update();
    }
  });

  // Bulletins communaux : 28px entre les couvertures, comme la maquette.
  // 3 couvertures à partir de 1400px (maquette), 2 jusqu'au smartphone, 1 en dessous de 576px
  // (la base en mettait 3 dès 992px : trop petites à côté du titre).
  $(".bulletins-communaux-bloc .swiper").each(function () {
    if (this.swiper) {
      this.swiper.params.spaceBetween = 28;
      this.swiper.params.breakpoints = {
        320: { slidesPerView: 1, slidesPerGroup: 1 },
        576: { slidesPerView: 2, slidesPerGroup: 2 },
        1400: { slidesPerView: 3, slidesPerGroup: 3 },
      };
      this.swiper.currentBreakpoint = null; // force Swiper à réappliquer le bon palier
      this.swiper.setBreakpoint();
      this.swiper.update();
    }
  });

  // Nos partenaires : 24px entre les cartes, comme la maquette ;
  // 3 cartes à partir de 1200px, 2 en dessous, 1 sur smartphone (logo + texte côte à côte)
  $(".nos-partenaires-bloc .swiper").each(function () {
    if (this.swiper) {
      this.swiper.params.spaceBetween = 24;
      this.swiper.params.breakpoints = {
        320: { slidesPerView: 1, slidesPerGroup: 1 },
        576: { slidesPerView: 2, slidesPerGroup: 2 },
        1200: { slidesPerView: 3, slidesPerGroup: 3 },
      };
      this.swiper.currentBreakpoint = null; // force Swiper à réappliquer le bon palier
      this.swiper.setBreakpoint();
      this.swiper.update();
    }
  });

  // Pastilles cliquables dans tous les carrousels : Swiper en fait des boutons accessibles
  // au clavier (« Aller à l'élément n »). Après les réglages ci-dessus, pour que le nombre
  // de pastilles suive les paliers. Chez les partenaires, elles remplacent les flèches.
  $(".swiper").each(function () {
    const swiper = this.swiper;
    if (swiper && swiper.pagination && swiper.params.pagination?.el) {
      swiper.params.pagination.clickable = true;
      swiper.pagination.destroy();
      swiper.pagination.init();
      swiper.pagination.render();
      swiper.pagination.update();
      // Clavier : le module a11y de Swiper n'écoute Entrée/Espace que si les pastilles
      // étaient cliquables dès l'initialisation ; on le fait ici
      const pagination = this.querySelector(".swiper-pagination");
      if (pagination) {
        pagination.addEventListener("keydown", function (event) {
          const bullet = event.target.closest(".swiper-pagination-bullet");
          if (bullet && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            bullet.click();
          }
        });
      }
    }
  });

  // Largeur de la barre de défilement (utilisée par la bannière pleine largeur)
  function setScrollbarWidth() {
    document.documentElement.style.setProperty(
      "--scrollbar-width",
      window.innerWidth - document.documentElement.clientWidth + "px",
    );
  }
  setScrollbarWidth();
  window.addEventListener("resize", setScrollbarWidth);

  // For banner

  let checkBanner = document.querySelector("#portal-header #banner");
  let headerCustom = document.getElementById("portal-header");

  if (checkBanner != null) {
    headerCustom.classList.add("header-custom");
  }
});
