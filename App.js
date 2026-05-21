// Custom Cursor
const cursor = document.getElementById("cursor");
const cursorDot = document.getElementById("cursorDot");
let mouseX = 0,
  mouseY = 0;
let cursorX = 0,
  cursorY = 0;
let dotX = 0,
  dotY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  cursorX += (mouseX - cursorX) * 0.12;
  cursorY += (mouseY - cursorY) * 0.12;
  dotX += (mouseX - dotX) * 0.25;
  dotY += (mouseY - dotY) * 0.25;

  cursor.style.left = cursorX - 10 + "px";
  cursor.style.top = cursorY - 10 + "px";
  cursorDot.style.left = dotX - 2.5 + "px";
  cursorDot.style.top = dotY - 2.5 + "px";

  requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effects
document
  .querySelectorAll("a, button, .project-card, .service-card, .about-shape")
  .forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("hover"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("hover"));
  });

// Parallax floating shapes
document.addEventListener("mousemove", (e) => {
  const shapes = document.querySelectorAll(".shape");
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;
  shapes.forEach((shape, i) => {
    const speed = (i + 1) * 8;
    shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
  });
});

// Navigation active state
const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("section");

function updateNav() {
  let current = "";
  sections.forEach((section) => {
    const top = section.offsetTop - 200;
    if (window.scrollY >= top) current = section.getAttribute("id");
  });
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current)
      link.classList.add("active");
  });
}
window.addEventListener("scroll", updateNav);

// Smooth scroll
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll(".hero-cta a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

// Scroll reveal
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 100);
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
);

revealElements.forEach((el) => revealObserver.observe(el));

// Stat counter animation
const statNumbers = document.querySelectorAll(".stat-number");
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        let count = 0;
        const duration = 2000;
        const step = target / (duration / 16);
        const counter = setInterval(() => {
          count += step;
          if (count >= target) {
            count = target;
            clearInterval(counter);
          }
          el.textContent = Math.round(count) + "+";
        }, 16);
        statsObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 },
);

statNumbers.forEach((el) => statsObserver.observe(el));

// Project cards — tilt effect
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-12px) scale(1.02) perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// Service cards — tilt effect
document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-8px) perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// Nav background on scroll
window.addEventListener("scroll", () => {
  const nav = document.getElementById("mainNav");
  if (window.scrollY > 50) {
    nav.style.background = "rgba(255,255,255,0.7)";
    nav.style.boxShadow = "0 8px 32px rgba(0,0,0,0.08)";
  } else {
    nav.style.background = "var(--glass-bg)";
    nav.style.boxShadow = "0 8px 32px rgba(0,0,0,0.06)";
  }
});

// Canvas particle background inside project cards
document.querySelectorAll(".card-bg").forEach((bg) => {
  const canvas = document.createElement("canvas");
  canvas.style.cssText =
    "position:absolute;inset:0;width:100%;height:100%;opacity:0.4;mix-blend-mode:overlay;";
  bg.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let particles = [];
  let w, h;

  function resize() {
    w = canvas.width = bg.offsetWidth;
    h = canvas.height = bg.offsetHeight;
  }
  resize();

  for (let i = 0; i < 30; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 3 + 1,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();

  window.addEventListener("resize", resize);
});

// Submit handler
function handleSubmit(btn) {
  const original = btn.textContent;
  btn.textContent = "✓ Message Sent!";
  btn.style.background = "linear-gradient(135deg, #10B981, #06B6D4)";
  setTimeout(() => {
    btn.textContent = original;
    btn.style.background = "";
  }, 2500);
}
