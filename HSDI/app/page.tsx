import Link from "next/link";
import EnquiryForm from "@/components/EnquiryForm";
import { clinic } from "@/lib/clinic";

const why = [
  ["/assets/why/clinician.webp", "Clinicians treating a patient in the surgery", "You meet the clinician", "The first visit is with Dr Anthony James. He examines your mouth and explains the options that may apply."],
  ["/assets/why/clinic-a.webp", "The entrance at 46 Harley Street", "The visit is at number 46", "Consultations and treatment take place at 46 Harley Street, London W1G 9PT."],
  ["/assets/why/clinic-b.webp", "A clinician reviewing a dental X-ray with a patient", "You leave with a plan", "You are given a written next step and time to decide. Suitability is agreed in the surgery, not from a form."],
];

const treatments = [
  ["dental-implants", "/assets/treatments/dental-implants.jpg", "Dental implants", "A titanium root for a crown, bridge, or denture. Over 4,000 placed, with a 99.7% success rate.", "about dental implants"],
  ["sedation", "/assets/treatments/sedation.webp", "Sedation", "Dr James provides IV sedation, including more than one medicine when needed, and is accredited to teach it.", "about sedation"],
  ["check-up", "/assets/treatments/check-up.png", "Dental check-up", "Examination, two X-rays, and a scale and polish. £95 for new patients.", "about the check-up"],
  ["emergency", "/assets/treatments/emergency.webp", "Emergency dentist", "Same-day care for pain, a broken tooth, a lost crown, or a broken denture.", "about emergency appointments"],
];

const reviews = [
  ["/assets/reviews/review-1.webp", "I needed an emergency appointment for an implant fitted at another practice. Dr James found a next-day visit and fixed the problem. The clinic felt modern and comforting, and he was kind throughout.", "https://maps.app.goo.gl/zmaBMbqnNPKSNSe16"],
  ["/assets/reviews/review-2.webp", "I had walked out of an extraction elsewhere because of an infection. Dr James arranged sedation. I flew the next day and woke up without pain.", "https://maps.app.goo.gl/n8W7XRsnU8YbeW3G8"],
  ["/assets/reviews/review-3.webp", "The consultation lasted more than an hour. The proposed treatment was explained clearly, and I felt comfortable and in safe hands.", "https://maps.app.goo.gl/qGhfBNLfWxXs19Vw6"],
];

const results = [
  ["/assets/results/upper-after.jpg", "Completed upper front teeth after treatment at the clinic", "Upper front teeth", "Worn and missing teeth restored with a fixed smile."],
  ["/assets/results/beard-after.jpg", "Completed upper teeth after treatment at the clinic", "Upper teeth restored", "Broken and stained teeth replaced with a full row."],
  ["/assets/results/smile-after.jpg", "Completed front teeth after treatment at the clinic", "Front teeth", "A gap and dark edges brought into an even smile."],
];

const faqs = [
  ["What happens at the first visit?", "You meet Dr Anthony James at 46 Harley Street. He listens to what you want from your teeth, examines your mouth, and explains which options may suit you. You leave with a clear next step, and time to decide."],
  ["Will treatment be painful?", "Implant treatment is carried out with local anaesthetic, so the procedure itself should not hurt. Afterwards, most people manage with ordinary pain relief and the written aftercare from the clinic. You are told what to expect before anything is booked."],
  ["How much do implants cost?", "There is no single fee. The estimate depends on your mouth and how many teeth are being replaced. At the first visit you are given a written estimate you can understand before treatment starts."],
  ["How long does treatment take?", "A typical implant needs several months from the first visit to the final tooth, because the implant has to settle. Some appointments are short. Dr James sets out a timetable for your own case, rather than a generic schedule."],
  ["Who is a suitable candidate?", "Many adults with one missing tooth, or several, can be assessed for implants. Gum health, the bone that supports an implant, and your general health all matter. Suitability is decided at the consultation, not from a form online."],
  ["What happens after treatment?", "You receive written aftercare and a plan for review visits. The clinic explains how to look after the implant at home. If a concern arises, you know who to call at 46 Harley Street and what the next step will be."],
];

export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/assets/hero-poster.jpg"
          aria-hidden="true"
        >
          <source src="/assets/hero-1280.webm" type="video/webm" />
          <source src="/assets/hero-1280.mp4" type="video/mp4" />
        </video>
        <div className="hero-copy">
          <h1>Dental implants on Harley Street</h1>
          <span className="rule" aria-hidden="true"></span>
          <p>Dr Anthony James leads implant and oral surgery care at 46 Harley Street. Call the clinic or send an enquiry to talk through what may suit you.</p>
          <div className="hero-actions">
            <a className="btn" href="#enquire">Book a consultation</a>
            <a className="hero-call" href={clinic.phoneHref}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h3l2 4-2 1a12 12 0 0 0 6 6l1-2 4 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 2-2z" /></svg>
              <span>Call {clinic.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section proof" aria-labelledby="proof-heading">
        <div className="proof-head">
          <h2 id="proof-heading">A lead clinician, and a small team</h2>
          <span className="rule" aria-hidden="true"></span>
        </div>
        <div className="figures">
          <p><strong>4,000<span>+</span></strong> Implants</p>
          <p><strong>99.7<span>%</span></strong> Success rate</p>
        </div>
        <div className="proof-lines">
          <p>Dr James is the lead clinician. Dr Maria Sobierajska plans smile work, and Dr Sherif Abbas Ali provides restorative care and sedation.</p>
          <p>Every first visit is with a clinician, and consultation times are kept unhurried.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="why-heading">
        <h2 id="why-heading">What to expect</h2>
        <span className="rule" aria-hidden="true"></span>
        <div className="why-grid">
          {why.map(([src, alt, title, text]) => (
            <article key={title}>
              <img src={src} alt={alt} />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="home-treat-heading">
        <div className="home-treat-head">
          <div>
            <p className="treat-label">Treatments</p>
            <h2 id="home-treat-heading">From one tooth to a full arch</h2>
          </div>
          <Link className="learn" href="/treatment">View all treatments</Link>
        </div>
        <div className="treat-cards">
          {treatments.map(([slug, src, title, text, sr]) => (
            <article className="treat-card" key={slug}>
              <img src={src} alt="" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link className="learn" href={`/treatments/${slug}`}>
                  Learn more<span className="visually-hidden"> {sr}</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="reviews-heading">
        <p className="treat-label">Patient experiences</p>
        <h2 id="reviews-heading">What patients say.</h2>
        <span className="rule" aria-hidden="true"></span>
        <div className="reviews">
          {reviews.map(([src, quote, href]) => (
            <blockquote key={href}>
              <img src={src} alt="" />
              <p className="review-quote">{quote}</p>
              <p className="stars" aria-label="5 stars">★★★★★</p>
              <p><a href={href}>Google review</a></p>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="results-heading">
        <p className="treat-label">Completed work</p>
        <h2 id="results-heading">Results from the clinic</h2>
        <span className="rule" aria-hidden="true"></span>
        <p className="results-note">Finished treatment carried out at this clinic. Only completed results are shown.</p>
        <div className="gallery">
          {results.map(([src, alt, title, text]) => (
            <figure key={title}>
              <img src={src} alt={alt} />
              <figcaption><strong>{title}</strong> {text}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section enquire" id="enquire" aria-labelledby="enquire-heading">
        <div className="enquire-intro">
          <p className="treat-label">Book a consultation</p>
          <h2 id="enquire-heading">Send an enquiry</h2>
          <span className="rule" aria-hidden="true"></span>
          <p>Tell us what you would like to discuss and the clinic team will contact you within one working day to arrange your visit.</p>
          <p>Prefer to talk now? Call <a href={clinic.phoneHref}>{clinic.phoneDisplay}</a>, Mon–Fri 9am–6pm and Sat 10am–6pm.</p>
        </div>
        <EnquiryForm />
      </section>

      <section className="section faq" id="faq" aria-labelledby="faq-heading">
        <div className="faq-intro">
          <h2 id="faq-heading">Questions before you book</h2>
          <span className="rule" aria-hidden="true"></span>
          <p>Something else on your mind? Write to <a href={`mailto:${clinic.email}`}>{clinic.email}</a>.</p>
        </div>
        <div className="accordion">
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
