// يولّد database.rules.json — شغّليه بـ: node rules/build-rules.mjs
import fs from "node:fs";

const TRIAL_MAX = 3 * 86400000 + 86400000; // 3 أيام + يوم احتياط لفرق الساعة

const ADMIN = `(auth != null && root.child('admins/' + auth.uid).val() === true)`;
const member = (cid) => `(auth != null && root.child('centers/' + ${cid} + '/members/' + auth.uid).exists())`;
const manager = (cid) => `(auth != null && root.child('centers/' + ${cid} + '/members/' + auth.uid + '/role').val() === 'manager')`;
const active = (cid) =>
  `(root.child('centersInfo/' + ${cid} + '/expiresAt').val() > now && root.child('centersInfo/' + ${cid} + '/status').val() !== 'suspended')`;
const inGroup = `(root.child('centers/' + $cid + '/members/' + auth.uid + '/groups/' + $g).exists())`;
const groupWrite = `(${manager(`$cid`)} || (auth != null && ${inGroup})) && ${active(`$cid`)}`;
const groupRead = `${manager(`$cid`)} || (auth != null && ${inGroup})`;
// إنشاء مركز جديد: centersInfo غير موجود قبل الكتابة، وموجود في نفس الكتابة باسم المستخدمة كمالكة
const creating = (rootExpr, cid) =>
  `(auth != null && !root.child('centersInfo/' + ${cid}).exists() && ${rootExpr}.child('centersInfo/' + ${cid} + '/ownerUid').val() === auth.uid)`;
const up = (n) => `newData` + `.parent()`.repeat(n);

const rules = {
  rules: {
    ".read": ADMIN,
    ".write": ADMIN,

    admins: {
      $uid: { ".read": `auth != null && auth.uid === $uid` },
    },

    userCenters: {
      $uid: {
        ".read": `auth != null && auth.uid === $uid`,
        ".write": [
          `auth != null && (`,
          `(!data.exists() && newData.isString() && ${up(2)}.child('centers/' + newData.val() + '/members/' + $uid).exists() && (`,
          `  (auth.uid === $uid && ${creating(up(2), `newData.val()`)})`,
          `  || (${manager(`newData.val()`)} && ${active(`newData.val()`)})`,
          `))`,
          `|| (data.exists() && !newData.exists() && auth.uid !== $uid && ${manager(`data.val()`)})`,
          `)`,
        ].join(` `),
      },
    },

    slugs: {
      $slug: {
        ".read": true,
        ".validate": `newData.isString() && $slug.matches(/^[a-z0-9][a-z0-9-]{2,29}$/)`,
        ".write": [
          `auth != null && (`,
          `(!data.exists() && (${creating(up(2), `newData.val()`)} || ${manager(`newData.val()`)}))`,
          `|| (data.exists() && !newData.exists() && ${manager(`data.val()`)})`,
          `)`,
        ].join(` `),
      },
    },

    // رابط الانضمام: joins/{code} = cid
    joins: {
      $code: {
        ".read": true,
        ".validate": `newData.isString() && $code.matches(/^[a-z0-9]{6,16}$/)`,
        ".write": [
          `auth != null && (`,
          `(!data.exists() && ${manager(`newData.val()`)} && ${active(`newData.val()`)})`,
          `|| (data.exists() && !newData.exists() && ${manager(`data.val()`)})`,
          `)`,
        ].join(` `),
      },
    },

    // طلب انضمام بانتظار الموافقة: pendingJoin/{uid} = cid
    pendingJoin: {
      $uid: {
        ".read": `auth != null && auth.uid === $uid`,
        ".write": [
          `auth != null && (`,
          `(auth.uid === $uid && newData.exists() && newData.isString() && ${up(2)}.child('centers/' + newData.val() + '/requests/' + $uid).exists())`,
          `|| (auth.uid === $uid && !newData.exists())`,
          `|| (data.exists() && !newData.exists() && ${manager(`data.val()`)})`,
          `)`,
        ].join(` `),
      },
    },

    centersInfo: {
      $cid: {
        ".read": member(`$cid`),
        ".write": [
          `auth != null && !data.exists()`,
          `&& newData.child('ownerUid').val() === auth.uid`,
          `&& newData.child('status').val() === 'trial'`,
          `&& newData.child('expiresAt').val() > now`,
          `&& newData.child('expiresAt').val() <= now + ${TRIAL_MAX}`,
          `&& ${up(2)}.child('centers/' + $cid + '/members/' + auth.uid + '/role').val() === 'manager'`,
          `&& !root.child('userCenters/' + auth.uid).exists()`,
        ].join(` `),
        ".validate": `newData.hasChildren(['name', 'slug', 'ownerUid', 'status', 'expiresAt', 'createdAt'])`,
        ownerName: {
          ".write": `auth != null && data.parent().child('ownerUid').val() === auth.uid`,
          ".validate": `newData.isString() && newData.val().length > 0 && newData.val().length <= 60`,
        },
        ownerEmail: {
          ".write": `auth != null && data.parent().child('ownerUid').val() === auth.uid && newData.val() === auth.token.email`,
        },
        slug: {
          ".write": `${manager(`$cid`)}`,
          ".validate": `newData.isString() && newData.val().matches(/^[a-z0-9][a-z0-9-]{2,29}$/)`,
        },
      },
    },

    centers: {
      $cid: {
        members: {
          ".read": manager(`$cid`),
          $uid: {
            ".read": `auth != null && auth.uid === $uid`,
            ".write": [
              `(${manager(`$cid`)} && ${active(`$cid`)} && $uid !== auth.uid)`,
              `|| (!data.exists() && auth != null && $uid === auth.uid && newData.child('role').val() === 'manager' && ${creating(up(4), `$cid`)})`,
            ].join(` `),
            ".validate": `!newData.exists() || (newData.hasChildren(['role', 'name', 'email']) && (newData.child('role').val() === 'manager' || newData.child('role').val() === 'teacher'))`,
            // كل مستخدم يعدّل اسمه، ويزامن بريده مع بريد الدخول
            name: {
              ".write": `auth != null && auth.uid === $uid && data.exists()`,
              ".validate": `newData.isString() && newData.val().length > 0 && newData.val().length <= 60`,
            },
            email: {
              ".write": `auth != null && auth.uid === $uid && data.exists() && newData.val() === auth.token.email`,
            },
          },
        },
        joinCode: {
          ".read": manager(`$cid`),
          ".write": `${manager(`$cid`)} && ${active(`$cid`)}`,
        },
        requests: {
          ".read": manager(`$cid`),
          $uid: {
            ".write": [
              `auth != null && (`,
              `(auth.uid === $uid && !data.exists() && newData.exists()`,
              `  && root.child('joins/' + newData.child('code').val()).val() === $cid`,
              `  && newData.child('email').val() === auth.token.email`,
              `  && !root.child('userCenters/' + auth.uid).exists()`,
              `  && ${active(`$cid`)})`,
              `|| (!newData.exists() && (${manager(`$cid`)} || auth.uid === $uid))`,
              `)`,
            ].join(` `),
            ".validate": `!newData.exists() || (newData.hasChildren(['name', 'email', 'code', 'at']) && newData.child('name').isString() && newData.child('name').val().length > 0 && newData.child('name').val().length <= 60)`,
          },
        },
        settings: {
          ".read": member(`$cid`),
          ".write": `(${manager(`$cid`)} && ${active(`$cid`)}) || ${creating(up(3), `$cid`)}`,
        },
        seasons: {
          ".read": manager(`$cid`),
          ".write": `${manager(`$cid`)} && ${active(`$cid`)}`,
        },
        students: {
          ".read": manager(`$cid`),
          $g: { ".read": groupRead, ".write": groupWrite },
        },
        achievements: {
          ".read": manager(`$cid`),
          $g: { ".read": groupRead, ".write": groupWrite },
        },
        certificates: {
          ".read": manager(`$cid`),
          $g: { ".read": groupRead, ".write": groupWrite },
        },
      },
    },

    public: {
      $cid: {
        ".read": active(`$cid`),
        settings: {
          ".write": `(${manager(`$cid`)} && ${active(`$cid`)}) || ${creating(up(3), `$cid`)}`,
        },
        students: { $g: { ".write": groupWrite } },
        achievements: { $g: { ".write": groupWrite } },
      },
    },
  },
};

const out = new URL(`../database.rules.json`, import.meta.url);
fs.writeFileSync(out, JSON.stringify(rules, null, 2) + `\n`);
console.log(`written`, out.pathname);
