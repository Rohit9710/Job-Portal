export const timeAgo = (date) => {
  const s = (Date.now() - new Date(date).getTime()) / 1000;
  if (s < 60) return 'Just now';
  const m = s / 60;
  if (m < 60) return `${Math.floor(m)}m ago`;
  const h = m / 60;
  if (h < 24) return `${Math.floor(h)}h ago`;
  const d = h / 24;
  if (d < 30) return `${Math.floor(d)}d ago`;
  return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

const money = (n) =>
  n >= 100000 ? `₹${(n / 100000).toFixed(n % 100000 === 0 ? 0 : 1)}L` : `₹${Number(n).toLocaleString('en-IN')}`;

export const formatSalary = (min, max) => {
  if (!min && !max) return null;
  return min && max ? `${money(min)} – ${money(max)}` : money(min || max);
};

export const splitList = (value = '') =>
  value.split(',').map((s) => s.trim()).filter(Boolean);
