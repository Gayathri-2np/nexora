import { NextResponse } from "next/server";
import type { AccentColor, ApiError, ApiSuccess } from "./types";

/* -------------------------------------------------------------------------- */
/*                    Gayathri domain API envelope helpers                    */
/* -------------------------------------------------------------------------- */

export interface ApiSuccessEnvelope<T> {
  ok: true;
  data: T;
  meta?: Record<string, unknown>;
}

export interface ApiErrorEnvelope {
  ok: false;
  error: {
    code: string;
    message: string;
  };
}

export function apiOk<T>(
  data: T,
  meta?: Record<string, unknown>,
  status = 200
) {
  const body: ApiSuccessEnvelope<T> = meta
    ? { ok: true, data, meta }
    : { ok: true, data };
  return NextResponse.json(body, { status });
}

export function apiError(code: string, message: string, status = 400) {
  const body: ApiErrorEnvelope = {
    ok: false,
    error: { code, message },
  };
  return NextResponse.json(body, { status });
}

/* -------------------------------------------------------------------------- */
/*                    Shared content API response helpers                     */
/* -------------------------------------------------------------------------- */

const VALID_ACCENTS = new Set<AccentColor>(["cyan", "blue", "purple"]);

function buildMeta(extra?: {
  count?: number;
  filters?: Record<string, string | undefined>;
}) {
  return {
    timestamp: new Date().toISOString(),
    ...(extra?.count !== undefined ? { count: extra.count } : {}),
    ...(extra?.filters ? { filters: extra.filters } : {}),
  };
}

export function jsonOk<T>(
  data: T,
  options?: {
    status?: number;
    count?: number;
    filters?: Record<string, string | undefined>;
    cacheSeconds?: number;
  }
) {
  const body: ApiSuccess<T> = {
    ok: true,
    data,
    meta: buildMeta({
      count: options?.count,
      filters: options?.filters,
    }),
  };

  const cacheSeconds = options?.cacheSeconds ?? 60;
  return NextResponse.json(body, {
    status: options?.status ?? 200,
    headers: {
      "Cache-Control": `public, s-maxage=${cacheSeconds}, stale-while-revalidate=${cacheSeconds * 5}`,
    },
  });
}

export function jsonError(
  status: number,
  code: string,
  message: string
) {
  const body: ApiError = {
    ok: false,
    error: { code, message },
    meta: buildMeta(),
  };

  return NextResponse.json(body, { status });
}

export function jsonNotFound(resource: string, identifier?: string) {
  const suffix = identifier ? ` '${identifier}'` : "";
  return jsonError(404, "NOT_FOUND", `${resource}${suffix} was not found.`);
}

export function jsonBadRequest(message: string) {
  return jsonError(400, "BAD_REQUEST", message);
}

export function parseAccentParam(raw: string | null): {
  value?: AccentColor;
  error?: string;
} {
  if (!raw || !raw.trim()) return {};
  const normalized = raw.trim().toLowerCase() as AccentColor;
  if (!VALID_ACCENTS.has(normalized)) {
    return {
      error: `Invalid 'accent' query parameter '${raw}'. Allowed values: cyan, blue, purple.`,
    };
  }
  return { value: normalized };
}
