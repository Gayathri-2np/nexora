import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const args = process.argv.slice(2);
const nextBin = require.resolve("next/dist/bin/next");

function canLoadNativeSwc() {
  if (process.platform !== "win32") return true;
  try {
    require(`@next/swc-win32-${process.arch}-msvc`);
    return true;
  } catch {
    return false;
  }
}

const env = { ...process.env };
if (!canLoadNativeSwc()) {
  const wasmDir = path.dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
  env.NEXT_TEST_WASM = "1";
  env.NEXT_TEST_WASM_DIR = wasmDir;
  if (!args.includes("--webpack") && !args.includes("--turbopack")) {
    args.push("--webpack");
  }
}

const child = spawn(process.execPath, [nextBin, ...args], {
  stdio: "inherit",
  env,
});

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    child.kill(sig);
  });
}

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
