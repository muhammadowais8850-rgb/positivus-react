import PageHero from '../components/PageHero';
import SectionHead from '../components/SectionHead';
import CaseStudies from '../components/CaseStudies';
import Cta from '../components/Cta';
import { ServiceCard } from '../components/Services';
import { Arrow } from '../components/Icons';
import { seoSteps, services, useCases } from '../data';

// design order: SEO card comes last in "Our Other Services"
const otherServices = [...services.slice(1), services[0]];

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Expert Digital Marketing Services" art="assets/seo.svg">
        Unlock your business’s full potential with tailored strategies designed to drive growth and deliver results.
      </PageHero>

      <a href="./" className="back"><span className="circle"><Arrow color="#B9FF66" /></span> Back</a>

      <section className="section service-intro">
        <h2><Star4 /> <span>Search engine optimization</span></h2>
        <div>
          <p>SEO is the process of improving your website’s visibility on search engines like Google. By optimizing your content and site structure, we help your business rank higher in search results, driving more organic traffic and potential customers.</p>
          <a href="./#contact" className="btn btn-white">Boost My Rankings</a>
        </div>
      </section>

      <section className="section">
        <SectionHead title="How We Work: SEO Process">Our step-by-step SEO process ensures your website ranks higher, attracts more traffic, and drives lasting results.</SectionHead>
        <ol className="seo-steps">
          {seoSteps.map(([title, text], i) => (
            <li key={title}>
              <span className="badge">{String(i + 1).padStart(2, '0')}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <CaseStudies title="Use Cases" items={useCases} />

      <section className="section">
        <SectionHead title="Our Other Services">At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:</SectionHead>
        <div className="services">
          {otherServices.map(s => <ServiceCard key={s.img} s={s} variant="grey" />)}
        </div>
      </section>

      <section className="section">
        <Cta variant="cta-light" btnClass="btn-green" title="Ready to Elevate Your Search Rankings?" btn="Start My SEO Journey" art="assets/analytics.svg">
          Our proven SEO strategies are designed to help your business achieve long-lasting success in search engines. Whether you want to boost organic traffic, improve keyword rankings, or increase conversions, we’re here to make it happen.
          <strong>Let’s work together to grow your online presence.</strong>
        </Cta>
      </section>
    </>
  );
}

const Star4 = () => (
  <svg className="star4" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><path d="M0 0 18 6 36 0 30 18 36 36 18 30 0 36 6 18Z" fill="#B9FF66" /></svg>
);
