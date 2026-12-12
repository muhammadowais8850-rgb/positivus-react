import { useState } from 'react';
import { navLinks } from '../data';

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <a href="#" className="logo"><img src="assets/logo.svg" alt="Positivus" width="220" height="36" /></a>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <nav className={`nav${open ? ' show' : ''}`} onClick={() => setOpen(false)}>
        {navLinks.map(l => <a key={l.label} href={l.href}>{l.label}</a>)}
        <a href="#contact" className="btn btn-outline">Request a quote</a>
      </nav>
    </header>
  );
}
