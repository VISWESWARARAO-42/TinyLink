"use client";

import { useState } from "react";

export default function LinkForm({ onCreated }) {
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    if (!url.trim()) {
      setError("Target URL is required.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: url.trim(),
          code: code.trim() || undefined
        })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to create link.");
      } else {
        setSuccessMsg(`Short link ${data.code} created.`);
        setUrl("");
        setCode("");
        onCreated?.(data);
      }
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      className="space-y-3 bg-slate-900/70 border border-slate-800 rounded-xl p-4"
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-1">
          <label className="block text-xs font-semibold text-slate-400 mb-1">
            Target URL *
          </label>
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-slate-500"
            placeholder="https://example.com/docs"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>
        <div className="w-full md:w-48">
          <label className="block text-xs font-semibold text-slate-400 mb-1">
            Custom code (optional)
          </label>
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-slate-500"
            placeholder="docs123"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <p className="mt-1 text-[10px] text-slate-500">
            6–8 chars: letters & numbers only.
          </p>
        </div>
      </div>

      {error && (
        <p className="text-xs text-red-400 bg-red-950/40 border border-red-900 rounded-md px-2 py-1">
          {error}
        </p>
      )}
      {successMsg && (
        <p className="text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-900 rounded-md px-2 py-1">
          {successMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-slate-100 text-slate-900 text-sm font-medium disabled:opacity-50"
      >
        {loading ? "Creating..." : "Create short link"}
      </button>
    </form>
  );
}
