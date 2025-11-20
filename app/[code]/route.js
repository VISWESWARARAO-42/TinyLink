import { NextResponse } from "next/server";
import prisma from "../../lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  const code = params.code;

  const link = await prisma.link.findUnique({
    where: { code }
  });

  if (!link) {
    return new NextResponse("Not found", { status: 404 });
  }

  await prisma.link.update({
    where: { code },
    data: {
      clicks: { increment: 1 },
      lastClicked: new Date()
    }
  });

  return NextResponse.redirect(link.url, { status: 302 });
}
