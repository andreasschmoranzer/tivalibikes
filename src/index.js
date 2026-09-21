const accordionButtonElements = document.querySelectorAll(
  ".policy-item__accordion",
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
