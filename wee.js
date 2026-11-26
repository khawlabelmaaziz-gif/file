const weddingData = {
  brideName: "سارة",
  groomName: "محمد",
  weddingDate: "الأربعاء 30 ديسمبر 2026",
  weddingTime: "19:00",
  weddingVenue: "قاعة حفلات بالصديق",
  mapQuery: "قاعة حفلات بالصديق"
};

const intro = document.getElementById("intro");
const cinema = document.getElementById("cinema");
const hall = document.getElementById("hall");
const invite = document.getElementById("invite");
const door = document.getElementById("door");
const enterBtn = document.getElementById("enterBtn");
const mapBtn = document.getElementById("mapBtn");

function setData() {
  document.getElementById("brideName").textContent = weddingData.brideName;
  document.getElementById("groomName").textContent = weddingData.groomName;
  document.getElementById("weddingDate").textContent = weddingData.weddingDate;
  document.getElementById("weddingTime").textContent = weddingData.weddingTime;
  document.getElementById("weddingVenue").textContent = weddingData.weddingVenue;

  document.getElementById("introTitle").textContent =
    "مرحباً بكم في عرس " + weddingData.brideName + " و" + weddingData.groomName;

  mapBtn.href = "https://www.bing.com/maps?q=" + encodeURIComponent(weddingData.mapQuery);
}

setData();

// بعد ظهور البوردة البيضاء
setTimeout(() => {
  intro.classList.add("hidden");
  cinema.classList.remove("hidden");
}, 3500);

// عند الضغط على زر الدخول
enterBtn.addEventListener("click", () => {
  enterBtn.style.display = "none";

  // فتح الأبواب ثلاثية الأبعاد
  door.classList.add("open");

  // ظهور القاعة
  setTimeout(() => {
    hall.classList.remove("hidden");
  }, 1000);

  // ظهور بطاقة الدعوة
  setTimeout(() => {
    invite.classList.remove("hidden");
  }, 2200);
});