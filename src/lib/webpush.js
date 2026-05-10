import webpush from "web-push";

webpush.setVapidDetails(
  process.env.VAPID_EMAIL,
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY
);

export async function sendPushNotification(subscription, payload) {
  try {
    await webpush.sendNotification(subscription, JSON.stringify(payload));
    return true;
  } catch (e) {
    console.error("Push failed:", e.statusCode, e.body);
    return false;
  }
}

export async function broadcastPush(users, payload) {
  const promises = users
    .filter(u => u.pushSubscription)
    .map(u => sendPushNotification(u.pushSubscription, payload));
  return Promise.allSettled(promises);
}
