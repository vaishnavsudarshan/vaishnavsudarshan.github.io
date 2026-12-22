
document.addEventListener("DOMContentLoaded", function () {
  const mainCategories = [
    "Conlangs",
    "Linguistics",
    "Math",
    "Computer Science"
  ];

  const hiddenCategories = [
    "Biology",
    "Economics",
    "History",
    "Physics"
  ];

  const container = document.querySelector(
    ".quarto-listing-category"
  );

  if (!container) return;

  const categories = Array.from(
    container.querySelectorAll(":scope > .category")
  );

  function getName(element) {
    return element.textContent
      .trim()
      .replace(/\s*\(\d+\)\s*$/, "");
  }

  const allCategory = categories.find(
    element => element.dataset.category === ""
  );

  const main = categories.filter(element =>
    mainCategories.includes(getName(element))
  );

  const hidden = categories.filter(element =>
    hiddenCategories.includes(getName(element))
  );

  const mainGroup = document.createElement("div");
  mainGroup.className = "main-categories";

  const details = document.createElement("details");
  details.className = "more-categories";

  const summary = document.createElement("summary");
  summary.textContent = "More categories";

  const hiddenGroup = document.createElement("div");
  hiddenGroup.className = "hidden-categories";

  if (allCategory) mainGroup.appendChild(allCategory);

  main.forEach(element => mainGroup.appendChild(element));
  hidden.forEach(element => hiddenGroup.appendChild(element));

  details.appendChild(summary);
  details.appendChild(hiddenGroup);

  container.replaceChildren(mainGroup, details);
});
