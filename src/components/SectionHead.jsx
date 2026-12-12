export default function SectionHead({ title, children }) {
  return (
    <div className="section-head">
      <h2 className="tag">{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
