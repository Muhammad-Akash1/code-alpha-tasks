// It seems there might be a misunderstanding of how fetch() works in a browser environment. The fetch() function is used to make network requests
//   to a server. It cannot directly access your local file system to get a list of files from a folder for security reasons.

const images = [
  "images/car.jpg",
  "images/bike 2.jpg",
  "images/car 2.jpg",
  "images/animal.jpg",
  "images/car 4.jpg",
  "images/animal 3.jpg",
  "images/car 3.jpg",
  "images/animal 4.jpg",
  "images/bike.jpg",
  "images/animal 2.jpg",
  "images/bike 3.jpg",
];
let lightbox = document.querySelector(".display");
let links = document.querySelectorAll("li");
let boxes = document.querySelector(".container");

images.forEach((img) => {
  boxes.innerHTML += `<div class="box"><img src="${img}" alt=""></div>`;
});

links.forEach((e) => {
  e.addEventListener("click", () => {
    console.log(e.innerText);
    fetchData(e.innerText);
  });
});

const fetchData = (text) => {
  if (text == "All") {
    boxes.innerHTML = "";
    images.map((e) => {
      boxes.innerHTML += `<div class="box"><img src="${e}" alt=""></div>`;
    });
  }

  if (text == "Animals") {
    boxes.innerHTML = "";
    images.map((e) => {
      if (e.includes("animal")) {
        boxes.innerHTML += `<div class="box"><img src="${e}" alt=""></div>`;
      }
    });
  }

  if (text == "Cars") {
    boxes.innerHTML = "";
    images.map((e) => {
      if (e.includes("car")) {
        boxes.innerHTML += `<div class="box"><img src="${e}" alt=""></div>`;
      }
    });
  }

  if (text == "Bikes") {
    boxes.innerHTML = "";
    images.map((e) => {
      if (e.includes("bike")) {
        boxes.innerHTML += `<div class="box"><img src="${e}" alt=""></div>`;
      }
    });
  }

  let boxi = document.querySelectorAll(".box");
  lightHouse(boxi);
};

const lightHouse = (boxi) => {
  boxi.forEach((e, idx) => {
    e.addEventListener("click", () => {
      let currIdx = idx;

      const showImage = (index) => {
        let img = boxi[index].querySelector("img");
        let lin = img.src;
        lightbox.innerHTML = `<button class="cross">X</button>
            <img src="${lin}" alt="">
            <div class="buttons">
                <button class="prev">&lt;</button>
                <button class="next">></button>
            </div>`;
        lightbox.style.display = "block";

        document.querySelector(".cross").addEventListener("click", () => {
          lightbox.style.display = "none";
        });

        document.querySelector(".prev").addEventListener("click", () => {
          if (index > 0) {
            showImage(index - 1);
          }
        });

        document.querySelector(".next").addEventListener("click", () => {
          if (index < boxi.length - 1) {
            showImage(index + 1);
          }
        });
      };

      showImage(currIdx);
    });
  });
};

let boxe = document.querySelectorAll(".box");
lightHouse(boxe);
