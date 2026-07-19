import { db } from "./firebase.js";
import {
    doc,
    getDoc,
    setDoc
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

const COLLECTION = "appData";
const STORE_KEYS = [
    "users",
    "walletHistory",
    "pointHistory",
    "redeemHistory",
    "reports",
    "feedbacks",
    "notifications"
];

const cache = {};
const pendingWrites = new Map();
let writeTimer = null;

async function persistKey(key) {
    await setDoc(doc(db, COLLECTION, key), { data: cache[key] });
}

function schedulePersist(key) {
    pendingWrites.set(key, true);
    if (writeTimer) clearTimeout(writeTimer);
    writeTimer = setTimeout(async () => {
        const keys = [...pendingWrites.keys()];
        pendingWrites.clear();
        await Promise.all(keys.map((k) => persistKey(k)));
    }, 400);
}

function readLocalStorage(key) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

async function loadKey(key) {
    const snapshot = await getDoc(doc(db, COLLECTION, key));
    if (snapshot.exists()) {
        const data = snapshot.data().data;
        if (data !== undefined && data !== null) {
            cache[key] = data;
        }
        return;
    }

    const migrated = readLocalStorage(key);
    if (migrated !== null) {
        cache[key] = migrated;
        await persistKey(key);
    }
}

export const appStore = {
    getItem(key) {
        if (!(key in cache)) return null;
        return JSON.stringify(cache[key]);
    },

    setItem(key, value) {
        cache[key] = JSON.parse(value);
        schedulePersist(key);
    },

    removeItem(key) {
        delete cache[key];
        schedulePersist(key);
    }
};

export async function initAppStore() {
    await Promise.all(STORE_KEYS.map((key) => loadKey(key)));
    return appStore;
}

export async function flushAppStore() {
    if (writeTimer) {
        clearTimeout(writeTimer);
        writeTimer = null;
    }
    const keys = [...pendingWrites.keys()];
    pendingWrites.clear();
    await Promise.all(keys.map((k) => persistKey(k)));
}
