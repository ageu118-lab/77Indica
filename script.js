import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAiWyHxsDBj3_JXtRbId39f47JiyGEyO_Y",
  authDomain: "indica-69ef5.firebaseapp.com",
  projectId: "indica-69ef5",
  storageBucket: "indica-69ef5.firebasestorage.app",
  messagingSenderId: "487269571069",
  appId: "1:487269571069:web:cf5d334c2aea9fbcd0a194"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

document.querySelector("button").addEventListener("click", async () => {
  const nome = document.querySelectorAll("input")[0].value;
  const telefone = document.querySelectorAll("input")[1].value;
  const indicadoPor = document.querySelectorAll("input")[2].value;

  try {
    await addDoc(collection(db, "indicacoes"), {
      nome,
      telefone,
      indicadoPor,
      data: new Date()
    });

    alert("Indicação enviada com sucesso!");

  } catch (erro) {
    alert("Erro ao enviar: " + erro.message);
  }
});
