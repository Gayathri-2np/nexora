import crypto from "node:crypto";

export interface AdminAuthResult {
  authorized: boolean;
  mode: "api-key" | "local-dev" | "unauthorized" | "unconfigured";
  status: 200 | 401 | 503;
  message?: string;
}

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function authorizeAdminRequest(request: Request): AdminAuthResult {
  const configuredKey = process.env.ADMIN_API_KEY?.trim();

  if (configuredKey) {
    const headerKey = request.headers.get("x-api-key")?.trim();
    const authHeader = request.headers.get("authorization")?.trim();
    const bearerKey = authHeader?.toLowerCase().startsWith("bearer ")
      ? authHeader.slice(7).trim()
      : "";
    const provided = headerKey || bearerKey;

    if (provided && safeCompare(provided, configuredKey)) {
      return { authorized: true, mode: "api-key", status: 200 };
    }

    return {
      authorized: false,
      mode: "unauthorized",
      status: 401,
      message: "Valid x-api-key or Bearer token required.",
    };
  }

  if (process.env.NODE_ENV !== "production") {
    return { authorized: true, mode: "local-dev", status: 200 };
  }

  return {
    authorized: false,
    mode: "unconfigured",
    status: 503,
    message: "Admin API is disabled until ADMIN_API_KEY is configured.",
  };
}
