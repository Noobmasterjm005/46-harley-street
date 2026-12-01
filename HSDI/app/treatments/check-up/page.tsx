import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dental check-up" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>Dental check-up</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>A new-patient check-up is a medical history, an examination of the teeth and mouth, and advice on how to look after them.</p><p>The fee is £95. It includes two X-rays, a specialist examination, and a scale and polish.</p>
            
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/check-up.png" alt="Dentist positioning an X-ray arm beside a patient" />
        </section>
        <section className="treat-glance" aria-label="At a glance"><div><span>Starting price</span><strong>£95</strong></div></section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>History</strong> Your medical history is reviewed.</li><li><strong>Examination</strong> The teeth, gums, and mouth are examined.</li><li><strong>Imaging</strong> Digital X-rays are taken when they are needed. 3D scans are available.</li><li><strong>Prevention</strong> You leave with advice, and a plan if treatment is needed.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>Intra-oral cameras, digital X-rays, and 3D scans are used when they change the diagnosis.</li><li>Fillings, when needed, use tooth-coloured composite.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
