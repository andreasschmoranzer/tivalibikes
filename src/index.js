const accordionButtonElements = document.querySelectorAll(
  ".policy-item__accordion",
);

const accordionArrowElements = document.querySelectorAll(
  ".policy-item__accordion-icon",
);

for (let i = 0; i < accordionButtonElements.length; i++) {
  accordionButtonElements[i].addEventListener("click", function () {
    let accordionContent = this.nextElementSibling;
    if (accordionContent.getAttribute("data-visibility") === "hidden") {
      accordionContent.classList.remove("policy-item__description--hidden");
      accordionContent.classList.add("policy-item__description--visible");
      accordionContent.setAttribute("data-visibility", "visible");
      accordionArrowElements[i].classList.add(
        "policy-item__accordion-icon--rotate",
      );
    } else {
      accordionContent.classList.remove("policy-item__description--visible");
      accordionContent.classList.add("policy-item__description--hidden");
      accordionContent.setAttribute("data-visibility", "hidden");
      accordionArrowElements[i].classList.remove(
        "policy-item__accordion-icon--rotate",
      );
    }
  });
}
