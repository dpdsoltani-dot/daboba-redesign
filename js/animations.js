// OWNER: Designer. Smooth scrolling (Lenis) + animations (GSAP).
// Any teammate can animate an element by adding class="reveal" to it.

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && window.gsap && window.Lenis) {
  gsap.registerPlugin(ScrollTrigger);

  // 1. Smooth scrolling
  const lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // 2. Hero text and art slide in when the page loads
  gsap.timeline({ defaults: { ease: "power3.out", duration: 0.9 } })
    .from(".hero-copy > *, .page-hero .container > *", { y: 40, opacity: 0, stagger: 0.12 })
    .from(".hero-art .arch", { scale: 0.85, rotate: -4, opacity: 0 }, "-=0.6")
    .from(".spin-badge", { scale: 0, opacity: 0, ease: "back.out(2)" }, "-=0.4");

  // 3. Boba pearls and leaves gently float
  gsap.utils.toArray(".pearl, .leaf").forEach((el) => {
    gsap.to(el, {
      y: gsap.utils.random(-18, 18),
      x: gsap.utils.random(-10, 10),
      rotate: gsap.utils.random(-15, 15),
      duration: gsap.utils.random(2.5, 4.5),
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });

  // 4. Hero art drifts slower than the page (parallax)
  gsap.to(".hero .hero-art", {
    yPercent: 14,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });

  // 5. Anything with class="reveal" fades up when scrolled into view
  gsap.set(".reveal", { opacity: 0, y: 50 });
  ScrollTrigger.batch(".reveal", {
    start: "top 88%",
    once: true,
    onEnter: (items) => gsap.to(items, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" }),
  });
}
