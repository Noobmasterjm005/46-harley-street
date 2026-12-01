import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function Page() {
  return (
    <main id="main">
    
        <section className="section about-page" aria-labelledby="about-heading">
          <p className="treat-label">Our clinicians</p>
          <h1 id="about-heading">The people you will see</h1>
          <span className="rule" aria-hidden="true"></span>
          <p className="about-lead">Dr James leads implant and oral surgery care. Dr Maria Sobierajska plans smile work. Dr Sherif Abbas Ali provides restorative dentistry and sedation.</p>
          <video className="promo" controls preload="none" poster="/assets/hero.webp">
            <source src="/assets/promo-1.mp4" type="video/mp4" />
          </video>
          <div className="clinicians">
            <article>
              <img src="/assets/james.jpg" alt="Dr Anthony James outside 46 Harley Street" />
              <h2>Dr Anthony James</h2>
              <p className="role">Specialty doctor and lead clinician</p>
              <p>Qualified in 2011 from King’s College London, then oral and maxillofacial surgery and a lectureship at the University of Bristol. He has placed over 4,000 implants, mentors other dentists, and is an examiner for the Royal College of Surgeons of England. He also provides IV sedation.</p>
            </article>
            <article>
              <img src="/assets/maria.jpg" alt="Dr Maria Sobierajska" />
              <h2>Dr Maria Sobierajska</h2>
              <p className="role">Specialist prosthodontist</p>
              <p>Graduated from King’s College London in 2015 and completed specialist prosthodontic training there in 2023. She plans smile makeovers, tooth wear, veneers, and tooth replacement. She speaks English, Polish, and basic French.</p>
            </article>
            <article>
              <img src="/assets/sherif.jpg" alt="Dr Sherif Abbas Ali" />
              <h2>Dr Sherif Abbas Ali</h2>
              <p className="role">Restorative dentist</p>
              <p>Trained in restorative dentistry at the Eastman Dental Institute. He combines clear aligners with bonding and veneers, and also provides oral surgery and sedation. He speaks Arabic.</p>
            </article>
          </div>
          <p className="about-more">The clinic also offers <a href="/treatments/invisalign">Invisalign</a>, <a href="/treatments/smile-makeover">cosmetic dentistry</a>, and <a href="/treatments/check-up">general care</a>, including <a href="/treatments/emergency">emergencies</a>, hygiene, and fillings.</p>
          <p className="about-note">Our dentists are GDC registered. Implants are Nobel Biocare and Straumann.</p>
        </section>
      
    </main>
  );
}
