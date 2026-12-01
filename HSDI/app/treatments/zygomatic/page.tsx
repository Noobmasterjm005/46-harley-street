import type { Metadata } from "next";

export const metadata: Metadata = { title: "Zygomatic implants" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>Zygomatic implants</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>Zygomatic implants are for severe bone loss in the upper jaw. They anchor in the cheekbone rather than in jawbone that is too thin for a conventional implant.</p>
            
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/zygomatic.jpg" alt="Diagram comparing a zygomatic implant with a traditional implant" />
        </section>
        <section className="treat-glance" aria-label="At a glance"><div><span>Anaesthesia</span><strong>Usually local anaesthetic</strong></div></section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>Imaging</strong> A CBCT scan maps the bone before a personalised plan is made.</li><li><strong>Placement</strong> Implants are placed into the zygomatic bone, usually under local anaesthetic.</li><li><strong>Temporary teeth</strong> A temporary restoration can sometimes be fitted at the same visit.</li><li><strong>Final teeth</strong> Crowns, a bridge, or a full arch are attached once the implants have integrated.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>Useful when the upper jaw has too little bone for standard implants.</li><li>Often avoids a separate bone graft.</li><li>Expect some swelling and a soft diet for a few days afterwards.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
