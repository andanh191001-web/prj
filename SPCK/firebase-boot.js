import { initAppStore, appStore } from "./firebase-db.js";

window.appStore = appStore;

const loadingEl = () => document.getElementById("firebase-loading");

function hideLoading() {
    const el = loadingEl();
    if (el) el.classList.add("hidden");
}

function showError(message) {
    const el = loadingEl();
    if (!el) return;
    el.innerHTML = `<p style="color:#d63031;text-align:center;padding:1rem;">${message}</p>`;
}

initAppStore()
    .then(() => {
        hideLoading();
        const script = document.createElement("script");
        script.src = "script.js";
        document.body.appendChild(script);
    })
    .catch((error) => {
        console.error("Firebase init failed:", error);
        showError(
            "Không thể kết nối Firebase.<br>Vui lòng kiểm tra mạng và quyền truy cập Firestore."
        );
    });
