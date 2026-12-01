import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sedation dentistry" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>Sedation dentistry</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>If treatment makes you anxious, conscious sedation can keep you relaxed and drowsy while you stay able to respond. It is not a general anaesthetic.</p>
            <p>Dr James holds a postgraduate diploma in sedation and is accredited to teach sedation. IV sedation can use more than one medicine when that is appropriate.</p>
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/sedation.webp" alt="Inhalation sedation during dental treatment" />
        </section>
        <section className="treat-glance" aria-label="At a glance">
          <div><span>Starting price</span><strong>From £350 per hour</strong></div>
        </section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>Assessment</strong> Anxiety, medical history, and the treatment decide which form of sedation fits.</li><li><strong>IV sedation</strong> Medicine is given through a cannula. Heart rate, breathing, and blood pressure are monitored.</li><li><strong>Other options</strong> Inhalation sedation and oral sedation are lighter and suit shorter or milder anxiety.</li><li><strong>Afterwards</strong> You need an escort home after IV sedation, and you should not drive.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>IV sedation is for people with stronger dental anxiety or a longer procedure.</li><li>Most people are drowsy and remember little of the treatment.</li><li>The fee is from £350 per hour.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
