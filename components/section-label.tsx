export function SectionLabel({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="mb-6 text-[15px] font-normal tracking-normal text-muted">
      {children}
    </h2>
  );
}
