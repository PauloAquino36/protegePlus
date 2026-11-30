import { findUser, saveSession } from "./firebase.js";
document.querySelector("#login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const error = document.querySelector("#error"); error.textContent = "";
  try {
    const user = await findUser(document.querySelector("#email").value.trim().toLowerCase(), document.querySelector("#password").value);
    if (!user) { error.textContent = "E-mail ou senha inválidos. Verifique seus dados."; return; }
    saveSession(user); location.href = "dashboard.html";
  } catch (e) { error.textContent = "Não foi possível conectar ao serviço. Tente novamente."; console.error(e); }
});
