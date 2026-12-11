# CHANGES

##### 2026-12-11 1.6.1

- CHANGE: Background image effect `parallax` moves the image further: 45% of the section
  height in total instead of about 29%. The image is 150% of the section height, so no edge
  becomes visible.

##### 2026-12-10 1.6.0

- CHANGE: Scroll animations (`data-aos`) no longer need the AOS library (unmaintained since
  2018). A small script in `js/aos.js` adds the class `aos-animate` like AOS did (offset 120px,
  resets when scrolled back up). Existing markup, `css/aos.css` values and project CSS keep working.
- NEW: Animations `fade-up-soft` (30px instead of 100px), `zoom-out`, `reveal-right` and
  `reveal-up` (uncovered with `clip-path`), `children-stagger` (children fade in one after
  another). `children-sideward` is unchanged.
- NEW: Background image effects with `data-bg-effect` on the bg-wrapper: `parallax` and `zoom`.
  CSS scroll-driven animations only: browsers without support show the static image.
- BUGFIX: Elements skipped by a jump (anchor link, reload further down) now animate as well.
- Admin pages show animated elements right away. All effects respect "reduce motion".

##### 2026-11-05 1.5.8

- BUGFIX: Twig filter `remove_from_svg` failed on PHP 8 when classes remained
  (arguments of `join()` in the wrong order).
- Cleanup: simpler `output_image_tag` check, duplicate `unset()` in the webform edit link formatter.

##### 2026-11-02 1.5.7

- CHANGE: composer.json declares the required contrib modules (components, field_group,
  layout_paragraphs, link_attributes, paragraphs, style_options, svg_image_field, twig_field,
  twig_tweak, view_mode_switch, webform) and webtourismus/ebr.

##### 2026-11-02 1.5.6

- BUGFIX: glightbox library version 3.3.1, so browsers load the updated files.

##### 2026-11-02 1.5.5

- BUGFIX: Version in designsystem.info.yml matches the release.

##### 2026-10-28 1.5.4

- BUGFIX: PHP 8.4/8.5 compatibility: made implicitly nullable parameters explicit (`?string $region_id`, `?WebformSubmissionInterface`).

##### 2025-05-19 1.5.2

- FEATURE: Added possibility to use the splide sync function with html attributes.
