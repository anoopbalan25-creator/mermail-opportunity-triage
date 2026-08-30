import http from "http";
import fs from "fs";
import path from "path";
import { spawn } from "child_process";

const mimeTypes = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml"
};

const distDir = path.resolve("dist");
const server = http.createServer((req, res) => {
  let reqPath = req.url.split("?")[0];
  if (reqPath === "/") reqPath = "/index.html";
  let filePath = path.join(distDir, reqPath);
  if (!fs.existsSync(filePath)) {
    filePath = path.join(distDir, "index.html");
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(5188, async () => {
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const chromeProc = spawn(chromePath, [
    "--remote-debugging-port=9222",
    "--headless=new",
    "--disable-gpu",
    "http://localhost:5188"
  ]);

  await new Promise(r => setTimeout(r, 2000));

  try {
    const listRes = await fetch("http://127.0.0.1:9222/json");
    const targets = await listRes.json();
    const target = targets.find(t => t.type === "page" && t.url.includes("5188"));
    if (target && target.webSocketDebuggerUrl) {
      const ws = new WebSocket(target.webSocketDebuggerUrl);
      ws.addEventListener("open", () => {
        ws.send(JSON.stringify({ id: 1, method: "Runtime.enable" }));
      });
      
      await new Promise(r => setTimeout(r, 1000));

      const getPixel = () => new Promise(resolve => {
        const id = Math.floor(Math.random() * 10000);
        const handler = (event) => {
          const msg = JSON.parse(event.data);
          if (msg.id === id) {
            ws.removeEventListener("message", handler);
            resolve(msg.result?.result?.value);
          }
        };
        ws.addEventListener("message", handler);
        ws.send(JSON.stringify({
          id,
          method: "Runtime.evaluate",
          params: {
            expression: `(() => {
              const canvas = document.querySelector('canvas');
              const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
              const pixels = new Uint8Array(4);
              // sample at card reward location
              gl.readPixels(Math.floor(canvas.width * 0.65), Math.floor(canvas.height * 0.45), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
              return Array.from(pixels);
            })()`,
            returnByValue: true
          }
        }));
      });

      const p1 = await getPixel();
      console.log("Pixel at t=0:", p1);
      await new Promise(r => setTimeout(r, 1500));
      const p2 = await getPixel();
      console.log("Pixel at t=1.5s:", p2);

      ws.close();
    }
  } catch (e) {
    console.error("Error:", e);
  } finally {
    chromeProc.kill();
    server.close();
    process.exit(0);
  }
});
