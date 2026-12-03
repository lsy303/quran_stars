// طبقة الاتصال بـ Firebase — كل استخدام لـ Firebase في التطبيق يمر من هنا
import { initializeApp, deleteApp } from "firebase/app";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut as fbSignOut,
  EmailAuthProvider,
  reauthenticateWithCredential,
  verifyBeforeUpdateEmail,
  updatePassword,
} from "firebase/auth";
import { getDatabase, ref, get, set, update, onValue, push, child } from "firebase/database";
import { firebaseConfig } from "./config";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
auth.languageCode = `ar`;
const db = getDatabase(app);

export function onAuth(cb) {
  return onAuthStateChanged(auth, (u) => cb(u ? { uid: u.uid, email: u.email } : null));
}
export async function signIn(email, password) {
  const r = await signInWithEmailAndPassword(auth, email, password);
  return r.user.uid;
}
export async function signUp(email, password) {
  const r = await createUserWithEmailAndPassword(auth, email, password);
  return r.user.uid;
}
export function currentEmail() {
  return auth.currentUser?.email || ``;
}
export function signOut() {
  return fbSignOut(auth);
}
export function resetPassword(email) {
  return sendPasswordResetEmail(auth, email);
}

// تغيير البريد وكلمة المرور يتطلبان إعادة التحقق بكلمة المرور الحالية
async function reauth(currentPassword) {
  const u = auth.currentUser;
  await reauthenticateWithCredential(u, EmailAuthProvider.credential(u.email, currentPassword));
  return u;
}
// يُرسل رابط تأكيد للبريد الجديد، ولا يتغير البريد إلا بعد الضغط عليه
export async function changeEmail(currentPassword, newEmail) {
  const u = await reauth(currentPassword);
  await verifyBeforeUpdateEmail(u, newEmail);
}
export async function changePassword(currentPassword, newPassword) {
  const u = await reauth(currentPassword);
  await updatePassword(u, newPassword);
}

// إنشاء حساب لمعلمة دون تسجيل خروج المديرة (نستخدم نسخة ثانية مؤقتة من التطبيق)
export async function createStaffAccount(email, password) {
  const tmp = initializeApp(firebaseConfig, `staff-${Date.now()}`);
  try {
    const a = getAuth(tmp);
    const r = await createUserWithEmailAndPassword(a, email, password);
    await fbSignOut(a);
    return r.user.uid;
  } finally {
    await deleteApp(tmp);
  }
}

export async function dbGet(path) {
  const s = await get(ref(db, path));
  return s.exists() ? s.val() : null;
}
export function dbSet(path, value) {
  return set(ref(db, path), value);
}
// تحديث متعدد المسارات من الجذر (يُنفّذ كاملاً أو يُرفض كاملاً)
export function dbUpdate(updates) {
  return update(ref(db), updates);
}
export function dbListen(path, cb, onError) {
  return onValue(
    ref(db, path),
    (s) => cb(s.exists() ? s.val() : null),
    (e) => onError && onError(e),
  );
}
export function newKey(path = `keys`) {
  return push(child(ref(db), path)).key;
}

export { errorText } from "./backend.errors";
