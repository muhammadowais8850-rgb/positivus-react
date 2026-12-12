import SectionHead from './SectionHead';
import Cta from './Cta';
import { Arrow } from './Icons';
import { services } from '../data';

// only SEO has a detail page in the design
export const ServiceCard = ({ s, variant = s.variant }) => (
  <article className={`card card-${variant}`}>
    <h3>{s.title.map(t => <span key={t}>{t}</span>)}</h3>
    <img className="art" src={`assets/${s.img}`} alt={`${s.title.join(' ')} illustration`} />
    <a href={s.img === 'seo.svg' ? 'services.html' : '#'} className="learn" aria-label={`Learn more about ${s.title.join(' ')}`}>
      <span className="circle"><Arrow color={variant === 'dark' ? '#000' : '#B9FF66'} /></span>
      <span className="learn-text">Learn more</span>
    </a>
  </article>
);

export default function Services() {
  return (
    <section className="section" id="services">
      <SectionHead title="Services">
        At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:
      </SectionHead>
      <div className="services">
        {services.map(s => <ServiceCard key={s.img} s={s} />)}
      </div>
      <Cta title="Let’s make things happen" btn="Get your free proposal" href="#contact">
        Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.
      </Cta>
    </section>
  );
}
