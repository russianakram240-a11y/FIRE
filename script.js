// ================================
// FIRE ZONE - Main JavaScript
// ================================

// بيانات التسريبات
const leaks = [
    {
        title: "تسريب سكن جديد 🔥",
        description: "سكن جديد متوقع في Free Fire. تابع FIRE ZONE لمعرفة آخر التسريبات والأخبار.",
        image: "https://raw.githubusercontent.com/russianakram240-a11y/FIRE/main/new-skin.jpg"
    }
];

// عرض التسريبات
const container = document.getElementById("leaks-container");

function displayLeaks() {
    if (!container) return;

    container.innerHTML = "";

    leaks.forEach((leak, index) => {
        const card = document.createElement("article");
        card.className = "leak-card";

        card.innerHTML = `
            <img src="${leak.image}" alt="${leak.title}">
            <h3>${leak.title}</h3>
            <p>${leak.description}</p>
            <button class="read-more" onclick="showDetails(${index})">
                اقرأ المزيد
            </button>
        `;

        container.appendChild(card);
    });
}

// تفاصيل التسريب
function showDetails(index) {
    const leak = leaks[index];
    if (!leak) return;

    const modal = document.querySelector(".details-modal");
    if (!modal) return;

    modal.style.display = "flex";

    const title = modal.querySelector(".modal-title");
    const description = modal.querySelector(".modal-description");
    const image = modal.querySelector(".modal-image");

    if (title) title.textContent = leak.title;
    if (description) description.textContent = leak.description;
    if (image) {
        image.src = leak.image;
        image.alt = leak.title;
    }
}

// إغلاق نافذة التفاصيل
function closeDetails() {
    const modal = document.querySelector(".details-modal");
    if (modal) modal.style.display = "none";
}

// البحث
function searchLeaks() {
    const searchInput = document.getElementById("searchInput");
    if (!searchInput || !container) return;

    const value = searchInput.value.trim().toLowerCase();

    const filtered = leaks.filter(leak =>
        leak.title.toLowerCase().includes(value) ||
        leak.description.toLowerCase().includes(value)
    );

    container.innerHTML = "";

    filtered.forEach((leak, index) => {
        const card = document.createElement("article");
        card.className = "leak-card";

        card.innerHTML = `
            <img src="${leak.image}" alt="${leak.title}">
            <h3>${leak.title}</h3>
            <p>${leak.description}</p>
            <button class="read-more" onclick="showDetails(${leaks.indexOf(leak)})">
                اقرأ المزيد
            </button>
        `;

        container.appendChild(card);
    });

    if (filtered.length === 0) {
        container.innerHTML = "<p>لا توجد نتائج مطابقة.</p>";
    }
}

// إغلاق النافذة عند الضغط خارجها
document.addEventListener("click", event => {
    const modal = document.querySelector(".details-modal");

    if (modal && event.target === modal) {
        closeDetails();
    }
});

// زر تحديث الصفحة
const refreshBtn = document.getElementById("refreshBtn");

if (refreshBtn) {
    refreshBtn.addEventListener("click", () => {
        location.reload();
    });
}

// زر تثبيت التطبيق
let deferredPrompt;
const installBtn = document.getElementById("installBtn");

if (installBtn) {
    installBtn.style.display = "none";

    window.addEventListener("beforeinstallprompt", event => {
        event.preventDefault();
        deferredPrompt = event;
        installBtn.style.display = "inline-block";
    });

    installBtn.addEventListener("click", async () => {
        if (!deferredPrompt) return;

        deferredPrompt.prompt();
        await deferredPrompt.userChoice;

        deferredPrompt = null;
        installBtn.style.display = "none";
    });
}

// تسجيل Service Worker
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .catch(error => {
                console.error("Service Worker Error:", error);
            });
    });
}

// تشغيل الموقع
displayLeaks();

console.log("FIRE ZONE is ready 🔥");