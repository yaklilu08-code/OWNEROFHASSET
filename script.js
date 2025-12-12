// GALLERY FILTER FUNCTIONALITY (fixed size)
const filterBtns = document.querySelectorAll(".filter-btn");
const galleryImages = document.querySelectorAll(".gallery-grid img");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.getAttribute("data-category");

    galleryImages.forEach((img) => {
      if (
        category === "all" ||
        img.getAttribute("data-category") === category
      ) {
        img.style.display = "block";
      } else {
        img.style.display = "none";
      }
    });
  });
});

// MODAL FUNCTIONALITY
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const closeBtn = document.querySelector(".close");

// Open modal when clicking any image
galleryImages.forEach((img) => {
  img.addEventListener("click", () => {
    modal.style.display = "block";
    modalImg.src = img.src;
  });
});

// Close modal
closeBtn.onclick = () => {
  modal.style.display = "none";
};

// Close modal by clicking outside image
modal.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};
// BEST OF modal trigger
document.querySelectorAll(".best-card .best-image").forEach((img) => {
  img.addEventListener("click", (e) => {
    const src = e.target.src;
    const modalImg = document.getElementById("modal-img");

    modalImg.src = src;
    document.getElementById("modal").classList.add("show");
  });
});
