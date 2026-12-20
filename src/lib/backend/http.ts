import { NextResponse } from "next/server";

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
