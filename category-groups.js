
document.addEventListener("DOMContentLoaded", function () {
  const mainCategories = ["Conlang", "Linguistics", "Math", "CS"];
  const hiddenCategories = ["Biology", "Economics", "History", "Physics"];

  // Find Quarto's category listing
  const categoryLinks = document.querySelectorAll(
    ".quarto-listing-category a"
  );

  if (!categoryLinks.length) return;

  const container = categoryLinks[0].parentElement;
  const links = Array.from(categoryLinks);

  function findCategory(name) {
    return links.find(link => link.textContent.trim() === name);
  }

  const main = mainCategories.map(findCategory).filter(Boolean);
  const hidden = hiddenCategories.map(findCategory).filter(Boolean);

  // Create the expandable section
  const details = document.createElement("details");
  const summary = document.createElement("summary");
  summary.textContent = "More categories";

  const hiddenContainer = document.createElement("div");
  hiddenContainer.className = "hidden-categories";

  details.appendChild(summary);
  details.appendChild(hiddenContainer);

  // Reorganize the existing links
  container.replaceChildren(...main);

  hidden.forEach(link => hiddenContainer.appendChild(link));

  container.appendChild(details);
});

