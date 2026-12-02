// *!Importa a autenticação Firebase e os métodos de login disponíveis nesta página.
import { auth } from "../firebase-config.js";
import {
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// *! Obtém os controles da página e configura o provedor do Google.
const loginForm = document.querySelector("#login-form");
const googleLoginButton = document.querySelector("#google-login");
const googleProvider = new GoogleAuthProvider();

loginForm.addEventListener("submit", async (event) => {
  // *! Evita o recarregamento e padroniza o e-mail antes de autenticar.
  event.preventDefault();

  const email = loginForm.email.value.trim().toLowerCase();
  const senha = loginForm.senha.value;

  try {
    // *! Valida as credenciais no Firebase e abre o painel em caso de sucesso.
    await signInWithEmailAndPassword(auth, email, senha);
    window.location.href = "../sistema/sistema.html";
  } catch (error) {
    // * Informa falha de autenticação e mantém o erro disponível no console.
    alert("E-mail ou senha inválidos.");
    console.error(error);
  }
});

googleLoginButton.addEventListener("click", async () => {
  // *! Evita múltiplas tentativas simultâneas enquanto o popup está aberto.
  googleLoginButton.disabled = true;

  try {
    // *! Abre o fluxo de autenticação Google e redireciona após o sucesso.
    await signInWithPopup(auth, googleProvider);
    window.location.href = "../sistema/sistema.html";
  } catch (error) {
    // *! Distingue cancelamento e bloqueio do popup de outras falhas de login.
    if (error.code === "auth/popup-closed-by-user") {
      alert("O login com o Google foi cancelado.");
    } else if (error.code === "auth/popup-blocked") {
      alert("O navegador bloqueou a janela de login do Google.");
    } else {
      alert("Não foi possível autenticar com o Google.");
    }
    console.error(error);
  } finally {
    // *! Reabilita o botão tanto após sucesso quanto após falha.
    googleLoginButton.disabled = false;
  }
});
