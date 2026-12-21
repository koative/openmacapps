import type { ReactNode } from 'react';
import { TabBar as GlassTabBar } from 'glisse';
import 'glisse/styles.css';

// Lucide's paths (ISC), drawn here because Astro icons can't cross into an island.
const icon = (children: ReactNode) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const icons: Record<string, ReactNode> = {
  discover: icon(
    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />,
  ),
  categories: icon(
    <>
      <path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <circle cx="17.5" cy="17.5" r="3.5" />
    </>,
  ),
  alternatives: icon(
    <>
      <path d="m16 3 4 4-4 4" />
      <path d="M20 7H4" />
      <path d="m8 21-4-4 4-4" />
      <path d="M4 17h16" />
    </>,
  ),
  about: icon(
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </>,
  ),
};

interface Props {
  tabs: { value: string; label: string; href: string }[];
  /** The tab for this page, or null when it sits under none of them. */
  value: string | null;
}

/** The mobile tab bar: Glisse's, whose selection springs and lifts into a lens. */
export default function TabBar({ tabs, value }: Props) {
  return (
    <GlassTabBar
      // Uncontrolled, so a tapped tab springs over before the next page loads.
      defaultValue={value}
      items={tabs.map((tab) => ({ ...tab, icon: icons[tab.value] }))}
    />
  );
}
