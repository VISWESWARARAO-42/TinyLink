import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";
import { generateCode, isValidCode, isValidUrl } from "../../../lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  const links = await prisma.link.findMany({
    orderBy: { createdAt: "desc" }
  });
  return NextResponse.json(links);
}

export async function POST(req) {
  const body = await req.json();
  const url = (body.url || "").trim();
  let code = (body.code || "").trim();

  if (!url) {
    return NextResponse.json(
      { error: "URL is required." },
      { status: 400 }
    );
  }

  if (!isValidUrl(url)) {
    return NextResponse.json(
      { error: "Invalid URL. Use http:// or https://." },
      { status: 400 }
    );
  }

  if (code) {
    if (!isValidCode(code)) {
      return NextResponse.json(
        { error: "Code must be 6–8 alphanumeric characters." },
        { status: 400 }
      );
    }
  } else {
    // generate random valid code
    let attempts = 0;
    while (attempts < 5) {
      code = generateCode(6);
      const exists = await prisma.link.findUnique({ where: { code } });
      if (!exists) break;
      attempts++;
    }

    if (!code) {
      return NextResponse.json(
        { error: "Failed to generate unique code." },
        { status: 500 }
      );
    }
  }

  const existing = await prisma.link.findUnique({ where: { code } });
  if (existing) {
    return NextResponse.json(
      { error: "Code already exists." },
      { status: 409 }
    );
  }

  const created = await prisma.link.create({
    data: {
      code,
      url
    }
  });

  return NextResponse.json(created, { status: 201 });
}
