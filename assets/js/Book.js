// --- الإعدادات والحالة الأولية ---
const PRICES = {
  tourist: { adult: 550, student: 275 },
  egyptian: { adult: 30, student: 10 },
};

let quantities = { adult: 0, student: 0 };

const nationalitySelect = document.getElementById("nationality");
const ticketContainer = document.getElementById("ticketContainer");
const dateInput = document.getElementById("date");
const timeSelect = document.getElementById("time");
const summaryBox = document.getElementById("summaryBox");
const totalPriceEl = document.getElementById("totalPrice");
const bookingForm = document.getElementById("bookingForm");

// --- التهيئة الأولية ---
// تعيين الحد الأدنى للتاريخ ليكون تاريخ اليوم (منع اختيار تواريخ سابقة)
const today = new Date().toISOString().split("T")[0];
dateInput.min = today;

// --- الدوال ---

// دالة لعرض صفوف التذاكر بناءً على الجنسية المختارة
function renderTicketRows() {
  const nat = nationalitySelect.value;

  if (!nat) {
    ticketContainer.classList.remove("visible");
    summaryBox.classList.remove("visible");
    return;
  }

  const currentPrices = PRICES[nat];

  // التحقق مما إذا كانت الصفوف موجودة بالفعل لتحديثها بسلاسة بدلاً من استبدالها
  const priceAdultEl = document.getElementById("price-adult");
  const priceStudentEl = document.getElementById("price-student");

  if (
    ticketContainer.classList.contains("visible") &&
    priceAdultEl &&
    priceStudentEl
  ) {
    // إعادة تعيين كلاس الانيميشن لتشغيله مرة أخرى
    priceAdultEl.classList.remove("price-update");
    priceStudentEl.classList.remove("price-update");
    void priceAdultEl.offsetWidth; // إجبار المتصفح على إعادة الرسم (Reflow)
    priceAdultEl.classList.add("price-update");
    priceStudentEl.classList.add("price-update");

    // تحديث النص في منتصف الانيميشن (عندما تكون الشفافية 0)
    setTimeout(() => {
      priceAdultEl.innerText = `${currentPrices.adult} جنيه مصري`;
      priceStudentEl.innerText = `${currentPrices.student} جنيه مصري`;
    }, 200);
  } else {
    // إنشاء HTML لصفوف التذاكر إذا لم تكن موجودة
    ticketContainer.innerHTML = `
                <div class="ticket-row">
                    <div class="ticket-info">
                        <h4>تذكرة بالغ</h4>
                        <p id="price-adult">${currentPrices.adult} جنيه مصري</p>
                    </div>
                    <div class="qty-controls">
                        <button type="button" class="qty-btn" onclick="updateQty('adult', -1)">-</button>
                        <span class="qty-display" id="qty-adult">${quantities.adult}</span>
                        <button type="button" class="qty-btn" onclick="updateQty('adult', 1)">+</button>
                    </div>
                </div>
                <div class="ticket-row">
                    <div class="ticket-info">
                        <h4>تذكرة طالب</h4>
                        <p id="price-student">${currentPrices.student} جنيه مصري</p>
                    </div>
                    <div class="qty-controls">
                        <button type="button" class="qty-btn" onclick="updateQty('student', -1)">-</button>
                        <span class="qty-display" id="qty-student">${quantities.student}</span>
                        <button type="button" class="qty-btn" onclick="updateQty('student', 1)">+</button>
                    </div>
                </div>
            `;
    // تشغيل انيميشن الظهور بعد إضافة المحتوى
    setTimeout(() => ticketContainer.classList.add("visible"), 10);
  }
  calculateTotal();
}

// دالة لتحديث كمية التذاكر (زيادة أو نقصان)
window.updateQty = function (type, delta) {
  const newValue = quantities[type] + delta;
  if (newValue >= 0) {
    quantities[type] = newValue;
    document.getElementById(`qty-${type}`).innerText = newValue;
    calculateTotal();
  }
};

// دالة لتحريك الأرقام (عداد) بشكل سلس
function animateValue(obj, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    obj.innerText = Math.floor(progress * (end - start) + start);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// دالة لحساب السعر الإجمالي
function calculateTotal() {
  const nat = nationalitySelect.value;
  if (!nat) return 0;
  const total =
    quantities.adult * PRICES[nat].adult +
    quantities.student * PRICES[nat].student;

  if (total > 0) {
    summaryBox.classList.add("visible");
    // انيميشن سلس للعداد
    const currentVal = parseInt(totalPriceEl.innerText) || 0;
    if (currentVal !== total)
      animateValue(totalPriceEl, currentVal, total, 500);
  } else {
    summaryBox.classList.remove("visible");
    totalPriceEl.innerText = 0;
  }
  return total;
}

// دالة لتحديث قائمة الأوقات المتاحة بناءً على التاريخ المختار
function updateTimeSlots() {
  const selectedDate = dateInput.value;
  const now = new Date();
  const currentHour = now.getHours();
  const isToday = selectedDate === today;

  timeSelect.innerHTML =
    '<option value="" disabled selected>اختر الوقت</option>';

  // إنشاء خيارات الوقت من 9 صباحاً إلى 4 مساءً
  for (let hour = 9; hour <= 16; hour++) {
    if (isToday && hour <= currentHour) continue;

    const ampm = hour >= 12 ? "م" : "ص";
    const displayHour = hour > 12 ? hour - 12 : hour;
    const timeString = `${displayHour}:00 ${ampm}`;

    const option = document.createElement("option");
    option.value = timeString;
    option.textContent = timeString;
    timeSelect.appendChild(option);
  }
}

// --- مستمعي الأحداث ---
nationalitySelect.addEventListener("change", renderTicketRows);
dateInput.addEventListener("change", updateTimeSlots);
bookingForm.addEventListener("submit", handleFormSubmit);

// --- معالجة إرسال النموذج ---
function handleFormSubmit(e) {
  e.preventDefault();

  // التحقق 1: الاسم
  const nameInput = document.getElementById("name");
  if (!nameInput.value.trim()) {
    showAlert("تنبيه", "يرجى إدخال الاسم الكامل.", true);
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

  // التحقق 3: التاريخ
  if (!dateInput.value) {
    showAlert("تنبيه", "يرجى اختيار تاريخ الزيارة.", true);
    return;
  }

  if (dateInput.value < today) {
    showAlert("تنبيه", "عفواً، لا يمكن اختيار تاريخ في الماضي.", true);
    return;
  }

  // التحقق 4: الوقت
  if (!timeSelect.value) {
    showAlert("تنبيه", "يرجى اختيار وقت الزيارة.", true);
    return;
  }

  // التحقق 5: الجنسية
  if (!nationalitySelect.value) {
    showAlert("تنبيه", "يرجى اختيار الجنسية.", true);
    return;
  }

  const totalTickets = quantities.adult + quantities.student;

  if (totalTickets === 0) {
    showAlert("تنبيه", "يرجى اختيار تذكرة واحدة على الأقل.", true);
    return;
  }

  // التحقق من الدفع إذا تم اختيار البطاقة
  const paymentValidation = validateCard();
  if (!paymentValidation.valid) {
    showAlert("خطأ", paymentValidation.message, true);
    return;
  }

  // محاكاة نجاح الحجز
  showAlert(
    "تم بنجاح",
    "تم تأكيد حجزك بنجاح! سيتم إرسال التفاصيل إلى بريدك الإلكتروني."
  );

  // إعادة تعيين النموذج
  bookingForm.reset();
  quantities = { adult: 0, student: 0 };
  renderTicketRows();
  togglePayment();
}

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
