import type { Metadata } from "next";

export const metadata: Metadata = { title: "Composite bonding" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>Composite bonding</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>Composite bonding adds tooth-coloured resin to repair a chip, a small gap, or an uneven edge.</p><p>It often happens in one visit and removes little or no enamel.</p>
            
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/composite-bonding.webp" alt="A smile before composite bonding and the same smile after bonding" />
        </section>
        <section className="treat-glance" aria-label="At a glance"><div><span>Starting price</span><strong>£350 per tooth</strong></div><div><span>Appointments</span><strong>Often one visit</strong></div></section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>Consultation</strong> The tooth and the result you want are checked.</li><li><strong>Preparation</strong> The surface is lightly roughened and a bonding liquid is applied.</li><li><strong>Application</strong> Resin matched to the tooth is layered and shaped.</li><li><strong>Finish</strong> A light hardens the resin, then it is polished.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>Avoid using bonded teeth to open packets or bite nails.</li><li>Coffee and strong colours can stain resin over time.</li><li>Use a non-abrasive toothpaste.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
