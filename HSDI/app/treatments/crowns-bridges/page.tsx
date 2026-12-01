import type { Metadata } from "next";

export const metadata: Metadata = { title: "Crowns and bridges" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>Crowns and bridges</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>A crown is a cap that rebuilds a worn, broken, or heavily filled tooth.</p><p>A bridge replaces a missing tooth by anchoring an artificial tooth to the teeth, or implants, on either side.</p>
            
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/crowns-bridges.webp" alt="Diagram of a bridge seated on two implants" />
        </section>
        <section className="treat-glance" aria-label="At a glance"><div><span>Starting price</span><strong>From £1,000</strong></div></section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>Assessment</strong> The tooth, or the gap, is examined with digital impressions or 3D imaging when needed.</li><li><strong>Preparation</strong> The tooth is shaped, or the supporting teeth are prepared.</li><li><strong>Laboratory</strong> The crown or bridge is made to the agreed colour and fit.</li><li><strong>Fit</strong> It is cemented and the bite is checked.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>A crown restores a damaged tooth. It does not replace a missing one.</li><li>A bridge replaces one or more missing teeth.</li><li>An implant is the alternative when you do not want neighbouring teeth prepared.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
