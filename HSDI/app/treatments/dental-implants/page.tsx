import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dental implants" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>Dental implants</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>An implant is a titanium root placed in the jaw. Once it has settled, it can hold a crown, a bridge, or a denture.</p><p>Dr James has placed over 4,000 implants, with a reported success rate of 99.7%. The implant consultation includes a CBCT scan. Call to arrange that visit.</p>
            
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/dental-implants.jpg" alt="Cross-section of a dental implant between two teeth" />
        </section>
        <section className="treat-glance" aria-label="At a glance"><div><span>Starting price</span><strong>From £2,400</strong></div></section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>Consultation</strong> Your mouth, goals, and whether an implant is suitable are discussed.</li><li><strong>Planning</strong> The number of implants, the restoration, and a 3D radiograph are set out.</li><li><strong>Placement</strong> The titanium implant is placed and left to fuse with the bone.</li><li><strong>Restoration</strong> A custom crown, bridge, or denture is attached once integration is complete.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>Missing teeth can lead to bone loss. An implant helps keep the bone stimulated.</li><li>Hard or sticky foods are best avoided while a new implant settles.</li><li>Reviews and cleaning protect the implant after treatment.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
