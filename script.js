// ضع رقم واتساب الورشة هنا بكود الدولة بدون علامة +
const WHATSAPP_NUMBER = "201012345678";

let selectedDesign = "كلاسيك مزخرف";
let designMultiplier = 1.25;
let selectedThickness = "4 مم";
let thicknessRatePerSqm = 2000; // عدّل السعر للمتر المربع من هنا أو من data-rate في HTML

const projectType = document.getElementById("projectType");
const widthInput = document.getElementById("widthInput");
const heightInput = document.getElementById("heightInput");
const designOptions = document.querySelectorAll(".design-option");
const thicknessButtons = document.querySelectorAll(".thickness-btn");

const sumProject = document.getElementById("sumProject");
const sumDesign = document.getElementById("sumDesign");
const sumThickness = document.getElementById("sumThickness");
const sumDimensions = document.getElementById("sumDimensions");
const sumArea = document.getElementById("sumArea");
const sumPrice = document.getElementById("sumPrice");

function updateSummary() {
  const width = Math.max(0, parseFloat(widthInput.value) || 0);
  const height = Math.max(0, parseFloat(heightInput.value) || 0);
  const areaSqm = (width * height) / 10000;
  const estimatedPrice = Math.round(areaSqm * thicknessRatePerSqm * designMultiplier);

  sumProject.textContent = projectType.value;
  sumDesign.textContent = selectedDesign;
  sumThickness.textContent = selectedThickness;
  sumDimensions.textContent = `${width} × ${height} سم`;
  sumArea.textContent = `${areaSqm.toFixed(2)} م²`;
  sumPrice.textContent = `${estimatedPrice.toLocaleString("en-US")} ج.م`;
}

designOptions.forEach(option => {
  option.addEventListener("click", () => {
    designOptions.forEach(o => o.classList.remove("active"));
    option.classList.add("active");
    selectedDesign = option.dataset.design;
    designMultiplier = parseFloat(option.dataset.mult);
    updateSummary();
  });
});

thicknessButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    thicknessButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedThickness = btn.dataset.thickness;
    thicknessRatePerSqm = parseFloat(btn.dataset.rate);
    updateSummary();
  });
});

projectType.addEventListener("change", updateSummary);
widthInput.addEventListener("input", updateSummary);
heightInput.addEventListener("input", updateSummary);

document.getElementById("quoteForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim(); // قراءة العنوان
  const notes = document.getElementById("notes").value.trim() || "لا توجد ملاحظات";
  
  const message =
`طلب عرض سعر جديد - ورشة الحديد والنار:
------------------------
الاسم: ${name}
الهاتف: ${phone}
نوع الطلب: ${projectType.value}
التصميم: ${selectedDesign}
سمك الحديد: ${selectedThickness}
المقاسات: ${widthInput.value} × ${heightInput.value} سم
المساحة: ${sumArea.textContent}
السعر التقديري: ${sumPrice.textContent}
العنوان: ${address}
ملاحظات: ${notes}`;

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank");

  document.getElementById("confirmationMsg").style.display = "block";
});

updateSummary();