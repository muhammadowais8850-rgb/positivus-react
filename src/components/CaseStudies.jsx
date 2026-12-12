import SectionHead from './SectionHead';
import { Arrow } from './Icons';
import { caseStudies } from '../data';

export default function CaseStudies() {
  return (
    <section className="section" id="cases">
      <SectionHead title="Case Studies">
        Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies
      </SectionHead>
      <div className="cases">
        {caseStudies.map(text => (
          <div className="case" key={text}>
            <p>{text}</p>
            <a href="#">Learn more <Arrow /></a>
          </div>
        ))}
      </div>
    </section>
  );
}
