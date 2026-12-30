// Starts the built server, calls the route and writes its answer into dist/ for run.sh to read.
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";

const server = spawn(process.execPath, [".output/server/index.mjs"], { env: { ...process.env, PORT: "4517" }, stdio: "inherit" });
try {
  let text;
  for (let attempt = 0; attempt < 30; attempt++) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    try {
      const response = await fetch("http://127.0.0.1:4517/api/read");
      text = await response.text();
      if (response.ok) break;
    } catch {
      /* not listening yet */
    }
  }
  console.log(String(text).slice(0, 300));
  await mkdir("dist", { recursive: true });
  await writeFile("dist/read.json", String(text));
} finally {
  server.kill();
}
