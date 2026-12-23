export function formatDateTime(isoValue) {
  if (!isoValue) return '—';
  const date = new Date(isoValue);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function formatShortDate(isoValue) {
  if (!isoValue) return '—';
  const date = new Date(isoValue);
  if (Number.isNaN(date.getTime())) return String(isoValue).slice(0, 10);
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function formatLoginMethodLabel(method) {
  const upper = String(method || 'LOCAL').toUpperCase();
  if (upper === 'GOOGLE') return 'Google';
  if (upper === 'LOCAL') return 'Email';
  return upper;
}
