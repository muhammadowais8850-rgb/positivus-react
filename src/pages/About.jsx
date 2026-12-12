import PageHero from '../components/PageHero';
import SectionHead from '../components/SectionHead';
import Cta from '../components/Cta';
import { Star } from '../components/Icons';
import { stats, journey, values, awards } from '../data';

export default function About() {
  return (
    <>
      <PageHero title="Together for Success" art="assets/cta.svg">
        At Positivus, we help businesses grow by combining creativity, innovation, and data-driven strategies. Together, we build a future of shared success.
      </PageHero>

      <section className="section">
        <SectionHead title="Our Impact in Numbers">A snapshot of the milestones and achievements that drive our success</SectionHead>
        <div className="stats">
          {stats.map(([n, label]) => <div key={label}><strong>{n}</strong><span>{label}</span></div>)}
        </div>
      </section>

      <section className="section">
        <SectionHead title="Our Journey">From humble beginnings to industry leaders, discover how Positivus has evolved to drive success for businesses worldwide.</SectionHead>
        <ol className="timeline">
          {journey.map(([year, title, text]) => (
            <li key={year}>
              <span className="year">{year}</span>
              <div className="tl-card"><Star /><div><h3>{title}</h3><p>{text}</p></div></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <SectionHead title="Core Values">At the heart of everything we do are our core values:</SectionHead>
        <div className="values">
          {values.map(([title, text, img]) => (
            <article className="value" key={title}>
              <div><h3>{title}</h3><p>{text}</p></div>
              {img && <img src={`assets/${img}`} alt="" />}
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <figure className="quote-box">
          <img src="assets/cta.svg" alt="" />
          <div>
            <blockquote>“At Positivus, we believe that success is built on innovation, collaboration, and a relentless focus on delivering results.”</blockquote>
            <figcaption>— John Smith, Founder of Positivus</figcaption>
          </div>
        </figure>
      </section>

      <section className="section">
        <SectionHead title="Awards & Recognition">At Positivus, our commitment to excellence has been recognized by industry leaders. Here are some of our proudest achievements.</SectionHead>
        <div className="awards">
          {awards.map(([title, text]) => <article key={title}><Star /><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="section">
        <Cta variant="cta-green" title="Join Our Team" btn="Explore Careers" art="assets/contact.svg">
          At Positivus, we thrive on innovation and collaboration. We’re always looking for passionate individuals to join our team and help businesses grow. Ready to make an impact?
        </Cta>
      </section>
    </>
  );
}
