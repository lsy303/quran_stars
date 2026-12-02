import * as React from "react";
import { AuthShell, LinkBtn } from "./AuthShell";
import { SubscriptionInfo } from "./CenterAdminModal";
import { centerState } from "../data";
import { THEME } from "../ui/constants";

export function Expired({ info, isManager, onSignOut }) {
  const st = centerState(info);
  const title =
    st.reason === `suspended` ? `⏸️ حساب المركز موقوف` : st.reason === `trialEnded` ? `⌛ انتهت الفترة التجريبية` : `⌛ انتهى الاشتراك`;
  return (
    <AuthShell subtitle={info?.name} maxWidth={420}>
      <div style={{ fontWeight: 800, fontSize: 16, color: THEME.textDark, textAlign: `center`, marginBottom: 8 }}>{title}</div>
      <div style={{ fontSize: 13, color: THEME.textMid, textAlign: `center`, lineHeight: 1.9, marginBottom: 16 }}>
        {`بيانات مركزك محفوظة كما هي، وتعود فور تفعيل الاشتراك.`}
        {!isManager && <div>{`يرجى التواصل مع مديرة المركز.`}</div>}
      </div>
      {isManager && <SubscriptionInfo info={info} />}
      <div style={{ textAlign: `center`, marginTop: 12 }}>
        <LinkBtn onClick={onSignOut}>{`تسجيل الخروج`}</LinkBtn>
      </div>
    </AuthShell>
  );
}
