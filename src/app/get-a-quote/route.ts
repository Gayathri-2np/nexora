import { NextRequest, NextResponse } from "next/server";

export function GET(request: NextRequest) {
  const target = request.nextUrl.clone();
  target.pathname = "/quote";
  return NextResponse.redirect(target, 307);
}
