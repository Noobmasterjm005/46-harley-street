import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dental bone graft" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>Dental bone graft</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>A bone graft rebuilds jawbone that has shrunk, so an implant has enough bone to hold.</p><p>A block graft uses bone from your own jaw, often near the lower wisdom teeth or the chin.</p>
            
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/bone-graft.webp" alt="Illustration of a bone graft rebuilding thin jawbone for an implant" />
        </section>
        <section className="treat-glance" aria-label="At a glance"><div><span>Starting price</span><strong>From £1,500</strong></div><div><span>Anaesthesia</span><strong>Local anaesthetic. Sedation is available.</strong></div></section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>Harvest</strong> A block of bone is taken and shaped to the gap.</li><li><strong>Placement</strong> The block is fixed into the area that needs volume.</li><li><strong>Healing</strong> The graft is left to join the existing bone. This is checked over time.</li><li><strong>Implant</strong> The implant is placed once the new bone is ready.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>It can rebuild a larger defect than a small graft.</li><li>The new bone gives the implant a firmer base.</li><li>The procedure is done under local anaesthetic. Sedation is available.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
