"use client";

import { useEffect, useState } from "react";
import LinkForm from "../components/LinkForm";
import LinksTable from "../components/LinksTable";

export default function Dashboard() {
  const [links, setLinks] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [baseUrl, setBaseUrl] = useState("");

  useEffect(() => {
    const envBase =
      process.env.NEXT_PUBLIC_BASE_URL || process.env.BASE_URL || "";
    setBaseUrl(envBase);

    async function loadLinks() {
      setError("");
      try {
        const res = await fetch("/api/links");
        if (!res.ok) {
          setError("Failed to load links.");
          setLinks([]);
          return;
        }
        const data = await res.json();
        setLinks(data);
      } catch (err) {
        console.error(err);
        setError("Network error while loading links.");
        setLinks([]);
      } finally {
        setLoading(false);
      }
    }

    loadLinks();
  }, []);

  function handleCreated(newLink) {
    setLinks((prev) => (Array.isArray(prev) ? [newLink, ...prev] : [newLink]));
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Dashboard</h1>
      <p className="text-sm text-slate-400">
        Create short links, manage them, and view basic stats.
      </p>

      <LinkForm onCreated={handleCreated} />

      {loading && (
        <div className="mt-4 text-sm text-slate-400">Loading links...</div>
      )}

      {error && (
        <div className="mt-2 text-xs text-red-400 bg-red-950/40 border border-red-900 rounded-md px-2 py-1">
          {error}
        </div>
      )}

      {links && <LinksTable initialLinks={links} baseUrl={baseUrl} />}
    </div>
  );
}
