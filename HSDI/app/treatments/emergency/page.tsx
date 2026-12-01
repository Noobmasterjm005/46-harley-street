import type { Metadata } from "next";

export const metadata: Metadata = { title: "Emergency dentist" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>Emergency dentist</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>If a tooth is painful, broken, or a crown or denture has come away, call the clinic and ask for a same-day visit.</p><p>There is no online form for emergencies. Phone 02045 535441 and the team will say whether they can see you today.</p>
            <p><a href="tel:+442045535441">02045 535441</a> for same-day care.</p>
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/emergency.webp" alt="A clinician at 46 The Harley Street Implant Centre treating a patient" />
        </section>
        <section className="treat-glance" aria-label="At a glance"><div><span>Starting price</span><strong>£175</strong></div><div><span>Appointments</span><strong>Same-day care</strong></div></section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>Call</strong> Phone 02045 535441 and describe the problem.</li><li><strong>Same day</strong> Urgent extractions, trauma, denture repair, lost restorations, and pain relief can often be arranged the same day.</li><li><strong>Follow-up</strong> A review is arranged before you leave if the tooth needs further care.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>If a tooth is knocked out, keep it moist in milk and seek care quickly.</li><li>The emergency visit fee is £175 and includes X-rays, not the treatment itself.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
