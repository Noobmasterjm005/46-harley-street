import type { Metadata } from "next";

export const metadata: Metadata = { title: "Wisdom tooth extraction" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>Wisdom tooth extraction</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>A wisdom tooth that has fully come through, and is not impacted, can often be removed without a surgical flap.</p><p>Impacted teeth may still need a surgical extraction. Dr James plans which approach fits the tooth.</p>
            
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/wisdom-tooth.webp" alt="Diagram of an impacted wisdom tooth beside the molars" />
        </section>
        <section className="treat-glance" aria-label="At a glance"><div><span>Starting price</span><strong>From £450</strong></div><div><span>Anaesthesia</span><strong>Local anaesthetic</strong></div></section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>Assessment</strong> The position of the tooth, and whether it is impacted, decides the method.</li><li><strong>Non-surgical removal</strong> A fully erupted tooth is loosened and lifted out under local anaesthetic.</li><li><strong>Surgical removal</strong> An impacted tooth may need a small gum incision and, sometimes, the tooth divided.</li><li><strong>Aftercare</strong> A review is arranged if the socket needs to be checked.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>Non-surgical removal is limited to teeth that are fully erupted and not trapped in the jaw.</li><li>Pain, swelling, or food trapping around a wisdom tooth is a reason to be assessed.</li><li>Sedation can be added for surgical removal.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
