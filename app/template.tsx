/**
 * Route template — remounts on every navigation (App Router behavior),
 * so the CSS route-enter animation replays per page change.
 * Server component: zero JS, no hydration cost, SSR content never hidden.
 */

export default function Template({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="route-enter flex flex-1 flex-col">{children}</div>;
}
