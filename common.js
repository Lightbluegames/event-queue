import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);

export function esc(s){
  return String(s ?? "")
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;");
}
export function statusLabel(s){
  return ({
    waiting:"待機中",
    called:"呼び出し中",
    hold:"後で呼ぶ",
    completed:"完了",
    deleted:"削除"
  })[s] || s;
}
export function normalizeCorners(raw){
  if(!raw) return [];
  if(Array.isArray(raw)) return raw.filter(Boolean);
  return Object.values(raw).filter(Boolean).sort((a,b)=>(a.order??0)-(b.order??0));
}
