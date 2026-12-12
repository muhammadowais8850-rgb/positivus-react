import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import SectionHead from './SectionHead';
import { LongArrow, Star } from './Icons';
import { testimonials } from '../data';

export default function Testimonials() {
  const [cur, setCur] = useState(0);
  const [offset, setOffset] = useState(0);
  const boxRef = useRef(null);
  const trackRef = useRef(null);

  // centre the active slide inside the dark box
  const measure = () => {
    const slide = trackRef.current.children[cur];
    setOffset(boxRef.current.clientWidth / 2 - slide.offsetLeft - slide.offsetWidth / 2);
  };
  useLayoutEffect(measure, [cur]);
  useEffect(() => {
    addEventListener('resize', measure);
    return () => removeEventListener('resize', measure);
  });

  const go = i => setCur(Math.max(0, Math.min(testimonials.length - 1, i)));

  return (
    <section className="section">
      <SectionHead title="Testimonials">
        Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services
      </SectionHead>
      <div className="testimonials" ref={boxRef}>
        <div className="track" ref={trackRef} style={{ transform: `translateX(${offset}px)` }}>
          {testimonials.map((t, i) => (
            <div className="slide" key={i} aria-hidden={i !== cur}>
              <div className="bubble"><p>{t.quote}</p></div>
              <h5>{t.name}</h5>
              <div className="pos">{t.role}</div>
            </div>
          ))}
        </div>
        <div className="slider-nav">
          <button aria-label="Previous testimonial" disabled={cur === 0} onClick={() => go(cur - 1)}><LongArrow dir="left" /></button>
          <div className="dots">
            {testimonials.map((_, i) => (
              <button key={i} className={i === cur ? 'active' : ''} aria-label={`Testimonial ${i + 1}`} onClick={() => go(i)}><Star /></button>
            ))}
          </div>
          <button aria-label="Next testimonial" disabled={cur === testimonials.length - 1} onClick={() => go(cur + 1)}><LongArrow /></button>
        </div>
      </div>
    </section>
  );
}
