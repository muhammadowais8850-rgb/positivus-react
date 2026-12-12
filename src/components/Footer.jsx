import { useState } from 'react';
import { navLinks, socials } from '../data';
import { SocialIcon } from './Icons';

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  return (
    <footer className="footer">
      <div className="footer-top">
        <a href="./" className="logo"><img src="assets/logo-white.svg" alt="Positivus" width="180" height="29" /></a>
        <nav className="footer-nav">
          {navLinks.map(l => <a key={l.label} href={l.href}>{l.label}</a>)}
        </nav>
        <div className="socials">
          {socials.map(([name, d]) => <a key={name} href="#" aria-label={name}><SocialIcon d={d} /></a>)}
        </div>
      </div>
      <div className="footer-mid">
        <div className="footer-info">
          <span className="label">Contact us:</span>
          <span>Email: info@positivus.com</span>
          <span>Phone: 555-567-8901</span>
          <span>Address: 1234 Main St<br />Moonstone City, Stardust State 12345</span>
        </div>
        <form className="subscribe" onSubmit={e => { e.preventDefault(); e.target.reset(); setSubscribed(true); }}>
          <input type="email" placeholder="Email" required aria-label="Email" />
          <button className="btn btn-green">{subscribed ? 'Subscribed!' : 'Subscribe to news'}</button>
        </form>
      </div>
      <div className="footer-bottom">
        <span>© 2023 Positivus. All Rights Reserved.</span>
        <a href="#">Privacy Policy</a>
      </div>
    </footer>
  );
}
