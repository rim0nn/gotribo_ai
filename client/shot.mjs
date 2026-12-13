import { writeFileSync } from "node:fs";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const tabs = await (await fetch("http://127.0.0.1:9222/json")).json();
const tab = tabs.find((t) => t.type === "page" && t.url.includes("3100"));
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 1;
function send(method, params) {
  return new Promise((resolve) => {
    const callId = id++;
    const handler = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id === callId) {
        ws.removeEventListener("message", handler);
        resolve(msg);
      }
    };
    ws.addEventListener("message", handler);
    ws.send(JSON.stringify({ id: callId, method, params }));
  });
}
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: "http://localhost:3100" });
await sleep(2500);
const rect = await send("Runtime.evaluate", {
  expression: `(() => { const r = document.querySelector('.robo-launcher > div').getBoundingClientRect(); return JSON.stringify({x:r.x,y:r.y,w:r.width,h:r.height}); })()`,
  returnByValue: true,
});
const r = JSON.parse(rect.result.result.value);
console.log(rect.result.result.value);
for (const scale of [1, 2]) {
  const res = await send("Page.captureScreenshot", {
    format: "png",
    clip: { x: r.x - 20, y: r.y - 20, width: r.w + 40, height: r.h + 40, scale },
  });
  writeFileSync(`shot_launcher_${scale}.png`, Buffer.from(res.result.data, "base64"));
}
ws.close();
console.log("done");
