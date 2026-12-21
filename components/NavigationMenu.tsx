"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import NavigationLinks from "./NavigationLinks";

export default function NavigationMenu() {
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function syncHash() {
      setActiveHash(window.location.hash || "#home");
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    if (!open) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  function navigate(hash: string) {
    setActiveHash(hash);
    setOpen(false);
  }

  return (
    <div className="navigation-menu">
      <button
        ref={toggleRef}
        type="button"
        className="menu-toggle"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>
      <nav id="primary-navigation" className={open ? "primary-nav is-open" : "primary-nav"} aria-label="Primary navigation">
        <NavigationLinks activeHash={activeHash} onNavigate={navigate} />
        <Link className="nav-cta" href="/#services" onClick={() => navigate("#services")}>
          Find a service <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </div>
  );
}

