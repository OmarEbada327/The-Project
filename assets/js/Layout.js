// منطق القائمة المتجاوبة (Hamburger Menu)
const menuToggle = document.getElementById("mobile-menu");
const navMenu = document.querySelector(".navigation-menu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", (e) => {
    // منع انتشار الحدث لتجنب إغلاق القائمة فوراً
    e.stopPropagation();
    navMenu.classList.toggle("active");

    // تغيير الأيقونة بين القائمة والإغلاق
    const icon = menuToggle.querySelector("i");
    if (navMenu.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-times");
    } else {
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    }
  });

  // إغلاق القائمة عند النقر خارجها
  document.addEventListener("click", (e) => {
    if (
      navMenu.classList.contains("active") &&
      !navMenu.contains(e.target) &&
      !menuToggle.contains(e.target)
    ) {
      navMenu.classList.remove("active");
      const icon = menuToggle.querySelector("i");
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    }
  });
}
