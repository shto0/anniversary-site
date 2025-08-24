gsap.registerPlugin(ScrollTrigger);

gsap.from("header h1", {duration: 1.2, y: -50, opacity: 0});
gsap.from("header p", {duration: 1, y: 30, opacity: 0, delay: 0.5});

gsap.utils.toArray(".gallery img").forEach(img => {
  gsap.to(img, {
    scrollTrigger: {
      trigger: img,
      start: "top 80%"
    },
    duration: 1,
    y: 0,
    opacity: 1
  });
});

gsap.utils.toArray(".timeline-item").forEach(item => {
  gsap.to(item, {
    scrollTrigger: {
      trigger: item,
      start: "top 85%"
    },
    duration: 1,
    x: 0,
    opacity: 1
  });
}); 

gsap.utils.toArray(".heart").forEach((heart, i) => {
  let speed = gsap.utils.random(50, 700);

  gsap.to(heart, {
    y: -speed,
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: true
    }
  });
});

gsap.fromTo(".i-love-u", 
    { y: 0, scale: 1 }, {
    y: -150,
    duration: 1,
    scale: 1.1,
    scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: true
    }
})