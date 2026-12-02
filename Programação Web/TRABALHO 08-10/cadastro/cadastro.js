// Importa os serviços Firebase e as operações de autenticação e Firestore.
import { auth, db } from "../firebase-config.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  collection,
  doc,
  getDocs,
  query,
  setDoc,
  where,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Obtém o formulário de cadastro para tratar seu envio.
const cadastroForm = document.querySelector("#cadastro-form");

cadastroForm.addEventListener("submit", async (event) => {
  // Impede o recarregamento padrão e normaliza os dados textuais do formulário.
  event.preventDefault();

  const nome = cadastroForm.nome.value.trim();
  const email = cadastroForm.email.value.trim().toLowerCase();
  const senha = cadastroForm.senha.value;

  try {
    // Consulta a coleção para detectar previamente um usuário com o mesmo e-mail.
    const usuariosRef = collection(db, "usuarios");
    const usuarioExistente = await getDocs(
      query(usuariosRef, where("email", "==", email)),
    );

    // Interrompe o cadastro se o endereço já estiver registrado no Firestore.
    if (!usuarioExistente.empty) {
      alert("Este e-mail já está cadastrado.");
      return;
    }

    // Cria a credencial de autenticação e salva os dados complementares pelo UID.
    const credencial = await createUserWithEmailAndPassword(auth, email, senha);

    await setDoc(doc(db, "usuarios", credencial.user.uid), {
      uid: credencial.user.uid,
      nome,
      email,
    });

    // Leva o usuário recém-cadastrado ao painel do sistema.
    window.location.href = "../sistema/sistema.html";
  } catch (error) {
    // Mostra mensagens específicas para erros conhecidos e registra detalhes técnicos.
    if (error.code === "auth/email-already-in-use") {
      alert("Este e-mail já está cadastrado.");
    } else if (error.code === "auth/weak-password") {
      alert("A senha deve ter pelo menos 6 caracteres.");
    } else {
      alert("Não foi possível criar a conta.");
    }
    console.error(error);
  }
});
