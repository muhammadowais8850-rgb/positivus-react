import { useState } from 'react';
import SectionHead from './SectionHead';
import { processSteps } from '../data';

export default function Process({ title = 'Our Working Process', intro = 'Step-by-Step Guide to Achieving Your Business Goals', items = processSteps, numbered = true }) {
  const [open, setOpen] = useState(0); // one step open at a time, like the design
  return (
    <section className="section">
      <SectionHead title={title}>{intro}</SectionHead>
      <div className="process">
        {items.map(([title, body], i) => {
          const isOpen = open === i;
          return (
            <div key={title} className={`step${isOpen ? ' open' : ''}`}>
              <button className="step-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                {numbered && <span className="num">{String(i + 1).padStart(2, '0')}</span>}
                <span className="title">{title}</span>
                <span className="toggle" aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && <div className="step-body"><p>{body}</p></div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
