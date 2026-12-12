import Process from '../components/Process';
import { faqs, plans } from '../data';

export default function Pricing() {
  return (
    <>
      <section className="section pricing-head">
        <h1>Pricing</h1>
        <p>Elevate Your Online Presence: Competitive Pricing for Exceptional Results</p>
      </section>

      <section className="section plans">
        {plans.map(p => (
          <article key={p.name} className={`plan${p.popular ? ' plan-pro' : ''}`}>
            <div className="plan-top">
              <h2>{p.name}</h2>
              {p.popular && <span className="popular">Popular</span>}
            </div>
            <p className="price"><strong>${p.price}</strong> /month</p>
            <a href="./#contact" className={`btn ${p.popular ? 'btn-green' : 'btn-dark'}`}>Get Started</a>
            <a href="./#contact" className="btn btn-outline">Request a quote</a>
            <ul>{p.features.map(f => <li key={f}>{f}</li>)}</ul>
          </article>
        ))}
      </section>

      <Process title="Frequently Asked Questions" intro={null} items={faqs} numbered={false} />
    </>
  );
}
