import { createUser, saveSession } from "./firebase.js";
document.querySelector("#user-form").addEventListener("submit", async (event) => {
  event.preventDefault(); const message = document.querySelector("#message"); message.textContent = "Salvando...";
  try { const data = Object.fromEntries(new FormData(event.currentTarget)); const user = await createUser(data); saveSession(user); message.className = "message success"; message.textContent = "Conta criada! Redirecionando..."; setTimeout(() => location.href = "dashboard.html", 500); }
  catch (error) { console.error(error); message.className = "message error"; message.textContent = "Não foi possível criar a conta. Verifique o e-mail."; }
});
