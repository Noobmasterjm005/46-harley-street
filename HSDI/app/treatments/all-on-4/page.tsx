import type { Metadata } from "next";

export const metadata: Metadata = { title: "All-on-4 dental implants" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>All-on-4 dental implants</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>All-on-4 uses four to six implants to hold a fixed full arch of teeth, for the upper jaw, the lower jaw, or both.</p><p>It is a fixed alternative to a denture that comes out.</p>
            
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/all-on-4.webp" alt="Diagram of an All-on-4 full arch on four implants" />
        </section>
        <section className="treat-glance" aria-label="At a glance"><div><span>Starting price</span><strong>From £13,500</strong></div><div><span>Anaesthesia</span><strong>Local anaesthetic. Sedation is available.</strong></div></section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>Planning</strong> The plan sets where four to six implants will sit and how the arch will look.</li><li><strong>Placement</strong> Implants are placed in denser areas of bone. Extra grafting is often avoided.</li><li><strong>Attachment</strong> A custom arch of teeth is fixed to the implants.</li><li><strong>Adjustments</strong> The fit and the bite are checked before you leave.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>Fewer implants than a tooth-by-tooth full mouth.</li><li>A stable bite, so eating is less limited than with a loose denture.</li><li>Day-to-day care is brushing, flossing, and reviews.</li><li>Local anaesthetic is used. Sedation is available if you are anxious.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
