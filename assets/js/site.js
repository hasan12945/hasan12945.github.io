/*
 * Hasan portfolio interactions
 * - Mobile navigation
 * - Photography category filters
 * - Expanded photography lightbox
 */

const menu = document.getElementById("menu");
const nav = document.getElementById("navlinks");

// Toggle the mobile menu and keep its accessibility state in sync.
menu.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(isOpen));
  menu.textContent = isOpen ? "×" : "☰";
});

// Close the mobile menu after a navigation link is selected.
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.textContent = "☰";
  });
});

// Open project details in their matching native dialog.
document.querySelectorAll("[data-dialog-open]").forEach((button) => {
  const dialog = document.getElementById(button.dataset.dialogOpen);
  const closeButton = dialog.querySelector(".project-dialog-close");

  button.addEventListener("click", () => dialog.showModal());
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
});

// Show only photographs matching the selected category.
const filters = document.querySelectorAll(".filter");
const photographs = document.querySelectorAll(".shot");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const selectedCategory = button.dataset.filter;
    photographs.forEach((card) => {
      card.hidden =
        selectedCategory !== "all" &&
        card.dataset.category !== selectedCategory;
    });
  });
});

// Open and close the photograph lightbox.
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

photographs.forEach((card) => {
  card.addEventListener("click", () => {
    const image = card.querySelector("img");
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = card.dataset.title;
    lightbox.classList.add("open");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightboxImage.src = "";
}

document
  .getElementById("closeLightbox")
  .addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});
