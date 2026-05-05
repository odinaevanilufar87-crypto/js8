const posImg = document.querySelector(".pos-img");
const noneDiv = document.querySelector(".none");
const closeIcon = document.querySelector(".icon.fa-x");
const posDiv = document.querySelector(".pos");

posImg.addEventListener("click", () => {
  noneDiv.style.display = "flex";
  posDiv.style.display = "none";
});

closeIcon.addEventListener("click", () => {
  noneDiv.style.display = "none";
  posDiv.style.display = "flex";
});
