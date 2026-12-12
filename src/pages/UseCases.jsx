import PageHero from '../components/PageHero';
import CaseStudies from '../components/CaseStudies';
import Testimonials from '../components/Testimonials';
import Cta from '../components/Cta';
import { Arrow } from '../components/Icons';
import { featuredStats, useCases } from '../data';

export default function UseCases() {
  return (
    <>
      <PageHero title="Proven Success Stories" art="assets/analytics.svg">
        See how our innovative digital marketing strategies have transformed businesses. Whether through SEO, PPC, social media, or web design, these use cases highlight the tangible impact of our work. Explore the successes and envision what we can achieve together.
      </PageHero>

      <section className="section featured">
        <div>
          <h2 className="tag">Featured Success Story</h2>
          <h3>Scaling Success for a Leading E-Commerce Brand</h3>
          <p>Through a comprehensive SEO and PPC strategy, we helped this e-commerce brand increase visibility, drive traffic, and boost sales.</p>
          <a href="#" className="learn"><span className="circle"><Arrow color="#000" /></span> Read</a>
        </div>
        <div className="featured-stats">
          {featuredStats.map(([n, label]) => <div key={label}><strong>{n}</strong><span>{label}</span></div>)}
        </div>
      </section>

      {/* the design repeats the three stories to fill two rows */}
      <CaseStudies title="All Success Stories" items={[...useCases, ...useCases]} light />
      <Testimonials />

      <section className="section">
        <Cta variant="cta-green" title="Let’s Create Your Next Success Story" btn="Get your free proposal">
          Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.
        </Cta>
      </section>
    </>
  );
}
