import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

// Keep cached videos reusable until their actual bytes change.
export function videoUrl(path: string) {
  const version = createHash("sha256")
    .update(readFileSync(`public${path}`))
    .digest("hex")
    .slice(0, 16);
  return `${path}?v=${version}`;
}
