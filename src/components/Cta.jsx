// rounded call-to-action box; variant: '' (grey), 'cta-green' or 'cta-light'
export default function Cta({ title, children, btn, href = './#contact', art = 'assets/cta.svg', variant = '', btnClass = 'btn-dark' }) {
  return (
    <div className={`cta ${variant}`}>
      <div className="cta-text">
        <h3>{title}</h3>
        <p>{children}</p>
        <a href={href} className={`btn ${btnClass}`}>{btn}</a>
      </div>
      <img className="cta-art" src={art} alt="" />
    </div>
  );
}
