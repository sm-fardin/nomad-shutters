// Filter buttons
document.querySelectorAll(".filters button").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".filters button").forEach(function (b) {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    var filter = btn.getAttribute("data-filter");
    document.querySelectorAll("#gallery figure").forEach(function (fig) {
      fig.style.display = (filter === "all" || fig.getAttribute("data-cat") === filter) ? "" : "none";
    });
  });
});

// Lightbox
var lightbox = document.getElementById("lightbox");
var lightboxImg = document.getElementById("lightbox-img");
var lightboxCaption = document.getElementById("lightbox-caption");

document.querySelectorAll("#gallery img").forEach(function (img) {
  img.addEventListener("click", function () {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    var cap = img.closest("figure").querySelector("figcaption");
    lightboxCaption.textContent = cap ? cap.textContent : img.alt;
    lightbox.hidden = false;
  });
});

function closeLightbox() { lightbox.hidden = true; lightboxImg.src = ""; }
document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLightbox(); });
