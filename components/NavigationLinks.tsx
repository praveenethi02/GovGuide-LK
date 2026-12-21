import Link from "next/link";
export const navigationItems = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Guides", href: "/#guides" },
  { label: "Help", href: "/#help" },
];

type NavigationLinksProps = {
  activeHash: string;
  onNavigate: (hash: string) => void;
};

export default function NavigationLinks({ activeHash, onNavigate }: NavigationLinksProps) {
  return navigationItems.map(({ label, href }) => {
    const hash = href.slice(1);
    const active = activeHash === hash;
    return (
      <Link
        key={href}
        href={href}
        className={active ? "nav-link is-active" : "nav-link"}
        aria-current={active ? "location" : undefined}
        onClick={() => onNavigate(hash)}
      >
        {label}
      </Link>
    );
  });
}

