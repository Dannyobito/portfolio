/**
 * Remounts on every route change, giving each page a brief entrance.
 * Pure CSS — disabled by the motion-reduce variant.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-[page-enter_0.45s_cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none">
      {children}
    </div>
  );
}
