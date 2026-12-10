/**
 * Scroll animations for elements with a data-aos attribute.
 *
 * Replaces the AOS library (unmaintained since 2018). Markup and CSS stay the
 * same: the animations live in css/aos.css (and in project CSS) and start when
 * the element gets the class "aos-animate".
 *
 * Behaves like the AOS defaults used so far (offset 120, once false, mirror
 * false): an element animates once its top is 120px above the bottom of the
 * viewport, and resets when it scrolls back below that line. Elements that a
 * jump skips over (anchor link, reload further down) animate as well.
 *
 * The position comes from offsetTop, which ignores the start transform of the
 * animation. An IntersectionObserver would see the transformed box, and never
 * report an element that the transform moves out of a wrapper with
 * overflow: clip.
 */
((Drupal, drupalSettings, once) => {
  const OFFSET = 120;
  let elements = [];
  let scheduled = false;
  let listening = false;

  function documentTop(element) {
    let top = 0;
    for (let current = element; current; current = current.offsetParent) {
      top += current.offsetTop;
    }
    return top;
  }

  function update() {
    scheduled = false;
    elements = elements.filter((element) => element.isConnected);
    const line = window.scrollY + window.innerHeight - OFFSET;
    // Read all positions first, then write the classes (no layout thrashing).
    const tops = elements.map(documentTop);
    elements.forEach((element, i) => {
      element.classList.toggle('aos-animate', tops[i] <= line);
    });
  }

  function schedule() {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(update);
    }
  }

  function listen() {
    if (listening) {
      return;
    }
    listening = true;
    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', schedule, {passive: true});
    window.addEventListener('load', schedule);
    // Images, fonts or accordions that change the page height move the elements.
    if ('ResizeObserver' in window) {
      new ResizeObserver(schedule).observe(document.body);
    }
  }

  Drupal.behaviors.aos = {
    attach: function attach(context) {
      const found = once('aos', '[data-aos]', context);
      if (!found.length) {
        return;
      }
      found.forEach((element) => element.classList.add('aos-init'));
      if (drupalSettings.path?.currentPathIsAdmin) {
        // Admin pages: show everything without animation.
        found.forEach((element) => element.classList.add('aos-animate'));
        return;
      }
      listen();
      elements.push(...found);
      schedule();
    },
  };
})(Drupal, drupalSettings, once);
