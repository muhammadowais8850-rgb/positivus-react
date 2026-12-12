// grey hero box used at the top of the inner pages
export default function PageHero({ title, label, art, children }) {
  return (
    <section className="page-hero section">
      <img src={art} alt="" />
      <div>
        {label && <span className="pill">{label}</span>}
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
    </section>
  );
}
