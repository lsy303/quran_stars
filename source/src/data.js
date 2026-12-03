// طبقة البيانات: كل مركز في مساره الخاص، والطالبات والإنجازات مقسّمة حسب الحلقة
//
// centersInfo/{cid}                 بيانات الاشتراك (الاسم، الحالة، تاريخ الانتهاء...)
// centers/{cid}/members/{uid}       المستخدمات: { role: manager|teacher, name, email, groups: { gkey: اسم الحلقة } }
// centers/{cid}/settings            إعدادات المركز
// centers/{cid}/seasons/{sid}       أرشيف الدورات (للمديرة فقط)
// centers/{cid}/students/{gkey}/{sid}
// centers/{cid}/achievements/{gkey}/{aid}
// public/{cid}/...                  نسخة عامة مختصرة لرابط عرض النجوم
// slugs/{slug} = cid                رابط اللوحة المختصر
// userCenters/{uid} = cid           لمعرفة مركز المستخدمة عند الدخول
// admins/{uid} = true               مالكة التطبيق
import * as React from "react";
import { dbGet, dbListen, dbUpdate, dbSet, newKey } from "./backend";
import { DEFAULT_SETTINGS, DEFAULT_LEVELS, DEFAULT_CATEGORIES } from "./ui/constants";
import { TRIAL_DAYS } from "./config";
import { genderDefaults } from "./theme";

const DAY = 86400000;

// مفاتيح Firebase لا تقبل . # $ [ ] /
export function keyOf(v) {
  const k = String(v ?? ``)
    .trim()
    .replace(/[.#$[\]/]/g, `_`);
  return k || `_`;
}
export const gkey = keyOf;

export const SLUG_RE = /^[a-z0-9][a-z0-9-]{2,29}$/;

// إزالة القيم undefined (Firebase يرفضها)
export function clean(v) {
  if (v === undefined) return null;
  if (v === null || typeof v !== `object`) return v;
  if (Array.isArray(v)) return v.map((x) => (x === undefined ? null : clean(x)));
  const o = {};
  for (const [k, x] of Object.entries(v)) if (x !== undefined) o[k] = clean(x);
  return o;
}
const asArray = (v) => (v ? (Array.isArray(v) ? v.filter(Boolean) : Object.values(v)) : []);

export function normalizeSettings(t) {
  if (!t) return { ...DEFAULT_SETTINGS };
  return {
    ...DEFAULT_SETTINGS,
    ...t,
    levels: t.levels ? asArray(t.levels) : DEFAULT_LEVELS,
    categories: t.categories ? asArray(t.categories) : DEFAULT_CATEGORIES,
    tickerMessages: t.tickerMessages ? asArray(t.tickerMessages) : DEFAULT_SETTINGS.tickerMessages,
    certTypes: t.certTypes ? asArray(t.certTypes) : DEFAULT_SETTINGS.certTypes,
  };
}

// تحويل شجرة {gkey: {id: obj}} إلى قائمة
function flattenStudents(tree) {
  const out = [];
  for (const [g, items] of Object.entries(tree || {}))
    for (const [k, s] of Object.entries(items || {})) out.push({ ...s, id: s.id ?? k });
  return out;
}
function flattenAchievements(tree) {
  const out = [];
  for (const [g, items] of Object.entries(tree || {}))
    for (const [k, a] of Object.entries(items || {})) out.push({ ...a, id: k });
  return out.sort((a, b) => (b.time || 0) - (a.time || 0));
}

const publicStudent = (s) => clean({ id: s.id, name: s.name, avatar: s.avatar, group: s.group, stars: s.stars || 0, hifzPct: s.hifzPct || 0 });
const publicAchievement = (a) =>
  clean({ studentId: a.studentId, studentName: a.studentName, avatar: a.avatar, stars: a.stars, category: a.category, note: a.note, time: a.time });

// خريطة المسارات → القيم لحالة البيانات كاملة
function toPathMap(data) {
  const map = {};
  const groupOf = {};
  for (const s of data.students) {
    const v = clean({ ...s, stars: s.stars || 0 });
    const p = `${gkey(s.group)}/${keyOf(s.id)}`;
    map[`students/${p}`] = v;
    groupOf[s.id] = gkey(s.group);
  }
  for (const a of data.achievements) {
    const g = groupOf[a.studentId];
    if (!g) continue; // إنجاز لطالبة محذوفة
    if (!a.id) Object.defineProperty(a, `id`, { value: newKey(), enumerable: true, writable: true });
    const { id, ...rest } = a;
    map[`achievements/${g}/${keyOf(id)}`] = clean(rest);
  }
  return map;
}

// ===== جلسة المستخدمة: المركز والصلاحية =====
export async function loadSession(uid) {
  const [cid, isAdmin] = await Promise.all([dbGet(`userCenters/${uid}`), dbGet(`admins/${uid}`).catch(() => null)]);
  if (!cid) return { cid: null, isAdmin: !!isAdmin };
  const [member, info] = await Promise.all([dbGet(`centers/${cid}/members/${uid}`), dbGet(`centersInfo/${cid}`)]);
  return { cid, member, info, isAdmin: !!isAdmin };
}

export function centerState(info) {
  if (!info) return { ok: false, reason: `missing` };
  if (info.status === `suspended`) return { ok: false, reason: `suspended` };
  const left = (info.expiresAt || 0) - Date.now();
  if (left <= 0) return { ok: false, reason: info.status === `trial` ? `trialEnded` : `expired` };
  return { ok: true, daysLeft: Math.ceil(left / DAY), trial: info.status === `trial` };
}

// ===== إنشاء مركز جديد (فترة تجريبية) =====
export async function createCenter({ uid, email, centerName, managerName, phone, slug, gender = `girls` }) {
  if (await dbGet(`slugs/${slug}`)) throw new Error(`slug-taken`);
  const cid = newKey(`centers`);
  const now = Date.now();
  const settings = genderDefaults(normalizeSettings({ centerName, centerSubtitle: `لوحة النجوم` }), gender);
  const updates = {
    [`centersInfo/${cid}`]: {
      name: centerName,
      slug,
      ownerUid: uid,
      ownerName: managerName,
      ownerEmail: email,
      phone: phone || ``,
      gender,
      status: `trial`,
      createdAt: now,
      expiresAt: now + TRIAL_DAYS * DAY,
    },
    [`centers/${cid}/members/${uid}`]: { role: `manager`, name: managerName, email },
    [`centers/${cid}/settings`]: settings,
    [`public/${cid}/settings`]: publicSettings(settings),
    [`slugs/${slug}`]: cid,
    [`userCenters/${uid}`]: cid,
  };
  await dbUpdate(updates);
  return cid;
}

export function publicSettings(s) {
  const { bestGroup, bestGroupWeek, ...rest } = s;
  return clean({ ...rest, bestGroup: bestGroup || ``, bestGroupWeek: bestGroupWeek || `` });
}

// ===== بيانات المركز الحية =====
export function useCenterData(cid, member) {
  const isManager = member?.role === `manager`;
  const groups = React.useMemo(() => Object.keys(member?.groups || {}).sort(), [member]);
  const groupsSig = groups.join(`|`);
  const [students, setStudents] = React.useState({});
  const [achievements, setAchievements] = React.useState({});
  const [settings, setSettings] = React.useState(() => normalizeSettings(null));
  const [seasons, setSeasons] = React.useState({});
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const serverMap = React.useRef({});

  React.useEffect(() => {
    if (!cid) return;
    const base = `centers/${cid}`;
    const subs = [];
    let pending = 0;
    const done = () => {
      pending -= 1;
      if (pending <= 0) setLoading(false);
    };
    const watch = (path, cb) => {
      pending += 1;
      let first = true;
      subs.push(
        dbListen(
          path,
          (v) => {
            cb(v);
            if (first) {
              first = false;
              done();
            }
          },
          (e) => {
            console.error(`[listen]`, path, e);
            setError(`فشل الاتصال بقاعدة البيانات`);
            if (first) {
              first = false;
              done();
            }
          },
        ),
      );
    };
    watch(`${base}/settings`, (v) => setSettings(normalizeSettings(v)));
    if (isManager) {
      watch(`${base}/students`, (v) => setStudents(v || {}));
      watch(`${base}/achievements`, (v) => setAchievements(v || {}));
      watch(`${base}/seasons`, (v) => setSeasons(v || {}));
    } else {
      setStudents({});
      setAchievements({});
      for (const g of groups) {
        watch(`${base}/students/${g}`, (v) => setStudents((p) => ({ ...p, [g]: v || {} })));
        watch(`${base}/achievements/${g}`, (v) => setAchievements((p) => ({ ...p, [g]: v || {} })));
      }
    }
    if (pending === 0) setLoading(false);
    return () => subs.forEach((u) => u());
  }, [cid, isManager, groupsSig]);

  const data = React.useMemo(() => {
    const d = { students: flattenStudents(students), achievements: flattenAchievements(achievements) };
    serverMap.current = toPathMap(d);
    return d;
  }, [students, achievements]);

  // حفظ: نحسب الفرق بين الحالة الجديدة وما في الخادم ونكتب التغييرات فقط
  const saveData = React.useCallback(
    async (next) => {
      const prev = serverMap.current;
      const map = toPathMap(next);
      const updates = {};
      const pub = (p, v) => {
        const [kind] = p.split(`/`);
        return v === null ? null : kind === `students` ? publicStudent(v) : publicAchievement(v);
      };
      for (const [p, v] of Object.entries(map)) {
        if (JSON.stringify(prev[p]) !== JSON.stringify(v)) {
          updates[`centers/${cid}/${p}`] = v;
          updates[`public/${cid}/${p}`] = pub(p, v);
        }
      }
      for (const p of Object.keys(prev)) {
        if (!(p in map)) {
          updates[`centers/${cid}/${p}`] = null;
          updates[`public/${cid}/${p}`] = null;
        }
      }
      if (!Object.keys(updates).length) return { ok: true };
      try {
        await dbUpdate(updates);
        setError(null);
        return { ok: true };
      } catch (e) {
        console.error(`[saveData]`, e);
        setError(`فشل الحفظ`);
        return { ok: false, err: e };
      }
    },
    [cid],
  );

  const saveSettings = React.useCallback(
    async (s) => {
      try {
        const v = clean(s);
        await dbUpdate({ [`centers/${cid}/settings`]: v, [`public/${cid}/settings`]: publicSettings(v) });
        return { ok: true };
      } catch (e) {
        console.error(`[saveSettings]`, e);
        return { ok: false, err: e };
      }
    },
    [cid],
  );

  const saveSeasons = React.useCallback(
    async (s) => {
      try {
        await dbSet(`centers/${cid}/seasons`, clean(s));
        return { ok: true };
      } catch (e) {
        console.error(`[saveSeasons]`, e);
        return { ok: false, err: e };
      }
    },
    [cid],
  );

  return { data, settings, seasons, loading, error, setError, saveData, saveSettings, saveSeasons, isManager, groups };
}

// ===== لوحة العرض العامة =====
export function usePublicBoard(slug) {
  const [state, setState] = React.useState({ loading: true });
  React.useEffect(() => {
    let unsub = null;
    let alive = true;
    (async () => {
      try {
        const cid = (await dbGet(`slugs/${slug}`)) || null;
        if (!alive) return;
        if (!cid) return setState({ loading: false, notFound: true });
        unsub = dbListen(
          `public/${cid}`,
          (v) => {
            setState({
              loading: false,
              settings: normalizeSettings(v?.settings),
              students: flattenStudents(v?.students),
              achievements: flattenAchievements(v?.achievements),
            });
          },
          () => setState({ loading: false, unavailable: true }),
        );
      } catch {
        if (alive) setState({ loading: false, unavailable: true });
      }
    })();
    return () => {
      alive = false;
      if (unsub) unsub();
    };
  }, [slug]);
  return state;
}

// ===== إدارة المستخدمات (للمديرة) =====
export function useMembers(cid, enabled) {
  const [members, setMembers] = React.useState(null);
  React.useEffect(() => {
    if (!cid || !enabled) return;
    return dbListen(`centers/${cid}/members`, (v) => setMembers(v || {}));
  }, [cid, enabled]);
  return members;
}

export function memberGroupsMap(names) {
  const o = {};
  for (const n of names) o[gkey(n)] = n;
  return o;
}

export async function addMember(cid, uid, { role, name, email, groupNames }) {
  await dbUpdate({
    [`centers/${cid}/members/${uid}`]: clean({ role, name, email, groups: role === `teacher` ? memberGroupsMap(groupNames) : null }),
    [`userCenters/${uid}`]: cid,
  });
}
export async function updateMember(cid, uid, patch) {
  const u = {};
  for (const [k, v] of Object.entries(patch)) u[`centers/${cid}/members/${uid}/${k}`] = v === undefined ? null : clean(v);
  await dbUpdate(u);
}
// تعديل الاسم: سجل المستخدم، واسم المالكة في بيانات الاشتراك إن كانت هي صاحبة المركز
export async function updateOwnName(cid, uid, name, isOwner) {
  const u = { [`centers/${cid}/members/${uid}/name`]: name };
  if (isOwner) u[`centersInfo/${cid}/ownerName`] = name;
  await dbUpdate(u);
}
// بعد تأكيد البريد الجديد: نحدّث البريد المحفوظ ليطابق بريد الدخول
export async function syncEmail(cid, uid, email, isOwner) {
  const u = { [`centers/${cid}/members/${uid}/email`]: email };
  if (isOwner) u[`centersInfo/${cid}/ownerEmail`] = email;
  await dbUpdate(u);
}

export async function removeMember(cid, uid) {
  await dbUpdate({ [`centers/${cid}/members/${uid}`]: null, [`userCenters/${uid}`]: null });
}

// ===== الشهادات: centers/{cid}/certificates/{gkey}/{id} =====
export async function saveCertificate(cid, student, rec) {
  const id = newKey();
  await dbSet(`centers/${cid}/certificates/${gkey(student.group)}/${id}`, clean({ ...rec, studentId: student.id, studentName: student.name }));
  return id;
}
export async function deleteCertificate(cid, group, id) {
  await dbSet(`centers/${cid}/certificates/${gkey(group)}/${id}`, null);
}

// ===== رابط الانضمام للمعلمات =====
export function useLiveValue(path, enabled = true) {
  const [v, setV] = React.useState(undefined);
  React.useEffect(() => {
    setV(undefined);
    if (!path || !enabled) return;
    return dbListen(
      path,
      (x) => setV(x),
      () => setV(null),
    );
  }, [path, enabled]);
  return v;
}

function randomCode(n = 8) {
  const abc = `abcdefghjkmnpqrstuvwxyz23456789`;
  const a = new Uint32Array(n);
  crypto.getRandomValues(a);
  return [...a].map((x) => abc[x % abc.length]).join(``);
}
export async function newJoinCode(cid, oldCode) {
  const code = randomCode();
  const u = { [`joins/${code}`]: cid, [`centers/${cid}/joinCode`]: code };
  if (oldCode) u[`joins/${oldCode}`] = null;
  await dbUpdate(u);
  return code;
}
export async function resolveJoin(code) {
  const cid = await dbGet(`joins/${code}`);
  if (!cid) return { notFound: true };
  try {
    const st = await dbGet(`public/${cid}/settings`);
    return { cid, settings: normalizeSettings(st) };
  } catch {
    return { cid, unavailable: true };
  }
}
export async function submitJoinRequest(cid, uid, { name, email, code }) {
  await dbUpdate({
    [`centers/${cid}/requests/${uid}`]: { name, email, code, at: Date.now() },
    [`pendingJoin/${uid}`]: cid,
  });
}
export async function cancelJoinRequest(cid, uid) {
  await dbUpdate({ [`centers/${cid}/requests/${uid}`]: null, [`pendingJoin/${uid}`]: null });
}
export async function approveRequest(cid, uid, req, { role, groupNames }) {
  await dbUpdate({
    [`centers/${cid}/members/${uid}`]: clean({ role, name: req.name, email: req.email, groups: role === `teacher` ? memberGroupsMap(groupNames) : null }),
    [`userCenters/${uid}`]: cid,
    [`centers/${cid}/requests/${uid}`]: null,
    [`pendingJoin/${uid}`]: null,
  });
}
export const rejectRequest = cancelJoinRequest;

export async function changeSlug(cid, oldSlug, newSlug) {
  if (await dbGet(`slugs/${newSlug}`)) throw new Error(`slug-taken`);
  const u = { [`slugs/${newSlug}`]: cid, [`centersInfo/${cid}/slug`]: newSlug };
  if (oldSlug) u[`slugs/${oldSlug}`] = null;
  await dbUpdate(u);
}

// ===== ترحيل بيانات النسخة القديمة (مركز واحد في جذر القاعدة) =====
export async function readLegacy() {
  const [data, settings, seasons] = await Promise.all([dbGet(`data`), dbGet(`settings`), dbGet(`seasons`)]);
  return {
    students: asArray(data?.students),
    achievements: asArray(data?.achievements),
    settings,
    seasons: seasons || {},
  };
}

export function legacyToUpdates(cid, legacy) {
  const updates = {};
  const groupOf = {};
  const used = new Set();
  for (const s of legacy.students) {
    if (!s || s.id === undefined) continue;
    const g = gkey(s.group);
    let k = keyOf(s.id);
    while (used.has(`${g}/${k}`)) k += `_`;
    used.add(`${g}/${k}`);
    groupOf[s.id] = g;
    const v = clean({ ...s, stars: s.stars || 0 });
    updates[`centers/${cid}/students/${g}/${k}`] = v;
    updates[`public/${cid}/students/${g}/${k}`] = publicStudent(v);
  }
  let i = 0;
  for (const a of legacy.achievements) {
    if (!a) continue;
    const g = groupOf[a.studentId];
    if (!g) continue;
    const k = `m${String(a.time || 0).padStart(14, `0`)}_${i++}`;
    const v = clean(a);
    updates[`centers/${cid}/achievements/${g}/${k}`] = v;
    updates[`public/${cid}/achievements/${g}/${k}`] = publicAchievement(v);
  }
  if (legacy.settings) {
    const { password, ...rest } = legacy.settings;
    const st = normalizeSettings(rest);
    updates[`centers/${cid}/settings`] = clean(st);
    updates[`public/${cid}/settings`] = publicSettings(clean(st));
  }
  for (const [k, v] of Object.entries(legacy.seasons || {})) updates[`centers/${cid}/seasons/${keyOf(k)}`] = clean(v);
  return updates;
}
