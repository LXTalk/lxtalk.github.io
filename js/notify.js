// 確認した通知を、この端末の通知欄から消す(サーバーの「全端末から消す」指示とは別に、自分の端末では確実に消す)
export async function closeNotifications(tags) {
  try {
    if (!('serviceWorker' in navigator)) return;
    const reg = await navigator.serviceWorker.getRegistration();
    if (!reg || !reg.getNotifications) return;
    const set = new Set(tags);
    for (const n of await reg.getNotifications()) if (set.has(n.tag)) n.close();
  } catch { /* 通知の掃除なので失敗しても何もしない */ }
}
