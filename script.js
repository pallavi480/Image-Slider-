const images = document.querySelectorAll(".slider img");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const dotsContainer = document.getElementById("dots");

let currentIndex = 0;
let interval;

images.forEach((_, index) => {
  const dot = document.createElement("span");
  dot.dataset.index = index;
  if (index === 0) dot.classList.add("active");
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dots span");

function showImage(index) {
  images.forEach((img, i) => img.classList.toggle("active", i === index));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
}
function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
}

function startAutoSlide() {
  interval = setInterval(nextImage, 3000);
}

function stopAutoSlide() {
  clearInterval(interval);
}

nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", prevImage);
dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    currentIndex = parseInt(dot.dataset.index);
    showImage(currentIndex);
  });
});

document
  .querySelector(".slider-container")
  .addEventListener("mouseenter", stopAutoSlide);
document
  .querySelector(".slider-container")
  .addEventListener("mouseleave", startAutoSlide);

showImage(currentIndex);
startAutoSlide();
