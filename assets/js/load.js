// منطق الانتقال بين الصفحات
window.addEventListener("pageshow", () => {
  document.body.classList.add("loaded");
});

document.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    // التحقق مما إذا كان الرابط داخلياً وصحيحاً
    if (
      href &&
      !href.startsWith("#") &&
      !href.startsWith("mailto:") &&
      link.target !== "_blank"
    ) {
      e.preventDefault();
      document.body.classList.remove("loaded");
      setTimeout(() => (window.location.href = href), 400);
    }
  });
});

