/** Remounts on every navigation, which replays the short page fade. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <main id="sodrzina" className="page-in">{children}</main>;
}
