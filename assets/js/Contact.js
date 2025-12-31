const contactForm = document.getElementById("contactForm");

// إضافة مستمع لحدث إرسال النموذج
contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // التحقق 1: الاسم
  const nameInput = document.getElementById("name");
  if (!nameInput.value.trim()) {
    showAlert("تنبيه", "يرجى إدخال الاسم.", true);
    return;
  }

  // التحقق 2: البريد الإلكتروني
  const emailInput = document.getElementById("email");
  if (!emailInput.value.trim()) {
    showAlert("تنبيه", "يرجى إدخال البريد الإلكتروني.", true);
    return;
  }

  if (!emailInput.value.includes("@")) {
    showAlert(
      "تنبيه",
      "البريد الإلكتروني غير صحيح (يجب أن يحتوي على @).",
      true
    );
    return;
  }

  // التحقق 3: الرسالة
  const messageInput = document.getElementById("message");
  if (!messageInput.value.trim()) {
    showAlert("تنبيه", "يرجى كتابة رسالتك.", true);
    return;
  }

  // محاكاة نجاح الإرسال
  showAlert("تم بنجاح", "تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.");
  contactForm.reset();
});

// دالة لعرض نافذة التنبيه المخصصة
function showAlert(title, message, isError = false) {
  const alertModal = document.getElementById("customAlert");
  const alertTitle = document.getElementById("alertTitle");
  const alertMessage = document.getElementById("alertMessage");
  const alertIcon = document.getElementById("alertIcon");

  alertTitle.innerText = title;
  alertMessage.innerText = message;
  alertIcon.className = isError
    ? "fas fa-exclamation-circle modal-icon"
    : "fas fa-check-circle modal-icon";
  alertIcon.style.color = isError ? "#f44336" : "#4CAF50";
  alertModal.classList.add("visible");
}
