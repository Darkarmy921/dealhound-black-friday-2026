// DealHound phone capture via Chrome DevTools Protocol with real mobile
// metrics (390x844, mobile). The plain --screenshot flag lays the page out
// wider than a phone, so the phone shot goes through CDP instead.
// Run with the server up and a CDP Chrome running:
//   chrome --headless=new --remote-debugging-port=9223 about:blank
//   node shots-phone-cdp.mjs [port]
import { writeFileSync } from "node:fs";

const PORT = process.argv[2] || "8080";
const CDP_PORT = 9223;
const list = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json`)).json();
const page = list.find((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
const send = (method, params) =>
  new Promise((resolve, reject) => {
    const i = ++id;
    pending.set(i, (m) => (m.error ? reject(new Error(m.error.message)) : resolve(m.result)));
    ws.send(JSON.stringify({ id: i, method, params }));
  });
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
};
await new Promise((r) => (ws.onopen = r));
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
await send("Page.navigate", { url: `http://localhost:${PORT}/#/` });
await new Promise((r) => setTimeout(r, 3000));
const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 82 });
writeFileSync("screenshots/3-phone.jpg", Buffer.from(shot.data, "base64"));
console.log("3-phone.jpg written via CDP mobile emulation");
ws.close();
process.exit(0);
