import { app } from "./firebase-config.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const db = getFirestore(app);

window.uploadFile = async function () {

  const file = document.getElementById("fileInput").files[0];

  if (!file) {
    alert("Please select a file");
    return;
  }

  await addDoc(collection(db, "files"), {
    fileName: file.name,
    uploadDate: new Date().toLocaleString()
  });

  alert("File information saved successfully!");

  loadFiles();
};

async function loadFiles() {

  const fileList = document.getElementById("fileList");
  fileList.innerHTML = "";

  const querySnapshot = await getDocs(collection(db, "files"));

  querySnapshot.forEach((doc) => {

    const data = doc.data();

    const li = document.createElement("li");

    li.innerHTML = ${data.fileName} - ${data.uploadDate}