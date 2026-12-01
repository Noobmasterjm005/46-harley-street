import type { Metadata } from "next";

export const metadata: Metadata = { title: "Treatment" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="section">
          <p className="treat-label">Treatments</p>
          <h1 className="treat-title">Treatment at 46 Harley Street</h1>
          <span className="rule" aria-hidden="true"></span>
          <p className="about-lead">Implants and oral surgery sit alongside smile work, aligners, and everyday dentistry. Fees marked “from” are agreed properly at consultation.</p>
    
          <div className="treat-group">
            <h2>Implants and surgery</h2>
            <div className="treat-cards">
              <article className="treat-card"><img src="/assets/treatments/dental-implants.jpg" alt="" /><div><h3>Dental implants</h3><p>A titanium root for a crown, bridge, or denture. Over 4,000 placed, with a 99.7% success rate.</p><a className="learn" href="/treatments/dental-implants">Learn more<span className="visually-hidden"> about dental implants</span> →</a></div></article>
              <article className="treat-card"><img src="/assets/treatments/all-on-4.png" alt="" /><div><h3>All-on-4</h3><p>Four to six implants hold a fixed full arch, instead of a denture that comes out.</p><a className="learn" href="/treatments/all-on-4">Learn more<span className="visually-hidden"> about All-on-4</span> →</a></div></article>
              <article className="treat-card"><img src="/assets/treatments/zygomatic.jpg" alt="" /><div><h3>Zygomatic implants</h3><p>For severe bone loss in the upper jaw, anchored in the cheekbone.</p><a className="learn" href="/treatments/zygomatic">Learn more<span className="visually-hidden"> about zygomatic implants</span> →</a></div></article>
              <article className="treat-card"><img src="/assets/treatments/bone-graft.png" alt="" /><div><h3>Bone graft</h3><p>A block of your own bone rebuilds the jaw before an implant is placed.</p><a className="learn" href="/treatments/bone-graft">Learn more<span className="visually-hidden"> about bone grafts</span> →</a></div></article>
              <article className="treat-card"><img src="/assets/treatments/guided-bone.png" alt="" /><div><h3>Guided bone regeneration</h3><p>Graft material and a membrane help new bone form around an implant.</p><a className="learn" href="/treatments/guided-bone">Learn more<span className="visually-hidden"> about guided bone regeneration</span> →</a></div></article>
              <article className="treat-card"><img src="/assets/treatments/sinus-lift.png" alt="" /><div><h3>Sinus lift</h3><p>Adds bone beneath the upper sinus so an implant has enough height.</p><a className="learn" href="/treatments/sinus-lift">Learn more<span className="visually-hidden"> about sinus lifts</span> →</a></div></article>
              <article className="treat-card"><img src="/assets/treatments/wisdom-tooth.png" alt="" /><div><h3>Wisdom tooth extraction</h3><p>A fully erupted wisdom tooth can often be removed without a surgical flap.</p><a className="learn" href="/treatments/wisdom-tooth">Learn more<span className="visually-hidden"> about wisdom tooth extraction</span> →</a></div></article>
              <article className="treat-card"><img src="/assets/treatments/frenectomy.jpg" alt="" /><div><h3>Frenectomy</h3><p>Releases a tight band under the tongue or inside the lip. Adults only.</p><a className="learn" href="/treatments/frenectomy">Learn more<span className="visually-hidden"> about frenectomy</span> →</a></div></article>
            </div>
          </div>
    
          <div className="treat-group">
            <h2>Teeth and smiles</h2>
            <div className="treat-cards">
              <article className="treat-card"><img src="/assets/treatments/check-up.png" alt="" /><div><h3>Dental check-up</h3><p>Examination, two X-rays, and a scale and polish. £95 for new patients.</p><a className="learn" href="/treatments/check-up">Learn more<span className="visually-hidden"> about the check-up</span> →</a></div></article>
              <article className="treat-card"><img src="/assets/treatments/dentures.png" alt="" /><div><h3>Dentures</h3><p>Custom removable teeth, including dentures supported by implants.</p><a className="learn" href="/treatments/dentures">Learn more<span className="visually-hidden"> about dentures</span> →</a></div></article>
              <article className="treat-card"><img src="/assets/treatments/invisalign.png" alt="" /><div><h3>Invisalign</h3><p>Clear aligners, changed every one to two weeks, with a retainer at the end.</p><a className="learn" href="/treatments/invisalign">Learn more<span className="visually-hidden"> about Invisalign</span> →</a></div></article>
              <article className="treat-card"><img src="/assets/treatments/smile-makeover.jpg" alt="" /><div><h3>Smile makeover</h3><p>A personal mix of whitening, bonding, veneers, crowns, or aligners.</p><a className="learn" href="/treatments/smile-makeover">Learn more<span className="visually-hidden"> about smile makeovers</span> →</a></div></article>
              <article className="treat-card"><img src="/assets/treatments/composite-bonding.jpg" alt="" /><div><h3>Composite bonding</h3><p>Tooth-coloured resin for a chip, a small gap, or an uneven edge, often in one visit.</p><a className="learn" href="/treatments/composite-bonding">Learn more<span className="visually-hidden"> about composite bonding</span> →</a></div></article>
              <article className="treat-card"><img src="/assets/treatments/veneers.jpg" alt="" /><div><h3>Veneers</h3><p>A thin porcelain facing on the front of a tooth. Usually two or three visits.</p><a className="learn" href="/treatments/veneers">Learn more<span className="visually-hidden"> about veneers</span> →</a></div></article>
              <article className="treat-card"><img src="/assets/treatments/crowns-bridges.png" alt="" /><div><h3>Crowns and bridges</h3><p>A crown rebuilds a damaged tooth. A bridge replaces a missing one.</p><a className="learn" href="/treatments/crowns-bridges">Learn more<span className="visually-hidden"> about crowns and bridges</span> →</a></div></article>
            </div>
          </div>
    
          <div className="treat-group">
            <h2>Same-day and comfort</h2>
            <div className="treat-cards">
              <article className="treat-card"><img src="/assets/treatments/emergency.jpg" alt="" /><div><h3>Emergency dentist</h3><p>Same-day care for pain, a broken tooth, a lost crown, or a broken denture.</p><a className="learn" href="/treatments/emergency">Learn more<span className="visually-hidden"> about emergency appointments</span> →</a></div></article>
              <article className="treat-card"><img src="/assets/treatments/sedation.jpg" alt="" /><div><h3>Sedation</h3><p>IV sedation with monitoring, for longer treatment or stronger anxiety.</p><a className="learn" href="/treatments/sedation">Learn more<span className="visually-hidden"> about sedation</span> →</a></div></article>
            </div>
          </div>
        </section>
    
        <section className="section" id="fees" aria-labelledby="fees-heading">
          <h2 id="fees-heading">Fees</h2>
          <span className="rule" aria-hidden="true"></span>
          <p>Prices marked “from” depend on the plan agreed at consultation. Implant systems used here are Nobel Biocare.</p>
          <div className="fees">
            <div>
              <h3>Consultations</h3>
              <ul>
                <li><span>Implant consultation, 30 minutes</span><span>Free</span></li>
                <li><span>Full clinical assessment, with 3D CBCT</span><span>£250</span></li>
                <li><span>CBCT scan</span><span>From £150</span></li>
                <li><span>General consultation</span><span>£150</span></li>
                <li><span>New-patient check-up, with two X-rays and a clean</span><span>£95</span></li>
                <li><span>Emergency appointment, X-rays included, treatment extra</span><span>£175</span></li>
              </ul>
            </div>
            <div>
              <h3>Implants</h3>
              <ul>
                <li><span>Implant placement</span><span>From £1,200</span></li>
                <li><span>Implant crown</span><span>From £1,200</span></li>
                <li><span>Single implant and crown</span><span>From £2,400</span></li>
                <li><span>Multiple implants</span><span>POA</span></li>
                <li><span>All-on-4/6, one arch</span><span>From £13,500</span></li>
                <li><span>All-on-4/6, both arches</span><span>From £25,000</span></li>
                <li><span>Teeth-in-a-day, one arch</span><span>From £15,000</span></li>
                <li><span>Teeth-in-a-day, both arches</span><span>From £28,000</span></li>
                <li><span>IV sedation, per hour</span><span>From £350</span></li>
              </ul>
            </div>
            <div>
              <h3>Grafts and extractions</h3>
              <ul>
                <li><span>Guided bone regeneration</span><span>From £400</span></li>
                <li><span>Onlay block graft</span><span>From £1,500</span></li>
                <li><span>Internal sinus lift</span><span>From £400</span></li>
                <li><span>Lateral sinus lift</span><span>From £1,500</span></li>
                <li><span>Routine extraction</span><span>From £250</span></li>
                <li><span>Surgical extraction</span><span>From £400</span></li>
                <li><span>Wisdom tooth extraction</span><span>From £450</span></li>
              </ul>
            </div>
            <div>
              <h3>Teeth, dentures, and other care</h3>
              <ul>
                <li><span>Re-cementing a crown or bridge</span><span>£115</span></li>
                <li><span>Temporary filling</span><span>£150</span></li>
                <li><span>Composite filling</span><span>From £240</span></li>
                <li><span>Composite bonding, per tooth</span><span>£350</span></li>
                <li><span>Ceramic crown</span><span>£1,000</span></li>
                <li><span>Veneer</span><span>£1,200</span></li>
                <li><span>Fixed bridge, per unit</span><span>£1,100</span></li>
                <li><span>Resin-bonded bridge, per unit</span><span>£1,100</span></li>
                <li><span>Temporary denture or bridge</span><span>From £500</span></li>
                <li><span>Partial acrylic denture</span><span>£950</span></li>
                <li><span>Partial chrome denture</span><span>£2,500</span></li>
                <li><span>Full denture</span><span>£2,800</span></li>
                <li><span>Zoom tooth whitening</span><span>£550</span></li>
                <li><span>Fissure sealant</span><span>From £95</span></li>
              </ul>
            </div>
          </div>
          <h3>Insurance</h3>
          <ul className="insurers">
            <li><img src="/assets/insurers/bupa.png" alt="Bupa" /></li>
            <li><img src="/assets/insurers/aviva.png" alt="Aviva" /></li>
            <li><img src="/assets/insurers/wpa.png" alt="WPA" /></li>
            <li>Allianz</li>
          </ul>
          <p>Please give 24 hours’ notice to change an appointment. Less notice, or a missed visit, is charged at £150 minimum. A deposit taken before that notice stays on the account for the next visit.</p>
          <p><a className="btn" href="tel:+442045535441">Book a consultation</a></p>
        </section>
      
    </main>
  );
}
