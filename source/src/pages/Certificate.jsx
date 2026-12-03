import * as React from "react";
import { Modal, Btn, Input } from "../ui/primitives";
import { THEME, getLevel } from "../ui/constants";
import { genderText } from "../theme";
import { saveCertificate, deleteCertificate, useLiveValue, gkey } from "../data";
import { confirmDialog } from "../ui/dialogs";
import { errorText } from "../backend";

// ===== رسم الشهادة على Canvas (طولي 1080×1350 يناسب الجوال والواتساب) =====
const W = 1080;
const H = 1350;

function cssVar(n, fb) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  return v || fb;
}
function loadImage(src) {
  return new Promise((res) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => res(null);
    im.src = src;
  });
}
function star(ctx, cx, cy, r, fill) {
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.45 : r;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    ctx.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a));
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}
function wrap(ctx, text, maxW) {
  const lines = [];
  for (const para of String(text).split(`\n`)) {
    let line = ``;
    for (const w of para.split(/\s+/).filter(Boolean)) {
      const t = line ? `${line} ${w}` : w;
      if (ctx.measureText(t).width > maxW && line) {
        lines.push(line);
        line = w;
      } else line = t;
    }
    if (line) lines.push(line);
  }
  return lines;
}
export function hijriDate(t) {
  try {
    return new Intl.DateTimeFormat(`ar-SA-u-ca-islamic-umalqura`, { day: `numeric`, month: `long`, year: `numeric` }).format(new Date(t));
  } catch {
    return new Date(t).toLocaleDateString(`ar`);
  }
}

export async function drawCertificate(canvas, d) {
  const F = `"IBM Plex Sans Arabic", "Cairo", sans-serif`;
  const A = `"Amiri", serif`;
  await Promise.all([
    document.fonts.load(`700 90px Amiri`),
    document.fonts.load(`400 30px "IBM Plex Sans Arabic"`),
    document.fonts.load(`700 30px "IBM Plex Sans Arabic"`),
  ]).catch(() => {});
  const P = cssVar(`--primary`, `#FF4F93`);
  const P6 = cssVar(`--primary-600`, `#E0357A`);
  const PP = cssVar(`--primary-pale`, `#FFEAF2`);
  const INK = cssVar(`--ink`, `#2B2130`);
  const INK2 = cssVar(`--ink-2`, `#6E5D69`);
  const INK3 = cssVar(`--ink-3`, `#A8979F`);
  const GOLD = `#F5A800`;
  const t = (s) => genderText(s || ``);

  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext(`2d`);
  ctx.direction = `rtl`;
  ctx.textAlign = `center`;
  ctx.textBaseline = `alphabetic`;

  // الخلفية والإطار
  ctx.fillStyle = `#FFFDF9`;
  ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W / 2, 120, 50, W / 2, 120, 700);
  g.addColorStop(0, PP);
  g.addColorStop(1, `rgba(255,255,255,0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.lineWidth = 14;
  ctx.strokeStyle = P;
  ctx.strokeRect(34, 34, W - 68, H - 68);
  ctx.lineWidth = 3;
  ctx.strokeStyle = GOLD;
  ctx.strokeRect(58, 58, W - 116, H - 116);
  for (const [x, y] of [
    [58, 58],
    [W - 58, 58],
    [58, H - 58],
    [W - 58, H - 58],
  ])
    star(ctx, x, y, 26, GOLD);

  // الشعار
  const cx = W / 2;
  const logoY = 175;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, logoY, 74, 0, Math.PI * 2);
  ctx.fillStyle = d.accent || P;
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = `#fff`;
  ctx.stroke();
  ctx.clip();
  const logo = d.logo ? await loadImage(d.logo) : null;
  if (logo) {
    ctx.fillStyle = `#fff`;
    ctx.fillRect(cx - 74, logoY - 74, 148, 148);
    const s = Math.max(148 / logo.width, 148 / logo.height);
    ctx.drawImage(logo, cx - (logo.width * s) / 2, logoY - (logo.height * s) / 2, logo.width * s, logo.height * s);
  } else {
    ctx.font = `76px ${F}`;
    ctx.textBaseline = `middle`;
    ctx.fillText(d.emoji || `🕌`, cx, logoY + 4);
    ctx.textBaseline = `alphabetic`;
  }
  ctx.restore();
  ctx.beginPath();
  ctx.arc(cx, logoY, 77, 0, Math.PI * 2);
  ctx.lineWidth = 4;
  ctx.strokeStyle = GOLD;
  ctx.stroke();

  // اسم المركز
  ctx.fillStyle = INK2;
  ctx.font = `600 34px ${F}`;
  wrap(ctx, d.centerName, 820)
    .slice(0, 2)
    .forEach((l, i) => ctx.fillText(l, cx, 305 + i * 44));

  // العنوان
  ctx.fillStyle = P;
  ctx.font = `700 100px ${A}`;
  ctx.fillText(t(d.title), cx, 455);
  ctx.fillStyle = INK3;
  ctx.font = `400 32px ${F}`;
  ctx.fillText(t(`تُمنح بكل فخر واعتزاز للطالبة`), cx, 515);

  // الطالبة
  ctx.font = `86px ${F}`;
  ctx.fillText(d.avatar || `⭐`, cx, 630);
  ctx.fillStyle = INK;
  ctx.font = `700 82px ${A}`;
  ctx.fillText(d.studentName, cx, 745);
  const nw = Math.min(760, ctx.measureText(d.studentName).width + 120);
  ctx.setLineDash([3, 12]);
  ctx.lineCap = `round`;
  ctx.lineWidth = 5;
  ctx.strokeStyle = GOLD;
  ctx.beginPath();
  ctx.moveTo(cx - nw / 2, 775);
  ctx.lineTo(cx + nw / 2, 775);
  ctx.stroke();
  ctx.setLineDash([]);

  // سبب التكريم
  let y = 845;
  ctx.fillStyle = INK2;
  ctx.font = `400 36px ${F}`;
  for (const l of wrap(ctx, t(d.reason), 820).slice(0, 4)) {
    ctx.fillText(l, cx, y);
    y += 58;
  }
  if (d.extraLine) {
    ctx.fillStyle = `#C98A00`;
    ctx.font = `700 34px ${F}`;
    ctx.fillText(t(d.extraLine), cx, y + 6);
    y += 60;
  }

  // العبارة
  if (d.footer) {
    ctx.fillStyle = P6;
    ctx.font = `400 38px ${A}`;
    ctx.fillText(d.footer, cx, Math.max(y + 40, 1090));
  }

  // التوقيع والتاريخ
  const by = 1195;
  star(ctx, cx, by - 10, 40, GOLD);
  ctx.font = `400 26px ${F}`;
  ctx.fillStyle = INK3;
  ctx.fillText(t(`المعلمة`), W - 250, by - 30);
  ctx.fillText(`التاريخ`, 250, by - 30);
  ctx.fillStyle = INK;
  ctx.font = `700 32px ${F}`;
  ctx.fillText(d.by || `—`, W - 250, by + 14);
  ctx.fillText(hijriDate(d.time), 250, by + 14);
  ctx.font = `400 22px ${F}`;
  ctx.fillStyle = INK3;
  ctx.fillText(new Date(d.time).toLocaleDateString(`ar-SA-u-ca-gregory-nu-latn`), 250, by + 48);
  ctx.font = `500 20px ${F}`;
  ctx.fillText(`لوحة النجوم ⭐`, cx, H - 82);
  return canvas;
}

const toBlob = (c) => new Promise((r) => c.toBlob(r, `image/png`));
const fileName = (d) => `شهادة-${d.studentName}`.replace(/[\\/:*?"<>|\s]+/g, `-`) + `.png`;

// ===== نافذة إصدار الشهادة =====
export function CertificateModal({ open, onClose, cid, student, settings, teacherName, prefill, toast }) {
  const types = settings.certTypes || [];
  const [typeId, setTypeId] = React.useState(``);
  const [reason, setReason] = React.useState(``);
  const [by, setBy] = React.useState(``);
  const [withStars, setWithStars] = React.useState(true);
  const [withLevel, setWithLevel] = React.useState(true);
  const [img, setImg] = React.useState(``);
  const [busy, setBusy] = React.useState(false);
  const savedRef = React.useRef(false);
  const canvasRef = React.useRef(null);
  const timeRef = React.useRef(Date.now());

  React.useEffect(() => {
    if (!open || !student) return;
    const first = types[0];
    const tid = prefill?.typeId || first?.id || ``;
    const tp = types.find((x) => x.id === tid) || first;
    setTypeId(tid);
    setReason(prefill?.reason ?? genderText(tp?.reason || ``));
    setBy(prefill?.by ?? teacherName ?? ``);
    setWithStars(prefill ? !!prefill.withStars : true);
    setWithLevel(prefill ? !!prefill.withLevel : true);
    savedRef.current = false;
    timeRef.current = Date.now();
    setImg(``);
  }, [open, student?.id, prefill]);

  const type = types.find((x) => x.id === typeId) || types[0] || { title: `شهادة تقدير`, icon: `🎖️` };
  const level = student ? getLevel(student.stars || 0, settings.levels) : null;
  const extraLine = student
    ? [withStars ? `${student.stars || 0} نجمة ⭐` : ``, withLevel && level ? `${level.name} ${level.icon || ``}` : ``].filter(Boolean).join(`  ·  `)
    : ``;
  const data = student && {
    title: type.title,
    reason,
    by: by.trim(),
    studentName: student.name,
    avatar: student.avatar,
    centerName: settings.centerName,
    logo: settings.centerLogo,
    emoji: settings.centerEmoji,
    accent: settings.accentColor,
    footer: settings.certFooter,
    extraLine,
    time: timeRef.current,
  };

  // معاينة حيّة
  React.useEffect(() => {
    if (!open || !data) return;
    const h = setTimeout(async () => {
      const c = canvasRef.current || (canvasRef.current = document.createElement(`canvas`));
      await drawCertificate(c, data);
      setImg(c.toDataURL(`image/png`));
    }, 250);
    return () => clearTimeout(h);
  }, [open, typeId, reason, by, withStars, withLevel, student?.id, settings]);

  const record = async () => {
    if (savedRef.current) return;
    savedRef.current = true;
    try {
      await saveCertificate(cid, student, {
        typeId: type.id || ``,
        icon: type.icon || `🎖️`,
        title: type.title,
        reason,
        by: by.trim(),
        withStars,
        withLevel,
        stars: student.stars || 0,
        time: timeRef.current,
      });
      toast(`🎖️ حُفظت الشهادة في سجل ${student.name}`);
    } catch (e) {
      savedRef.current = false;
      toast(`⚠️ لم تُحفظ في السجل: ${errorText(e)}`, `error`);
    }
  };
  const ready = async () => {
    const c = canvasRef.current || (canvasRef.current = document.createElement(`canvas`));
    await drawCertificate(c, data);
    return c;
  };
  const download = async (c) => {
    const a = document.createElement(`a`);
    a.href = c.toDataURL(`image/png`);
    a.download = fileName(data);
    a.click();
  };
  const share = async () => {
    setBusy(true);
    try {
      const c = await ready();
      const blob = await toBlob(c);
      const file = new File([blob], fileName(data), { type: `image/png` });
      const text = genderText(`🎖️ ${type.title} للطالبة ${student.name} — ${settings.centerName}`);
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], text });
          await record();
        } catch (e) {
          if (e?.name !== `AbortError`) throw e;
        }
      } else {
        await download(c);
        await record();
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, `_blank`);
        toast(`📥 حُمّلت الشهادة — أرفقيها في محادثة الواتساب`);
      }
    } catch (e) {
      toast(`⚠️ ${errorText(e)}`, `error`);
    }
    setBusy(false);
  };
  const save = async () => {
    setBusy(true);
    try {
      await download(await ready());
      await record();
    } finally {
      setBusy(false);
    }
  };
  const print = async () => {
    const c = await ready();
    const w = window.open(``, `_blank`);
    if (!w) return toast(`⚠️ اسمحي بالنوافذ المنبثقة للطباعة`, `error`);
    w.document.write(
      `<!DOCTYPE html><html dir="rtl"><head><title>${fileName(data)}</title><style>@page{size:A4 portrait;margin:0}body{margin:0;display:flex;justify-content:center;align-items:center;height:100vh}img{max-width:100%;max-height:100vh}</style></head><body><img src="${c.toDataURL(`image/png`)}" onload="setTimeout(()=>print(),200)"></body></html>`,
    );
    w.document.close();
    await record();
  };

  if (!student) return null;
  const chip = (on) => ({
    padding: `7px 12px`,
    borderRadius: 20,
    border: `1.5px solid ${on ? `var(--primary)` : `var(--line)`}`,
    background: on ? `var(--primary-pale)` : `#fff`,
    color: on ? `var(--primary-600)` : `var(--ink-2)`,
    fontWeight: 700,
    fontSize: 12.5,
    cursor: `pointer`,
  });
  const label = { fontSize: 13, fontWeight: 700, color: THEME.textMid, display: `block`, marginBottom: 6 };
  return (
    <Modal open={open} onClose={onClose} title={`🎖️ شهادة لـ ${student.name}`} wide>
      <div style={{ display: `grid`, gridTemplateColumns: `repeat(auto-fit,minmax(260px,1fr))`, gap: 18, alignItems: `start` }}>
        <div>
          <label style={label}>{`نوع الشهادة`}</label>
          <div style={{ display: `flex`, flexWrap: `wrap`, gap: 6, marginBottom: 14 }}>
            {types.map((tp) => (
              <button
                key={tp.id}
                type={`button`}
                style={chip(tp.id === typeId)}
                onClick={() => {
                  setTypeId(tp.id);
                  setReason(genderText(tp.reason || ``));
                }}
              >
                {`${tp.icon || `🎖️`} ${tp.title}`}
              </button>
            ))}
          </div>
          <label style={label}>{`سبب التكريم`}</label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            maxLength={220}
            style={{ width: `100%`, padding: `10px 12px`, borderRadius: 10, border: `1.5px solid ${THEME.borderCol}`, fontSize: 14, lineHeight: 1.8, resize: `vertical`, marginBottom: 12, fontFamily: `inherit` }}
          />
          <div style={{ display: `flex`, gap: 6, flexWrap: `wrap`, marginBottom: 14 }}>
            <button type={`button`} style={chip(withStars)} onClick={() => setWithStars((v) => !v)}>{`${withStars ? `✓ ` : ``}عدد النجوم`}</button>
            <button type={`button`} style={chip(withLevel)} onClick={() => setWithLevel((v) => !v)}>{`${withLevel ? `✓ ` : ``}المستوى`}</button>
          </div>
          <label style={label}>{`اسم المعلمة`}</label>
          <Input value={by} onChange={(e) => setBy(e.target.value)} maxLength={40} style={{ marginBottom: 18 }} />
          <div style={{ display: `flex`, flexDirection: `column`, gap: 8 }}>
            <Btn onClick={share} disabled={busy || !img} style={{ justifyContent: `center`, background: `linear-gradient(135deg,#25D366,#1DB370)` }}>
              {`💬 مشاركة على الواتساب`}
            </Btn>
            <div style={{ display: `flex`, gap: 8 }}>
              <Btn variant={`ghost`} onClick={save} disabled={busy || !img} style={{ flex: 1, justifyContent: `center` }}>{`📥 تحميل صورة`}</Btn>
              <Btn variant={`ghost`} onClick={print} disabled={busy || !img} style={{ flex: 1, justifyContent: `center` }}>{`🖨️ طباعة`}</Btn>
            </div>
            <div style={{ fontSize: 11.5, color: `var(--ink-3)`, lineHeight: 1.7 }}>
              {`من الجوال تفتح «مشاركة» قائمة المشاركة لتختاري قروب الحلقة أو ولي الأمر. تُحفظ الشهادة في سجل الطالبة عند مشاركتها أو تحميلها.`}
            </div>
          </div>
        </div>
        <div style={{ background: `var(--subtle)`, borderRadius: 14, padding: 10, border: `1px solid var(--line)` }}>
          {img ? (
            <img src={img} alt={`معاينة الشهادة`} style={{ width: `100%`, display: `block`, borderRadius: 6, boxShadow: `0 8px 24px rgba(43,33,48,.12)` }} />
          ) : (
            <div style={{ aspectRatio: `4/5`, display: `grid`, placeItems: `center`, color: `var(--ink-3)` }}>{`...`}</div>
          )}
        </div>
      </div>
    </Modal>
  );
}

// يجلب شهادات الطالبة من حلقتها ويعرضها
export function StudentCertificates({ cid, student, onIssue, toast }) {
  const all = useLiveValue(student ? `centers/${cid}/certificates/${gkey(student.group)}` : null);
  const certs = Object.entries(all || {})
    .map(([id, c]) => ({ ...c, id }))
    .filter((c) => c.studentId === student?.id)
    .sort((a, b) => (b.time || 0) - (a.time || 0));
  return (
    <CertificatesPanel
      certs={certs}
      onIssue={() => onIssue(null)}
      onReissue={(c) => onIssue(c)}
      onDelete={async (c) => {
        if (!(await confirmDialog(`حذف «${c.title}» من سجل ${student.name}؟`, { okText: `حذف` }))) return;
        try {
          await deleteCertificate(cid, student.group, c.id);
          toast(`🗑️ حُذفت الشهادة من السجل`);
        } catch (e) {
          toast(`⚠️ ${errorText(e)}`, `error`);
        }
      }}
    />
  );
}

// ===== قسم الشهادات داخل سجل الطالبة =====
export function CertificatesPanel({ certs, onIssue, onReissue, onDelete }) {
  return (
    <div style={{ marginBottom: 16, border: `1.5px solid #FFE08A`, background: `#FFFBEB`, borderRadius: 12, padding: `12px 14px` }}>
      <div style={{ display: `flex`, alignItems: `center`, justifyContent: `space-between`, gap: 10, marginBottom: certs.length ? 10 : 0 }}>
        <div style={{ fontWeight: 800, fontSize: 14, color: `var(--ink)` }}>{`🎖️ الشهادات ${certs.length ? `(${certs.length})` : ``}`}</div>
        <Btn variant={`gold`} onClick={onIssue} style={{ fontSize: 13, padding: `7px 14px` }}>{`+ إصدار شهادة`}</Btn>
      </div>
      {certs.map((c) => (
        <div key={c.id} style={{ display: `flex`, alignItems: `center`, gap: 10, background: `#fff`, borderRadius: 10, padding: `8px 10px`, marginTop: 6, border: `1px solid #FFEFB0` }}>
          <span style={{ fontSize: 22 }}>{c.icon || `🎖️`}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 13.5 }}>{c.title}</div>
            <div style={{ fontSize: 11.5, color: `var(--ink-3)` }}>{`${hijriDate(c.time)}${c.by ? ` · ${c.by}` : ``}`}</div>
          </div>
          <button onClick={() => onReissue(c)} title={`إعادة الإصدار`} style={{ border: `none`, background: `var(--subtle)`, borderRadius: 8, padding: `6px 9px`, cursor: `pointer`, fontSize: 12, fontWeight: 700, color: `var(--ink-2)` }}>{`↻ إعادة`}</button>
          <button onClick={() => onDelete(c)} title={`حذف من السجل`} style={{ border: `none`, background: `none`, cursor: `pointer`, fontSize: 14 }}>{`🗑️`}</button>
        </div>
      ))}
    </div>
  );
}
