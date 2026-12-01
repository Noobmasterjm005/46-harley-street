import type { Metadata } from "next";

export const metadata: Metadata = { title: "Frenectomy" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>Frenectomy</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>A frenectomy releases a tight band of tissue under the tongue or inside the lip.</p><p>This clinic provides frenectomy for adults only. Infants need a hospital setting.</p>
            
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/frenectomy.webp" alt="Illustration of a frenulum release under the tongue" />
        </section>
        <section className="treat-glance" aria-label="At a glance"><div><span>Timeline</span><strong>Usually under 30 minutes. Most wounds settle in one to two weeks.</strong></div></section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>Preparation</strong> Dr James examines the frenum and numbs the area.</li><li><strong>Release</strong> The band is released with a scalpel, laser, or electrocautery, usually in under 30 minutes.</li><li><strong>Aftercare</strong> A soft diet and a clean mouth. Most people are back to normal activities in a day or two.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>It can free a tongue-tie that affects speech or eating in adults.</li><li>A labial release can help a gap between the front teeth or a pull on the gum.</li><li>Most wounds settle within one to two weeks.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
