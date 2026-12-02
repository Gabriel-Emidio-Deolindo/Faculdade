// *! Importa os serviços Firebase e as operações de sessão e consulta do Firestore.
import { auth, db } from "../firebase-config.js";
import {
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  doc,
  getDoc,
  setDoc,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// *! Obtém os elementos do painel que serão atualizados ou usados no logout.
const welcomeTitle = document.querySelector("#welcome-title");
const userEmail = document.querySelector("#user-email");
const logoutButton = document.querySelector("#logout-button");

// *! Observa a sessão e impede o acesso ao painel quando não há usuário autenticado.
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "../login/login.html";
    return;
  }

  // *! Busca os dados salvos do usuário e define alternativas para nome e e-mail.
  const usuarioRef = doc(db, "usuarios", user.uid);
  const usuarioSnapshot = await getDoc(usuarioRef);
  const dadosUsuario = usuarioSnapshot.exists() ? usuarioSnapshot.data() : {};
  const nome =
    dadosUsuario.nome || user.displayName || user.email.split("@")[0];
  const email = user.email || dadosUsuario.email || "";

  // *! Exibe as informações da conta no painel.
  welcomeTitle.textContent = `Bem-vindo(a), ${nome}`;
  userEmail.textContent = email;

  // *! Atualiza os dados do usuário sem substituir outros campos existentes.
  await setDoc(
    usuarioRef,
    {
      nome,
      email,
      ultimoAcesso: new Date(),
    },
    { merge: true },
  );
});

// *! Encerra a sessão e retorna à página de login.
logoutButton.addEventListener("click", async () => {
  try {
    await signOut(auth);
    window.location.href = "../login/login.html";
  } catch (error) {
    // *! Informa a falha ao usuário e registra detalhes técnicos no console.
    alert("Não foi possível sair da conta.");
    console.error(error);
  }
});
