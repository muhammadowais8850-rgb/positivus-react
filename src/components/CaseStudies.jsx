import SectionHead from './SectionHead';
import { Arrow } from './Icons';
import { caseStudies } from '../data';

// items: plain strings, or [title, text] pairs; light = white bordered box (Use Cases / Blog pages)
export default function CaseStudies({
  title = 'Case Studies',
  intro = 'Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies',
  items = caseStudies,
  light = false,
  linkText = 'Learn more',
}) {
  return (
    <section className="section" id="cases">
      <SectionHead title={title}>{intro}</SectionHead>
      <div className={`cases${light ? ' cases-light' : ''}`}>
        {items.map((item, i) => {
          const [heading, text] = Array.isArray(item) ? item : [null, item];
          return (
            <div className="case" key={i}>
              {heading && <h3>{heading}</h3>}
              <p>{text}</p>
              <a href="#">{linkText} <Arrow /></a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
