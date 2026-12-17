
let installPrompt;

const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;

  if (installBtn) {
    installBtn.hidden = false;
  }
});

installBtn?.addEventListener("click", async () => {
  if (!installPrompt) return;

  installPrompt.prompt();
  await installPrompt.userChoice;

  installPrompt = null;
  installBtn.hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .catch(console.error);
  });
}

const loginBtn = document.getElementById("loginBtn");

loginBtn?.addEventListener("click", async () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const message = document.getElementById("loginMessage");

  if (!email || !password) {
    message.textContent = "Informe seu e-mail e sua senha.";
    return;
  }

  if (!window.supabaseClient) {
    message.textContent = "Conexão ainda não configurada.";
    return;
  }

  loginBtn.disabled = true;
  message.textContent = "Verificando acesso...";

  try {
    const { error } =
      await window.supabaseClient.auth.signInWithPassword({
        email,
        password
      });

    if (error) throw error;

    message.textContent = "Acesso autenticado com sucesso!";
  } catch (error) {
    message.textContent =
      "Não foi possível entrar. Confira seu e-mail e sua senha.";

    console.error(error);
  } finally {
    loginBtn.disabled = false;
  }
});

