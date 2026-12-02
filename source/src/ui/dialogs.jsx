import * as React from "react";
import { Modal, Btn } from "./primitives";
import { THEME } from "./constants";

// نوافذ تأكيد وتنبيه مخصصة داخل التطبيق بدل window.confirm و alert
let pushDialog = null;

export function confirmDialog(message, { okText = `تأكيد`, cancelText = `إلغاء`, danger = true, title = `تأكيد` } = {}) {
  return new Promise((resolve) => {
    if (!pushDialog) return resolve(window.confirm(message));
    pushDialog({ kind: `confirm`, message, okText, cancelText, danger, title, resolve });
  });
}

export function alertDialog(message, { title = `تنبيه`, okText = `حسناً` } = {}) {
  return new Promise((resolve) => {
    if (!pushDialog) {
      window.alert(message);
      return resolve();
    }
    pushDialog({ kind: `alert`, message, okText, title, resolve });
  });
}

export function DialogHost() {
  const [queue, setQueue] = React.useState([]);
  React.useEffect(() => {
    pushDialog = (d) => setQueue((q) => [...q, d]);
    return () => {
      pushDialog = null;
    };
  }, []);
  const cur = queue[0];
  const close = (val) => {
    cur.resolve(val);
    setQueue((q) => q.slice(1));
  };
  if (!cur) return null;
  return (
    <Modal open onClose={() => close(false)} title={cur.title}>
      <div
        style={{
          fontSize: 14,
          color: THEME.textDark,
          lineHeight: 1.9,
          marginBottom: 20,
          whiteSpace: `pre-line`,
        }}
      >
        {cur.message}
      </div>
      <div style={{ display: `flex`, gap: 10 }}>
        <Btn
          variant={cur.kind === `confirm` && cur.danger ? `danger` : `primary`}
          onClick={() => close(true)}
          style={{ flex: 1 }}
        >
          {cur.okText}
        </Btn>
        {cur.kind === `confirm` && (
          <Btn variant={`ghost`} onClick={() => close(false)} style={{ flex: 1 }}>
            {cur.cancelText}
          </Btn>
        )}
      </div>
    </Modal>
  );
}
