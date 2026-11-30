import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, doc, updateDoc, query, where, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const configured = firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("COLOQUE_") && firebaseConfig.projectId !== "SEU_PROJETO";
const app = configured ? initializeApp(firebaseConfig) : null;
export const db = app ? getFirestore(app) : null;
export const usingFirestore = Boolean(db);

const localRead = (key, fallback = []) => {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
};
const localWrite = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const initialReports = [
  { protocol: "DEN-2026-0048", category: "Negligência", location: "Vila Esperança, Juiz de Fora", occurrenceDate: "2026-11-28", description: "Possível situação de negligência observada no bairro.", status: "Em análise", priority: "Alta", anonymous: false, reporterName: "Ana Souza", createdAt: "2026-11-28" },
  { protocol: "DEN-2026-0047", category: "Trabalho infantil", location: "Centro, Juiz de Fora", occurrenceDate: "2026-11-27", description: "Criança vista trabalhando no período da tarde.", status: "Encaminhada", priority: "Urgente", anonymous: true, reporterName: "", createdAt: "2026-11-27" }
];
export const getReports = async (user) => {
  if (db) {
    const snapshot = await getDocs(query(collection(db, "denuncias"), orderBy("createdAt", "desc")));
    return snapshot.docs.map((item) => ({ id: item.id, ...item.data() })).filter((r) => user?.role === "admin" || user?.role === "authority" || r.createdBy === user?.uid);
  }
  const all = localRead("protege_reports", initialReports);
  return user?.role === "admin" || user?.role === "authority" ? all : all.filter((r) => r.createdBy === user?.uid || !r.createdBy);
};
export const createReport = async (data, user) => {
  const protocol = `DEN-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
  const report = { ...data, protocol, createdBy: user.uid, status: "Em análise", createdAt: new Date().toISOString(), observations: [] };
  if (db) { const result = await addDoc(collection(db, "denuncias"), { ...report, createdAt: serverTimestamp() }); return { ...report, id: result.id }; }
  const reports = localRead("protege_reports", initialReports); reports.unshift(report); localWrite("protege_reports", reports); return report;
};
export const getUsers = async () => {
  if (db) { const snapshot = await getDocs(collection(db, "usuarios")); return snapshot.docs.map((item) => ({ id: item.id, ...item.data() })); }
  return localRead("protege_users", [{ name: "Marina Alves", email: "marina@protege.org", role: "admin" }]);
};
export const createUser = async (data) => {
  const user = { ...data, role: data.role || "citizen", createdAt: new Date().toISOString() };
  if (db) { const result = await addDoc(collection(db, "usuarios"), user); return { ...user, id: result.id }; }
  const users = await getUsers(); users.push(user); localWrite("protege_users", users); return user;
};
export const updateReport = async (report, changes) => {
  if (db && report.id) { await updateDoc(doc(db, "denuncias", report.id), changes); return; }
  const reports = localRead("protege_reports", initialReports).map((item) => item.protocol === report.protocol ? { ...item, ...changes } : item); localWrite("protege_reports", reports);
};
export const findUser = async (email, password) => {
  if (db) {
    const snapshot = await getDocs(query(collection(db, "usuarios"), where("email", "==", email)));
    const user = snapshot.docs.map((item) => ({ id: item.id, ...item.data() })).find((item) => item.password === password);
    return user || null;
  }
  const users = await getUsers();
  return users.find((item) => item.email === email && (!item.password || item.password === password)) || (email === "admin@protege.org" && password === "123456" ? { uid: "demo-admin", email, name: "Marina Alves", role: "admin" } : null);
};
export const saveSession = (user) => localStorage.setItem("protege_session", JSON.stringify({ ...user, uid: user.uid || user.id || user.email }));
export const session = () => { try { return JSON.parse(localStorage.getItem("protege_session")); } catch { return null; } };
export const logout = () => localStorage.removeItem("protege_session");
