// نسخة تجريبية محلية من طبقة Firebase — تُستخدم فقط عند التشغيل بوضع mock للاختبار
const LS_DB = `mock_db`;
const LS_USERS = `mock_users`;
const LS_ME = `mock_me`;

const load = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const parts = (p) => p.split(`/`).filter(Boolean);
const clean = (v) => {
  if (v === undefined || v === null) return null;
  if (Array.isArray(v)) v = Object.fromEntries(v.map((x, i) => [i, x]));
  if (typeof v === `object`) {
    const o = {};
    for (const [k, x] of Object.entries(v)) {
      const c = clean(x);
      if (c !== null) o[k] = c;
    }
    return Object.keys(o).length ? o : null;
  }
  return v;
};
// Firebase يعيد المصفوفات ذات المفاتيح المتتالية كمصفوفات
const toFb = (v) => {
  if (v && typeof v === `object`) {
    const keys = Object.keys(v);
    const o = {};
    for (const k of keys) o[k] = toFb(v[k]);
    if (keys.length && keys.every((k, i) => String(i) === k)) return keys.map((k) => o[k]);
    return o;
  }
  return v;
};
function readPath(root, p) {
  let cur = root;
  for (const k of parts(p)) {
    if (!cur || typeof cur !== `object`) return null;
    cur = cur[k];
  }
  return cur ?? null;
}
function writePath(root, p, v) {
  const ks = parts(p);
  if (!ks.length) return clean(v) || {};
  root = root || {};
  let cur = root;
  for (let i = 0; i < ks.length - 1; i++) {
    if (!cur[ks[i]] || typeof cur[ks[i]] !== `object`) cur[ks[i]] = {};
    cur = cur[ks[i]];
  }
  const c = clean(v);
  if (c === null) delete cur[ks[ks.length - 1]];
  else cur[ks[ks.length - 1]] = c;
  return clean(root) || {};
}

const listeners = new Set();
function notify() {
  const root = load(LS_DB, {});
  for (const l of listeners) {
    const v = readPath(root, l.path);
    const s = JSON.stringify(v);
    if (s !== l.last) {
      l.last = s;
      l.cb(v === null ? null : toFb(JSON.parse(s)));
    }
  }
}
window.addEventListener(`storage`, (e) => {
  if (e.key === LS_DB) notify();
  if (e.key === LS_ME) authCbs.forEach((cb) => cb(load(LS_ME, null)));
});

const authCbs = new Set();
const fail = (code) => {
  const e = new Error(code);
  e.code = code;
  return e;
};
const delay = () => new Promise((r) => setTimeout(r, 120));

export function onAuth(cb) {
  authCbs.add(cb);
  setTimeout(() => cb(load(LS_ME, null)), 50);
  return () => authCbs.delete(cb);
}
export async function signIn(email, password) {
  await delay();
  const u = load(LS_USERS, {})[email.toLowerCase()];
  if (!u || u.password !== password) throw fail(`auth/invalid-credential`);
  save(LS_ME, { uid: u.uid, email: email.toLowerCase() });
  authCbs.forEach((cb) => cb(load(LS_ME, null)));
  return u.uid;
}
async function create(email, password) {
  await delay();
  const users = load(LS_USERS, {});
  email = email.toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) throw fail(`auth/invalid-email`);
  if (users[email]) throw fail(`auth/email-already-in-use`);
  if (password.length < 6) throw fail(`auth/weak-password`);
  const uid = `u` + Math.random().toString(36).slice(2, 10);
  users[email] = { uid, password };
  save(LS_USERS, users);
  return uid;
}
export async function signUp(email, password) {
  const uid = await create(email, password);
  save(LS_ME, { uid, email: email.toLowerCase() });
  authCbs.forEach((cb) => cb(load(LS_ME, null)));
  return uid;
}
export async function createStaffAccount(email, password) {
  return create(email, password);
}
export function currentEmail() {
  return load(LS_ME, null)?.email || ``;
}
export async function signOut() {
  localStorage.removeItem(LS_ME);
  authCbs.forEach((cb) => cb(null));
}
export async function resetPassword() {
  await delay();
}
function checkCurrent(pw) {
  const me = load(LS_ME, null);
  const users = load(LS_USERS, {});
  if (!me || users[me.email]?.password !== pw) throw fail(`auth/invalid-credential`);
  return { me, users };
}
export async function changeEmail(currentPassword, newEmail) {
  await delay();
  checkCurrent(currentPassword);
  if (!/^\S+@\S+\.\S+$/.test(newEmail)) throw fail(`auth/invalid-email`);
}
export async function changePassword(currentPassword, newPassword) {
  await delay();
  const { me, users } = checkCurrent(currentPassword);
  if (newPassword.length < 6) throw fail(`auth/weak-password`);
  users[me.email].password = newPassword;
  save(LS_USERS, users);
}
export async function dbGet(path) {
  await delay();
  const v = readPath(load(LS_DB, {}), path);
  return v === null ? null : toFb(JSON.parse(JSON.stringify(v)));
}
export async function dbSet(path, value) {
  save(LS_DB, writePath(load(LS_DB, {}), path, value));
  notify();
}
export async function dbUpdate(updates) {
  for (const v of Object.values(updates)) if (v === undefined) throw new Error(`undefined value in update`);
  let root = load(LS_DB, {});
  for (const [p, v] of Object.entries(updates)) root = writePath(root, p, v);
  save(LS_DB, root);
  notify();
}
export function dbListen(path, cb) {
  const l = { path, cb, last: undefined };
  listeners.add(l);
  setTimeout(() => {
    const v = readPath(load(LS_DB, {}), path);
    l.last = JSON.stringify(v);
    cb(v === null ? null : toFb(JSON.parse(l.last)));
  }, 30);
  return () => listeners.delete(l);
}
export function newKey() {
  return `-k` + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
export { errorText } from "./backend.errors";
