import { createReport, session } from "./firebase.js";
const user = session(); if (!user) location.href = "login.html";
document.querySelectorAll('input[name="identity"]').forEach((input) => input.addEventListener("change", () => { document.querySelector("#reporter-fields").hidden = input.value === "anonymous" && input.checked; }));
document.querySelector("#report-form").addEventListener("submit", async (event) => {
  event.preventDefault(); const message = document.querySelector("#message"); const data = Object.fromEntries(new FormData(event.currentTarget)); const files = [...document.querySelector('input[name="evidence"]').files].map((file) => ({ name: file.name, size: file.size, type: file.type }));
  if (data.identity === "anonymous") { data.reporterName = ""; data.reporterContact = ""; } data.anonymous = data.identity === "anonymous"; data.evidence = files; delete data.identity; message.textContent = "Validando e salvando...";
  try { const report = await createReport(data, user); sessionStorage.setItem("last_protocol", report.protocol); location.href = "confirmacao.html"; } catch (error) { console.error(error); message.textContent = "Não foi possível registrar. Verifique sua conexão e tente novamente."; }
});
