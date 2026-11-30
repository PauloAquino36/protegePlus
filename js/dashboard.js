import { getReports, session, logout } from "./firebase.js";
const user = session(); if (!user) location.href = "login.html";
document.querySelector("#user-name").textContent = user ? `${user.name || user.email}  ·  ${user.role === "admin" ? "Administrador" : "Cidadão"}` : "";
document.querySelector("#logout").addEventListener("click", () => { logout(); });
document.querySelector("#mobile").addEventListener("click", () => document.querySelector("#sidebar").classList.toggle("open"));
const statusClass = (s) => s === "Concluída" ? "done" : s === "Encaminhada" ? "" : "pending";
try {
  const reports = await getReports(user); const count = (status) => reports.filter((r) => r.status === status).length;
  document.querySelector("#stats").innerHTML = [["Total de denúncias", reports.length, "↗ registros"],["Aguardando análise", count("Em análise"), "Requer atenção"],["Encaminhadas", count("Encaminhada"), "Em tratamento"],["Concluídas", count("Concluída"), "Finalizadas"]].map((s) => `<div class="panel stat"><small>${s[0]}</small><strong>${s[1]}</strong><span>${s[2]}</span></div>`).join("");
  document.querySelector("#recent-list").innerHTML = reports.slice(0,5).map((r) => `<div class="report"><div><div class="code">${r.protocol || r.id || "Sem protocolo"}</div><strong>${r.category}</strong><div class="meta">${r.location}</div></div><span class="status ${statusClass(r.status)}">${r.status}</span><div class="date">${r.occurrenceDate || r.date || ""}</div></div>`).join("") || "<p class='meta' style='padding:25px'>Nenhuma denúncia registrada.</p>";
} catch (error) { console.error(error); document.querySelector("#recent-list").innerHTML = "<p class='meta' style='padding:25px'>Não foi possível carregar os registros.</p>"; }
