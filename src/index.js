const accordionButtonElements = document.querySelectorAll(
  ".policy-item__accordion",
);

const accordionButtonArrowsElements = document.querySelectorAll(
  ".policy-item__accordion-icon",
);

for (let i = 0; i < accordionButtonElements.length; i++) {
  accordionButtonElements[i].addEventListener("click", function () {
    let accordionContent = this.nextElementSibling;
    if (accordionContent.getAttribute("data-display") === "none") {
      accordionContent.style.display = "block";
      accordionContent.setAttribute("data-display", "block");
    } else {
      accordionContent.style.display = "none";
      accordionContent.setAttribute("data-display", "none");
    }
  });
}

accordionButtonArrowsElements.forEach((item) => console.log(item));
