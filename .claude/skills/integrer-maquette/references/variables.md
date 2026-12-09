# Index des variables du thème de base

> Généré par `node scripts/gen-variables-index.js` depuis `base/src/scss/variables.scss`. Ne pas éditer à la main.

Un thème ne déclare que les variables qui **diffèrent** de ces valeurs par défaut, dans `src/scss/variables.scss`, sans `!default`.

## COLORS

| Variable | Défaut |
|---|---|
| `$primary` | `#222831` |
| `$primary-svg` | `#235789` |
| `$grey-bg` | `#ebebeb` |
| `$black-color` | `#1f1f1f` |

## IMG ratio

| Variable | Défaut |
|---|---|
| `$paysage-image-aspect-ratio` | `1.67` |
| `$portrait-image-aspect-ratio` | `0.7` |
| `$carre-image-aspect-ratio` | `1` |

## TYPOGRAPHY

| Variable | Défaut |
|---|---|
| `$font-family-base` | `"Roboto", sans-serif` |
| `$font-family-title` | `"Nunito", sans-serif` |
| `$font-title-color` | `$primary` |
| `$font-title-color-light` | `#fff` |
| `$font-title-color-dark` | `$black-color` |
| `$font-title-weight` | `700` |
| `$font-size-base` | `1rem !default; // Assumes the browser default, typically `16px`` |
| `$font-size-sm` | `$font-size-base * 0.875` |
| `$font-size-lg` | `$font-size-base * 1.25` |
| `$h1-font-size` | `$font-size-base * 2.5` |
| `$h2-font-size` | `$font-size-base * 2` |
| `$h3-font-size` | `$font-size-base * 1.5` |
| `$h4-font-size` | `$font-size-base * 1.25` |
| `$h5-font-size` | `$font-size-base * 1.25` |
| `$h6-font-size` | `$font-size-base` |

## GLOBAL

| Variable | Défaut |
|---|---|
| `$container-max-widths` | `(` |
| `$global-radius` | `0` |
| `$enable-title-uppercase` | `false` |
| `$home-section-title-size` | `3.25rem` |
| `$home-section-title-margin` | `0 0 2rem 0` |
| `$home-section-title-padding` | `0` |
| `$home-section-title-align` | `left` |
| `$section-padding-top` | `0` |
| `$img-placeholder` | `#f2f2f2` |

## swiper

| Variable | Défaut |
|---|---|
| `$swiper-icon-color` | `$primary-svg` |
| `$swiper-button-height` | `45px` |
| `$swiper-button-width` | `45px` |
| `$swiper-button-top` | `26%` |
| `$swiper-prev-icon` | `url(svg…)` |
| `$swiper-next-icon` | `url(svg…)` |
| `$swiper-background-size` | `50%` |
| `$swiper-background-color` | `#fff` |
| `$swiper-raduis` | `50px` |
| `$swipper-bullet-color` | `$primary-svg` |

## HEADER

| Variable | Défaut |
|---|---|
| `$main-logo-max-width` | `115px` |
| `$header-top-padding` | `1rem 0` |
| `$header-top-background` | `#fff` |
| `$header-center-nav` | `false` |
| `$header-nav-margin` | `0 1rem 0 1rem` |
| `$header-nav-link-color` | `$primary` |
| `$header-nav-link-font-size` | `1rem` |
| `$header-nav-link-font-family` | `$font-family-base` |
| `$header-links-color` | `$primary` |
| `$header-links-account-margin` | `0` |
| `$header-links-account-padding` | `0` |
| `$header-links-account-border` | `solid 0 #000` |
| `$header-links-account-bg` | `transparent` |
| `$header-links-account-hover-border` | `solid 0 #000` |
| `$header-links-account-hover-bg` | `transparent` |
| `$header-links-account-hover-color` | `#000` |
| `$header-search-icon-color` | `#000` |
| `$header-search-icon` | `url(svg…)` |
| `$toggler-color` | `#000` |
| `$header-toggler-icon-close` | `url(svg…)` |
| `$header-toggler-icon-open` | `url(svg…)` |

## dans ce cas on affiche la croix, sinon l'icône choisie par le thème.

| Variable | Défaut |
|---|---|
| `$menu-toggler-icon-cross` | `url(svg…)` |
| `$menu-toggler-icon-open` | `if(` |

## padding + loupe de 46 px + 16 px. À ajuster si l'en-tête d'un thème diffère.

| Variable | Défaut |
|---|---|
| `$menu-mobile-header-height` | `78px` |

## Glissement des panneaux : courbe « ease-out » (démarre vite, freine à la fin).

| Variable | Défaut |
|---|---|
| `$menu-mobile-duration` | `0.6s` |
| `$menu-mobile-easing` | `cubic-bezier(0.26, 0.97, 0.71, 0.97)` |

## bredcrumb

| Variable | Défaut |
|---|---|
| `$breadcrumb-bg` | `#fff` |
| `$enable-full-width-breacrumb` | `false` |
| `$breadcrumbs-font-size` | `0.875rem` |

## sitenav

| Variable | Défaut |
|---|---|
| `$navbar-padding-x` | `2.5rem` |
| `$nav-mask-background` | `rgb(15 11 11 / 76%)` |
| `$nav-title-font-family` | `$font-family-base` |
| `$nav-link-color` | `$primary` |
| `$nav-link-open-color` | `$primary` |
| `$nav-link-active-color` | `$primary-svg` |
| `$nav-link-font-size` | `initial` |
| `$nav-link-font-weight` | `500` |
| `$nav-link-drop-color` | `$primary` |
| `$nav-link-drop` | `url(svg…)` |
| `$nav-link-drop-color-mobile` | `#000` |
| `$nav-link-drop-mobile` | `url(svg…)` |
| `$nav-first-level-gap` | `30px` |
| `$nav-first-level-uppercase` | `false` |
| `$nav-quick-link-color` | `$primary-svg` |
| `$nav-quick-link-size` | `18px` |
| `$nav-quick-link-weight` | `bold` |
| `$nav-quick-link-padding` | `0` |
| `$nav-sub-link-font-size` | `$nav-link-font-size` |
| `$nav-sub-link-font-weight` | `$nav-link-font-weight` |
| `$nav-overlay-radius` | `$global-radius` |
| `$nav-overlay-title-color` | `$primary` |
| `$nav-overlay-title-font-size` | `1.5rem` |
| `$nav-overlay-title-font-weight` | `bold` |
| `$nav-overlay-next-color-hover` | `$primary` |
| `$nav-overlay-next-icon-color` | `#000` |
| `$nav-overlay-next-icon-hover-color` | `$primary` |
| `$nav-overlay-next-icon` | `url(svg…)` |
| `$nav-overlay-next-icon-hover` | `url(svg…)` |

## sub-header

| Variable | Défaut |
|---|---|
| `$subsite-container-padding` | `0` |
| `$subsite-navbar-bg` | `#f3f3f3` |
| `$subsite-logo-background` | `$primary` |
| `$subsite-logo-padding` | `0.3em 0.5rem` |
| `$subsite-logo-margin` | `1rem 0 0 0` |
| `$subsite-logo-radius` | `10px` |
| `$subsite-logo-color` | `$font-title-color-light` |

## sub-sitenav

| Variable | Défaut |
|---|---|
| `$subsite-container-background` | `transparent` |
| `$sub-nav-link-color` | `$font-title-color-dark` |
| `$sub-nav-link-open-color` | `current` |
| `$sub-nav-link-active-color` | `$font-title-color-dark` |
| `$sub-nav-link-unedrline-color` | `$font-title-color-dark` |
| `$sub-nav-scrollbar-height` | `4px` |
| `$sub-nav-scrollbar-thumb-color` | `rgba(#000, 0.5)` |
| `$sub-nav-scrollbar-track-color` | `rgba(#fff, 0.15)` |
| `$sub-nav-scroll-indicator-color` | `#355d3f` |
| `$sub-nav-scroll-arrow-color` | `#000` |

## banner

| Variable | Défaut |
|---|---|
| `$banner-enable-full-width` | `true` |
| `$banner-heigh` | `500px` |
| `$banner-content-width` | `max-content` |
| `$banner-content-max-width` | `100%` |
| `$banner-content-margin` | `0` |
| `$banner-content-padding` | `1rem` |
| `$banner-content-background` | `rgb(256 256 256 / 50%)` |
| `$banner-content-is-vertical-center` | `true` |
| `$banner-content-title-font-size` | `3.125rem` |
| `$banner-content-title-color` | `black` |
| `$banner-content-title-text-transform` | `initial` |
| `$banner-content-text-align` | `left` |
| `$banner-content-description-font-size` | `1.125rem` |
| `$banner-content-description-color` | `black` |

## see_all

| Variable | Défaut |
|---|---|
| `$see-all-padding` | `0` |
| `$see-all-margin` | `2rem 0 0 0` |
| `$see-all-bg` | `transparent` |
| `$see-all-color` | `$primary` |
| `$see-all-radius` | `$global-radius` |
| `$see-all-border` | `solid 0 $primary` |
| `$see-all-text-transform` | `none` |
| `$see-all-font-size` | `1rem` |
| `$see-all-font-weight` | `700` |
| `$see-all-transition` | `all 0.2s ease` |
| `$see-all-hover-bg` | `transparent` |
| `$see-all-hover-color` | `$primary-svg` |
| `$see-all-hover-radius` | `$global-radius` |
| `$see-all-hover-border` | `solid 0 $primary` |
| `$see-all-justify-content` | `right` |
| `$see-all-underline-color` | `$primary-svg` |
| `$see-all-underline-width` | `25%` |
| `$see-all-hover-underline-width` | `50%` |

## Quick access

| Variable | Défaut |
|---|---|
| `$quick-access-section-full-width` | `false` |
| `$quick-access-title-color` | `$primary` |
| `$quick-access-title-margin` | `$home-section-title-margin` |
| `$quick-access-title-padding` | `$home-section-title-padding` |
| `$quick-access-title-align` | `$home-section-title-align` |
| `$quick-access-container-padding` | `1rem 0` |
| `$quick-access-width` | `100px` |
| `$quick-access-height` | `100px` |
| `$quick-access-background` | `#fff` |
| `$quick-access-border` | `solid 1px $primary` |
| `$quick-access-border-radius` | `100px` |
| `$quick-access-shadow` | `none` |
| `$quick-access-svg-width` | `40px` |
| `$quick-access-svg-color` | `$primary` |
| `$quick-access-item-title-margin` | `1rem 0 0 0` |
| `$quick-access-title-font-size` | `1.125rem` |
| `$quick-access-title-color` | `$primary` |
| `$quick-access-title-text-transform` | `initial` |
| `$quick-access-title-weight` | `400` |
| `$quick-access-enable-full-bg` | `false` |
| `$quick-access-full-bg-color` | `$primary` |
| `$quick-access-full-bg-border` | `solid 1px green` |
| `$quick-access-full-bg-shadow` | `none` |

## A la une

| Variable | Défaut |
|---|---|
| `$a-la-une-title-color` | `$font-title-color` |
| `$a-la-une-title-align` | `$home-section-title-align` |
| `$a-la-une-title-margin` | `$home-section-title-margin` |
| `$a-la-une-title-padding` | `$home-section-title-padding` |
| `$a-la-une-text-bg` | `rgb(244, 244, 244)` |
| `$a-la-une-item-image-margin` | `0` |
| `$a-la-une-item-title-color` | `$primary` |
| `$a-la-une-item-title-font-size` | `$h3-font-size` |
| `$a-la-une-item-title-margin` | `0` |
| `$a-la-une-item-title-padding` | `36px 36px 0` |
| `$a-la-une-item-title-radius` | `0` |
| `$a-la-une-item-description-font-size` | `$font-size-lg` |
| `$a-la-une-item-description-color` | `initial` |
| `$a-la-une-item-description-margin` | `0` |
| `$a-la-une-item-description-padding` | `0 36px 36px` |
| `$a-la-une-item-description-radius` | `0` |
| `$a-la-une-item-image-radius` | `0` |

## Actu

| Variable | Défaut |
|---|---|
| `$actu-section-full-width` | `true` |
| `$actu-section-padding-top` | `2rem` |
| `$actu-section-padding-bottom` | `2rem` |
| `$actu-section-margin` | `0` |
| `$actu-title-color` | `$primary` |
| `$actu-title-align` | `$home-section-title-align` |
| `$actu-title-margin` | `$home-section-title-margin` |
| `$actu-title-padding` | `$home-section-title-padding` |
| `$actu-image-margin-bottom` | `0` |
| `$actu-image-border-radius` | `$global-radius` |
| `$actu-item-bg-color` | `rgb(244, 244, 244)` |
| `$actu-item-bg-radius` | `$global-radius + 2` |
| `$actu-category-margin` | `0 0 0.5rem 0` |
| `$actu-category-padding` | `0.5rem 1rem` |
| `$actu-category-color` | `#fff` |
| `$actu-category-bg-color` | `$primary-svg` |
| `$actu-category-text-transform` | `uppercase` |
| `$actu-category-font-size` | `0.875rem` |
| `$actu-category-font-weight` | `initial` |
| `$actu-category-radius` | `$global-radius` |
| `$actu-item-title-margin` | `0 0 0 0` |
| `$actu-item-title-padding` | `0 1rem` |
| `$actu-item-title-color` | `initial` |
| `$actu-item-title-text-transform` | `initial` |
| `$actu-item-title-font-size` | `$h3-font-size` |
| `$actu-item-title-font-weight` | `initial` |
| `$actu-item-title-align` | `left` |
| `$actu-item-description-margin` | `0 0 0.5rem 0` |
| `$actu-item-description-padding` | `0 1rem` |
| `$actu-item-description-color` | `initial` |
| `$actu-item-description-align` | `left` |
| `$actu-item-description-font-family` | `$font-family-base` |
| `$actu-date-margin` | `0 0 0.5rem 0` |
| `$actu-date-padding` | `0 1rem` |
| `$actu-date-color` | `$primary` |
| `$actu-date-font-size` | `0.875rem` |
| `$actu-date-align` | `left` |
| `$actu-see-all-justify-content` | `$see-all-justify-content` |

## Event

| Variable | Défaut |
|---|---|
| `$event-section-full-width` | `true` |
| `$event-section-padding-top` | `2rem` |
| `$event-section-padding-bottom` | `2rem` |
| `$event-section-margin` | `0` |
| `$event-title-color` | `$primary` |
| `$event-title-align` | `$home-section-title-align` |
| `$event-title-margin` | `$home-section-title-margin` |
| `$event-title-padding` | `$home-section-title-padding` |
| `$event-image-margin-bottom` | `0` |
| `$event-image-border-radius` | `$global-radius` |
| `$event-item-bg-color` | `rgb(244, 244, 244)` |
| `$event-item-bg-radius` | `$global-radius + 2` |
| `$event-category-margin` | `0 0 0.5rem 0` |
| `$event-category-padding` | `0.5rem 1rem` |
| `$event-category-color` | `#fff` |
| `$event-category-bg-color` | `$primary-svg` |
| `$event-category-text-transform` | `uppercase` |
| `$event-category-font-size` | `0.875rem` |
| `$event-category-font-weight` | `initial` |
| `$event-category-radius` | `$global-radius` |
| `$event-item-title-margin` | `0` |
| `$event-item-title-padding` | `0 1rem` |
| `$event-item-title-color` | `initial` |
| `$event-item-title-text-transform` | `initial` |
| `$event-item-title-font-size` | `$h3-font-size` |
| `$event-item-title-font-weight` | `initial` |
| `$event-item-title-align` | `left` |
| `$event-item-description-margin` | `0 0 0.5rem 0` |
| `$event-item-description-padding` | `0 1rem` |
| `$event-item-description-color` | `initial` |
| `$event-item-description-align` | `left` |
| `$event-item-description-font-family` | `$font-family-base` |
| `$event-date-margin` | `0 0 0.5rem 0` |
| `$event-date-padding` | `0 1rem` |
| `$event-date-color` | `$primary` |
| `$event-date-font-size` | `0.875rem` |
| `$event-date-align` | `left` |
| `$event-see-all-justify-content` | `$see-all-justify-content` |

## footer

| Variable | Défaut |
|---|---|
| `$colofon-bg` | `$primary` |
| `$colofon-color` | `#fff` |

## Album

| Variable | Défaut |
|---|---|
| `$album-section-full-width` | `true` |
| `$album-section-bg` | `#edeae5` |
| `$album-section-padding-top` | `2rem` |
| `$album-section-padding-bottom` | `2rem` |
| `$album-section-margin` | `0` |
| `$album-title-color` | `$primary` |
| `$album-title-align` | `$home-section-title-align` |
| `$album-title-margin` | `$home-section-title-margin` |
| `$album-title-padding` | `$home-section-title-padding` |
| `$album-image-margin-bottom` | `0.7rem` |
| `$album-image-border-radius` | `$global-radius` |
| `$album-item-bg-color` | `rgb(244, 244, 244)` |
| `$album-item-bg-radius` | `$global-radius + 2` |
| `$album-category-margin` | `0 0 0.3rem 0` |
| `$album-category-padding` | `0` |
| `$album-category-color` | `$primary` |
| `$album-category-bg-color` | `#000` |
| `$album-category-text-transform` | `uppurcase` |
| `$album-category-font-size` | `0.875rem` |
| `$album-category-font-weight` | `initial` |
| `$album-category-radius` | `$global-radius` |
| `$album-item-title-margin` | `1rem 0` |
| `$album-item-title-padding` | `0` |
| `$album-item-title-color` | `initial` |
| `$album-item-title-text-transform` | `initial` |
| `$album-item-title-font-size` | `$h3-font-size` |
| `$album-item-title-font-weight` | `initial` |
| `$album-date-margin` | `0` |
| `$album-date-padding` | `0` |
| `$album-date-color` | `$primary` |
| `$album-date-font-size` | `0.875rem` |
| `$album-see-all-justify-content` | `$see-all-justify-content` |

## Newsletter

| Variable | Défaut |
|---|---|
| `$newsletter-bg-color` | `$primary-svg` |
| `$newsletter-align` | `center` |
| `$newsletter-padding-top` | `2rem` |
| `$newsletter-padding-bottom` | `2rem` |
| `$newsletter-margin` | `3rem 0` |
| `$newsletter-text-color` | `#fff` |

## SECTION TEXTE

| Variable | Défaut |
|---|---|
| `$font-size-texte` | `$font-size-base` |
| `$mark-background-color` | `#f3f3f3` |
| `$mark-color` | `#5c5c5c` |
| `$mark-padding-sec` | `20px 45px 20px 26px` |
| `$mark-border` | `solid 2px $primary` |
| `$mark-radius` | `$global-radius` |
| `$mark-weight` | `500` |
| `$list-style-color` | `$primary` |
| `$list-style-custom` | `url(svg…)` |
| `$section-text-h2-margin-top` | `2rem` |
| `$section-text-h2-margin-bottom` | `1.5rem` |
| `$section-text-h3-margin-top` | `0` |
| `$section-text-h3-margin-bottom` | `0.5rem` |
| `$section-text-link-color` | `$primary` |
| `$section-text-link-hover-decoration` | `solid 1px $primary` |
| `$section-text-max-width` | `760px` |

## Section

| Variable | Défaut |
|---|---|
| `$section-padding-y` | `5.31rem` |
| `$section-padding` | `(` |

## section-contact

| Variable | Défaut |
|---|---|
| `$section-contact-title-size` | `$h2-font-size` |
| `$section-contact-sub-title-size` | `$font-size-lg` |
| `$section-contact-title-color` | `$primary` |
| `$section-contact-p-margin` | `1rem 0` |
| `$section-contact-portrait-ration` | `calc(4 / 5)` |
| `$section-contact-background` | `#f3f3f3` |

## section-files

| Variable | Défaut |
|---|---|
| `$section-file-background-color` | `#f8f8f8` |
| `$enable-full-width-section-files` | `false` |
| `$enable-light-color-section-files` | `false` |

## section-link

| Variable | Défaut |
|---|---|
| `$section-link-background-color` | `#f8f8f8` |
| `$enable-full-width-section-link` | `false` |
| `$enable-light-color-section-link` | `false` |

## section-postit (affichage unique : carrousel)

| Variable | Défaut |
|---|---|
| `$section-postit-item-bg` | `#f7f7f7` |
| `$section-postit-item-color` | `inherit` |
| `$section-postit-item-padding` | `2rem 4rem` |
| `$section-postit-item-padding-mobile` | `1.5rem` |
| `$section-postit-item-border` | `0` |
| `$section-postit-item-radius` | `$global-radius` |
| `$section-postit-item-shadow` | `rgba(0, 0, 0, 16%) 0 1px 4px` |
| `$section-postit-item-text-align` | `left` |
| `$section-postit-title-color` | `$font-title-color` |
| `$section-postit-subtitle-weight` | `700` |
| `$section-postit-button-top` | `calc(50% - 25px)` |

## section-list-block-img

| Variable | Défaut |
|---|---|
| `$section-list-block-img-card-title` | `1.2rem` |

## Liste Block

| Variable | Défaut |
|---|---|
| `$block-full-shadow` | `rgba(0, 0, 0, 20%) 0 2px 7px` |
| `$block-small-shadow` | `rgba(0, 0, 0, 16%) 0 1px 4px` |
| `$list-group-border-width` | `0` |
| `$list-group-item-padding-x` | `0` |

## Message Viewlets

| Variable | Défaut |
|---|---|
| `$message-info-bg` | `$primary` |
| `$message-info-color` | `#fff` |
| `$message-warning-bg` | `oklch(82.8% 0.189 84.429deg)` |
| `$message-warning-color` | `$black-color` |
| `$message-error-bg` | `oklch(50.5% 0.213 27.518deg)` |
| `$message-error-color` | `#fff` |

## QUICK ACCESS

| Variable | Défaut |
|---|---|
| `$quick-access-title-font-family` | `$font-family-title` |

## SEE ALL

| Variable | Défaut |
|---|---|
| `$see-all-font-family` | `$font-family-title` |

## Portal Link

| Variable | Défaut |
|---|---|
| `$to-portal-link-bg` | `#f1f1f1` |
| `$to-portal-link-color` | `#282828` |
| `$to-portal-link-hv-bg` | `#000` |
| `$to-portal-link-hv-color` | `#fff` |

## React back btn

| Variable | Défaut |
|---|---|
| `$react-arrow-btn-bg` | `$grey-bg` |
| `$react-arrow-btn-next-bg` | `transparent` |
| `$react-arrow-btn-color` | `$black-color` |
| `$react-arrow-btn-hv-bg` | `transparent` |
| `$react-arrow-btn-hv-color` | `$black-color` |
| `$react-arrow-btn-hv-radius` | `5px` |

## Cookie banner

| Variable | Défaut |
|---|---|
| `$cookie-banner-bg` | `#1863dc` |
| `$cookie-banner-hv-bg` | `transparent` |
| `$cookie-banner-border` | `2px solid #1863dc` |
| `$cookie-banner-hv-border` | `2px solid #1863dc` |
| `$cookie-banner-color` | `#fff` |
| `$cookie-banner-hv-color` | `#1863dc` |

