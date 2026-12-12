import { useState } from 'react';
import SectionHead from './SectionHead';

export default function Contact() {
  const [type, setType] = useState('hi');
  const [sent, setSent] = useState(false);

  // no backend in the design: just confirm and clear the form
  const submit = e => {
    e.preventDefault();
    e.target.reset();
    setSent(true);
  };

  return (
    <section className="section" id="contact">
      <SectionHead title="Contact Us">Connect with Us: Let's Discuss Your Digital Marketing Needs</SectionHead>
      <div className="contact">
        <form onSubmit={submit} onChange={() => setSent(false)}>
          <div className="radios">
            <label><input type="radio" name="type" checked={type === 'hi'} onChange={() => setType('hi')} /> Say Hi</label>
            <label><input type="radio" name="type" checked={type === 'quote'} onChange={() => setType('quote')} /> Get a Quote</label>
          </div>
          <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" placeholder="Name" /></div>
          <div className="field"><label htmlFor="email">Email*</label><input id="email" name="email" type="email" placeholder="Email" required /></div>
          <div className="field"><label htmlFor="message">Message*</label><textarea id="message" name="message" placeholder="Message" required /></div>
          <button type="submit" className="btn btn-dark">Send Message</button>
          {sent && <p className="form-note" role="status">Thanks! Your message has been sent.</p>}
        </form>
        <img className="contact-art" src="assets/contact.svg" alt="" width="692" height="649" />
      </div>
    </section>
  );
}
