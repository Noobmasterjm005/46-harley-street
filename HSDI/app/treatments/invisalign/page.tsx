import type { Metadata } from "next";

export const metadata: Metadata = { title: "Invisalign" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>Invisalign</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>Invisalign is a series of clear aligners you take out to eat and to clean your teeth. The aim is to move crooked or crowded teeth without fixed braces.</p><p>RISIO, a UK aligner, is discussed when a different system is a better fit.</p>
            
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/invisalign.webp" alt="A clear Invisalign aligner held between two fingers" />
        </section>
        <section className="treat-glance" aria-label="At a glance"><div><span>Timeline</span><strong>Aligners every 1 to 2 weeks. Often 12 to 18 months.</strong></div><div><span>Appointments</span><strong>Review every 6 to 8 weeks</strong></div></section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>Consultation</strong> A 3D scan models the smile and checks that aligners are suitable.</li><li><strong>Planning</strong> A series of custom aligners is made.</li><li><strong>Wear</strong> Aligners are changed every 1 to 2 weeks and reviewed every 6 to 8 weeks.</li><li><strong>Retention</strong> A retainer holds the result. Treatment often takes 12 to 18 months.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>Aligners are worn 20 to 22 hours a day and removed to eat or drink anything other than water.</li><li>Mild tightness for a few days after each change is expected.</li><li>Brush and floss before the aligners go back in.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
