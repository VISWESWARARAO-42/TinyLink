import prisma from "../../../lib/prisma";

export const dynamic = "force-dynamic";

export default async function CodeStatsPage({ params }) {
  const code = params.code;

  const link = await prisma.link.findUnique({
    where: { code }
  });

  if (!link) {
    return (
      <div className="pt-4">
        <h1 className="text-xl font-semibold mb-2">Stats: {code}</h1>
        <p className="text-sm text-red-400">Link not found (404).</p>
      </div>
    );
  }

  const base = process.env.NEXT_PUBLIC_BASE_URL || process.env.BASE_URL || "";
  const shortUrl = base
    ? `${base.replace(/\/+$/, "")}/${link.code}`
    : `/${link.code}`;

  return (
    <div className="space-y-4 pt-4">
      <h1 className="text-xl font-semibold">Stats: {code}</h1>
      <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-2 text-sm">
        <div>
          <span className="font-semibold text-slate-300">Short URL: </span>
          <a
            href={shortUrl}
            className="text-sky-400 hover:underline break-all"
            target="_blank"
            rel="noreferrer"
          >
            {shortUrl}
          </a>
        </div>
        <div>
          <span className="font-semibold text-slate-300">Target URL: </span>
          <span className="break-all text-slate-100">{link.url}</span>
        </div>
        <div>
          <span className="font-semibold text-slate-300">Total clicks: </span>
          <span>{link.clicks}</span>
        </div>
        <div>
          <span className="font-semibold text-slate-300">Created at: </span>
          <span>{new Date(link.createdAt).toLocaleString()}</span>
        </div>
        <div>
          <span className="font-semibold text-slate-300">Last clicked: </span>
          <span>
            {link.lastClicked
              ? new Date(link.lastClicked).toLocaleString()
              : "Never"}
          </span>
        </div>
      </div>
    </div>
  );
}
