// FIRE ZONE - Automatic Leaks System

const container = document.getElementById("leaks-container");

let leaks = [];

async function loadLeaks() {
    try {
        const response = await fetch("./leaks.json?t=" + Date.now(), {
    cache: "no-store"
});

        if (!response.ok) {
            throw new Error("تعذر تحميل التسريبات");
        }

        const newLeaks = await response.json();

        if (!Array.isArray(newLeaks)) {
            throw new Error("صيغة ملف التسريبات غير صحيحة");
        }

        leaks = newLeaks;
        displayLeaks();

    } catch (error) {
        console.error("FIRE ZONE:", error);
    }
}

function displayLeaks() {
    if (!container) return;

    container.innerHTML = "";

    leaks.forEach((leak, index) => {
        const card = document.createElement("article");
        card.className = "leak-card";

        const image = document.createElement("img");
        image.src = leak.image;
        image.alt = leak.title;

        const title = document.createElement("h3");
        title.textContent = leak.title;

        const description = document.createElement("p");
        description.textContent = leak.description;

        const button = document.createElement("button");
        button.className = "read-more";
        button.textContent = "اقرأ المزيد";
        button.addEventListener("click", () => showDetails(index));

        card.append(image, title, description, button);
        container.appendChild(card);
    });
}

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

function closeDetails() {
    const modal = document.querySelector(".details-modal");
    if (modal) modal.style.display = "none";
}

function searchLeaks() {
    const input = document.getElementById("searchInput");
    if (!input || !container) return;

    const query = input.value.trim().toLowerCase();

    const results = leaks.filter(leak =>
        leak.title.toLowerCase().includes(query) ||
        leak.description.toLowerCase().includes(query)
    );

    container.innerHTML = "";

    results.forEach(leak => {
        const index = leaks.indexOf(leak);
        const card = document.createElement("article");
        card.className = "leak-card";

        const image = document.createElement("img");
        image.src = leak.image;
        image.alt = leak.title;

        const title = document.createElement("h3");
        title.textContent = leak.title;

        const description = document.createElement("p");
        description.textContent = leak.description;

        const button = document.createElement("button");
        button.className = "read-more";
        button.textContent = "اقرأ المزيد";
        button.addEventListener("click", () => showDetails(index));

        card.append(image, title, description, button);
        container.appendChild(card);
    });

    if (results.length === 0) {
        container.textContent = "لا توجد نتائج مطابقة.";
    }
}

// إغلاق النافذة عند الضغط خارجها
document.addEventListener("click", event => {
    const modal = document.querySelector(".details-modal");

    if (modal && event.target === modal) {
        closeDetails();
    }
});

// تحديث الصفحة
const refreshBtn = document.getElementById("refreshBtn");

if (refreshBtn) {
    refreshBtn.addEventListener("click", loadLeaks);
}

// تثبيت التطبيق
let deferredPrompt;

const installBtn = document.getElementById("installBtn");

if (installBtn) {
    installBtn.style.display = "none";

    window.addEventListener("beforeinstallprompt", event => {
        event.preventDefault();
        deferredPrompt = event;
        installBtn.style.display = "inline-block";
    });

    installBtn.addEventListener("appinstalled", () => {
        installBtn.style.display = "none";
        deferredPrompt = null;
    });

    installBtn.addEventListener("click", async () => {
        if (!deferredPrompt) return;

        deferredPrompt.prompt();
        await deferredPrompt.userChoice;

        deferredPrompt = null;
        installBtn.style.display = "none";
    });
}

// Service Worker
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .catch(error => console.error(error));
    });
}

// تحميل التسريبات عند فتح الموقع
loadLeaks();

// فحص التسريبات الجديدة كل دقيقة
setInterval(loadLeaks, 60000);

console.log("FIRE ZONE Automatic System 🔥");
// FIRE ZONE - Automatic App Update

const APP_VERSION = "1.1.0";

async function checkAppUpdate() {
    try {
        const response = await fetch(
            "./version.json?t=" + Date.now(),
            { cache: "no-store" }
        );

        if (!response.ok) return;

        const data = await response.json();

        if (
            data.version &&
            data.version !== APP_VERSION &&
            !sessionStorage.getItem("fireUpdateShown")
        ) {
            sessionStorage.setItem("fireUpdateShown", "yes");

            if (confirm("🔥 يوجد إصدار جديد من FIRE ZONE. هل تريد تحديث التطبيق الآن؟")) {
                location.reload();
            }
        }

    } catch (error) {
        console.error("Update check failed:", error);
    }
}

// فحص الإصدار عند فتح التطبيق
checkAppUpdate();

// إعادة الفحص كل دقيقة
setInterval(checkAppUpdate, 60000);