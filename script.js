const leaks = [
{
    title: "تسريب سكن جديد 🔥",
    description: "سكن جديد متوقع في Free Fire. تابع FIRE ZONE لمعرفة المزيد.",
    image: "https://raw.githubusercontent.com/russianakram240-a11y/FIRE/main/new-skin.jpg"image: "https://raw.githubusercontent.com/russianakram240-a11y/FIRE/main/new-skin.jpg"
}
   
   
   
];

const container = document.getElementById("leaks-container");

leaks.forEach(leak => {
    const card = document.createElement("article");

    card.className = "leak-card";

    card.innerHTML = `
        <img src="${leak.image}" alt="${leak.title}">
        <h3>${leak.title}</h3>
        <p>${leak.description}</p>
        <button class="read-more" onclick="showDetails(this)">
            اقرأ المزيد
        </button>
    `;

    container.appendChild(card);
});

function showDetails(button) {
    const card = button.closest(".leak-card");
    const title = card.querySelector("h3").textContent;
    const description = card.querySelector("p").textContent;
    const image = card.querySelector("img").src;

    const modal = document.getElementById("detailsModal");

    if (!modal) {
        alert("النافذة المنبثقة غير موجودة في HTML");
        return;
    }

    modal.querySelector(".modal-title").textContent = title;
    modal.querySelector(".modal-description").textContent = description;
    modal.querySelector(".modal-image").src = image;

    modal.style.display = "flex";
}

function closeDetails() {
    document.getElementById("detailsModal").style.display = "none";
}

function searchLeaks() {
    const search = document
        .getElementById("searchInput")
        .value.trim()
        .toLowerCase();

    const cards = document.querySelectorAll(".leak-card");

    cards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();

        card.style.display =
            title.includes(search) || description.includes(search)
            ? "block"
            : "none";
    });
}
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then(() => console.log("FIRE ZONE جاهز للتثبيت"))
            .catch(error => console.error("خطأ:", error));
    });
}
let deferredInstallPrompt;

const installButton = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;

    if (installButton) {
        installButton.style.display = "block";
    }
});

if (installButton) {
    installButton.addEventListener("click", async () => {
        if (!deferredInstallPrompt) {
            alert("يمكنك تثبيت FIRE ZONE من قائمة المتصفح ثم اختيار إضافة إلى الشاشة الرئيسية.");
            return;
        }

        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;

        deferredInstallPrompt = null;
        installButton.style.display = "none";
    });
}