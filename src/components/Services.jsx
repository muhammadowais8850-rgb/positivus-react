import SectionHead from './SectionHead';
import { Arrow } from './Icons';
import { services } from '../data';

export default function Services() {
  return (
    <section className="section" id="services">
      <SectionHead title="Services">
        At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:
      </SectionHead>
      <div className="services">
        {services.map(s => (
          <article key={s.img} className={`card card-${s.variant}`}>
            <h3>{s.title.map(t => <span key={t}>{t}</span>)}</h3>
            <img className="art" src={`assets/${s.img}`} alt={`${s.title.join(' ')} illustration`} />
            <a href="#" className="learn" aria-label={`Learn more about ${s.title.join(' ')}`}>
              <span className="circle"><Arrow color={s.variant === 'dark' ? '#000' : '#B9FF66'} /></span>
              <span className="learn-text">Learn more</span>
            </a>
          </article>
        ))}
      </div>
      <div className="cta">
        <div className="cta-text">
          <h3>Let’s make things happen</h3>
          <p>Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.</p>
          <a href="#contact" className="btn btn-dark">Get your free proposal</a>
        </div>
        <img className="cta-art" src="assets/cta.svg" alt="" width="359" height="395" />
      </div>
    </section>
  );
}
