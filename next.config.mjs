import { existsSync, readdirSync, rmSync } from "fs";
import { join } from "path";

/** Dev uses .next-dev (see scripts/dev.sh). This guards bare `npx next dev`. */
function purgeMixedDistIfDev(distDir) {
  if (process.env.NODE_ENV === "production") return;
  const dir = join(process.cwd(), distDir);
  if (!existsSync(dir)) return;

  const chunksDir = join(dir, "static/chunks");
  const hasProdMarker = existsSync(join(dir, ".production-build"));
  let hasProdMain = false;
  let hasDevMain = false;
  if (existsSync(chunksDir)) {
    hasDevMain = existsSync(join(chunksDir, "main-app.js"));
    hasProdMain = readdirSync(chunksDir).some((f) =>
      /^main-app-[a-f0-9]+\.js$/.test(f)
    );
  }

  if (hasProdMarker || (hasProdMain && !hasDevMain)) {
    // eslint-disable-next-line no-console
    console.warn(`[dev] Removing mixed ${distDir} — restart compile…`);
    rmSync(dir, { recursive: true, force: true });
  }
}

const distDir = process.env.NEXT_DIST_DIR || ".next";

if (process.env.NODE_ENV !== "production") {
  purgeMixedDistIfDev(distDir);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir,
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.cache = false;
      config.watchOptions = {
        ...config.watchOptions,
        aggregateTimeout: 800,
      };
    }
    return config;
  },
};

export default nextConfig;