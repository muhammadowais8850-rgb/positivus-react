export default function Hero() {
  return (
    <>
      <section className="hero" id="about">
        <h1>Navigating the digital landscape for success</h1>
        <img className="hero-art" src="assets/hero.svg" alt="Megaphone with social media icons" width="601" height="515" />
        <p>Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.</p>
        <a href="#contact" className="btn btn-dark">Book a consultation</a>
      </section>
      <div className="logos">
        {/* duplicated so the mobile marquee loops seamlessly; the copy is hidden on desktop */}
        <div className="logos-track">
          <img src="assets/logos.svg" alt="Amazon, Dribbble, HubSpot, Notion, Netflix, Zoom" width="1240" height="48" />
          <img src="assets/logos.svg" alt="" aria-hidden="true" width="1240" height="48" />
        </div>
      </div>
    </>
  );
}
