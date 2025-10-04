/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";

const isProd = process.env.NODE_ENV === "production";
const isClientOnly =
  process.env.CLIENT_ONLY === "1" || process.env.CLIENT_ONLY === "true";
const internalHost = process.env.TAURI_DEV_HOST || "localhost";

/** @type {import("next").NextConfig} */
const config = {
  allowedDevOrigins: [`http://${internalHost}:3000`],
  output: isClientOnly ? "export" : undefined,
  images: {
    unoptimized: isClientOnly ? true : undefined,
  },
  assetPrefix:
    isClientOnly && isProd ? `http://${internalHost}:3000` : undefined,
};

export default config;
