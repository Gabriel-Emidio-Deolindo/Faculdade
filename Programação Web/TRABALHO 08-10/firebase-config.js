// ! Importa as funções dos SDKs necessárias para inicializar os serviços Firebase.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ! Identificadores usados pelo SDK para conectar este site ao projeto Firebase.
const firebaseConfig = {
  apiKey: "AIzaSyCozLClgf0HNr6-n2dQx-mziLYIVUvi80E",
  authDomain: "tentativa7-a1002.firebaseapp.com",
  projectId: "tentativa7-a1002",
  storageBucket: "tentativa7-a1002.firebasestorage.app",
  messagingSenderId: "323372343509",
  appId: "1:323372343509:web:3bb114f42f744ffcae825c",
};

// ! Inicializa o aplicativo e disponibiliza autenticação e banco de dados aos módulos.
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
S;
