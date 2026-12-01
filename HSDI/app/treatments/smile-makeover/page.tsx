import type { Metadata } from "next";

export const metadata: Metadata = { title: "Smile makeover" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>Smile makeover</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>A smile makeover is a plan for your own teeth. It may combine whitening, bonding, veneers, crowns, or aligners, and it is agreed before anything is started.</p><p>Dr Maria Sobierajska leads these plans. She qualified with honours from King’s College London in 2015 and completed specialist prosthodontic training there in 2023.</p>
            
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/smile-makeover.webp" alt="A smile before treatment and the same smile after treatment" />
        </section>
        <section className="treat-glance" aria-label="At a glance"><div><span>Appointments</span><strong>One visit or several</strong></div></section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>Consultation</strong> Goals and dental health are assessed. X-rays or 3D imaging can be done on site.</li><li><strong>Plan</strong> The combination of treatments is agreed before anything starts.</li><li><strong>Treatment</strong> Care may take one visit or several, depending on the plan.</li><li><strong>Review</strong> A follow-up checks that the result is holding.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>The fee depends on which treatments are included and is confirmed in the plan.</li><li>Finance options are discussed before you commit.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
