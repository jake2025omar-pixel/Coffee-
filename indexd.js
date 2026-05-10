document.addEventListener("DOMContentLoaded", () => {
  gsap.from(".logo", {
    opacity: 0,
    y: -30,
    duration: 1
  });

  gsap.from(".hero-content h1", {
    opacity: 0,
    y: 50,
    duration: 1.2,
    delay: 0.3
  });

  gsap.from(".hero-content p", {
    opacity: 0,
    y: 30,
    duration: 1,
    delay: 0.6
  });

  gsap.from(".hero-buttons button", {
    opacity: 0,
    scale: 0.8,
    duration: 0.8,
    stagger: 0.2,
    delay: 0.9
  });

  gsap.from(".card", {
    scrollTrigger: ".products",
    opacity: 0,
    y: 50,
    stagger: 0.2,
    duration: 1
  });
});

