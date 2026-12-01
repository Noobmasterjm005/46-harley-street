import type { Metadata } from "next";

export const metadata: Metadata = { title: "Guided bone regeneration" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>Guided bone regeneration</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>Guided bone regeneration encourages new bone where an implant would otherwise lack support. A graft material and a barrier membrane keep soft tissue out while bone fills in.</p>
            
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/guided-bone.webp" alt="Three stages from missing bone to a graft and a dental implant" />
        </section>
        <section className="treat-glance" aria-label="At a glance"><div><span>Starting price</span><strong>From £400</strong></div><div><span>Timeline</span><strong>Months</strong></div><div><span>Anaesthesia</span><strong>Local anaesthetic. Sedation is available.</strong></div></section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>Access</strong> The gum is opened and the implant site is prepared.</li><li><strong>Graft</strong> Bone graft material is placed as a scaffold.</li><li><strong>Membrane</strong> A barrier membrane covers the graft.</li><li><strong>Healing</strong> Integration takes months and is reviewed in clinic.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>Often done at the same time as implant placement.</li><li>Results take months, depending on the size of the graft and how you heal.</li><li>Local anaesthetic is used. Sedation is available.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
