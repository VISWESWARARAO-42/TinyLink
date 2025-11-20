"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

export default function LinksTable({ initialLinks, baseUrl }) {
  const [links, setLinks] = useState(initialLinks || []);
  const [query, setQuery] = useState("");
  const [deletingCode, setDeletingCode] = useState(null);

  const filtered = useMemo(() => {
    if (!query.trim()) return links;
    const q = query.trim().toLowerCase();
    return links.filter(
      (l) =>
        l.code.toLowerCase().includes(q) || l.url.toLowerCase().includes(q)
    );
  }, [links, query]);

  function getShortUrl(code) {
    if (baseUrl) {
      return `${baseUrl.replace(/\/+$/, "")}/${code}`;
    }
    return `/${code}`;
  }

  async function handleDelete(code) {
    if (!confirm(`Delete short link "${code}"?`)) return;

    setDeletingCode(code);
    try {
      const res = await fetch(`/api/links/${code}`, { method: "DELETE" });
      if (!res.ok) {
        alert("Failed to delete link.");
        return;
      }
      setLinks((prev) => prev.filter((l) => l.code !== code));
    } catch (err) {
      console.error(err);
      alert("Network error.");
    } finally {
      setDeletingCode(null);
    }
  }

  async function handleCopy(code) {
    const url = getShortUrl(code);
    try {
      await navigator.clipboard.writeText(url);
      alert("Copied: " + url);
    } catch {
      alert("Copy failed. URL: " + url);
    }
  }

  return (
    <div className="mt-6 bg-slate-900/70 border border-slate-800 rounded-xl">
      <div className="p-3 flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="text-sm font-medium">All links</div>
        <input
          className="w-full md:w-64 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm focus:outline-none focus:ring focus:ring-slate-500"
          placeholder="Search by code or URL..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm border-t border-slate-800">
          <thead className="bg-slate-900/80">
            <tr>
              <th className="px-3 py-2 text-left font-semibold text-slate-400">
                Short code
              </th>
              <th className="px-3 py-2 text-left font-semibold text-slate-400">
                Target URL
              </th>
              <th className="px-3 py-2 text-right font-semibold text-slate-400">
                Total clicks
              </th>
              <th className="px-3 py-2 text-left font-semibold text-slate-400">
                Last clicked
              </th>
              <th className="px-3 py-2 text-right font-semibold text-slate-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-3 py-6 text-center text-slate-500 text-sm"
                >
                  No links yet. Create one above.
                </td>
              </tr>
            ) : (
              filtered.map((link) => (
                <tr
                  key={link.code}
                  className="border-t border-slate-800 hover:bg-slate-900/60"
                >
                  <td className="px-3 py-2 font-mono text-xs">
                    <Link
                      href={`/code/${link.code}`}
                      className="text-sky-400 hover:underline"
                    >
                      {link.code}
                    </Link>
                  </td>
                  <td className="px-3 py-2 max-w-xs">
                    <span
                      className="block truncate text-xs text-slate-200"
                      title={link.url}
                    >
                      {link.url}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-right">{link.clicks}</td>
                  <td className="px-3 py-2 text-xs text-slate-400">
                    {link.lastClicked
                      ? new Date(link.lastClicked).toLocaleString()
                      : "Never"}
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleCopy(link.code)}
                        className="px-2 py-1 rounded-md border border-slate-700 text-xs hover:bg-slate-800"
                      >
                        Copy
                      </button>
                      <Link
                        href={`/code/${link.code}`}
                        className="px-2 py-1 rounded-md border border-slate-700 text-xs hover:bg-slate-800"
                      >
                        Stats
                      </Link>
                      <button
                        onClick={() => handleDelete(link.code)}
                        disabled={deletingCode === link.code}
                        className="px-2 py-1 rounded-md border border-red-900 text-xs text-red-300 hover:bg-red-950 disabled:opacity-50"
                      >
                        {deletingCode === link.code ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
