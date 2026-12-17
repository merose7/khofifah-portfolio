export function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return <header className="page-head"><h1>{title}</h1>{children && <div className="lead">{children}</div>}</header>;
}
export function Section({ id, title, intro, children }: { id?: string; title: string; intro?: React.ReactNode; children: React.ReactNode }) {
  const label = `${id ?? title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-title`;
  return (
    <section className="section" id={id} aria-labelledby={label}>
      <div className="section-head"><h2 id={label}>{title}</h2>{intro && <p>{intro}</p>}</div>
      {children}
    </section>
  );
}
