import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dentures" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>Dentures</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>Premium dentures replace missing teeth and can be taken out. They may replace a few teeth or a full arch.</p><p>Implant-supported dentures clip or fix to implants for a more secure fit.</p>
            
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/dentures.png" alt="Upper and lower dentures" />
        </section>
        <section className="treat-glance" aria-label="At a glance"><div><span>Starting price</span><strong>From £500</strong></div><div><span>Timeline</span><strong>Making can take a few weeks</strong></div></section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>Consultation</strong> The mouth is assessed, and scans or impressions are taken.</li><li><strong>Design</strong> A custom shape is planned. Implant support is discussed if the bone allows it.</li><li><strong>Making</strong> The laboratory makes the denture in high-quality materials. This can take a few weeks.</li><li><strong>Fitting</strong> The fit is checked in the clinic and adjusted.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>Clean them daily with a denture brush, not ordinary toothpaste.</li><li>Soak them overnight.</li><li>Take them out at night.</li><li>With care they often last 5 to 10 years, then need review as the mouth changes.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
