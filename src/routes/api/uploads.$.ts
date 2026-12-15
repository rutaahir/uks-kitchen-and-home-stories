import { createFileRoute } from "@tanstack/react-router";
import fs from "node:fs";
import path from "node:path";

const MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
};

export const Route = createFileRoute("/api/uploads/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const raw = params._splat ?? "";
        const safeName = path.basename(raw);
        if (!safeName || safeName !== raw) {
          return new Response("Not found", { status: 404 });
        }
        const filePath = path.resolve(process.cwd(), "data", "uploads", safeName);
        if (!fs.existsSync(filePath)) {
          return new Response("Not found", { status: 404 });
        }
        const ext = path.extname(safeName).toLowerCase();
        const contentType = MIME_TYPES[ext] ?? "application/octet-stream";
        const buffer = fs.readFileSync(filePath);
        return new Response(buffer, {
          status: 200,
          headers: {
            "content-type": contentType,
            "cache-control": "public, max-age=31536000, immutable",
          },
        });
      },
    },
  },
});
