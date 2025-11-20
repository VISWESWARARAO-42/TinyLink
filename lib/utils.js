export function formatDate(dateString) {
  if (!dateString) return "Never";
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return "Invalid date";
  return d.toLocaleString();
}

export function buildShortUrl(code) {
  const base = process.env.NEXT_PUBLIC_BASE_URL || process.env.BASE_URL || "";
  if (!base) return `/${code}`;
  return `${base.replace(/\/+$/, "")}/${code}`;
}
