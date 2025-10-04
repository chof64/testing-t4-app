#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const __filename = new URL(import.meta.url).pathname;
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "..");
const appRoot = path.join(root, "src", "app");
const api = path.join(appRoot, "api");
const underscore = path.join(appRoot, "_api");

const raw = process.env.CLIENT_ONLY;
const clientOnly =
  raw !== undefined &&
  String(raw).toLowerCase() !== "false" &&
  String(raw) !== "0";

/** @param {string} p */
const exists = (p) => fs.existsSync(p) && fs.statSync(p).isDirectory();

/**
 * Rename src -> dst if safe.
 * @param {string} src
 * @param {string} dst
 */
function renameSafe(src, dst) {
  if (!exists(src)) {
    console.log(`Nothing to do: '${src}' does not exist.`);
    return 0;
  }
  if (exists(dst)) {
    console.error(`Refusing to rename: target '${dst}' already exists.`);
    return 1;
  }
  fs.renameSync(src, dst);
  console.log(`Renamed: '${src}' -> '${dst}'`);
  return 0;
}

process.exit(
  clientOnly ? renameSafe(api, underscore) : renameSafe(underscore, api)
);
