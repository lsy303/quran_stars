// اختبار قواعد الأمان بمحاكي targaryen — شغّليه بـ: node rules/test-rules.mjs
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const targaryen = require(process.env.TARGARYEN || `targaryen`);

const rules = JSON.parse(fs.readFileSync(new URL(`../database.rules.json`, import.meta.url)));
const NOW = Date.now();
const DAY = 86400000;
let pass = 0,
  fail = 0;
function check(name, res, expected) {
  const ok = res.allowed === expected;
  if (ok) pass++;
  else {
    fail++;
    console.log(`✗ ${name} — expected ${expected ? `ALLOW` : `DENY`}\n${res.info}\n`);
  }
  return res;
}

const signup = (uid, cid, slug, extra = {}) => ({
  [`centersInfo/${cid}`]: {
    name: `مركز ${cid}`,
    slug,
    ownerUid: uid,
    ownerName: `م`,
    ownerEmail: `${uid}@x.com`,
    phone: `05`,
    status: `trial`,
    createdAt: NOW,
    expiresAt: NOW + 3 * DAY,
    ...extra,
  },
  [`centers/${cid}/members/${uid}`]: { role: `manager`, name: `م`, email: `${uid}@x.com` },
  [`centers/${cid}/settings`]: { centerName: `مركز` },
  [`public/${cid}/settings`]: { centerName: `مركز` },
  [`slugs/${slug}`]: cid,
  [`userCenters/${uid}`]: cid,
});

// نسخة بدون تسجيل دخول من نفس البيانات (as(null) في targaryen لا يلغي المستخدم السابق)
const anon = (d) => targaryen.database(rules, d.root.$value()).with({ debug: true, now: Date.now() });
let db = targaryen.database(rules, { admins: { boss: true }, data: { students: [{ id: 1 }] } }).with({ debug: true });

// ===== التسجيل =====
check(`signup allowed`, db.as({ uid: `m1` }).update(`/`, signup(`m1`, `c1`, `alnoor`)), true);
check(`signup unauthenticated denied`, anon(db).update(`/`, signup(`m1`, `c1`, `alnoor`)), false);
check(`signup 7-day trial denied`, db.as({ uid: `m1` }).update(`/`, signup(`m1`, `c1`, `alnoor`, { expiresAt: NOW + 7 * DAY })), false);
check(`signup 30-day trial denied`, db.as({ uid: `m1` }).update(`/`, signup(`m1`, `c1`, `alnoor`, { expiresAt: NOW + 30 * DAY })), false);
check(`signup active status denied`, db.as({ uid: `m1` }).update(`/`, signup(`m1`, `c1`, `alnoor`, { status: `active` })), false);
check(`signup bad slug denied`, db.as({ uid: `m1` }).update(`/`, signup(`m1`, `c1`, `Al Noor`)), false);
check(`signup as someone else denied`, db.as({ uid: `evil` }).update(`/`, signup(`m1`, `c1`, `alnoor`)), false);
db = db.as({ uid: `m1` }).update(`/`, signup(`m1`, `c1`, `alnoor`)).newDatabase;
check(`second center for same user denied`, db.as({ uid: `m1` }).update(`/`, signup(`m1`, `c9`, `other`)), false);
check(`taken slug denied`, db.as({ uid: `m2` }).update(`/`, signup(`m2`, `c2`, `alnoor`)), false);
check(`overwrite existing center denied`, db.as({ uid: `m2` }).update(`/`, signup(`m2`, `c1`, `xyz`)), false);
db = db.as({ uid: `m2` }).update(`/`, signup(`m2`, `c2`, `second`)).newDatabase;

// ===== المديرة =====
const st = (g, id, stars = 0) => ({
  [`centers/c1/students/${g}/${id}`]: { id, name: `ط${id}`, group: g, stars },
  [`public/c1/students/${g}/${id}`]: { id, name: `ط${id}`, group: g, stars },
});
check(`manager adds students`, db.as({ uid: `m1` }).update(`/`, { ...st(`حلقة أ`, `s1`), ...st(`حلقة ب`, `s2`) }), true);
db = db.as({ uid: `m1` }).update(`/`, { ...st(`حلقة أ`, `s1`), ...st(`حلقة ب`, `s2`) }).newDatabase;
check(`manager reads all students`, db.as({ uid: `m1` }).read(`/centers/c1/students`, Date.now()), true);
check(`manager saves settings`, db.as({ uid: `m1` }).update(`/`, { "centers/c1/settings": { a: 1 }, "public/c1/settings": { a: 1 } }), true);
check(`manager saves seasons`, db.as({ uid: `m1` }).write(`/centers/c1/seasons`, { s1: { name: `x` } }), true);
check(`manager cannot extend own subscription`, db.as({ uid: `m1` }).write(`/centersInfo/c1/expiresAt`, NOW + 999 * DAY), false);
check(`manager cannot activate`, db.as({ uid: `m1` }).write(`/centersInfo/c1/status`, `active`), false);
check(`manager reads own info`, db.as({ uid: `m1` }).read(`/centersInfo/c1`, Date.now()), true);
check(`manager cannot list all centers`, db.as({ uid: `m1` }).read(`/centersInfo`, Date.now()), false);
check(`manager cannot read other center`, db.as({ uid: `m1` }).read(`/centers/c2/settings`, Date.now()), false);
check(`manager cannot write other center`, db.as({ uid: `m1` }).write(`/centers/c2/students/g/x`, { name: `x` }), false);
check(`manager cannot demote self`, db.as({ uid: `m1` }).write(`/centers/c1/members/m1/role`, `teacher`), false);
check(`cannot read legacy root data`, db.as({ uid: `m1` }).read(`/data`, Date.now()), false);

// إضافة معلمة
const addT = {
  "centers/c1/members/t1": { role: `teacher`, name: `معلمة`, email: `t1@x.com`, groups: { "حلقة أ": `حلقة أ` } },
  "userCenters/t1": `c1`,
};
check(`manager adds teacher`, db.as({ uid: `m1` }).update(`/`, addT), true);
check(`teacher cannot add herself`, db.as({ uid: `t1` }).update(`/`, addT), false);
check(`other center manager cannot add teacher to c1`, db.as({ uid: `m2` }).update(`/`, addT), false);
check(`manager cannot attach teacher to other center`, db.as({ uid: `m1` }).update(`/`, { "centers/c2/members/t1": addT["centers/c1/members/t1"], "userCenters/t1": `c2` }), false);
db = db.as({ uid: `m1` }).update(`/`, addT).newDatabase;

// ===== المعلمة =====
const T = db.as({ uid: `t1` });
check(`teacher reads her session`, T.read(`/userCenters/t1`, Date.now()), true);
check(`teacher reads own member`, T.read(`/centers/c1/members/t1`, Date.now()), true);
check(`teacher cannot list members`, T.read(`/centers/c1/members`, Date.now()), false);
check(`teacher reads settings`, T.read(`/centers/c1/settings`, Date.now()), true);
check(`teacher reads info`, T.read(`/centersInfo/c1`, Date.now()), true);
check(`teacher reads her group`, T.read(`/centers/c1/students/حلقة أ`, Date.now()), true);
check(`teacher cannot read other group`, T.read(`/centers/c1/students/حلقة ب`, Date.now()), false);
check(`teacher cannot read all students`, T.read(`/centers/c1/students`, Date.now()), false);
check(`teacher cannot read seasons`, T.read(`/centers/c1/seasons`, Date.now()), false);
check(`teacher grants in her group`, T.update(`/`, { ...st(`حلقة أ`, `s1`, 5), "centers/c1/achievements/حلقة أ/a1": { studentId: `s1`, stars: 5, time: NOW }, "public/c1/achievements/حلقة أ/a1": { studentId: `s1`, stars: 5, time: NOW } }), true);
check(`teacher cannot grant other group`, T.update(`/`, st(`حلقة ب`, `s2`, 5)), false);
check(`teacher cannot write settings`, T.write(`/centers/c1/settings/centerName`, `x`), false);
check(`teacher cannot give herself more groups`, T.write(`/centers/c1/members/t1/groups/حلقة ب`, `حلقة ب`), false);
check(`teacher cannot become manager`, T.write(`/centers/c1/members/t1/role`, `manager`), false);
check(`teacher cannot change slug`, T.update(`/`, { "slugs/hack": `c1`, "centersInfo/c1/slug": `hack` }), false);

// ===== الحساب =====
check(`teacher renames herself`, T.write(`/centers/c1/members/t1/name`, `أ. هند`), true);
check(`teacher cannot rename other`, T.write(`/centers/c1/members/m1/name`, `x`), false);
check(`empty name denied`, T.write(`/centers/c1/members/t1/name`, ``), false);
check(`email sync must match token`, db.as({ uid: `t1`, token: { email: `new@x.com` } }).write(`/centers/c1/members/t1/email`, `new@x.com`), true);
check(`email sync mismatch denied`, db.as({ uid: `t1`, token: { email: `new@x.com` } }).write(`/centers/c1/members/t1/email`, `other@x.com`), false);
check(`owner renames in info`, db.as({ uid: `m1` }).write(`/centersInfo/c1/ownerName`, `لطيفة`), true);
check(`teacher cannot rename owner`, T.write(`/centersInfo/c1/ownerName`, `x`), false);
check(`owner cannot change phone`, db.as({ uid: `m1` }).write(`/centersInfo/c1/phone`, `1`), false);
check(`admin changes phone`, db.as({ uid: `boss` }).write(`/centersInfo/c1/phone`, `33334444`), true);

// ===== رابط الانضمام =====
check(`manager creates join code`, db.as({ uid: `m1` }).update(`/`, { "joins/abc12345": `c1`, "centers/c1/joinCode": `abc12345` }), true);
check(`teacher cannot create join code`, T.update(`/`, { "joins/zzz12345": `c1` }), false);
check(`other manager cannot hijack code for c1`, db.as({ uid: `m2` }).update(`/`, { "joins/xyz12345": `c1` }), false);
db = db.as({ uid: `m1` }).update(`/`, { "joins/abc12345": `c1`, "centers/c1/joinCode": `abc12345` }).newDatabase;
check(`anyone reads a code`, anon(db).read(`/joins/abc12345`, Date.now()), true);
check(`cannot list codes`, anon(db).read(`/joins`, Date.now()), false);
const req = (uid, code, email) => ({
  [`centers/c1/requests/${uid}`]: { name: `معلمة جديدة`, email, code, at: NOW },
  [`pendingJoin/${uid}`]: `c1`,
});
const N = db.as({ uid: `n1`, token: { email: `n1@x.com` } });
check(`new user requests to join with code`, N.update(`/`, req(`n1`, `abc12345`, `n1@x.com`)), true);
check(`wrong code denied`, N.update(`/`, req(`n1`, `bad12345`, `n1@x.com`)), false);
check(`spoofed email denied`, N.update(`/`, req(`n1`, `abc12345`, `x@x.com`)), false);
check(`request for someone else denied`, N.update(`/`, req(`n9`, `abc12345`, `n1@x.com`)), false);
check(`user already in a center cannot request`, db.as({ uid: `m2`, token: { email: `m2@x.com` } }).update(`/`, req(`m2`, `abc12345`, `m2@x.com`)), false);
db = N.update(`/`, req(`n1`, `abc12345`, `n1@x.com`)).newDatabase;
check(`teacher cannot read requests`, db.as({ uid: `t1` }).read(`/centers/c1/requests`, Date.now()), false);
check(`manager reads requests`, db.as({ uid: `m1` }).read(`/centers/c1/requests`, Date.now()), true);
check(`requester cannot approve herself`, db.as({ uid: `n1` }).update(`/`, { "centers/c1/members/n1": { role: `teacher`, name: `x`, email: `n1@x.com` }, "userCenters/n1": `c1` }), false);
check(`manager approves`, db.as({ uid: `m1` }).update(`/`, { "centers/c1/members/n1": { role: `teacher`, name: `معلمة جديدة`, email: `n1@x.com`, groups: { "حلقة أ": `حلقة أ` } }, "userCenters/n1": `c1`, "centers/c1/requests/n1": null, "pendingJoin/n1": null }), true);
check(`manager rejects`, db.as({ uid: `m1` }).update(`/`, { "centers/c1/requests/n1": null, "pendingJoin/n1": null }), true);
check(`other manager cannot reject`, db.as({ uid: `m2` }).update(`/`, { "centers/c1/requests/n1": null, "pendingJoin/n1": null }), false);
check(`requester cancels`, db.as({ uid: `n1` }).update(`/`, { "centers/c1/requests/n1": null, "pendingJoin/n1": null }), true);
check(`manager regenerates code`, db.as({ uid: `m1` }).update(`/`, { "joins/abc12345": null, "joins/new12345": `c1`, "centers/c1/joinCode": `new12345` }), true);

// ===== الشهادات =====
const cert = { studentId: `s1`, studentName: `ط`, typeId: `shine`, title: `شهادة تألّق`, reason: `x`, by: `أ. هند`, time: NOW };
check(`teacher saves certificate in her group`, T.write(`/centers/c1/certificates/حلقة أ/k1`, cert), true);
check(`teacher cannot save certificate in other group`, T.write(`/centers/c1/certificates/حلقة ب/k1`, cert), false);
check(`teacher reads her group certificates`, T.read(`/centers/c1/certificates/حلقة أ`, Date.now()), true);
check(`teacher cannot read other group certificates`, T.read(`/centers/c1/certificates/حلقة ب`, Date.now()), false);
check(`certificates are not public`, anon(db).read(`/centers/c1/certificates`, Date.now()), false);

// ===== رابط العرض العام =====
check(`public reads slug`, anon(db).read(`/slugs/alnoor`, Date.now()), true);
check(`public cannot list slugs`, anon(db).read(`/slugs`, Date.now()), false);
check(`public reads board`, anon(db).read(`/public/c1`, Date.now()), true);
check(`public cannot read private`, anon(db).read(`/centers/c1/settings`, Date.now()), false);
check(`public cannot write board`, anon(db).write(`/public/c1/students/g/x`, { name: `x` }), false);

// تغيير الرابط
check(`manager changes slug`, db.as({ uid: `m1` }).update(`/`, { "slugs/noor2": `c1`, "slugs/alnoor": null, "centersInfo/c1/slug": `noor2` }), true);
check(`manager cannot steal slug`, db.as({ uid: `m1` }).update(`/`, { "slugs/second": `c1` }), false);
check(`manager cannot delete other's slug`, db.as({ uid: `m1` }).update(`/`, { "slugs/second": null }), false);

// حذف معلمة
check(`manager removes teacher`, db.as({ uid: `m1` }).update(`/`, { "centers/c1/members/t1": null, "userCenters/t1": null }), true);
check(`other manager cannot remove teacher`, db.as({ uid: `m2` }).update(`/`, { "centers/c1/members/t1": null, "userCenters/t1": null }), false);

// ===== انتهاء الاشتراك =====
const later = db.as({ uid: `boss` }).write(`/centersInfo/c1/expiresAt`, NOW - 1000).newDatabase;
check(`expired: manager cannot write students`, later.as({ uid: `m1` }).update(`/`, st(`حلقة أ`, `s1`, 9)), false);
check(`expired: teacher cannot write`, later.as({ uid: `t1` }).update(`/`, st(`حلقة أ`, `s1`, 9)), false);
check(`expired: manager can still read`, later.as({ uid: `m1` }).read(`/centers/c1/students`, Date.now()), true);
check(`expired: board hidden`, anon(later).read(`/public/c1`, Date.now()), false);
check(`expired: manager cannot add teacher`, later.as({ uid: `m1` }).update(`/`, { ...addT, "centers/c1/members/t9": addT["centers/c1/members/t1"], "userCenters/t9": `c1` }), false);

// ===== المالكة =====
const A = db.as({ uid: `boss` });
check(`admin lists centers`, A.read(`/centersInfo`, Date.now()), true);
check(`admin activates`, A.update(`/`, { "centersInfo/c1/status": `active`, "centersInfo/c1/expiresAt": NOW + 365 * DAY }), true);
check(`admin reads legacy`, A.read(`/data`, Date.now()), true);
check(`admin migrates`, A.update(`/`, { "centers/c1/students/g/x": { name: `x` }, data: null }), true);
check(`admin suspends`, A.write(`/centersInfo/c1/status`, `suspended`), true);
const susp = A.write(`/centersInfo/c1/status`, `suspended`).newDatabase;
check(`suspended: board hidden`, anon(susp).read(`/public/c1`, Date.now()), false);
check(`suspended: manager cannot write`, susp.as({ uid: `m1` }).update(`/`, st(`حلقة أ`, `s1`, 9)), false);
check(`non-admin cannot read admins`, db.as({ uid: `m1` }).read(`/admins`, Date.now()), false);
check(`non-admin cannot make self admin`, db.as({ uid: `m1` }).write(`/admins/m1`, true), false);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
