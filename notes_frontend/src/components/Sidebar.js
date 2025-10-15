import React from "react";
import "../styles/global.css";

// PUBLIC_INTERFACE
export default function Sidebar() {
  /** Static sidebar for navigation. Extensible for future sections/tags. */
  return (
    <aside className="panel sidebar" aria-label="Sidebar Navigation">
      <nav>
        <Section title="Library">
          <NavItem label="All Notes" active />
          <NavItem label="Starred" />
          <NavItem label="Archived" />
        </Section>
        <Section title="Tags">
          <NavItem label="# personal" />
          <NavItem label="# work" />
          <NavItem label="# ideas" />
        </Section>
      </nav>
    </aside>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 12, color: "var(--color-text-secondary)", margin: "6px 8px" }}>
        {title}
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        {children}
      </div>
    </div>
  );
}

function NavItem({ label, active }) {
  return (
    <button
      className="btn"
      aria-current={active ? "page" : undefined}
      style={{
        justifyContent: "space-between",
        background: active ? "var(--color-highlight)" : "var(--color-surface)",
        borderColor: "var(--color-border)"
      }}
    >
      <span>{label}</span>
      {active ? <span style={{ width: 8, height: 8, background: "var(--color-primary)", borderRadius: 999 }} /> : null}
    </button>
  );
}
