import type { Metadata } from "next";

export const metadata: Metadata = { title: "Course" };

export default function Page() {
  return (
    <main id="main" className="course-page">
    
        <section className="treat-hero">
          <div>
            <p className="consult-kicker">Implant Dentistry Course in London</p>
            <h1>Implant dentistry, taught in clinic</h1>
            <span className="rule" aria-hidden="true"></span>
            <p>A six-month course of teaching, supervised clinical practice, and mentorship for dentists who want to place implants.</p>
            <p>Most of the course is at 46 Harley Street. Teaching days are also planned at St Paul’s and the Royal Albert Hall.</p>
            <p><a className="btn" href="mailto:info@harleystreetimplantcentre.co.uk?subject=Implant%20dentistry%20course">Register your interest</a></p>
          </div>
          <video controls playsInline preload="metadata" src="/assets/course/intro.mp4" title="Course at the clinic"></video>
        </section>
    
        <section className="treat-glance" aria-label="Course at a glance">
          <div><span>Study days</span><strong>20 over six months</strong></div>
          <div><span>Mentored cases</span><strong>5, with mentor support</strong></div>
          <div><span>CPD hours</span><strong>120 on completion</strong></div>
          <div><span>Venues</span><strong>Harley Street, St Paul’s, Royal Albert Hall</strong></div>
        </section>
    
        <section className="section study-split" aria-labelledby="study-heading">
          <div>
          <h2 id="study-heading">What will I study?</h2>
          <span className="rule" aria-hidden="true"></span>
          <p>The programme is delivered over 20 study days. Open a stage to see what each day covers.</p>
          <div className="accordion syllabus-days">
            <details>
              <summary>Days 1–4</summary>
              <ul>
                <li><strong>Day 1</strong> Introduction, learning outcomes, MImpDent exam + Surgical Skill 1</li>
                <li><strong>Day 2</strong> Implant Science 1</li>
                <li><strong>Day 3</strong> Implant Science 2</li>
                <li><strong>Day 4</strong> Patient selection / treatment planning + aseptic protocol</li>
              </ul>
            </details>
            <details>
              <summary>Days 5–9</summary>
              <ul>
                <li><strong>Day 5</strong> CBCT training level 1</li>
                <li><strong>Day 6</strong> CBCT training level 2</li>
                <li><strong>Day 7</strong> Guided surgery training</li>
                <li><strong>Day 8</strong> Drugs &amp; sedation + Consent, Record keeping, &amp; Marketing</li>
                <li><strong>Day 9</strong> Surgical protocols + Live Surgery 1</li>
              </ul>
            </details>
            <details>
              <summary>Days 10–15</summary>
              <ul>
                <li><strong>Day 10</strong> Guided Bone Regeneration + Surgical Skill 2</li>
                <li><strong>Day 11</strong> Flap design + suturing + Surgical Skill 2. Live Surgery 2</li>
                <li><strong>Day 12</strong> Surgical skill on pig’s heads</li>
                <li><strong>Day 13</strong> Advanced techniques — Sinus augmentation, Block grafting, Full-arch implants</li>
                <li><strong>Day 14</strong> Occlusion &amp; Implant restoration 1</li>
                <li><strong>Day 15</strong> Occlusion &amp; Implant restoration 2</li>
              </ul>
            </details>
            <details>
              <summary>Days 16–20</summary>
              <ul>
                <li><strong>Day 16</strong> Maintenance + complications + MCQ examination</li>
                <li><strong>Day 17</strong> Case presentations</li>
                <li><strong>Day 18</strong> Mentored case 1 &amp; 2</li>
                <li><strong>Day 19</strong> Mentored case 3 &amp; 4</li>
                <li><strong>Day 20</strong> Mentored case 5</li>
              </ul>
            </details>
          </div>
          <p>On completion, delegates will be awarded 120 verifiable CPD hours. The course also aims to help prepare delegates who wish to sit the MImpDent RCS (Ed) examination.</p>
          </div>
          <img className="course-shot" src="/assets/course/group.webp" alt="Course delegates and mentors together in the clinic" />
        </section>
    
        <section className="treat-cols" aria-labelledby="lead-heading">
          <div>
            <h2 id="lead-heading">Meet the course lead</h2>
            <span className="rule" aria-hidden="true"></span>
            <h3>Dr Anthony James</h3>
            <p className="role">Principal Clinician at The Harley Street Dental Implant Centre</p>
            <p>Dr Anthony James qualified from King’s College London in 2011. He worked in Oral and Maxillofacial Surgery, progressing from Junior Doctor to Specialty Doctor, and held the position of Clinical Lecturer in Oral Surgery at the University of Bristol.</p>
            <p>He has completed a postgraduate diploma in dental implantology and mentors dentists who are developing their implant work. He is also an examiner for the Faculty of Dental Surgery at the Royal College of Surgeons of England.</p>
          </div>
          <img className="course-cert" src="/assets/course/mentor.webp" alt="Anthony James, Implant Mentor Register Full, College of General Dentistry, period ending 26 June 2025" />
        </section>
    
        <section className="section faq" aria-labelledby="details-heading">
          <div className="faq-intro">
            <h2 id="details-heading">Course details</h2>
            <span className="rule" aria-hidden="true"></span>
          </div>
          <div className="accordion">
            <details>
              <summary>When does the course run?</summary>
              <p>The inaugural cohort was scheduled for May to November 2026. Further courses are planned for 2027. Contact the team for upcoming dates and availability.</p>
            </details>
            <details>
              <summary>Where does it take place?</summary>
              <p>The course is based at the Harley Street clinic in London. Teaching days are also planned at St Paul’s and the Royal Albert Hall. The team will provide the venue and schedule for each study day.</p>
            </details>
            <details>
              <summary>How many places are available?</summary>
              <p>The planned cohort size is approximately 10 delegates, allowing for focused mentorship.</p>
            </details>
            <details>
              <summary>How much does the course cost?</summary>
              <p>Contact the team for the confirmed course fee and details of what it includes.</p>
            </details>
            <details>
              <summary>Is payment needed to register interest?</summary>
              <p>No payment is needed at registration. The team will provide payment details before you commit to a place.</p>
            </details>
            <details>
              <summary>Learn through clinical practice</summary>
              <p>This course is designed for dentists who want to begin or expand their work in implant dentistry. It combines structured teaching with opportunities to develop practical skills under the guidance of experienced implant mentors.</p>
              <p>Delegates will have the opportunity to place up to 15 dental implants on live patients under direct supervision. The number of placements available to each delegate will be confirmed before registration.</p>
            </details>
            <details>
              <summary>Who is the course for?</summary>
              <p>The course is intended for clinicians with at least two years of clinical experience who are looking for hands-on mentorship as they develop their implant practice.</p>
            </details>
            <details>
              <summary>Course sponsor</summary>
              <p><strong>Sponsored by Nobel Biocare</strong></p>
              <p>The course is sponsored by Nobel Biocare. Delegates will be given details of any available offers.</p>
            </details>
          </div>
        </section>
    
        <section className="section contact" id="register" aria-labelledby="register-heading">
          <h2 id="register-heading">Ask about the next cohort</h2>
          <span className="rule" aria-hidden="true"></span>
          <p>Email the clinic for upcoming dates, the confirmed fee, and the syllabus. Nothing is sent from a form on this page, and no payment is taken here.</p>
          <p className="contact-cta"><a className="btn" href="mailto:info@harleystreetimplantcentre.co.uk?subject=Implant%20dentistry%20course">Register your interest</a></p>
        </section>
      
    </main>
  );
}
