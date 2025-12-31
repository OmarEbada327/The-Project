// منطق نافذة عرض الصور (Lightbox)
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.querySelector(".lightbox-close");
const exhibitOverlays = document.querySelectorAll(".exhibit-overlay");

exhibitOverlays.forEach((overlay) => {
  overlay.addEventListener("click", function () {
    const img = this.previousElementSibling;
    lightboxImg.src = img.src;
    lightbox.classList.add("active");
  });
});

// إغلاق النافذة عند النقر على زر الإغلاق أو الخلفية
lightboxClose.addEventListener("click", () => {
  lightbox.classList.remove("active");
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("active");
  }
});
