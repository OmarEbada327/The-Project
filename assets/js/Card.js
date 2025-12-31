// --- Payment Toggle Logic ---
const payCard = document.getElementById("payCard");
const payCash = document.getElementById("payCash");
const cardDetails = document.getElementById("cardDetails");
const cardNumberInput = document.getElementById("cardNumber");
const cardExpiryInput = document.getElementById("cardExpiry");
const cardCvvInput = document.getElementById("cardCvv");

function togglePayment() {
  // Reset active classes
  document.querySelectorAll('.payment-label').forEach(label => {
    label.classList.remove('active');
  });

  if (payCard.checked) {
    payCard.closest('.payment-label').classList.add('active');
    cardDetails.classList.add("visible");
    document.getElementById("cardNumber").required = true;
    document.getElementById("cardExpiry").required = true;
    document.getElementById("cardCvv").required = true;
  } else {
    if (payCash.checked) payCash.closest('.payment-label').classList.add('active');
    cardDetails.classList.remove("visible");
    document.getElementById("cardNumber").required = false;
    document.getElementById("cardExpiry").required = false;
    document.getElementById("cardCvv").required = false;
  }
}

payCard.addEventListener("change", togglePayment);
payCash.addEventListener("change", togglePayment);

// --- Credit Card Formatting ---
cardNumberInput.addEventListener("input", (e) => {
  let value = e.target.value.replace(/\D/g, "");
  if (value.length > 16) value = value.slice(0, 16);
  e.target.value = value.replace(/(\d{4})(?=\d)/g, "$1 ").trim();

  // Card type detection
  const visaIcon = document.querySelector('.fa-cc-visa');
  const mastercardIcon = document.querySelector('.fa-cc-mastercard');
  const amexIcon = document.querySelector('.fa-cc-amex');

  // Reset all
  [visaIcon, mastercardIcon, amexIcon].forEach(icon => icon.classList.remove('visible'));

  const firstDigit = value.charAt(0);
  const firstTwoDigits = value.slice(0, 2);

  if (firstDigit === '4') {
      visaIcon.classList.add('visible');
  } else if (parseInt(firstTwoDigits) >= 51 && parseInt(firstTwoDigits) <= 55) {
      mastercardIcon.classList.add('visible');
  } else if (firstTwoDigits === '34' || firstTwoDigits === '37') {
      amexIcon.classList.add('visible');
  }
});

cardExpiryInput.addEventListener("input", (e) => {
  let value = e.target.value.replace(/\D/g, "");
  if (value.length > 4) value = value.slice(0, 4);
  if (value.length > 2) {
    e.target.value = `${value.slice(0, 2)}/${value.slice(2)}`;
  } else {
    e.target.value = value;
  }
});

cardCvvInput.addEventListener("input", (e) => {
  let value = e.target.value.replace(/\D/g, "");
  e.target.value = value.slice(0, 3);
});

// Initialize
togglePayment();

function luhnCheck(val) {
    let sum = 0;
    let shouldDouble = false;
    for (let i = val.length - 1; i >= 0; i--) {
        let digit = parseInt(val.charAt(i));
        if (shouldDouble) {
            if ((digit *= 2) > 9) digit -= 9;
        }
        sum += digit;
        shouldDouble = !shouldDouble;
    }
    return (sum % 10) === 0;
}

function validateCard() {
  if (payCard.checked) {
    const cardNum = cardNumberInput.value.replace(/\s/g, "");
    if (cardNum.length !== 16) {
      return {
        valid: false,
        message: "رقم البطاقة غير صحيح (يجب أن يكون 16 رقمًا).",
      };
    }
    if (!luhnCheck(cardNum)) {
        return { valid: false, message: "رقم البطاقة غير صالح." };
    }
    if (cardExpiryInput.value.length !== 5) {
      return { valid: false, message: "تاريخ الانتهاء غير صحيح (MM/YY)." };
    }
    const month = parseInt(cardExpiryInput.value.slice(0, 2), 10);
    const year = parseInt(cardExpiryInput.value.slice(3, 5), 10);
    const currentYear = new Date().getFullYear() % 100;
    const currentMonth = new Date().getMonth() + 1;

    if (month < 1 || month > 12) {
      return { valid: false, message: "الشهر غير صحيح (يجب أن يكون بين 01 و 12)." };
    }
    if (year < currentYear || (year === currentYear && month < currentMonth)) {
        return { valid: false, message: "البطاقة منتهية الصلاحية." };
    }
    if (cardCvvInput.value.length !== 3) {
      return { valid: false, message: "رمز الأمان (CVV) غير صحيح." };
    }
  }
  return { valid: true };
}
