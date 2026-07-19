import { db } from "./firebase.js";

import {
    collection,
    addDoc
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";
console.log("Script đã chạy");
const saveBtn = document.getElementById("saveBtn");

saveBtn.addEventListener("click", async () => {

    try {

        await addDoc(
            collection(db, "users"),
            {
                name: "Hoàng",
                age: 12,
                createdAt: new Date()
            }
        );

        alert("Lưu thành công!");

    } catch (error) {

        console.error(error);

        alert("Lỗi: " + error.message);

    }

});