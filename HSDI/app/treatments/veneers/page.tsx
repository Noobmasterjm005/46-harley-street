import type { Metadata } from "next";

export const metadata: Metadata = { title: "Veneers" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="treat-hero">
          <div>
            <a className="treat-back" href="/treatment">Back to treatments</a>
            <h1>Veneers</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>A veneer is a thin facing bonded to the front of a tooth to change colour, shape, or a chip.</p>
            <p>Porcelain veneers are the ones this clinic recommends. They are more stain-resistant than composite. A small amount of enamel is prepared first.</p>
            <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
          </div>
          <img src="/assets/treatments/veneers.webp" alt="Shade tabs held beside a finished smile" />
        </section>
        <section className="treat-glance" aria-label="At a glance">
          <div><span>Starting price</span><strong>£1,200</strong></div>
          <div><span>Appointments</span><strong>Usually two or three visits</strong></div>
          <div><span>Timeline</span><strong>Two to four weeks</strong></div>
        </section>
        <section className="treat-cols">
          <div>
            <h2>What the treatment involves</h2>
            <span className="rule" aria-hidden="true"></span>
            <ol className="steps"><li><strong>Consultation</strong> The teeth and your goal are assessed. A 3D scan may be taken.</li><li><strong>Preparation</strong> A thin layer of enamel is shaped and temporary veneers are fitted.</li><li><strong>Laboratory</strong> Custom veneers are made, usually within 1 to 2 weeks.</li><li><strong>Fit</strong> They are bonded with dental cement and the bite is checked.</li></ol>
          </div>
          <div>
            <h2>Who it may suit</h2>
            <span className="rule" aria-hidden="true"></span>
            <ul className="steps"><li>The process is usually two or three visits over two to four weeks.</li><li>Porcelain can last many years if the teeth are cleaned and hard biting habits are avoided.</li><li>Sedation is available if you are nervous.</li></ul>
          </div>
        </section>
      
    </main>
  );
}
