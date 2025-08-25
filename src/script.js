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

const heartsContainer = document.querySelector(".hearts");

const heartCount = 180;

for (let i = 0; i < heartCount; i++) {
  const heart = document.createElement("img");
  heart.src = "img/heart.png";
  heart.classList.add("heart");

  heart.style.top = Math.random() * 95 + "%";
  heart.style.left = Math.random() * 100 + "%";

  const size = 20 + Math.random() * 40;
  heart.style.width = size + "px";
  heart.style.opacity = 0.5 + Math.random() * 0.5;

  heartsContainer.appendChild(heart);
}

document.querySelectorAll(".hearts-cloud").forEach(cloud => {
  const count = 150;
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("img");
    heart.src = "img/heart.png";
    heart.classList.add("heart-static");

    heart.style.top = Math.random() * 100 + "%";
    heart.style.left = Math.random() * 95 + "%";

    const size = 15 + Math.random() * 25;
    heart.style.width = size + "px";

    cloud.appendChild(heart);
  }
});

gsap.utils.toArray(".heart").forEach((heart, i) => {
  let speed = gsap.utils.random(2500, 10000);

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
    scale: 1.5,
    scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: true
    }
});

const iVeryLoveYouText = document.getElementById('loveYouText');
const addVeryBtn = document.getElementById('veryBtn');
let clickCount = 0;

addVeryBtn.addEventListener('click', ()=> {
  iVeryLoveYouText.textContent = iVeryLoveYouText.textContent.replace('сильно', 'очень сильно');
  clickCount++;
  console.log(clickCount);
  if (clickCount === 420) {
    iVeryLoveYouText.textContent = 'Я очень люблю тебя 10000000000000000000000000x😼❤️';
  }
});