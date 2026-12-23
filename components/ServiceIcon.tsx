import type { ServiceIconName } from "../lib/service-categories";

const paths: Record<ServiceIconName, React.ReactNode> = {
  identity: <><rect x="2" y="5" width="20" height="14" rx="2" /><circle cx="8" cy="10" r="2" /><path d="M5 16c0-4 6-4 6 0m3-6h5m-5 4h5" /></>,
  certificate: <><path d="M6 2h9l4 4v10H6zM15 2v5h4M9 9h7m-7 3h5" /><circle cx="16" cy="18" r="3" /><path d="m14 20-1 3 3-1 3 1-1-3" /></>,
  transport: <><path d="m4 11 2-6h12l2 6M3 12l2-2h14l2 2v6H3zM6 18v3m12-3v3M6 14h2m8 0h2" /></>,
  education: <><path d="m2 8 10-5 10 5-10 5L2 8Zm4 3v6c4 4 8 4 12 0v-6m4-3v8" /></>,
  tax: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M7 7h10M8 12h2m4 0h2m-8 4h2m4 0h2" /></>,
  health: <><path d="M12 21 4 13C-1 7 6 1 12 8c6-7 13-1 8 5l-8 8Z" /><path d="M9 12h6m-3-3v6" /></>,
};

export default function ServiceIcon({ name }: { name: ServiceIconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
