// Typing effect in the hero
const words = ["Mechanical Engineer.", "CFD researcher.", "Graduate Teaching Assistant.", "aerodynamics enthusiast."];
const typed = document.getElementById("typed");
if (typed) {
let w = 0, c = 0, deleting = false;

function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) c++;
  else if (deleting && c > 0) c--;
  else if (!deleting) { deleting = true; return setTimeout(type, 1400); }
  else { deleting = false; w = (w + 1) % words.length; }
  setTimeout(type, deleting ? 45 : 90);
}
type();
}

// Fade sections in as they scroll into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();
