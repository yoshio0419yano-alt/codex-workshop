import { execSync } from "node:child_process";
import process from "node:process";

function commandVersion(command) {
  try {
    return execSync(command, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
}

const major = Number(process.versions.node.split(".")[0]);
const minor = Number(process.versions.node.split(".")[1]);
const nodeOk = major > 20 || (major === 20 && minor >= 9);
const npmVersion = commandVersion("npm --version");
const gitVersion = commandVersion("git --version");
const codexVersion = commandVersion("codex --version");

console.log("=== Codex Workshop Preflight ===");
console.log(`Node.js : ${process.version} ${nodeOk ? "OK" : "NG (20.9+ required)"}`);
console.log(`npm     : ${npmVersion ?? "NOT FOUND"}`);
console.log(`Git     : ${gitVersion ?? "NOT FOUND"}`);
console.log(`Codex   : ${codexVersion ?? "NOT FOUND (install before Chapter 1)"}`);
console.log(`DB env  : ${process.env.DATABASE_URL ? "SET" : "NOT SET (OK for starter; required in Chapter 4)"}`);

if (!nodeOk || !npmVersion || !gitVersion) {
  process.exitCode = 1;
}
