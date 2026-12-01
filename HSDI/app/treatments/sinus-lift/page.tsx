import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sinus lift" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>Sinus lift</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>A sinus lift adds bone in the upper jaw beneath the maxillary sinus, where height has been lost after teeth were removed.</p><p>An implant can sometimes be placed at the same time. If not, it waits 6 to 9 months.</p>
            
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/sinus-lift.png" alt="Before and after diagram of a sinus lift and dental implant" />
        </section>
        <section className="treat-glance" aria-label="At a glance"><div><span>Starting price</span><strong>From £400</strong></div><div><span>Timeline</span><strong>6 to 9 months if the implant waits</strong></div><div><span>Anaesthesia</span><strong>Local anaesthetic. Sedation is available.</strong></div></section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>Planning</strong> Imaging and the graft material are agreed first.</li><li><strong>Lift</strong> The sinus membrane is raised through a small opening in the gum, and graft material is placed.</li><li><strong>Healing</strong> The graft is left to fuse with your bone over several months.</li><li><strong>Implant</strong> The implant is placed in the new bone, if it was not placed already.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>It makes implants possible where the upper back jaw is too shallow.</li><li>Local anaesthetic is used. Sedation is available.</li><li>Complications such as sinus membrane tears are uncommon when the surgery is planned carefully.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
