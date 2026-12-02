// Reutiliza a autenticação e o Firestore inicializados na configuração do Firebase.
import { auth, db } from "../firebase-config.js";
import {
	onAuthStateChanged,
	signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
	doc,
	getDoc,
	setDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Seleciona os elementos da página que serão preenchidos ou usados pelo usuário.
const welcomeTitle = document.querySelector("#welcome-title");
const userEmail = document.querySelector("#user-email");
const logoutButton = document.querySelector("#logout-button");

// Observa a sessão: usuários não autenticados devem voltar para a tela de login.
onAuthStateChanged(auth, async (user) => {
	if (!user) {
		window.location.href = "../login/login.html";
		return;
	}

	// Busca os dados adicionais do usuário no Firestore usando seu UID como identificador.
	const usuarioRef = doc(db, "usuarios", user.uid);
	const usuarioSnapshot = await getDoc(usuarioRef);
	const dadosUsuario = usuarioSnapshot.exists() ? usuarioSnapshot.data() : {};

	// Usa o nome e o e-mail salvos; se faltarem, recorre aos dados da conta autenticada.
	const nome = dadosUsuario.nome || user.displayName || user.email.split("@")[0];
	const email = user.email || dadosUsuario.email || "";

	// Exibe os dados da sessão no painel.
	welcomeTitle.textContent = `Bem-vindo(a), ${nome}`;
	userEmail.textContent = email;

	// Registra o último acesso sem apagar outros campos já existentes no documento.
	await setDoc(usuarioRef, {
		nome,
		email,
		ultimoAcesso: new Date()
	}, { merge: true });
});

// Encerra a sessão quando o usuário solicita sair.
logoutButton.addEventListener("click", async () => {
	try {
		await signOut(auth);
		window.location.href = "../login/login.html";
	} catch (error) {
		// Informa a falha ao usuário e mantém detalhes para diagnóstico no console.
		alert("Não foi possível sair da conta.");
		console.error(error);
	}
});
