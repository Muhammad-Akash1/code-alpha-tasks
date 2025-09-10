let links = document.querySelectorAll("a");
let hamburg = document.querySelector(".hamburger");
let cros = document.querySelector(".cross");
let nav = document.querySelector(".nav2");
let link2 = document.querySelectorAll(".a2");
let toggle = document.querySelector(".toggleBtn");
const root = document.documentElement;
const computedStyles = window.getComputedStyle(root);
const bgColour = computedStyles.getPropertyValue("--bgColor");
const textColour = computedStyles.getPropertyValue("--textColor");
let clr = true;

toggle.addEventListener("click", () => {
  if (clr) {
    root.style.setProperty("--bgColor", "black");
    root.style.setProperty("--textColor", "white");
    root.style.setProperty("--bluColor", "white");
    clr = false;
  } else {
    root.style.setProperty("--bgColor", "white");
    root.style.setProperty("--textColor", "black");
    root.style.setProperty("--bluColor", "blue");
    clr = true;
  }
});

link2.forEach((e) => {
  e.addEventListener("click", () => {
    hamburg.style.display = "block";
    cros.style.display = "none";
    nav.style.display = "none";
  });
});

hamburg.addEventListener("click", () => {
  hamburg.style.display = "none";
  cros.style.display = "block";
  nav.style.display = "block";
});
cros.addEventListener("click", () => {
  hamburg.style.display = "block";
  cros.style.display = "none";
  nav.style.display = "none";
});

window.addEventListener("scroll", () => {
  if (
    window.scrollY >= Home.offsetTop &&
    window.scrollY < Home.offsetTop + Home.offsetHeight
  ) {
    links[0].style.textDecoration = "underLine";
    links[0].style.color = "blue";
  } else {
    links[0].style.textDecoration = "none";
    links[0].style.color = "black";
  }
  if (
    window.scrollY >= About.offsetTop &&
    window.scrollY < About.offsetTop + About.offsetHeight
  ) {
    links[1].style.textDecoration = "underLine";
    links[1].style.color = "blue";
  } else {
    links[1].style.textDecoration = "none";
    links[1].style.color = "black";
  }
  if (
    window.scrollY >= Skills.offsetTop &&
    window.scrollY < Skills.offsetTop + Skills.offsetHeight
  ) {
    links[2].style.textDecoration = "underLine";
    links[2].style.color = "blue";
  } else {
    links[2].style.textDecoration = "none";
    links[2].style.color = "black";
  }
  if (
    window.scrollY >= Projects.offsetTop &&
    window.scrollY < Projects.offsetTop + Projects.offsetHeight
  ) {
    links[3].style.textDecoration = "underLine";
    links[3].style.color = "blue";
  } else {
    links[3].style.textDecoration = "none";
    links[3].style.color = "black";
  }
  if (
    window.scrollY >= Contact.offsetTop &&
    window.scrollY < Contact.offsetTop + Contact.offsetHeight
  ) {
    links[4].style.textDecoration = "underLine";
    links[4].style.color = "blue";
  } else {
    links[4].style.textDecoration = "none";
    links[4].style.color = "black";
  }
});
